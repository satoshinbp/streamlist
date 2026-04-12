"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggleSwitch from "@/components/theme-toggle-switch.tsx";

const navItems = [
  { href: "/", label: "Watchlist" },
  { href: "/search", label: "Search" },
  { href: "/settings", label: "Settings" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center justify-between">
      <ul className="flex items-center gap-4 font-semibold">
        {navItems.map(({ href, label }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);

          return (
            <li key={href}>
              <Link
                href={href}
                className={
                  isActive
                    ? "underline underline-offset-4"
                    : "text-muted-foreground"
                }
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
      <ThemeToggleSwitch />
    </nav>
  );
}
