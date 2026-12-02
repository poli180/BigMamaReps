import { randomUUID } from "node:crypto";
import { db, isDemo } from "@/lib/db";
import { apiError, ApiError } from "@/lib/auth";
import { limit } from "@/lib/limits";
import { enqueue } from "@/lib/notifications";
import { inquirySchema } from "@/lib/inquiry-schema";
export async function POST(req: Request) {
  try {
    if (req.headers.get("origin") !== new URL(req.url).origin)
      throw new ApiError("Ungültiger Ursprung.", 403);
    if (Number(req.headers.get("content-length")) > 12000)
      throw new ApiError("Die Anfrage ist zu lang.", 413);
    const body = await req.text();
    if (body.length > 12000)
      throw new ApiError("Die Anfrage ist zu lang.", 413);
    let json;
    try {
      json = JSON.parse(body);
    } catch {
      throw new ApiError("Ungültige Anfrage.", 400);
    }
    const parsed = inquirySchema.safeParse(json);
    if (!parsed.success)
      throw new ApiError(
        "Bitte prüfen Sie Ihre Angaben und die Einwilligung.",
        400,
      );
    const input = parsed.data;
    const recipient = process.env.CONTACT_EMAIL;
    if (
      isDemo() ||
      !recipient ||
      !process.env.EMAIL_API_KEY ||
      !process.env.EMAIL_FROM ||
      !process.env.CRON_SECRET
    )
      return Response.json(
        {
          message:
            "Diese Vorschau versendet noch keine Anfragen. Ihre Angaben wurden nicht gespeichert. Die Kontaktanbindung wird vor der Veröffentlichung eingerichtet.",
        },
        { status: 503 },
      );
    await limit("inquiry:global", 100, 60);
    await limit("inquiry:" + input.email.toLowerCase(), 3, 60);
    await enqueue(
      db,
      "inquiry:" + randomUUID(),
      recipient,
      "VELOR · " + input.topic,
      [
        "Name: " + input.name,
        "E-Mail: " + input.email,
        "Anliegen: " + input.topic,
        input.message,
        "Einwilligung zur Bearbeitung erteilt.",
      ].join("\n\n"),
    );
    return Response.json(
      {
        message:
          "Ihre Anfrage wurde aufgenommen. Wir melden uns bei Ihnen, sobald sie bearbeitet wurde.",
      },
      { status: 201 },
    );
  } catch (e) {
    return apiError(e);
  }
}
