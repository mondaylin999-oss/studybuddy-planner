export type Topic = {
  id: string;
  name: string;
  confidence: number;
};

export type Subject = {
  id: string;
  name: string;
  examDate: string;
  topics: Topic[];
};

export type Session = {
  id: string;
  date: string;
  subjectId: string;
  topicId: string | null;
  subjectName: string;
  topicName: string;
  confidence: number;
  kind: "study" | "buffer";
  title: string;
  minutes: number;
  status: "planned" | "done" | "missed";
};

export type SubjectProgress = {
  id: string;
  name: string;
  examDate: string;
  total: number;
  done: number;
  missed: number;
  planned: number;
  percent: number;
  weakTopics: string[];
};

export type Plan = {
  studentName: string;
  dailyHours: number;
  startDate: string;
  subjects: Subject[];
  sessions: Session[];
  sampleSyllabus: string;
  progress: SubjectProgress[];
  mode: string;
};
