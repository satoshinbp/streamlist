import type { NextRequest } from "next/server";
import tmdb from "@/data/tmdb/index.ts";

export async function GET(request: NextRequest) {
  const watchRegion = request.nextUrl.searchParams.get("watch_region") ?? "JP";
  const res = await tmdb.providers.movie(watchRegion);

  return Response.json(res);
}
