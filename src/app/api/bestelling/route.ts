import { NextResponse } from "next/server";
import { checkoutSchema } from "@/components/webshop/checkout-schema";

export async function POST(request: Request) {
  const body = await request.json();
  const result = checkoutSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { success: false, errors: result.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  // Geen echte betaalprovider gekoppeld in deze fase; de bestelling wordt hier
  // alleen gevalideerd, gelogd en van een ordernummer voorzien.
  const orderNumber = `EB-${Date.now().toString().slice(-6)}`;
  console.log("Nieuwe bestelling ontvangen:", { orderNumber, ...result.data });

  return NextResponse.json({ success: true, orderNumber });
}
