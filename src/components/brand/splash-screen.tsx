"use client";

import { useRef } from "react";
import Image from "next/image";
import { LoaderCircle } from "lucide-react";
import DotCurrent from "@/components/smoothui/dot-current";

export function SplashScreen() {
  const backgroundRef = useRef<HTMLElement>(null);

  return (
    <main
      ref={backgroundRef}
      className="relative isolate grid min-h-dvh place-items-center bg-[#faf9ff] dark:bg-[#0f0f12]"
    >
      <DotCurrent
        aria-hidden="true"
        className="pointer-events-none absolute! inset-0 -z-10"
        interactionRef={backgroundRef}
        influence={200}
      />
      <Image
        src="/images/sahayatra-logo-long.svg"
        alt="SahaYatra — School Bus Tracking"
        width={1542}
        height={475}
        loading="eager"
        draggable={false}
        className="w-3/4 max-w-80 motion-safe:animate-splash-logo select-none"
      />
      <div
        role="status"
        className="absolute bottom-[max(4dvh,env(safe-area-inset-bottom))] flex flex-col items-center gap-4 text-sm tracking-wide text-[#424752] dark:text-zinc-300"
      >
        <LoaderCircle
          aria-hidden="true"
          className="size-6 text-[#1565c0] motion-safe:animate-spin dark:text-blue-400"
        />
        <span className="whitespace-nowrap">
          Getting things ready
          <span
            aria-hidden="true"
            className="ml-1 inline-flex gap-0.75 align-baseline"
          >
            {[0, 150, 300].map((delay) => (
              <span
                key={delay}
                className="size-1 rounded-full bg-current motion-safe:animate-splash-dot"
                style={{ animationDelay: `${delay}ms` }}
              />
            ))}
          </span>
        </span>
      </div>
    </main>
  );
}
