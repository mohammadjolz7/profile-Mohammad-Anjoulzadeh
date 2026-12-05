import nodemailer from "nodemailer";
import type { StoredMessage } from "./store";

/** Sends the message to your inbox and/or Telegram. Both are optional; failures never lose the message. */
export async function notifyNewMessage(m: StoredMessage): Promise<{ email: boolean; telegram: boolean }> {
  const [email, telegram] = await Promise.all([sendEmail(m), sendTelegram(m)]);
  return { email, telegram };
}

async function sendEmail(m: StoredMessage): Promise<boolean> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_TO, MAIL_FROM } = process.env;
  if (!SMTP_HOST || !MAIL_TO) return false;
  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT || 587),
      secure: Number(SMTP_PORT) === 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    });
    await transport.sendMail({
      from: MAIL_FROM || SMTP_USER || MAIL_TO,
      to: MAIL_TO,
      replyTo: `${m.name} <${m.email}>`,
      subject: `New portfolio message from ${m.name}`,
      text: `${m.message}\n\n---\nFrom: ${m.name} <${m.email}>\nLanguage: ${m.locale}\nSent: ${m.createdAt}`,
    });
    return true;
  } catch (err) {
    console.error("[notify] email failed:", err);
    return false;
  }
}

async function sendTelegram(m: StoredMessage): Promise<boolean> {
  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env;
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return false;
  try {
    const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: `New portfolio message\nFrom: ${m.name} <${m.email}>\n\n${m.message}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch (err) {
    console.error("[notify] telegram failed:", err);
    return false;
  }
}
