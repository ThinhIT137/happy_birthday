"use client";

import type { CSSProperties } from "react";

interface PetalSpec {
  readonly id: number;
  readonly leftPct: number;
  readonly sizePx: number;
  readonly durationSec: number;
  readonly delaySec: number;
  readonly driftPx: number;
  readonly rotateDeg: number;
  readonly tint: string;
}

const PETAL_SPECS: readonly PetalSpec[] = [
  { id: 1, leftPct: 8, sizePx: 14, durationSec: 11.5, delaySec: -2, driftPx: 46, rotateDeg: 280, tint: "#f7c7d1" },
  { id: 2, leftPct: 18, sizePx: 11, durationSec: 13.2, delaySec: -7, driftPx: -34, rotateDeg: -220, tint: "#fde6ea" },
  { id: 3, leftPct: 29, sizePx: 16, durationSec: 10.8, delaySec: -4, driftPx: 58, rotateDeg: 320, tint: "#f4b8c5" },
  { id: 4, leftPct: 42, sizePx: 12, durationSec: 14.0, delaySec: -9, driftPx: -48, rotateDeg: 240, tint: "#f9d5dc" },
  { id: 5, leftPct: 54, sizePx: 15, durationSec: 12.0, delaySec: -1, driftPx: 38, rotateDeg: -300, tint: "#f5c2cd" },
  { id: 6, leftPct: 67, sizePx: 11, durationSec: 13.5, delaySec: -6, driftPx: -40, rotateDeg: 210, tint: "#fcebef" },
  { id: 7, leftPct: 78, sizePx: 14, durationSec: 11.2, delaySec: -3, driftPx: 50, rotateDeg: 290, tint: "#f3b3c1" },
  { id: 8, leftPct: 89, sizePx: 13, durationSec: 12.8, delaySec: -8, driftPx: -52, rotateDeg: -250, tint: "#fad3dc" },
  { id: 9, leftPct: 95, sizePx: 12, durationSec: 14.5, delaySec: -5, driftPx: -26, rotateDeg: 260, tint: "#f7c7d1" },
  { id: 10, leftPct: 13, sizePx: 10, durationSec: 15.0, delaySec: -11, driftPx: 32, rotateDeg: 190, tint: "#fbe4e9" },
];

export function FallingPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {PETAL_SPECS.map((petal) => {
        const style: CSSProperties = {
          left: `${petal.leftPct}%`,
          top: "-10%",
          animationDelay: `${petal.delaySec}s`,
          ["--petal-duration" as string]: `${petal.durationSec}s`,
          ["--petal-drift" as string]: `${petal.driftPx}px`,
          ["--petal-rotate" as string]: `${petal.rotateDeg}deg`,
        };

        return (
          <svg
            key={petal.id}
            style={style}
            width={petal.sizePx}
            height={petal.sizePx}
            viewBox="0 0 24 24"
            className="animate-petal-fall absolute drop-shadow-[0_2px_6px_rgba(0,0,0,0.25)]"
          >
            <path
              d="M12 2C15.8 5.2 19.2 9.4 18.6 14.4C18.1 18.4 15.1 21.5 12 22C8.9 21.5 5.9 18.4 5.4 14.4C4.8 9.4 8.2 5.2 12 2Z"
              fill={petal.tint}
            />
          </svg>
        );
      })}
    </div>
  );
}
