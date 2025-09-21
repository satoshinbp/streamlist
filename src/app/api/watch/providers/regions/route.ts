import tmdb from "@/data/tmdb/index.ts";

export async function GET() {
  const res = await tmdb.providers.regions();

  return Response.json(res);
}
