import { promises as fs } from "fs";
import path from "path";
import tmdb from "@/data/tmdb/index.ts";
import type { MovieDetails } from "@/data/tmdb/types.type";

const DB_PATH = path.join(process.cwd(), "src/data", "watchlist.json");

export async function getWatchlist(): Promise<MovieDetails[]> {
  try {
    const data = await fs.readFile(DB_PATH, "utf-8");
    const ids = JSON.parse(data) as number[];
    const details = await Promise.all(
      ids.map((id) => tmdb.movies.getDetails(id)),
    );

    return details;
  } catch {
    return [];
  }
}
