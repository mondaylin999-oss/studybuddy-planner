import { useEffect, useMemo, useState } from "react";
import {
  extractSyllabus,
  generatePlan,
  getPlan,
  rebalancePlan,
  resetPlan,
  savePlan,
  setSessionStatus,
} from "./api";
import type { Plan, Subject } from "./types";

const SUBJECT_TONES = ["tone-copper", "tone-sage", "tone-ink", "tone-gold"] as const;

function formatDay(iso: string) {
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return { weekday: "", label: iso };
  return {
    weekday: date.toLocaleDateString("en-US", { weekday: "short" }),
    label: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
  };
}

function confidenceLabel(value: number) {
  if (value <= 1) return "Very weak";
  if (value === 2) return "Weak";
  if (value === 3) return "Fair";
  if (value === 4) return "Strong";
  return "Mastered";
}

export default function App() {
  const [plan, setPlan] = useState<Plan | null>(null);
  const [syllabus, setSyllabus] = useState("");
  const [extractNote, setExtractNote] = useState("");
  const [targetSubject, setTargetSubject] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getPlan()
      .then((data) => {
        setPlan(data);
        setSyllabus(data.sampleSyllabus);
        setTargetSubject(data.subjects[0]?.id ?? "");
      })
      .catch((err: Error) => setError(err.message));
  }, []);

  const days = useMemo(() => {
    if (!plan) return [];
    const grouped = new Map<string, Plan["sessions"]>();
    for (const session of plan.sessions) {
      if (!grouped.has(session.date)) grouped.set(session.date, []);
      grouped.get(session.date)!.push(session);
    }
    return [...grouped.entries()];
  }, [plan]);

  const totals = useMemo(() => {
    if (!plan) return { done: 0, missed: 0, planned: 0, sessions: 0 };
    return plan.sessions.reduce(
      (acc, session) => {
        acc.sessions += 1;
        acc[session.status] += 1;
        return acc;
      },
      { done: 0, missed: 0, planned: 0, sessions: 0 },
    );
  }, [plan]);

  async function run(action: () => Promise<Plan>) {
    setBusy(true);
    setError("");
    try {
      setPlan(await action());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setBusy(false);
    }
  }

  function updateSubject(id: string, patch: Partial<Subject>) {
    if (!plan) return;
    setPlan({
      ...plan,
      subjects: plan.subjects.map((subject) => (subject.id === id ? { ...subject, ...patch } : subject)),
    });
  }

  if (!plan) {
    return (
      <div className="page">
        <div className="loading-card">
          <p className="eyebrow">HACKAXIOS 2K27 prototype</p>
          <h1>StudyBuddy Planner</h1>
          <p>{error || "Loading planner…"}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <header className="top">
        <div className="brand">
          <div className="mark" aria-hidden="true">
            SB
          </div>
          <div>
            <p className="eyebrow">HACKAXIOS 2K27 prototype</p>
            <h1>StudyBuddy Planner</h1>
            <p className="lede">Revision schedule weighted toward weak topics, with buffer days before exams.</p>
          </div>
        </div>
        <div className="badges">
          <span className="badge">{plan.mode === "offline" ? "Rule-based offline mode" : "Live syllabus parse available"}</span>
          <span className="badge badge-soft">{plan.studentName}</span>
        </div>
      </header>

      {error ? <p className="error">{error}</p> : null}

      <section className="stats" aria-label="Plan summary">
        <article>
          <span>Sessions</span>
          <strong>{totals.sessions}</strong>
        </article>
        <article>
          <span>Done</span>
          <strong>{totals.done}</strong>
        </article>
        <article>
          <span>Missed</span>
          <strong>{totals.missed}</strong>
        </article>
        <article>
          <span>Planned</span>
          <strong>{totals.planned}</strong>
        </article>
      </section>

      <section className="panel controls">
        <div className="panel-head">
          <div>
            <h2>Plan settings</h2>
            <p className="muted">Update the student, hours, or start date, then generate a fresh schedule.</p>
          </div>
        </div>
        <div className="fields">
          <label>
            Student
            <input
              value={plan.studentName}
              onChange={(event) => setPlan({ ...plan, studentName: event.target.value })}
            />
          </label>
          <label>
            Daily hours
            <input
              type="number"
              min={0.5}
              step={0.5}
              value={plan.dailyHours}
              onChange={(event) => setPlan({ ...plan, dailyHours: Number(event.target.value) })}
            />
          </label>
          <label>
            Plan start
            <input
              type="date"
              value={plan.startDate}
              onChange={(event) => setPlan({ ...plan, startDate: event.target.value })}
            />
          </label>
        </div>
        <div className="actions">
          <button
            className="primary"
            disabled={busy}
            onClick={() =>
              run(async () => {
                await savePlan({
                  studentName: plan.studentName,
                  dailyHours: plan.dailyHours,
                  startDate: plan.startDate,
                  subjects: plan.subjects,
                });
                return generatePlan();
              })
            }
          >
            Save and generate schedule
          </button>
          <button disabled={busy} onClick={() => run(rebalancePlan)}>
            Rebalance missed sessions
          </button>
          <button className="ghost" disabled={busy} onClick={() => run(resetPlan)}>
            Reset demo plan
          </button>
          <a className="button" href="/api/export.csv">
            Export CSV
          </a>
          <a className="button" href="/api/export.pdf">
            Export PDF
          </a>
        </div>
      </section>

      <section className="grid">
        <div className="panel">
          <div className="panel-head">
            <div>
              <h2>Subjects and confidence</h2>
              <p className="muted">Lower confidence gives a topic more revision sessions.</p>
            </div>
          </div>
          {plan.subjects.map((subject, index) => (
            <article key={subject.id} className={`subject ${SUBJECT_TONES[index % SUBJECT_TONES.length]}`}>
              <div className="subject-head">
                <label>
                  Subject
                  <input
                    value={subject.name}
                    onChange={(event) => updateSubject(subject.id, { name: event.target.value })}
                  />
                </label>
                <label>
                  Exam date
                  <input
                    type="date"
                    value={subject.examDate}
                    onChange={(event) => updateSubject(subject.id, { examDate: event.target.value })}
                  />
                </label>
              </div>
              <ul>
                {subject.topics.map((topic) => (
                  <li key={topic.id}>
                    <div className="topic-copy">
                      <span>{topic.name}</span>
                      <small>
                        Confidence {topic.confidence} · {confidenceLabel(topic.confidence)}
                      </small>
                    </div>
                    <label className="confidence">
                      <span className="sr-only">Confidence {topic.confidence}</span>
                      <input
                        type="range"
                        min={1}
                        max={5}
                        value={topic.confidence}
                        onChange={(event) =>
                          updateSubject(subject.id, {
                            topics: subject.topics.map((item) =>
                              item.id === topic.id ? { ...item, confidence: Number(event.target.value) } : item,
                            ),
                          })
                        }
                      />
                    </label>
                  </li>
                ))}
              </ul>
            </article>
          ))}
          <button
            className="add-subject"
            disabled={busy}
            onClick={() =>
              setPlan({
                ...plan,
                subjects: [
                  ...plan.subjects,
                  {
                    id: `sub-${Date.now()}`,
                    name: "New subject",
                    examDate: plan.startDate,
                    topics: [{ id: `top-${Date.now()}`, name: "New topic", confidence: 3 }],
                  },
                ],
              })
            }
          >
            Add subject
          </button>
        </div>

        <div className="stack">
          <div className="panel">
            <div className="panel-head">
              <div>
                <h2>Syllabus to topics</h2>
                <p className="muted">Paste a syllabus. Offline mode splits lines, bullets, and commas. A live model is used only if a key is set.</p>
              </div>
            </div>
            <textarea rows={8} value={syllabus} onChange={(event) => setSyllabus(event.target.value)} />
            <div className="extract-row">
              <select value={targetSubject} onChange={(event) => setTargetSubject(event.target.value)}>
                {plan.subjects.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    Add topics to {subject.name}
                  </option>
                ))}
              </select>
              <button
                className="primary"
                disabled={busy || !syllabus.trim()}
                onClick={async () => {
                  setBusy(true);
                  setError("");
                  try {
                    const result = await extractSyllabus(syllabus);
                    setExtractNote(result.note || `Extracted with ${result.source}.`);
                    const subject = plan.subjects.find((item) => item.id === targetSubject);
                    if (!subject) return;
                    const existing = new Set(subject.topics.map((topic) => topic.name.toLowerCase()));
                    const added = result.topics
                      .filter((name) => !existing.has(name.toLowerCase()))
                      .map((name, index) => ({
                        id: `top-${Date.now()}-${index}`,
                        name,
                        confidence: 3,
                      }));
                    const subjects = plan.subjects.map((item) =>
                      item.id === subject.id ? { ...item, topics: [...item.topics, ...added] } : item,
                    );
                    setPlan(
                      await savePlan({
                        studentName: plan.studentName,
                        dailyHours: plan.dailyHours,
                        startDate: plan.startDate,
                        subjects,
                      }),
                    );
                  } catch (err) {
                    setError(err instanceof Error ? err.message : "Could not extract topics");
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                Extract topics
              </button>
            </div>
            {extractNote ? <p className="note">{extractNote}</p> : null}
          </div>

          <div className="panel">
            <div className="panel-head">
              <div>
                <h2>Progress</h2>
                <p className="muted">Completion, missed sessions, and weak topics for each exam.</p>
              </div>
            </div>
            <div className="progress-list">
              {plan.progress.map((item, index) => (
                <div key={item.id} className={`progress-card ${SUBJECT_TONES[index % SUBJECT_TONES.length]}`}>
                  <div className="progress-top">
                    <strong>{item.name}</strong>
                    <span className="percent">{item.percent}%</span>
                  </div>
                  <span className="muted">Exam {item.examDate}</span>
                  <div className="bar">
                    <i style={{ width: `${item.percent}%` }} />
                  </div>
                  <small>
                    {item.done} done · {item.missed} missed · {item.planned} planned
                    {item.weakTopics.length ? ` · weak: ${item.weakTopics.join(", ")}` : ""}
                  </small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="panel schedule">
        <div className="panel-head">
          <div>
            <h2>Day-by-day schedule</h2>
            <p className="muted">Mark a session done or missed. Missed work is placed on a later day.</p>
          </div>
        </div>
        {days.length === 0 ? <p className="empty">Generate a schedule to see sessions.</p> : null}
        <div className="days">
          {days.map(([date, sessions]) => {
            const day = formatDay(date);
            return (
              <article key={date} className="day">
                <header>
                  <span className="weekday">{day.weekday}</span>
                  <h3>{day.label}</h3>
                  <time dateTime={date}>{date}</time>
                </header>
                {sessions.map((session) => (
                  <div key={session.id} className={`session ${session.status} ${session.kind}`}>
                    <div>
                      <strong>{session.title}</strong>
                      <span>
                        {session.minutes} min · {session.kind} · {session.status}
                      </span>
                    </div>
                    <div className="session-actions">
                      <button
                        className="ok"
                        disabled={busy}
                        onClick={() => run(() => setSessionStatus(session.id, "done"))}
                      >
                        Done
                      </button>
                      <button
                        className="bad"
                        disabled={busy || session.status === "missed"}
                        onClick={() => run(() => setSessionStatus(session.id, "missed"))}
                      >
                        Missed
                      </button>
                    </div>
                  </div>
                ))}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
