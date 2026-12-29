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
        <p>{error || "Loading planner…"}</p>
      </div>
    );
  }

  return (
    <div className="page">
      <header className="top">
        <div>
          <p className="eyebrow">HACKAXIOS 2K27 prototype</p>
          <h1>StudyBuddy Planner</h1>
          <p className="muted">Revision schedule weighted toward weak topics, with buffer days before exams.</p>
        </div>
        <span className="badge">{plan.mode === "offline" ? "Rule-based offline mode" : "Live syllabus parse available"}</span>
      </header>

      {error ? <p className="error">{error}</p> : null}

      <section className="panel">
        <div className="row">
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
        <div className="row">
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
          <button disabled={busy} onClick={() => run(resetPlan)}>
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
          <h2>Subjects and confidence</h2>
          {plan.subjects.map((subject) => (
            <article key={subject.id} className="subject">
              <div className="row">
                <input
                  value={subject.name}
                  onChange={(event) => updateSubject(subject.id, { name: event.target.value })}
                />
                <input
                  type="date"
                  value={subject.examDate}
                  onChange={(event) => updateSubject(subject.id, { examDate: event.target.value })}
                />
              </div>
              <ul>
                {subject.topics.map((topic) => (
                  <li key={topic.id}>
                    <span>{topic.name}</span>
                    <label>
                      Confidence {topic.confidence}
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

        <div className="panel">
          <h2>Syllabus to topics</h2>
          <p className="muted">Paste a syllabus. Offline mode splits lines, bullets, and commas. A live model is used only if a key is set.</p>
          <textarea rows={7} value={syllabus} onChange={(event) => setSyllabus(event.target.value)} />
          <div className="row">
            <select value={targetSubject} onChange={(event) => setTargetSubject(event.target.value)}>
              {plan.subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  Add topics to {subject.name}
                </option>
              ))}
            </select>
            <button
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

          <h2>Progress</h2>
          <div className="progress-list">
            {plan.progress.map((item) => (
              <div key={item.id} className="progress-card">
                <strong>{item.name}</strong>
                <span>
                  Exam {item.examDate} · {item.percent}% done
                </span>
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
      </section>

      <section className="panel">
        <h2>Day-by-day schedule</h2>
        {days.length === 0 ? <p>Generate a schedule to see sessions.</p> : null}
        <div className="days">
          {days.map(([date, sessions]) => (
            <article key={date} className="day">
              <h3>{date}</h3>
              {sessions.map((session) => (
                <div key={session.id} className={`session ${session.status}`}>
                  <div>
                    <strong>{session.title}</strong>
                    <span>
                      {session.minutes} min · {session.kind} · {session.status}
                    </span>
                  </div>
                  <div className="row tight">
                    <button disabled={busy} onClick={() => run(() => setSessionStatus(session.id, "done"))}>
                      Done
                    </button>
                    <button
                      disabled={busy || session.status === "missed"}
                      onClick={() => run(() => setSessionStatus(session.id, "missed"))}
                    >
                      Missed
                    </button>
                  </div>
                </div>
              ))}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
