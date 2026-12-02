import { z } from "zod";

export const leadInterestValues = [
  "cab-booking",
  "parking",
  "logistics",
  "mechanic",
  "partner",
] as const;

export const leadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[+]?[\d\s-]{10,15}$/,
      "Please enter a valid 10-digit mobile or WhatsApp number."
    ),
  city: z
    .string()
    .trim()
    .min(2, "Please enter your city or area in Patna.")
    .max(80, "City/Area must be 80 characters or fewer."),
  serviceInterest: z.enum(leadInterestValues, {
    message: "Please select the service you are interested in.",
  }),
  notes: z
    .string()
    .trim()
    .max(400, "Message must be 400 characters or fewer.")
    .optional()
    .default(""),
  sourcePage: z.string().trim().max(120).optional().default("/"),
  // Honeypot field for bot filtering (must stay empty)
  website: z.string().max(0).optional().default(""),
});

export type LeadInput = z.infer<typeof leadSchema>;

export const LEAD_INTEREST_LABELS: Record<(typeof leadInterestValues)[number], string> = {
  "cab-booking": "Cab Booking",
  parking: "Parking Services",
  logistics: "Logistics & Tempo",
  mechanic: "Mechanic & Car Care",
  partner: "Partner / Fleet",
};
