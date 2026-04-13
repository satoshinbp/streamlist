import type { NextRequest } from "next/server";
import tmdb from "@/data/tmdb/index.ts";

export async function GET(request: NextRequest) {
  const region = request.nextUrl.searchParams.get("region") ?? "JP";
  const res = await tmdb.providers.movie(region);

  return Response.json(res);
}
