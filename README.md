# StudyBuddy Planner

AI-ready study-plan and revision scheduler for students preparing for several exams.

The student enters subjects, exam dates, topics, and confidence for each topic, plus daily available hours. The planner builds a day-by-day revision schedule that gives weak topics more sessions and keeps a buffer review on the day before each exam. Sessions can be marked done or missed. Missed sessions are rebalanced onto later days. Pasted syllabus text can be turned into a topic list. Progress is shown per subject. The plan can be exported as CSV or PDF.

The app runs locally. Syllabus extraction works offline with rule-based splitting. A live model is optional.

## HACKAXIOS 2K27 note

Problem statements for HACKAXIOS 2K27 are revealed on **31 January 2027**. This prototype is a study planner that can be adapted after that date. It is not a claim that the official problem is already known.

## How to adapt after 31 January 2027

Keep the working core: local data, schedule generation, session status, rebalance, progress, and export. Change the labels and seed data to match the released statement.

1. Read the official problem statement and write down the user, the inputs, and the one workflow a judge must try.
2. If the statement is still about planning, keep this app and rename subjects, exams, and sessions to the new domain. Example: subjects become projects, exam dates become deadlines, topics become tasks.
3. If the statement needs a different product, reuse these files:
   - `server/planner.js` for weighted scheduling and rebalance
   - `server/export.js` for CSV and PDF
   - `server/llm.js` for optional Groq or Gemini calls with an offline fallback
   - `data/seed.json` for the demo story
4. Update the title, README, and seed data first, then regenerate the schedule.
5. Keep the demo runnable without a paid key. If you add a model call, leave the rule-based path in place.
6. Record the chosen problem statement in this README before submission. HACKAXIOS asks for a GitHub repository and a demo video.

Suggested mapping if the released statement is close to revision planning:

- User stays a student
- Subjects, exam dates, weak topics, and daily hours stay the inputs
- Add only the fields the statement requires, such as a class name or a target score

## Requirements

- Node.js 20 or newer
- npm

No database server and no API key are required.

## Run

```bash
cd studybuddy-planner
npm install
npm run build
npm start
```

Open http://127.0.0.1:3003

The first start loads `data/seed.json` and builds a demo schedule for student **Aye Chan**. The seed has Physics, Chemistry, and Mathematics, with weak topics such as electromagnetic induction, organic reaction basics, and trigonometric identities. A few sessions are already marked done or missed.

Restore the demo plan:

```bash
npm run seed
```

Development mode:

```bash
npm install
npm run dev
```

Open http://127.0.0.1:5175

## Demo workflow

1. Open the app. The seeded schedule should already be visible.
2. Change a weak topic's confidence or daily hours, then click **Save and generate schedule**.
3. Mark one planned session **Done** and another **Missed**. The missed session stays marked missed, and a replacement session is placed on a later day.
4. Paste the sample syllabus, or keep the prefilled text, and click **Extract topics**. New topics are added to the selected subject.
5. Check the progress cards.
6. Export CSV and PDF.

## Optional live model

```bash
export GROQ_API_KEY=your_key_here
# or
export GEMINI_API_KEY=your_key_here
```

If the live call fails, extraction falls back to rule-based splitting. Do not put a real key in this repository or zip.

## What is included

- `src/` React + TypeScript planner UI
- `server/` Express API, scheduler, CSV/PDF export, optional model proxy
- `data/seed.json` seeded subjects, exams, and sample syllabus

## Limitations

- One local student plan, stored in `data/store.json`.
- Sessions are 50 minutes, packed into the daily hour budget.
- Buffer review is placed on the day before each exam when that day is on or after the plan start.
- Offline syllabus extraction follows line breaks, bullets, numbering, and short comma lists. It does not understand every syllabus layout.

## GitHub Pages demo

The docs/ folder is a static copy of this app for GitHub Pages. It runs entirely in the browser. There is no Node or Python server on Pages.

The original server behavior is included in docs/static-api.js, with the seeded demo data. Requests the app would send to /api are handled in the page. Changes that the original app saved on the server are stored in this browser's localStorage, so they stay after a reload on the same browser and are not shared with anyone else. Asset paths are relative, so the demo works from https://mondaylin999-oss.github.io/studybuddy-planner/docs/.

To publish it, set GitHub Pages to deploy from the main branch and the /docs folder. After a UI change, run `npm run build:pages` to refresh the static files in `docs/` while keeping `docs/static-api.js` and `docs/.nojekyll`. To try it locally, serve this repository folder with any static file server and open /docs/. Opening docs/index.html directly from disk may not load the scripts.

The source app at the repository root is unchanged and still runs with its own local server, as described above.
