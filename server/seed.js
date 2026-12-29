import { resetStore } from "./store.js";

const store = resetStore();
console.log(
  `Seeded StudyBuddy for ${store.studentName} with ${store.subjects.length} subjects and ${store.sessions.length} sessions.`,
);
