import tmdb from "@/data/tmdb/index.ts";

export async function POST(request: Request) {
  const { id } = (await request.json()) as { id: number };
  const res = await tmdb.account.addToWatchlist(id);

  return Response.json({ res });
}
