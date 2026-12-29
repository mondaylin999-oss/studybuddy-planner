const SESSION_MINUTES = 50;

export function extractTopicsRuleBased(syllabus) {
  const lines = String(syllabus)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const topics = [];
  for (const line of lines) {
    const cleaned = line
      .replace(/^[-*•\d.)\]]+\s*/, "")
      .replace(/^(unit|chapter|topic|module)\s*\d*\s*[:.\-]\s*/i, "")
      .trim();
    if (!cleaned) continue;
    if (cleaned.includes(",") && cleaned.length < 140 && !cleaned.includes(":")) {
      for (const part of cleaned.split(",")) {
        const item = part.trim();
        if (item) topics.push(item);
      }
    } else {
      topics.push(cleaned);
    }
  }
  return unique(topics).slice(0, 40);
}

export function generatePlan(store) {
  const start = parseDate(store.startDate);
  const dailyMinutes = Math.max(30, Math.round(Number(store.dailyHours) * 60));
  const sessions = [];
  const subjects = store.subjects.filter((subject) => subject.examDate && subject.topics.length);

  for (const subject of subjects) {
    const exam = parseDate(subject.examDate);
    const studyDays = datesBetween(start, addDays(exam, -1));
    if (!studyDays.length) continue;

    const bufferDay = formatDate(addDays(exam, -1));
    const weighted = [];
    for (const topic of subject.topics) {
      const repeats = topic.confidence <= 2 ? 3 : topic.confidence === 3 ? 2 : 1;
      for (let i = 0; i < repeats; i += 1) {
        weighted.push({
          subjectId: subject.id,
          topicId: topic.id,
          subjectName: subject.name,
          topicName: topic.name,
          confidence: topic.confidence,
          kind: "study",
          title: `${subject.name}: ${topic.name}`,
        });
      }
    }
    weighted.sort((a, b) => a.confidence - b.confidence || a.topicName.localeCompare(b.topicName));

    const usableDays = studyDays.filter((day) => formatDate(day) !== bufferDay);
    const days = usableDays.length ? usableDays : studyDays;
    weighted.forEach((item, index) => {
      const day = days[index % days.length];
      sessions.push({
        ...item,
        date: formatDate(day),
        minutes: SESSION_MINUTES,
      });
    });

    if (studyDays.some((day) => formatDate(day) === bufferDay)) {
      sessions.push({
        subjectId: subject.id,
        topicId: null,
        subjectName: subject.name,
        topicName: "Exam buffer review",
        confidence: 1,
        kind: "buffer",
        title: `${subject.name}: buffer review before exam`,
        date: bufferDay,
        minutes: Math.min(SESSION_MINUTES, dailyMinutes),
      });
    }
  }

  const packed = packSessions(sessions, dailyMinutes, store.startDate);
  return packed.map((session, index) => ({
    id: `ses-${index + 1}`,
    ...session,
    status: "planned",
  }));
}

export function rebalance(store) {
  const dailyMinutes = Math.max(30, Math.round(Number(store.dailyHours) * 60));
  const history = store.sessions.filter((session) => session.status === "done" || session.status === "missed");
  const pending = store.sessions
    .filter((session) => session.status === "planned")
    .map((session) => ({
      ...session,
      date: session.date < store.startDate ? store.startDate : session.date,
    }));

  const replacements = [];
  for (const missed of history.filter((session) => session.status === "missed")) {
    const alreadyCovered = [...pending, ...replacements, ...history].some(
      (session) =>
        session.id !== missed.id &&
        session.subjectId === missed.subjectId &&
        session.topicName === missed.topicName &&
        session.status !== "missed" &&
        session.date >= missed.date,
    );
    if (alreadyCovered) continue;
    replacements.push({
      ...missed,
      id: `ses-re-${missed.id}-${replacements.length + 1}`,
      status: "planned",
      date: formatDate(addDays(parseDate(missed.date), 1)),
      title: missed.title,
    });
  }

  const occupied = new Map();
  for (const session of history) {
    if (session.status === "done") {
      occupied.set(session.date, (occupied.get(session.date) ?? 0) + session.minutes);
    }
  }

  const examBySubject = new Map(store.subjects.map((subject) => [subject.id, subject.examDate]));
  const rebuilt = [...history];
  const moving = [...pending, ...replacements].sort(
    (a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title),
  );
  for (const session of moving) {
    const exam = examBySubject.get(session.subjectId);
    let date = session.date < store.startDate ? store.startDate : session.date;
    let guard = 0;
    while (guard < 60) {
      const used = occupied.get(date) ?? 0;
      const beforeExam = !exam || date < exam;
      if (beforeExam && used + session.minutes <= dailyMinutes) break;
      date = formatDate(addDays(parseDate(date), 1));
      guard += 1;
    }
    occupied.set(date, (occupied.get(date) ?? 0) + session.minutes);
    rebuilt.push({ ...session, date, status: "planned" });
  }

  rebuilt.sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title));
  return rebuilt;
}

export function progressBySubject(store) {
  return store.subjects.map((subject) => {
    const sessions = store.sessions.filter((session) => session.subjectId === subject.id);
    const done = sessions.filter((session) => session.status === "done").length;
    const missed = sessions.filter((session) => session.status === "missed").length;
    const planned = sessions.filter((session) => session.status === "planned").length;
    const weak = subject.topics.filter((topic) => topic.confidence <= 2).map((topic) => topic.name);
    return {
      id: subject.id,
      name: subject.name,
      examDate: subject.examDate,
      total: sessions.length,
      done,
      missed,
      planned,
      percent: sessions.length ? Math.round((done / sessions.length) * 100) : 0,
      weakTopics: weak,
    };
  });
}

function packSessions(sessions, dailyMinutes, startDate) {
  const byDate = new Map();
  for (const session of sessions) {
    if (!byDate.has(session.date)) byDate.set(session.date, []);
    byDate.get(session.date).push(session);
  }
  const dates = [...byDate.keys()].sort();
  const packed = [];
  const overflow = [];
  for (const date of dates) {
    let used = 0;
    const daySessions = byDate.get(date).sort((a, b) => {
      if (a.kind === "buffer") return -1;
      if (b.kind === "buffer") return 1;
      return a.confidence - b.confidence;
    });
    for (const session of daySessions) {
      if (used + session.minutes <= dailyMinutes) {
        packed.push(session);
        used += session.minutes;
      } else {
        overflow.push(session);
      }
    }
  }
  for (const session of overflow) {
    let date = session.date < startDate ? startDate : session.date;
    let placed = false;
    for (let i = 0; i < 40; i += 1) {
      const used = packed.filter((item) => item.date === date).reduce((sum, item) => sum + item.minutes, 0);
      if (used + session.minutes <= dailyMinutes) {
        packed.push({ ...session, date });
        placed = true;
        break;
      }
      date = formatDate(addDays(parseDate(date), 1));
    }
    if (!placed) packed.push(session);
  }
  packed.sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title));
  return packed;
}

function unique(items) {
  const seen = new Set();
  const out = [];
  for (const item of items) {
    const key = item.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

export function parseDate(value) {
  const [year, month, day] = String(value).split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function datesBetween(start, end) {
  const dates = [];
  let cursor = new Date(start);
  while (cursor <= end) {
    dates.push(new Date(cursor));
    cursor = addDays(cursor, 1);
  }
  return dates;
}
