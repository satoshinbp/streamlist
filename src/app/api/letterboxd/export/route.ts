import fs from "fs";
import path from "path";
import { chromium } from "playwright";

const EMAIL = process.env.LETTERBOXD_EMAIL!;
const PASSWORD = process.env.LETTERBOXD_PASSWORD!;

// This is not working as Letterboxd does not allow bot.
async function exportLetterboxd() {
  console.log("📥 Exporting Letterboxd data...");

  const browser = await chromium.launch();
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage();

  console.log("🔐 Signing in to Letterboxd...", EMAIL, PASSWORD);
  await page.goto("https://letterboxd.com/settings/data/");
  await page.fill("#field-username", EMAIL);
  await page.fill("#field-password", PASSWORD);
  await page.click("button[type='submit']");
  await page.waitForSelector("a.export-data-link", { timeout: 10000 });
  console.log("✅ Successfully signed in to Letterboxd.");

  console.log("⬇️ Preparing to download your Letterboxd export...");

  await page.goto("https://letterboxd.com/settings/data/");
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.click("text=Export your data"),
  ]);

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const downloadPath = path.join("exports", `letterboxd-${timestamp}.zip`);
  await fs.promises.mkdir("exports", { recursive: true });
  await download.saveAs(downloadPath);

  console.log(`✅ Downloaded to: ${downloadPath}`);

  await browser.close();
}

export async function POST() {
  try {
    const path = await exportLetterboxd();

    return Response.json({ status: "ok", path });
  } catch (err: any) {
    return Response.json(
      { status: "error", message: err.message },
      { status: 500 },
    );
  }
}
