import express from "express";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { planToCsv, planToPdf } from "./export.js";
import { extractTopicsWithLlm, liveProvider } from "./llm.js";
import { extractTopicsRuleBased, generatePlan, progressBySubject, rebalance } from "./planner.js";
import { loadStore, resetStore, saveStore } from "./store.js";

const root = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(root, "..");
const distDir = path.join(projectRoot, "dist");
const port = Number(process.env.PORT || 3003);
const dev = process.argv.includes("--dev");

const app = express();
app.use(express.json({ limit: "1mb" }));

function payload(store) {
  return {
    ...store,
    progress: progressBySubject(store),
    mode: liveProvider() ? "live-optional" : "offline",
  };
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, app: "studybuddy-planner", mode: liveProvider() ? "live-optional" : "offline" });
});

app.get("/api/plan", (_req, res) => {
  res.json(payload(loadStore()));
});

app.put("/api/plan", (req, res) => {
  const store = loadStore();
  const body = req.body ?? {};
  if (typeof body.studentName === "string") store.studentName = body.studentName.trim() || store.studentName;
  if (body.dailyHours != null) store.dailyHours = Math.max(0.5, Number(body.dailyHours) || store.dailyHours);
  if (typeof body.startDate === "string" && body.startDate) store.startDate = body.startDate;
  if (Array.isArray(body.subjects)) store.subjects = body.subjects;
  saveStore(store);
  res.json(payload(store));
});

app.post("/api/plan/generate", (_req, res) => {
  const store = loadStore();
  store.sessions = generatePlan(store);
  saveStore(store);
  res.json(payload(store));
});

app.post("/api/sessions/:id/status", (req, res) => {
  const status = req.body?.status;
  if (!["planned", "done", "missed"].includes(status)) {
    res.status(400).json({ error: "Status must be planned, done, or missed." });
    return;
  }
  const store = loadStore();
  const session = store.sessions.find((item) => item.id === req.params.id);
  if (!session) {
    res.status(404).json({ error: "Session not found." });
    return;
  }
  session.status = status;
  if (status === "missed") {
    store.sessions = rebalance(store);
  }
  saveStore(store);
  res.json(payload(store));
});

app.post("/api/plan/rebalance", (_req, res) => {
  const store = loadStore();
  store.sessions = rebalance(store);
  saveStore(store);
  res.json(payload(store));
});

app.post("/api/syllabus/extract", async (req, res) => {
  const syllabus = String(req.body?.syllabus || "").trim();
  if (!syllabus) {
    res.status(400).json({ error: "Paste syllabus text first." });
    return;
  }
  if (liveProvider()) {
    try {
      const topics = await extractTopicsWithLlm(syllabus);
      res.json({ topics, source: "live-llm" });
      return;
    } catch (error) {
      res.json({
        topics: extractTopicsRuleBased(syllabus),
        source: "rule-based",
        note: `Live model unavailable (${error.message}). Used rule-based splitting.`,
      });
      return;
    }
  }
  res.json({ topics: extractTopicsRuleBased(syllabus), source: "rule-based" });
});

app.get("/api/export.csv", (_req, res) => {
  const csv = planToCsv(loadStore());
  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", "attachment; filename=studybuddy-plan.csv");
  res.send(csv);
});

app.get("/api/export.pdf", async (_req, res) => {
  const pdf = await planToPdf(loadStore());
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", "attachment; filename=studybuddy-plan.pdf");
  res.send(pdf);
});

app.post("/api/reset", (_req, res) => {
  res.json(payload(resetStore()));
});

if (dev) {
  const vite = spawn("npx", ["vite", "--host", "127.0.0.1", "--port", "5175"], {
    cwd: projectRoot,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  vite.on("exit", (code) => {
    if (code) process.exit(code);
  });
} else {
  if (!fs.existsSync(path.join(distDir, "index.html"))) {
    console.error("Frontend build missing. Run npm run build, then npm start.");
    process.exit(1);
  }
  app.use(express.static(distDir));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(distDir, "index.html"));
  });
}

app.listen(port, "127.0.0.1", () => {
  loadStore();
  console.log(`StudyBuddy Planner on http://127.0.0.1:${port}`);
  if (dev) console.log("Open the Vite app at http://127.0.0.1:5175");
  console.log(liveProvider() ? `Live model: ${liveProvider()}` : "Rule-based syllabus split (no API key).");
});
