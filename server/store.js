import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { generatePlan, rebalance } from "./planner.js";

const root = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(root, "..", "data");
const storePath = path.join(dataDir, "store.json");
const seedPath = path.join(dataDir, "seed.json");

export function readSeed() {
  return JSON.parse(fs.readFileSync(seedPath, "utf8"));
}

export function materializeSeed() {
  const seed = readSeed();
  const store = {
    studentName: seed.studentName,
    dailyHours: seed.dailyHours,
    startDate: seed.startDate,
    subjects: seed.subjects,
    sessions: [],
    sampleSyllabus: seed.sampleSyllabus,
  };
  store.sessions = generatePlan(store);
  // Mark a few early sessions done or missed so the dashboard and rebalance demo have history.
  if (store.sessions[0]) store.sessions[0].status = "done";
  if (store.sessions[1]) store.sessions[1].status = "done";
  if (store.sessions[2]) store.sessions[2].status = "missed";
  store.sessions = rebalance(store);
  return store;
}

export function loadStore() {
  fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(storePath)) {
    const store = materializeSeed();
    fs.writeFileSync(storePath, JSON.stringify(store, null, 2));
  }
  return JSON.parse(fs.readFileSync(storePath, "utf8"));
}

export function saveStore(store) {
  fs.mkdirSync(dataDir, { recursive: true });
  const tmp = `${storePath}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(store, null, 2));
  fs.renameSync(tmp, storePath);
}

export function resetStore() {
  const store = materializeSeed();
  saveStore(store);
  return store;
}
