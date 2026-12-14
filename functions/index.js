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

    await transporter.sendMail({
      from: `"CodeCraft Registrations" <${alertFrom.value()}>`,
      to: alertTo.value(),
      replyTo: data.email || undefined,
      subject: `New registration: ${oneLine(data.studentName)} — ${oneLine(data.classId)}`,
      text,
      html,
    });

    logger.info("Registration alert sent", { regId });
  }
);
