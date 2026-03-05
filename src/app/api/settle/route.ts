import { NextResponse } from "next/server";
import { getFacilitator } from "@/lib/facilitator";
import { PaymentPayload, PaymentRequirements, SettleResponse } from "@x402/core/types";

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
    const response = await facilitator.settle(paymentPayload, paymentRequirements);

    return NextResponse.json(response);
  } catch (error) {
    console.error("[settle] Error:", error);

    if (error instanceof Error && error.message.includes("Settlement aborted:")) {
      return NextResponse.json({
        success: false,
        errorReason: error.message.replace("Settlement aborted: ", ""),
        network: "eip155:8453",
      } as unknown as SettleResponse);
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 },
    );
  }
}
