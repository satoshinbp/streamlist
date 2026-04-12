import { getWatchlist, saveWatchlist } from "@/data/watchlist.ts";

export async function POST(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id: rawId } = await params;
  const id = Number(rawId);

  try {
    const watchlist = await getWatchlist();

    if (!watchlist.includes(id)) {
      await saveWatchlist([...watchlist, id]);
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error(error);

    return Response.json(
      { success: false, error: "Failed to update watchlist" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id: rawId } = await params;
  const id = Number(rawId);

  try {
    const watchlist = await getWatchlist();

    await saveWatchlist(watchlist.filter((item) => item !== id));

    return Response.json({ success: true });
  } catch (error) {
    console.error(error);

    return Response.json(
      { success: false, error: "Failed to update watchlist" },
      { status: 500 },
    );
  }
}
