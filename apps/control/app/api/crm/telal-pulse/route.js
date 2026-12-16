import nextServer from "next/server.js";
import { requireCrmAuth } from "../../../../../../lib/crm-auth.js";
import { canAccess } from "../../../../../../lib/crm/definitions.js";
import { readTelalPulse } from "../../../../../../lib/crm/telal-pulse.js";

const { NextResponse } = nextServer;
const headers = { "Cache-Control": "private, no-store" };

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  const auth = requireCrmAuth(request);
  if (!auth.ok) {
    auth.response.headers.set("Cache-Control", headers["Cache-Control"]);
    return auth.response;
  }
  if (!canAccess(auth.actor.role, "services")) {
    return NextResponse.json({ error: "Access denied." }, { status: 403, headers });
  }
  try {
    return NextResponse.json(await readTelalPulse(), { headers });
  } catch {
    return NextResponse.json({ error: "The latest Telal status could not be read." }, { status: 503, headers });
  }
}
