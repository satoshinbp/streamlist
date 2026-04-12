import { promises as fs } from "fs";
import path from "path";

export interface SubscribedProvider {
  providerId: number;
  providerName: string;
  region: string;
}

export interface Settings {
  providers: SubscribedProvider[];
}

const DB_PATH = path.join(process.cwd(), "src/data", "settings.json");

export async function getSettings(): Promise<Settings> {
  try {
    const data = await fs.readFile(DB_PATH, "utf-8");

    return JSON.parse(data) as Settings;
  } catch {
    return { providers: [] };
  }
}

export async function saveSettings(settings: Settings): Promise<void> {
  await fs.writeFile(DB_PATH, JSON.stringify(settings, null, 2));
}
