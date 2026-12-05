import {
  privateHandler,
  authorize,
  privateHeaders,
} from "../../../../../../../lib/crm/http.js";
import { exportBoardCsv } from "../../../../../../../lib/crm/leads.js";
export const GET = privateHandler(async (request, actor) => {
  authorize(actor, "leads");
  const query = Object.fromEntries(new URL(request.url).searchParams);
  const csv = exportBoardCsv(
    {
      ...query,
      q: query.q || query.search,
      stage: query.stage || query.status,
    },
    actor,
  );
  return new Response(csv, {
    headers: {
      ...privateHeaders,
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="projekts-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
});
