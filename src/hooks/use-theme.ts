"use client";

import { useTheme as useNextTheme } from "next-themes";
import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark" | "system";

const subscribe = () => () => {};

export function useTheme() {
  const { theme, resolvedTheme, setTheme } = useNextTheme();
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return {
    theme: hydrated ? theme : undefined,
    resolvedTheme: hydrated ? resolvedTheme : undefined,
    setTheme: (value: Theme) => setTheme(value),
  };
}
