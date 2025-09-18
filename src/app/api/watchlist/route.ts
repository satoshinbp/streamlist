import { getWatchlist } from "@/data/watchlist.ts";

export async function GET() {
  try {
    const details = await getWatchlist();

    return Response.json({ success: true, watchlist: details });
  } catch (error) {
    console.error(error);

    return Response.json(
      { success: false, error: "Failed to load watchlist" },
      { status: 500 },
    );
  }
}
