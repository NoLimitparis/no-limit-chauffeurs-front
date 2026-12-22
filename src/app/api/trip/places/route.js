import { searchPlaces } from "@/app/lib/pricing/places";

// Address suggestions of the trip calculator. POST: the typed address stays out of the server logs.
export async function POST(request) {
  const { q } = await request.json().catch(() => ({}));
  const query = typeof q === "string" ? q.trim() : "";
  if (query.length < 3 || query.length > 150) return Response.json({ places: [] });
  try {
    return Response.json({ places: await searchPlaces(query) });
  } catch (error) {
    console.error("Trip places:", error.message);
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
}
