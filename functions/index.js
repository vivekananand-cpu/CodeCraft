import { onDocumentCreated } from "firebase-functions/v2/firestore";
import { defineSecret, defineString } from "firebase-functions/params";
import { logger } from "firebase-functions";
import nodemailer from "nodemailer";

// Gmail App Password (not your normal password). Set it with:
//   firebase functions:secrets:set GMAIL_APP_PASSWORD
const gmailAppPassword = defineSecret("GMAIL_APP_PASSWORD");

// Gmail account that sends the alert, and where alerts are delivered.
// Defaults live in functions/.env; change them there.
const alertFrom = defineString("ALERT_FROM_EMAIL");
const alertTo = defineString("ALERT_TO_EMAIL");

const escapeHtml = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Strip line breaks so user input can't inject extra mail headers into the subject.
const oneLine = (value, max = 80) => String(value ?? "").replace(/[\r\n]+/g, " ").slice(0, max);

const WHATSAPP_NUMBER = "918788637472";

// Confirmation sent to the student right after they book a demo.
function studentConfirmation(data, regId) {
  const firstName = String(data.studentName ?? "").trim().split(/\s+/)[0] || "there";
  const course = data.classId || "your chosen course";
  const format = data.preferedFormat || "Open to either";
  const waText = encodeURIComponent(`Hi Vivek! I just booked a free demo for ${course}. My reference ID is ${regId}.`);
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

  const steps = [
    "I'll personally reach out within 24 hours on WhatsApp or email to pick a time that suits you.",
    "We'll meet online for a relaxed 30-minute live session — a mini coding lesson in your chosen track.",
    "You'll leave with a personalised learning roadmap. No payment, no pressure, zero obligation.",
  ];

  const tips = [
    "A laptop with a stable internet connection",
    "Any questions about your goals, career plans or where you're stuck",
    "Curiosity — no prior experience needed!",
  ];

  const font = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

  const html = `
  <div style="background:#f4f6fb;padding:24px 12px;${font}">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e5e8f0">
      <div style="background:linear-gradient(135deg,#4f46e5,#06b6d4);padding:28px 28px 24px;color:#ffffff">
        <div style="font-size:14px;letter-spacing:1px;opacity:.9">CODECRAFT · BY VIVEK</div>
        <h1 style="margin:8px 0 0;font-size:24px;line-height:1.3">Your free demo class is booked! 🎉</h1>
      </div>
      <div style="padding:28px;color:#1f2937;font-size:15px;line-height:1.6">
        <p style="margin:0 0 16px">Hi ${escapeHtml(firstName)},</p>
        <p style="margin:0 0 16px">
          Thank you for signing up for a free demo class with CodeCraft! I'm really glad you're taking this step —
          learning to code is one of the best investments you can make in yourself, and I'm excited to help you get started.
        </p>

        <table style="width:100%;border-collapse:collapse;background:#f8fafc;border-radius:10px;margin:0 0 20px">
          <tr><td style="padding:10px 14px;color:#6b7280;width:40%">Course</td><td style="padding:10px 14px;font-weight:600">${escapeHtml(course)}</td></tr>
          <tr><td style="padding:10px 14px;color:#6b7280">Format</td><td style="padding:10px 14px;font-weight:600">${escapeHtml(format)}</td></tr>
          <tr><td style="padding:10px 14px;color:#6b7280">Duration</td><td style="padding:10px 14px;font-weight:600">30 minutes · Live online · Free</td></tr>
          <tr><td style="padding:10px 14px;color:#6b7280">Reference ID</td><td style="padding:10px 14px;font-family:monospace">${escapeHtml(regId)}</td></tr>
        </table>

        <h3 style="margin:0 0 8px;font-size:16px">What happens next</h3>
        <ol style="margin:0 0 20px;padding-left:20px">
          ${steps.map((s) => `<li style="margin-bottom:6px">${s}</li>`).join("")}
        </ol>

        <h3 style="margin:0 0 8px;font-size:16px">What to bring</h3>
        <ul style="margin:0 0 24px;padding-left:20px">
          ${tips.map((t) => `<li style="margin-bottom:4px">${t}</li>`).join("")}
        </ul>

        <p style="margin:0 0 24px;text-align:center">
          <a href="${waLink}" style="display:inline-block;background:#25d366;color:#ffffff;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:8px">
            Say hi on WhatsApp
          </a>
        </p>

        <p style="margin:0 0 16px">
          Have a question before then, or need to change something? Just reply to this email — it comes straight to me.
        </p>
        <p style="margin:0">
          See you soon, and happy coding! 🚀<br/>
          <strong>Vivek</strong><br/>
          <span style="color:#6b7280">Software Engineer &amp; Coding Mentor, CodeCraft</span>
        </p>
      </div>
      <div style="padding:16px 28px;background:#f8fafc;color:#9ca3af;font-size:12px;text-align:center">
        You're receiving this because you booked a free demo class on CodeCraft.
      </div>
    </div>
  </div>`;

  const text = [
    `Hi ${firstName},`,
    "",
    "Thank you for signing up for a free demo class with CodeCraft! I'm really glad you're taking this step, and I'm excited to help you get started.",
    "",
    `Course: ${course}`,
    `Format: ${format}`,
    "Duration: 30 minutes · Live online · Free",
    `Reference ID: ${regId}`,
    "",
    "What happens next:",
    ...steps.map((s, i) => `${i + 1}. ${s}`),
    "",
    "What to bring:",
    ...tips.map((t) => `- ${t}`),
    "",
    `Say hi on WhatsApp: ${waLink}`,
    "",
    "Have a question or need to change something? Just reply to this email — it comes straight to me.",
    "",
    "See you soon, and happy coding!",
    "Vivek",
    "Software Engineer & Coding Mentor, CodeCraft",
  ].join("\n");

  return { html, text };
}

