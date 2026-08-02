import { NextResponse } from "next/server";
import { aanvraagSchema } from "@/components/forms/multi-step-request-form/schema";
import { getCurrentBusiness } from "@/lib/directus/business";
import { createAanvraag } from "@/lib/directus/aanvragen";
import { sendMail } from "@/lib/email/send";
import { aanvraagBevestiging, aanvraagNotificatie } from "@/lib/email/templates";

export async function POST(request: Request) {
  const body = await request.json();
  const result = aanvraagSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { success: false, errors: result.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const business = await getCurrentBusiness();

  let aanvraag;
  try {
    aanvraag = await createAanvraag(result.data, business.id);
  } catch (error) {
    console.error("Aanvraag kon niet worden opgeslagen in Directus:", error);
    return NextResponse.json(
      { success: false, errors: { _root: ["Er ging iets mis, probeer het later opnieuw."] } },
      { status: 500 }
    );
  }

  // Email failure must not fail the request — the lead is already safely
  // stored in Directus and visible in the dashboard regardless.
  try {
    await Promise.all([
      sendMail({
        to: result.data.email,
        from: business.notification_email,
        ...aanvraagBevestiging(result.data, business),
      }),
      sendMail({
        to: business.notification_email,
        from: business.notification_email,
        ...aanvraagNotificatie(result.data, business),
      }),
    ]);
  } catch (error) {
    console.error(`Aanvraag ${aanvraag.id} opgeslagen, maar e-mail versturen is mislukt:`, error);
  }

  return NextResponse.json({ success: true });
}
