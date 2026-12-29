import PDFDocument from "pdfkit";

export function planToCsv(store) {
  const header = ["date", "subject", "topic", "kind", "minutes", "status"];
  const rows = store.sessions.map((session) =>
    [session.date, session.subjectName, session.topicName, session.kind, session.minutes, session.status]
      .map(csvCell)
      .join(","),
  );
  return [header.join(","), ...rows].join("\n");
}

export function planToPdf(store) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 48, size: "A4" });
    const chunks = [];
    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    doc.fontSize(20).text("StudyBuddy Planner");
    doc.moveDown(0.3);
    doc.fontSize(11).fillColor("#333").text(`Student: ${store.studentName}`);
    doc.text(`Daily hours: ${store.dailyHours}`);
    doc.text(`Plan start: ${store.startDate}`);
    doc.moveDown();

    let currentDate = "";
    for (const session of store.sessions) {
      if (session.date !== currentDate) {
        currentDate = session.date;
        doc.moveDown(0.4);
        doc.fontSize(13).fillColor("#1e3a8a").text(currentDate);
      }
      doc
        .fontSize(10)
        .fillColor("#111")
        .text(
          `${session.status.toUpperCase()} · ${session.minutes} min · ${session.title}${session.kind === "buffer" ? " (buffer)" : ""}`,
        );
    }

    doc.end();
  });
}

function csvCell(value) {
  const text = String(value ?? "");
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}
