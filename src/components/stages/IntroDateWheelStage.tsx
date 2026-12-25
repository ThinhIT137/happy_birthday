"use client";

import { useEffect, useState } from "react";
import { StarrySparkles } from "@/components/shared/StarrySparkles";

interface IntroDateWheelStageProps {
  readonly day: number;
  readonly monthLabel: string;
  readonly heading: string;
  readonly durationMs: number;
  readonly onComplete: () => void;
}

export function IntroDateWheelStage({
  day,
  monthLabel,
  heading,
  durationMs,
  onComplete,
}: IntroDateWheelStageProps) {
  const [hasLanded, setHasLanded] = useState(false);

  useEffect(() => {
    const rollTimer = window.setTimeout(() => {
      setHasLanded(true);
    }, 140);

    const exitTimer = window.setTimeout(() => {
      onComplete();
    }, durationMs);

    return () => {
      window.clearTimeout(rollTimer);
      window.clearTimeout(exitTimer);
    };
  }, [durationMs, onComplete]);

  const wheelNumbers = [
    day - 4,
    day - 3,
    day - 2,
    day - 1,
    day,
    day + 1,
    day + 2,
  ];

  return (
    <section
      onClick={onComplete}
      className="animate-stage-fade-in relative flex min-h-screen w-full cursor-pointer flex-col items-center justify-center px-5 py-16 select-none"
    >
      <StarrySparkles />

      {/* Top-right delicate balloon line art */}
      <svg
        aria-hidden="true"
        viewBox="0 0 64 76"
        className="pointer-events-none absolute top-14 right-[12%] h-14 w-12 text-[#d7b678]/75"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="26" cy="24" rx="11" ry="13.5" />
        <ellipse cx="42" cy="29" rx="9.5" ry="12" />
        <path d="M26 38 C25 46, 30 52, 29 63" />
        <path d="M41 41 C41 49, 34 54, 32 63" />
      </svg>

      <div className="relative z-10 flex flex-col items-center">
        <h1 className="mb-8 text-center font-[family-name:var(--font-script-hand)] text-[44px] leading-tight font-semibold text-[#f6ead8] drop-shadow-[0_0_24px_rgba(246,234,216,0.45)] sm:text-[54px]">
          {heading}
        </h1>

        <div className="relative flex items-center justify-center">
          {/* Warm radial spotlight behind the chosen date */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(235,190,120,0.34)_0%,rgba(235,190,120,0.1)_48%,transparent_72%)] blur-xs"
          />

          {/* Vertical date wheel */}
          <div className="relative flex items-center gap-3">
            <span
              aria-hidden="true"
              className="text-lg font-medium text-[#e9c882] transition-opacity duration-500"
            >
              →
            </span>

            <div className="relative h-[220px] w-[88px] overflow-hidden [mask-image:linear-gradient(180deg,transparent_0%,black_24%,black_76%,transparent_100%)]">
              <div
                className="flex flex-col items-center transition-transform duration-[1150ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: hasLanded
                    ? "translateY(-136px)"
                    : "translateY(0px)",
                }}
              >
                {wheelNumbers.map((num) => {
                  const isTarget = num === day;
                  const displayVal = num > 0 ? num : 30 + num;
                  return (
                    <span
                      key={num}
                      className={
                        isTarget
                          ? "flex h-[76px] items-center justify-center text-[64px] leading-none font-bold tracking-tight text-[#f4d284] drop-shadow-[0_0_18px_rgba(244,210,132,0.45)]"
                          : "flex h-[46px] items-center justify-center text-[32px] leading-none font-medium text-[#f6ead8]/60"
                      }
                    >
                      {displayVal}
                    </span>
                  );
                })}
              </div>
            </div>

            <span className="mt-5 text-lg tracking-wide text-[#f6ead8]/90 sm:text-xl">
              {monthLabel}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
