"use client";

import { useTheme } from "next-themes";
import { MoonIcon } from "lucide-react";
import { Switch } from "@/components/ui/switch.tsx";

export default function ThemeToggleSwitch() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <div className="flex items-center gap-2">
      <MoonIcon size={20} />
      <Switch
        id="theme-toggle-switch"
        checked={resolvedTheme === "dark"}
        onCheckedChange={toggleTheme}
      >
        Toggle Theme
      </Switch>
    </div>
  );
}
