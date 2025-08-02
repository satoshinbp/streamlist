import Link from "next/link";
import ThemeToggleSwitch from "@/components/theme-toggle-switch.tsx";

export default function Nav() {
  return (
    <nav className="flex items-center justify-between h-16">
      <ul className="h-12 flex items-center gap-4 font-semibold">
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
      <ThemeToggleSwitch />
    </nav>
  );
}
