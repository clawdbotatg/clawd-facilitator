import { NextResponse } from "next/server";
import { getDiscoveredResources } from "@/lib/facilitator";

export async function GET() {
  const resources = getDiscoveredResources();
  return NextResponse.json({
    x402Version: 2,
    items: resources,
    pagination: {
      limit: 100,
      offset: 0,
      total: resources.length,
    },
  });
}
