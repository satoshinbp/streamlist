import Link from "next/link";
import RegionCombobox from "@/components/combobox-region.tsx";
import ThemeToggleSwitch from "@/components/theme-toggle-switch.tsx";
import tmdb from "@/data/tmdb/index.ts";

export default async function Nav() {
  const { results: regions } =
    await tmdb.watchProviders.fetchAvailableRegions();

  return (
    <nav className="flex items-center justify-between">
      <ul className="flex items-center gap-4 font-semibold">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/search">Search</Link>
        </li>
        <li>
          <Link href="/watchlist">Watchlist</Link>
        </li>
      </ul>
      <div className="flex gap-2">
        <RegionCombobox
          regions={regions.map((region) => ({
            label: region.englishName,
            value: region.iso31661,
          }))}
        />
        <ThemeToggleSwitch />
      </div>
    </nav>
  );
}
