"use client";

import { MoonIcon } from "lucide-react";
import { Switch } from "@/components/ui/switch.tsx";

export default function ThemeToggleSwitch() {
  const toggleTheme = () => {
    const html = document.documentElement;
    const isDark = html.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  return (
    <div className="flex items-center gap-2">
      <MoonIcon size={20} />
      <Switch id="theme-toggle-switch" onClick={toggleTheme}>
        Toggle Theme
      </Switch>
    </div>
  );
}
