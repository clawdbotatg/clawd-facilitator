import { NextResponse } from "next/server";
import { getFacilitator } from "@/lib/facilitator";

export async function GET() {
  try {
    const facilitator = getFacilitator();
    const response = facilitator.getSupported();
    return NextResponse.json(response);
  } catch (error) {
    console.error("[supported] Error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 },
    );
  }
}
