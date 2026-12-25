"use client";

import type { CSSProperties } from "react";

interface StarDotSpec {
  readonly id: number;
  readonly leftPct: number;
  readonly topPct: number;
  readonly sizePx: number;
  readonly durationSec: number;
  readonly delaySec: number;
  readonly isFourPoint: boolean;
}

const STAR_SPECS: readonly StarDotSpec[] = [
  { id: 1, leftPct: 14, topPct: 19, sizePx: 10, durationSec: 3.1, delaySec: 0.2, isFourPoint: true },
  { id: 2, leftPct: 81, topPct: 16, sizePx: 8, durationSec: 3.6, delaySec: 1.1, isFourPoint: true },
  { id: 3, leftPct: 26, topPct: 68, sizePx: 9, durationSec: 2.9, delaySec: 0.6, isFourPoint: true },
  { id: 4, leftPct: 64, topPct: 63, sizePx: 8, durationSec: 3.4, delaySec: 1.5, isFourPoint: true },
  { id: 5, leftPct: 87, topPct: 48, sizePx: 10, durationSec: 3.8, delaySec: 0.4, isFourPoint: true },
  { id: 6, leftPct: 9, topPct: 44, sizePx: 3, durationSec: 2.8, delaySec: 0.8, isFourPoint: false },
  { id: 7, leftPct: 36, topPct: 22, sizePx: 3, durationSec: 3.5, delaySec: 1.8, isFourPoint: false },
  { id: 8, leftPct: 72, topPct: 31, sizePx: 4, durationSec: 4.1, delaySec: 0.5, isFourPoint: false },
  { id: 9, leftPct: 19, topPct: 83, sizePx: 3, durationSec: 3.3, delaySec: 1.3, isFourPoint: false },
  { id: 10, leftPct: 91, topPct: 78, sizePx: 4, durationSec: 3.9, delaySec: 0.9, isFourPoint: false },
  { id: 11, leftPct: 48, topPct: 12, sizePx: 3, durationSec: 2.7, delaySec: 1.9, isFourPoint: false },
  { id: 12, leftPct: 55, topPct: 85, sizePx: 3, durationSec: 3.2, delaySec: 0.3, isFourPoint: false },
];

interface StarrySparklesProps {
  readonly dense?: boolean;
}

const EXTRA_NIGHT_STARS: readonly StarDotSpec[] = [
  { id: 13, leftPct: 6, topPct: 12, sizePx: 3, durationSec: 3.4, delaySec: 0.7, isFourPoint: false },
  { id: 14, leftPct: 31, topPct: 39, sizePx: 4, durationSec: 2.9, delaySec: 1.6, isFourPoint: false },
  { id: 15, leftPct: 76, topPct: 11, sizePx: 4, durationSec: 3.7, delaySec: 0.1, isFourPoint: false },
  { id: 16, leftPct: 41, topPct: 76, sizePx: 3, durationSec: 3.0, delaySec: 1.2, isFourPoint: false },
  { id: 17, leftPct: 94, topPct: 24, sizePx: 3, durationSec: 4.0, delaySec: 0.6, isFourPoint: false },
  { id: 18, leftPct: 23, topPct: 53, sizePx: 3, durationSec: 3.5, delaySec: 1.4, isFourPoint: false },
  { id: 19, leftPct: 68, topPct: 89, sizePx: 4, durationSec: 3.2, delaySec: 0.8, isFourPoint: false },
  { id: 20, leftPct: 84, topPct: 66, sizePx: 3, durationSec: 2.8, delaySec: 1.7, isFourPoint: false },
];

export function StarrySparkles({ dense = false }: StarrySparklesProps) {
  const stars = dense ? [...STAR_SPECS, ...EXTRA_NIGHT_STARS] : STAR_SPECS;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      {stars.map((star) => {
        const style: CSSProperties = {
          left: `${star.leftPct}%`,
          top: `${star.topPct}%`,
          animationDelay: `${star.delaySec}s`,
          ["--star-duration" as string]: `${star.durationSec}s`,
        };

        return (
          <div
            key={star.id}
            style={style}
            className="animate-twinkle-star absolute text-[#f5d590]"
          >
            {star.isFourPoint ? (
              <svg
                width={star.sizePx}
                height={star.sizePx}
                viewBox="0 0 16 16"
                fill="currentColor"
              >
                <path d="M8 0L9.7 6.3L16 8L9.7 9.7L8 16L6.3 9.7L0 8L6.3 6.3L8 0Z" />
              </svg>
            ) : (
              <span
                className="block rounded-full bg-[#f5d590] shadow-[0_0_6px_rgba(245,213,144,0.85)]"
                style={{ width: star.sizePx, height: star.sizePx }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
