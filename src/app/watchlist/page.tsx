import { redirect } from "next/navigation";
import { DEFAULT_REGION } from "@/app/watchlist/constant.ts";

export default function WatchlistPage() {
  redirect(`/watchlist/${DEFAULT_REGION.toLowerCase()}`);
}
