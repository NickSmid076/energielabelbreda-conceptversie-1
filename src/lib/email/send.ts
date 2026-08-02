import nodemailer from "nodemailer";

export interface MailMessage {
  to: string;
  from: string;
  cc?: string;
  subject: string;
  html: string;
  text: string;
}

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

let transport: ReturnType<typeof nodemailer.createTransport> | null = null;

function getTransport() {
  if (transport) return transport;
  transport = nodemailer.createTransport({
    host: "smtp-relay.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: requireEnv("SMTP_RELAY_USER"),
      pass: requireEnv("SMTP_RELAY_PASSWORD"),
    },
  });
  return transport;
}

export async function sendMail(message: MailMessage): Promise<void> {
  await getTransport().sendMail(message);
}
