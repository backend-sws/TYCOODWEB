"use client";

import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, MessageCircle, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  LEAD_INTEREST_LABELS,
  leadInterestValues,
  leadSchema,
  type LeadInput,
} from "@/features/leads/schemas/lead.schema";
import { getWhatsAppLink } from "@/config/site";
import { cn } from "@/lib/cn";

type FieldName = "fullName" | "phone" | "city" | "serviceInterest" | "notes";

export interface LeadCaptureFormProps {
  defaultService?: LeadInput["serviceInterest"];
  sourcePage?: string;
  heading?: string;
  subheading?: string;
  submitLabel?: string;
}

export function LeadCaptureForm({
  defaultService = "cab-booking",
  sourcePage = "/",
  heading = "Request a Quick Callback in Patna",
  subheading = "Need a cab, parking spot, tempo logistics, or mechanic in Patna? Leave your details — no login required.",
  submitLabel = "Request Callback",
}: LeadCaptureFormProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Patna, Bihar");
  const [serviceInterest, setServiceInterest] =
    useState<LeadInput["serviceInterest"]>(defaultService);
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");

  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  const fullNameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const cityRef = useRef<HTMLInputElement>(null);

  function validateField(field: FieldName, nextValues?: Partial<LeadInput>) {
    const payload = {
      fullName: nextValues?.fullName ?? fullName,
      phone: nextValues?.phone ?? phone,
      city: nextValues?.city ?? city,
      serviceInterest: nextValues?.serviceInterest ?? serviceInterest,
      notes: nextValues?.notes ?? notes,
      sourcePage,
      website,
    };
    const result = leadSchema.safeParse(payload);
    if (result.success) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
      return undefined;
    }
    const fieldIssue = result.error.flatten().fieldErrors[field]?.[0];
    setErrors((prev) => ({ ...prev, [field]: fieldIssue }));
    return fieldIssue;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerMessage("");

    const payload = {
      fullName,
      phone,
      city,
      serviceInterest,
      notes,
      sourcePage,
      website,
    };

    const parsed = leadSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      const nextErrors: Partial<Record<FieldName, string>> = {
        fullName: fieldErrors.fullName?.[0],
        phone: fieldErrors.phone?.[0],
        city: fieldErrors.city?.[0],
        serviceInterest: fieldErrors.serviceInterest?.[0],
        notes: fieldErrors.notes?.[0],
      };
      setErrors(nextErrors);
      setTouched({ fullName: true, phone: true, city: true, notes: true });

      if (nextErrors.fullName) fullNameRef.current?.focus();
      else if (nextErrors.phone) phoneRef.current?.focus();
      else if (nextErrors.city) cityRef.current?.focus();
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await response.json()) as { ok: boolean; message?: string };

      if (!response.ok || !json.ok) {
        setStatus("error");
        setServerMessage(
          json.message ?? "Could not send request. Please message us on WhatsApp."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        json.message ?? "Callback request received! Our Patna team will call you shortly."
      );
      setFullName("");
      setPhone("");
      setNotes("");
      setTouched({});
      setErrors({});
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error. Please try again or reach us directly on WhatsApp."
      );
    }
  }

  return (
    <div className="rounded-3xl border border-teal-200/80 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6">
        <h2
          id="lead-form-heading"
          className="text-2xl font-bold tracking-tight text-foreground"
        >
          {heading}
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{subheading}</p>
      </div>

      <form
        action="/api/leads"
        method="POST"
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby="lead-form-heading"
        className="space-y-5"
      >
        {/* Honeypot anti-spam field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="lead-website">Website</label>
          <input
            id="lead-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <fieldset className="space-y-2.5">
          <legend className="text-sm font-semibold text-foreground">
            Select Service <span aria-hidden="true">*</span>
          </legend>
          <div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:grid-cols-3">
            {leadInterestValues.map((value) => {
              const id = `service-radio-${value}`;
              const checked = serviceInterest === value;
              return (
                <div key={value}>
                  <input
                    id={id}
                    type="radio"
                    name="serviceInterest"
                    value={value}
                    checked={checked}
                    onChange={() => {
                      setServiceInterest(value);
                      setErrors((prev) => ({ ...prev, serviceInterest: undefined }));
                    }}
                    className="peer sr-only"
                  />
                  <label
                    htmlFor={id}
                    className={cn(
                      "flex min-h-12 cursor-pointer items-center justify-center rounded-xl border px-3 py-2 text-center text-sm font-medium transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand",
                      checked
                        ? "border-brand bg-brand text-white"
                        : "border-slate-300 bg-mint-soft text-foreground hover:border-brand-secondary"
                    )}
                  >
                    {LEAD_INTEREST_LABELS[value]}
                  </label>
                </div>
              );
            })}
          </div>
        </fieldset>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="lead-full-name" className="text-sm font-semibold text-foreground">
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              ref={fullNameRef}
              id="lead-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              enterKeyHint="next"
              required
              value={fullName}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "lead-name-error" : undefined}
              onChange={(e) => {
                const next = e.target.value;
                setFullName(next);
                if (errors.fullName) validateField("fullName", { fullName: next });
              }}
              onBlur={() => {
                setTouched((prev) => ({ ...prev, fullName: true }));
                validateField("fullName");
              }}
              placeholder="e.g. Rahul Kumar"
              className="min-h-12 w-full rounded-xl border border-slate-400 bg-white px-3.5 text-base text-foreground placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            />
            {touched.fullName && errors.fullName ? (
              <p id="lead-name-error" className="text-xs font-medium text-red-700">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="lead-phone" className="text-sm font-semibold text-foreground">
              Mobile / WhatsApp Number <span aria-hidden="true">*</span>
            </label>
            <input
              ref={phoneRef}
              id="lead-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              enterKeyHint="next"
              required
              value={phone}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "lead-phone-error" : "lead-phone-help"}
              onChange={(e) => {
                const next = e.target.value;
                setPhone(next);
                if (errors.phone) validateField("phone", { phone: next });
              }}
              onBlur={() => {
                setTouched((prev) => ({ ...prev, phone: true }));
                validateField("phone");
              }}
              placeholder="e.g. +91 98765 43210"
              className="min-h-12 w-full rounded-xl border border-slate-400 bg-white px-3.5 text-base text-foreground placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            />
            <span id="lead-phone-help" className="text-xs text-slate-600">
              10-digit mobile number for callback or WhatsApp updates.
            </span>
            {touched.phone && errors.phone ? (
              <p id="lead-phone-error" className="text-xs font-medium text-red-700">
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="lead-city" className="text-sm font-semibold text-foreground">
            Area / City <span aria-hidden="true">*</span>
          </label>
          <input
            ref={cityRef}
            id="lead-city"
            name="city"
            type="text"
            autoComplete="address-level2"
            enterKeyHint="next"
            required
            value={city}
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? "lead-city-error" : undefined}
            onChange={(e) => {
              const next = e.target.value;
              setCity(next);
              if (errors.city) validateField("city", { city: next });
            }}
            onBlur={() => {
              setTouched((prev) => ({ ...prev, city: true }));
              validateField("city");
            }}
            placeholder="e.g. Boring Road, Patna"
            className="min-h-12 w-full rounded-xl border border-slate-400 bg-white px-3.5 text-base text-foreground placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          />
          {touched.city && errors.city ? (
            <p id="lead-city-error" className="text-xs font-medium text-red-700">
              {errors.city}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="lead-notes" className="text-sm font-semibold text-foreground">
            Requirement Details (Optional)
          </label>
          <textarea
            id="lead-notes"
            name="notes"
            rows={3}
            enterKeyHint="done"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Airport cab pickup from Bailey Road, monthly parking near Gandhi Maidan, or doorstep car service..."
            className="w-full rounded-xl border border-slate-400 bg-white p-3.5 text-base text-foreground placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          />
        </div>

        <div
          role="status"
          aria-live="polite"
          className={cn(
            "text-sm font-medium",
            status === "success" ? "text-brand" : "text-red-700",
            !serverMessage && "sr-only"
          )}
        >
          {serverMessage ? (
            <span className="inline-flex items-center gap-2 rounded-xl bg-mint px-3.5 py-2.5">
              {status === "success" ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : null}
              {serverMessage}
            </span>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            type="submit"
            size="lg"
            disabled={status === "submitting"}
            className="min-h-12 w-full sm:w-auto"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending Request...
              </>
            ) : (
              <>
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                {submitLabel}
              </>
            )}
          </Button>
          <a
            href={getWhatsAppLink(
              `Hi Tycood Patna, I need help with ${LEAD_INTEREST_LABELS[serviceInterest]}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-brand px-5 text-sm font-semibold text-brand transition-colors hover:bg-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Callback
          </a>
        </div>
      </form>
    </div>
  );
}
