import Link from "next/link";
import ThemeToggleSwitch from "@/components/theme-toggle-switch.tsx";

export default function Nav() {
  return (
    <nav className="flex items-center justify-between">
      <ul className="flex items-center gap-4 font-semibold">
        <li>
          <Link href="/">Watchlist</Link>
        </li>
        <li>
          <Link href="/search">Search</Link>
        </li>
      </ul>
      <ThemeToggleSwitch />
    </nav>
  );
}
