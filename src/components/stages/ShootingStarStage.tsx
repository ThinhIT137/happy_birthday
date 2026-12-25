"use client";

import type { CSSProperties, MouseEvent } from "react";
import { useCallback, useState } from "react";
import { StarrySparkles } from "@/components/shared/StarrySparkles";

interface ShootingStarEvent {
  readonly id: number;
  readonly startX: number;
  readonly startY: number;
  readonly dx: number;
  readonly dy: number;
}

interface ShootingStarStageProps {
  readonly kicker: string;
  readonly heading: string;
  readonly wishLabel: string;
  readonly promptBefore: string;
  readonly starAriaLabel: string;
  readonly sentBadge: string;
  readonly sentMessage: string;
  readonly tapSkyHint: string;
  readonly backToCardCta: string;
  readonly restartCta: string;
  readonly onBackToCard: () => void;
  readonly onRestart: () => void;
}

export function ShootingStarStage({
  kicker,
  heading,
  wishLabel,
  promptBefore,
  starAriaLabel,
  sentBadge,
  sentMessage,
  tapSkyHint,
  backToCardCta,
  restartCta,
  onBackToCard,
  onRestart,
}: ShootingStarStageProps) {
  const [hasSentWish, setHasSentWish] = useState(false);
  const [shootingStars, setShootingStars] = useState<
    readonly ShootingStarEvent[]
  >([]);

  const spawnShootingStar = useCallback((startX: number, startY: number) => {
    const id = Date.now() + Math.floor(Math.random() * 10000);
    const dx = 220 + Math.random() * 160;
    const dy = -(130 + Math.random() * 90);

    setShootingStars((prev) => [...prev, { id, startX, startY, dx, dy }]);

    window.setTimeout(() => {
      setShootingStars((prev) => prev.filter((item) => item.id !== id));
    }, 1450);
  }, []);

  const handleLaunchPrimaryStar = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    const rect = event.currentTarget.getBoundingClientRect();
    spawnShootingStar(rect.left + rect.width / 2, rect.top + rect.height / 2);
    setHasSentWish(true);
  };

  const handleSkyClick = (event: MouseEvent<HTMLElement>) => {
    if (!hasSentWish) {
      return;
    }
    spawnShootingStar(event.clientX, event.clientY);
  };

  return (
    <section
      onClick={handleSkyClick}
      className={`animate-stage-fade-in relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-16 ${
        hasSentWish ? "cursor-crosshair" : ""
      }`}
    >
      <StarrySparkles dense />

      {/* Active shooting star streaks */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      >
        {shootingStars.map((star) => {
          const style: CSSProperties = {
            left: `${star.startX}px`,
            top: `${star.startY}px`,
            ["--shoot-dx" as string]: `${star.dx}px`,
            ["--shoot-dy" as string]: `${star.dy}px`,
          };
          return (
            <div key={star.id} style={style} className="animate-shooting-streak absolute">
              <div className="relative flex items-center">
                <span className="h-[2px] w-28 -rotate-[30deg] bg-gradient-to-l from-[#fff6da] via-[#f5cf78]/70 to-transparent blur-[0.5px]" />
                <span className="-ml-2 h-3 w-3 rounded-full bg-[#fff9e6] shadow-[0_0_20px_6px_rgba(245,207,120,0.9)]" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative z-20 flex max-w-md flex-col items-center text-center">
        <span className="lovegift-kicker">{kicker}</span>
        <h2 className="mt-2 text-[28px] leading-snug font-normal text-[#f6ead8] sm:text-[32px]">
          {heading}
        </h2>

        {!hasSentWish ? (
          <>
            <button
              type="button"
              aria-label={starAriaLabel}
              onClick={handleLaunchPrimaryStar}
              className="group relative my-10 flex h-24 w-24 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e9c882]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(245,207,120,0.42)_0%,transparent_72%)] transition-transform duration-300 group-hover:scale-125"
              />
              <svg
                viewBox="0 0 36 36"
                className="relative h-10 w-10 text-[#f4cf7a] drop-shadow-[0_0_16px_rgba(244,207,122,0.8)] transition-transform duration-300 group-hover:scale-110"
                fill="currentColor"
              >
                <path d="M18 0L21.5 14.5L36 18L21.5 21.5L18 36L14.5 21.5L0 18L14.5 14.5L18 0Z" />
              </svg>
            </button>

            <div className="rounded-full border border-[#e9c882]/45 bg-black/25 px-6 py-2 text-lg text-[#f6ead8]">
              “{wishLabel}”
            </div>

            <p className="mt-4 max-w-xs text-sm text-[#f6ead8]/75">
              {promptBefore}
            </p>
          </>
        ) : (
          <div className="animate-stage-fade-in mt-10 flex flex-col items-center">
            <p className="text-[22px] font-medium text-[#f4cf7a]">
              “{wishLabel}”
            </p>
            <p className="mt-2 text-lg font-medium text-[#f6ead8]">
              {sentBadge}
            </p>
            <p className="mt-4 max-w-[360px] text-[15px] leading-relaxed text-[#f6ead8]/75">
              {sentMessage}
            </p>
            <p className="mt-5 font-[family-name:var(--font-sans-ui)] text-xs text-[#f6ead8]/55">
              {tapSkyHint}
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onBackToCard();
          }}
          className="mt-9 rounded-full bg-[#c98a3a] px-7 py-2.5 font-[family-name:var(--font-sans-ui)] text-sm font-semibold text-[#241108] shadow-[0_0_24px_rgba(201,138,58,0.4)] transition-all hover:scale-[1.03] hover:bg-[#d79745]"
        >
          {backToCardCta}
        </button>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onRestart();
          }}
          className="mt-4 text-xs text-[#f6ead8]/65 underline underline-offset-4 transition hover:text-[#f6ead8]"
        >
          {restartCta}
        </button>
      </div>
    </section>
  );
}
