import nodemailer from "nodemailer";
import { env } from "@/lib/env";
import {
  LEAD_INTEREST_LABELS,
  type LeadInput,
} from "@/features/leads/schemas/lead.schema";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export interface LeadEmailResult {
  delivered: boolean;
  provider: "resend" | "smtp" | "preview";
}

function buildLeadEmailContent(lead: LeadInput) {
  const serviceLabel = LEAD_INTEREST_LABELS[lead.serviceInterest];
  const subject = `[Tycood Lead - ${lead.city}] ${serviceLabel} — ${lead.fullName}`;

  const text = [
    "New Tycood Callback / App Lead",
    "------------------------------",
    `Name: ${lead.fullName}`,
    `Phone / WhatsApp: ${lead.phone}`,
    `City / Area: ${lead.city}`,
    `Service Interest: ${serviceLabel}`,
    `Source Page: ${lead.sourcePage}`,
    `Notes: ${lead.notes || "N/A"}`,
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; color: #0b1f1e; max-width: 560px;">
      <h2 style="color: #0d5c5b; margin-bottom: 12px;">New Tycood Lead (${escapeHtml(lead.city)})</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;"><strong>Name</strong></td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(lead.fullName)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;"><strong>Phone / WhatsApp</strong></td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(lead.phone)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;"><strong>City / Area</strong></td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(lead.city)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;"><strong>Service</strong></td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(serviceLabel)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;"><strong>Source Page</strong></td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(lead.sourcePage)}</td></tr>
        <tr><td style="padding: 8px;"><strong>Notes</strong></td><td style="padding: 8px;">${escapeHtml(lead.notes || "N/A")}</td></tr>
      </table>
    </div>
  `;

  return { subject, text, html };
}

/**
 * Delivers lead notifications via Resend API or Nodemailer SMTP.
 * Falls back cleanly to preview logging when email credentials are not configured yet.
 */
export async function sendLeadEmail(lead: LeadInput): Promise<LeadEmailResult> {
  const toEmail = env.LEAD_TO_EMAIL;
  const fromEmail = env.LEAD_FROM_EMAIL ?? "Tycood Leads <noreply@tycood.com>";
  const { subject, text, html } = buildLeadEmailContent(lead);

  if (env.RESEND_API_KEY && toEmail) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject,
        text,
        html,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Resend email failed: ${response.status} ${errorText}`);
    }

    return { delivered: true, provider: "resend" };
  }

  if (env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS && toEmail) {
    const transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_SECURE,
      auth: {
        user: env.SMTP_USER,
        pass: env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      subject,
      text,
      html,
    });

    return { delivered: true, provider: "smtp" };
  }

  console.info("[Tycood Lead Preview - configure RESEND_API_KEY or SMTP_* + LEAD_TO_EMAIL]", {
    fullName: lead.fullName,
    phone: lead.phone,
    city: lead.city,
    serviceInterest: lead.serviceInterest,
    sourcePage: lead.sourcePage,
  });

  return { delivered: false, provider: "preview" };
}
