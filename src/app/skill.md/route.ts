import { NextResponse } from "next/server";
import { readFileSync } from "fs";
import { join } from "path";

export async function GET() {
  const skill = readFileSync(join(process.cwd(), "SKILL.md"), "utf-8");
  return new NextResponse(skill, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
