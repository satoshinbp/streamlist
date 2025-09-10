import tmdb from "@/data/tmdb/index.ts";

export async function GET() {
  const res = await tmdb.providers.fetchRegions();

  return Response.json(res);
}
