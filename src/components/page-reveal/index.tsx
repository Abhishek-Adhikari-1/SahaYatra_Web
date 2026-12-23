"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { scanPage } from "./scan-page";

export function PageReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const container = root.current;
    if (!container || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    let stop: (() => void) | undefined;
    const observer = new MutationObserver(start);
    function start() {
      const page = container?.querySelector("main");
      if (!page) return;
      observer.disconnect();
      stop = scanPage(page);
    }
    observer.observe(container, { childList: true, subtree: true });
    start();
    return () => {
      observer.disconnect();
      stop?.();
    };
  }, []);

  return (
    <div className="contents" ref={root}>
      {children}
    </div>
  );
}
