import { promises as fs } from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "src/data", "watchlist.json");

export async function POST(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id: rawId } = await params;
  const id = Number(rawId);

  try {
    const data = await fs.readFile(DB_PATH, "utf-8");
    const watchlist = JSON.parse(data) as number[];

    if (!watchlist.includes(id)) {
      watchlist.push(id);
      await fs.writeFile(DB_PATH, JSON.stringify(watchlist, null, 2));
    }

    return Response.json({ success: true, watchlist });
  } catch (error) {
    console.error(error);

    return Response.json(
      { success: false, error: "Failed to update watchlist" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id: rawId } = await params;
  const id = Number(rawId);

  try {
    const data = await fs.readFile(DB_PATH, "utf-8");
    let watchlist = JSON.parse(data) as number[];

    if (watchlist.includes(id)) {
      watchlist = watchlist.filter((item) => item !== id);
      await fs.writeFile(DB_PATH, JSON.stringify(watchlist, null, 2));
    }

    return Response.json({ success: true, watchlist });
  } catch (error) {
    console.error(error);

    return Response.json(
      { success: false, error: "Failed to update watchlist" },
      { status: 500 },
    );
  }
}