export const notifyNewRegistration = onDocumentCreated(
  { document: "registrations/{regId}", secrets: [gmailAppPassword], region: "us-central1" },
  async (event) => {
    const data = event.data?.data();
    if (!data) return;

    const regId = event.params.regId;
    const phoneDigits = String(data.phone ?? "").replace(/\D/g, "");
    const rows = [
      ["Name", data.studentName],
      ["Email", data.email],
      ["Phone", data.phone],
      ["Course", data.classId],
      ["Format", data.preferedFormat],
      ["Goal", data.goal || "—"],
      ["Reference ID", regId],
    ];

    const html = `
      <h2 style="font-family:sans-serif">New demo class registration</h2>
      <table style="font-family:sans-serif;border-collapse:collapse">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:6px 12px;font-weight:600;vertical-align:top">${k}</td><td style="padding:6px 12px">${escapeHtml(v)}</td></tr>`
          )
          .join("")}
      </table>
      ${
        phoneDigits
          ? `<p style="font-family:sans-serif"><a href="https://wa.me/${phoneDigits}">Reply on WhatsApp</a></p>`
          : ""
      }`;

    const text = rows.map(([k, v]) => `${k}: ${v ?? ""}`).join("\n");

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: alertFrom.value(), pass: gmailAppPassword.value() },
    });

    const alert = transporter.sendMail({
      from: `"CodeCraft Registrations" <${alertFrom.value()}>`,
      to: alertTo.value(),
      replyTo: data.email || undefined,
      subject: `New registration: ${oneLine(data.studentName)} — ${oneLine(data.classId)}`,
      text,
      html,
    });

    const studentEmail = oneLine(data.email, 254).trim();
    const confirmation = studentEmail
      ? transporter.sendMail({
          from: `"Vivek from CodeCraft" <${alertFrom.value()}>`,
          to: studentEmail,
          replyTo: alertTo.value(),
          subject: `You're in! Your free CodeCraft demo class (${oneLine(data.classId, 60)})`,
          ...studentConfirmation(data, regId),
        })
      : Promise.resolve();

    // Send both independently so one failure doesn't block the other.
    const [alertResult, confirmResult] = await Promise.allSettled([alert, confirmation]);
    if (alertResult.status === "rejected") logger.error("Registration alert failed", { regId, error: alertResult.reason });
    else logger.info("Registration alert sent", { regId });
    if (confirmResult.status === "rejected") logger.error("Student confirmation failed", { regId, error: confirmResult.reason });
    else if (studentEmail) logger.info("Student confirmation sent", { regId });
  }
);
