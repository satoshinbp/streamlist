import tmdb from "@/data/tmdb/index.ts";

export async function POST(request: Request) {
  const { id } = (await request.json()) as { id: number };
  const res = await tmdb.account.deleteFromWatchlist(id);

  return Response.json({ res });
}
