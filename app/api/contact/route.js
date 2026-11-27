// app/api/contact/route.js
import nodemailer from "nodemailer";

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const esc = (v) =>
    String(v ?? "")
      .slice(0, 5000)
      .replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const name = esc(body.name);
  const email = String(body.email ?? "").trim();
  const message = esc(body.message).replace(/\n/g, "<br/>");

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return new Response(JSON.stringify({ success: false }), { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail", // or use your own SMTP server
    auth: {
      user: (process.env.SMTP_USER || process.env.EMAIL_USER), // your SMTP user
      pass: (process.env.SMTP_PASS || process.env.EMAIL_PASS), // your SMTP password
    },
  });

  await transporter.sendMail({
    from: `"Albazar Auto Contact" <${(process.env.SMTP_USER || process.env.EMAIL_USER)}>`,
    to: "info@albazarauto.nl",
    replyTo: email, // ✅ So you can hit "Reply" in your inbox
    subject: "Nieuw contactbericht via AlbazarAuto.nl",
    html: `
    <p><strong>Naam:</strong> ${name}</p>
    <p><strong>Email:</strong> ${esc(email)}</p>
    <p><strong>Bericht:</strong><br/>${message}</p>
  `,
  });

  return new Response(JSON.stringify({ success: true }));
}
