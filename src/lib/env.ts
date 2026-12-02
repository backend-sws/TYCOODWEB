import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default("https://tycood.com"),
  NEXT_PUBLIC_SITE_NAME: z.string().min(1).default("Tycood"),
  NEXT_PUBLIC_PLAY_STORE_URL: z
    .string()
    .url()
    .default("https://play.google.com/store/apps"),
  NEXT_PUBLIC_APP_STORE_URL: z
    .string()
    .url()
    .default("https://apps.apple.com"),
  NEXT_PUBLIC_WHATSAPP_NUMBER: z.string().min(10).default("919999999999"),
  NEXT_PUBLIC_SUPPORT_PHONE: z.string().min(10).default("+91 99999 99999"),
  LEAD_TO_EMAIL: z.string().email().optional(),
  LEAD_FROM_EMAIL: z.string().min(1).optional(),
  RESEND_API_KEY: z.string().min(1).optional(),
  SMTP_HOST: z.string().min(1).optional(),
  SMTP_PORT: z.coerce.number().int().positive().default(587),
  SMTP_SECURE: z
    .enum(["true", "false"])
    .default("false")
    .transform((v) => v === "true"),
  SMTP_USER: z.string().min(1).optional(),
  SMTP_PASS: z.string().min(1).optional(),
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
});

const parsed = envSchema.safeParse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  NEXT_PUBLIC_SITE_NAME: process.env.NEXT_PUBLIC_SITE_NAME || undefined,
  NEXT_PUBLIC_PLAY_STORE_URL:
    process.env.NEXT_PUBLIC_PLAY_STORE_URL || undefined,
  NEXT_PUBLIC_APP_STORE_URL: process.env.NEXT_PUBLIC_APP_STORE_URL || undefined,
  NEXT_PUBLIC_WHATSAPP_NUMBER:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || undefined,
  NEXT_PUBLIC_SUPPORT_PHONE: process.env.NEXT_PUBLIC_SUPPORT_PHONE || undefined,
  LEAD_TO_EMAIL: process.env.LEAD_TO_EMAIL || undefined,
  LEAD_FROM_EMAIL: process.env.LEAD_FROM_EMAIL || undefined,
  RESEND_API_KEY: process.env.RESEND_API_KEY || undefined,
  SMTP_HOST: process.env.SMTP_HOST || undefined,
  SMTP_PORT: process.env.SMTP_PORT || undefined,
  SMTP_SECURE: process.env.SMTP_SECURE || undefined,
  SMTP_USER: process.env.SMTP_USER || undefined,
  SMTP_PASS: process.env.SMTP_PASS || undefined,
  NODE_ENV: process.env.NODE_ENV,
});

if (!parsed.success) {
  console.error(
    "Invalid environment variables:",
    parsed.error.flatten().fieldErrors
  );
  throw new Error("Invalid environment configuration");
}

export const env = parsed.data;
