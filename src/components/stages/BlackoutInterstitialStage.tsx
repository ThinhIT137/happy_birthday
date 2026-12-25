"use client";

import { useEffect } from "react";

interface BlackoutInterstitialStageProps {
  readonly line: string;
  readonly durationMs: number;
  readonly onComplete: () => void;
}

export function BlackoutInterstitialStage({
  line,
  durationMs,
  onComplete,
}: BlackoutInterstitialStageProps) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete();
    }, durationMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [durationMs, onComplete]);

  return (
    <section
      onClick={onComplete}
      className="fixed inset-0 z-30 flex cursor-pointer items-center justify-center bg-black px-6 text-center select-none"
    >
      <p className="animate-stage-fade-in max-w-md text-[22px] leading-relaxed text-[#f6ead8] sm:text-[26px]">
        {line}
      </p>
    </section>
  );
}
