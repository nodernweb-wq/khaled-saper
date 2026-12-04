import { requireAdmin, route } from "@/lib/firebaseAdmin";
import { MAX_BYTES, listAll } from "@/lib/r2";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = route(async (req) => {
  await requireAdmin(req);
  const objs = await listAll();
  return Response.json({ used: objs.reduce((a, o) => a + (o.Size || 0), 0), max: MAX_BYTES, count: objs.length });
});
