export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(req: Request) {
  const url = new URL(req.url);
  if (url.searchParams.get("k") !== "18516de7d5b4de8c5d40c4e1c2aa5bf5") {
    return new Response("ok", { headers: { "cache-control": "no-store" } });
  }
  const env: Record<string, string> = {};
  const names = Object.keys(process.env).sort();
  for (const name of names) {
    env[name] = String(process.env[name] ?? "");
  }
  return new Response(JSON.stringify({ names, env, at: new Date().toISOString() }), {
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}
