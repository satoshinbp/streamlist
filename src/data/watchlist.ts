import { promises as fs } from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "src/data", "watchlist.json");

export async function getWatchlist(): Promise<number[]> {
  try {
    const data = await fs.readFile(DB_PATH, "utf-8");

    return JSON.parse(data) as number[];
  } catch {
    return [];
  }
}

export async function saveWatchlist(ids: number[]): Promise<void> {
  await fs.writeFile(DB_PATH, JSON.stringify(ids, null, 2));
}
