import { leadSchema } from "@/features/leads/schemas/lead.schema";
import { sendLeadEmail } from "@/lib/email/send-lead-email";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      return Response.json(
        {
          ok: false,
          message: "Please check the highlighted fields and try again.",
          errors: fieldErrors,
        },
        { status: 400 }
      );
    }

    // Silently accept honeypot triggers without emailing
    if (parsed.data.website.length > 0) {
      return Response.json(
        { ok: true, message: "Thank you. Our Patna team will call you shortly." },
        { status: 200 }
      );
    }

    await sendLeadEmail(parsed.data);

    return Response.json(
      {
        ok: true,
        message: "Callback request received! Our Patna team will reach out shortly.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to process lead submission:", error);
    return Response.json(
      {
        ok: false,
        message:
          "Unable to submit your request right now. Please reach us directly on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
