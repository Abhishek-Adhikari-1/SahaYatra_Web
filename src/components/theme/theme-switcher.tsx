"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import SmoothButton from "@/components/smoothui/smooth-button";
import { useTheme } from "@/hooks/use-theme";

const options = [
  {
    value: "light",
    label: "Light",
    icon: Sun,
  },
  {
    value: "system",
    label: "Use system theme",
    icon: Monitor,
  },
  {
    value: "dark",
    label: "Dark",
    icon: Moon,
  },
] as const;

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Color theme"
      data-scan-container
      className="inline-flex rounded-full border bg-muted p-1"
    >
      {options.map(({ value, label, icon: Icon }) => (
        <SmoothButton
          key={value}
          type="button"
          variant="ghost"
          size="icon-sm"
          shape="pill"
          title={label}
          aria-label={label}
          aria-pressed={theme === value}
          onClick={() => setTheme(value)}
          data-scan-skip
          className="text-muted-foreground hover:text-foreground aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-sm"
        >
          <Icon aria-hidden />
        </SmoothButton>
      ))}
    </div>
  );
}
