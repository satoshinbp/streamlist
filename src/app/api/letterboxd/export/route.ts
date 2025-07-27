import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const EMAIL = process.env.LETTERBOXD_EMAIL!;
const PASSWORD = process.env.LETTERBOXD_PASSWORD!;

async function exportLetterboxd() {
  const browser = await chromium.launch();
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage();

  await page.goto("https://letterboxd.com/sign-in/");

  await page.fill("#signin-username", EMAIL);
  await page.fill("#signin-password", PASSWORD);

  await Promise.all([
    page.waitForURL("https://letterboxd.com/*", {
      waitUntil: "domcontentloaded",
    }),
    page.click("button[type='submit']"),
  ]);

  await page.goto("https://letterboxd.com/settings/data/");

  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.click("text=Export Your Data"),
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
      { status: 500 }
    );
  }
}
