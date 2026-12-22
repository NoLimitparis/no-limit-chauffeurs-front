import { inFrance, roadDistance } from "@/app/lib/pricing/places";

// Road distance between the two places chosen in the trip calculator.
export async function POST(request) {
  const { from, to } = await request.json().catch(() => ({}));
  if (!inFrance(from) || !inFrance(to)) return Response.json({ error: "invalid" }, { status: 400 });
  try {
    const km = await roadDistance(from, to);
    if (!(km > 0)) throw new Error("no route");
    return Response.json({ km });
  } catch (error) {
    console.error("Trip distance:", error.message);
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
}
