import crypto from "crypto";
import nodemailer from "nodemailer";
import { BUSINESS } from "./businessInfo";

export function isSmtpConfigured() {
  const user = process.env.SMTP_USER || process.env.EMAIL_USER;
  const pass = process.env.SMTP_PASS || process.env.EMAIL_PASS;
  return Boolean(user && pass);
}

function createTransporter() {
  const user = process.env.SMTP_USER || process.env.EMAIL_USER;
  const pass = process.env.SMTP_PASS || process.env.EMAIL_PASS;
  const host = process.env.SMTP_HOST;

  if (host) {
    const port = Number(process.env.SMTP_PORT || 587);
    const secure =
      process.env.SMTP_SECURE === "true" || port === 465;
    return nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
      disableFileAccess: true,
      disableUrlAccess: true,
    });
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
    disableFileAccess: true,
    disableUrlAccess: true,
  });
}

function stripHeaderNewlines(value) {
  return String(value ?? "")
    .replace(/[\r\n]+/g, " ")
    .trim();
}

export function generateReferenceId(prefix = "ALB") {
  const random = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `${prefix}-${random}`;
}

export async function sendBusinessEmail({
  subject,
  replyTo,
  html,
  attachments = [],
  referencePrefix = "ALB",
}) {
  const referenceId = generateReferenceId(referencePrefix);
  const toAddress = process.env.CONTACT_TO_EMAIL || BUSINESS.email;
  const fromUser = process.env.SMTP_USER || process.env.EMAIL_USER;
  const safeSubject = stripHeaderNewlines(subject);
  const safeReplyTo = replyTo ? stripHeaderNewlines(replyTo) : undefined;

  if (!isSmtpConfigured()) {
    console.info(
      `[Albazar Mailer] SMTP credentials not configured; lead ${referenceId} validated and accepted (attachments: ${attachments.length}).`
    );
    return {
      delivered: false,
      deliveryMode: "pending_smtp_config",
      referenceId,
    };
  }

  const transporter = createTransporter();
  await transporter.sendMail({
    from: `"${BUSINESS.name}" <${fromUser}>`,
    to: toAddress,
    replyTo: safeReplyTo,
    subject: `[${referenceId}] ${safeSubject}`,
    html,
    attachments: attachments.map((file) => ({
      filename: file.filename,
      content: file.content,
      contentType: file.contentType,
    })),
  });

  return {
    delivered: true,
    deliveryMode: "smtp",
    referenceId,
  };
}
