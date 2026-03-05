import { NextResponse } from "next/server";
import { getFacilitator } from "@/lib/facilitator";
import { PaymentPayload, PaymentRequirements } from "@x402/core/types";

export async function POST(request: Request) {
  try {
    const { paymentPayload, paymentRequirements } = (await request.json()) as {
      paymentPayload: PaymentPayload;
      paymentRequirements: PaymentRequirements;
    };

    if (!paymentPayload || !paymentRequirements) {
      return NextResponse.json(
        { error: "Missing paymentPayload or paymentRequirements" },
        { status: 400 },
      );
    }

    const facilitator = getFacilitator();
    const response = await facilitator.verify(paymentPayload, paymentRequirements);

    return NextResponse.json(response);
  } catch (error) {
    console.error("[verify] Error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 },
    );
  }
}
