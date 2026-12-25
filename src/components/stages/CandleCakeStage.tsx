"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { PartyGarland } from "@/components/shared/PartyGarland";

interface CandleCakeStageProps {
  readonly cakeImageSrc: string;
  readonly cakeAlt: string;
  readonly preline: string;
  readonly heading: string;
  readonly promptIdle: string;
  readonly promptHolding: string;
  readonly candleAriaLabel: string;
  readonly holdDurationMs: number;
  readonly onExtinguished: () => void;
}

const RING_RADIUS = 46;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function CandleCakeStage({
  cakeImageSrc,
  cakeAlt,
  preline,
  heading,
  promptIdle,
  promptHolding,
  candleAriaLabel,
  holdDurationMs,
  onExtinguished,
}: CandleCakeStageProps) {
  const [holdProgress, setHoldProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [isExtinguished, setIsExtinguished] = useState(false);

  const rafRef = useRef<number | null>(null);
  const holdStartRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  const stopAnimationFrame = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const beginHold = useCallback(() => {
    if (completedRef.current) {
      return;
    }
    setIsHolding(true);
    holdStartRef.current = performance.now() - holdProgress * holdDurationMs;

    const tick = (now: number) => {
      if (holdStartRef.current === null || completedRef.current) {
        return;
      }
      const elapsed = now - holdStartRef.current;
      const nextProgress = Math.min(elapsed / holdDurationMs, 1);
      setHoldProgress(nextProgress);

      if (nextProgress >= 1) {
        completedRef.current = true;
        setIsHolding(false);
        setIsExtinguished(true);
        stopAnimationFrame();
        window.setTimeout(() => {
          onExtinguished();
        }, 700);
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    stopAnimationFrame();
    rafRef.current = window.requestAnimationFrame(tick);
  }, [holdDurationMs, holdProgress, onExtinguished, stopAnimationFrame]);

  const cancelHold = useCallback(() => {
    if (completedRef.current) {
      return;
    }
    setIsHolding(false);
    stopAnimationFrame();
    holdStartRef.current = null;
    setHoldProgress(0);
  }, [stopAnimationFrame]);

  useEffect(() => {
    return () => {
      stopAnimationFrame();
    };
  }, [stopAnimationFrame]);

  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - holdProgress);

  return (
    <section className="animate-stage-fade-in relative flex min-h-screen w-full flex-col items-center justify-center px-5 py-6 select-none">
      {/* Party garland positioned behind the top of the cake */}
      <div className="relative flex w-full max-w-[480px] flex-col items-center">
        <div className="pointer-events-none z-0 -mb-8 max-w-[420px]">
          <PartyGarland />
        </div>

        {/* Interactive Cake & Candle container */}
        <div
          role="button"
          tabIndex={0}
          aria-label={candleAriaLabel}
          onPointerDown={(event) => {
            event.preventDefault();
            beginHold();
          }}
          onPointerUp={cancelHold}
          onPointerLeave={cancelHold}
          onPointerCancel={cancelHold}
          onKeyDown={(event) => {
            if ((event.key === " " || event.key === "Enter") && !event.repeat) {
              event.preventDefault();
              beginHold();
            }
          }}
          onKeyUp={(event) => {
            if (event.key === " " || event.key === "Enter") {
              event.preventDefault();
              cancelHold();
            }
          }}
          className="animate-lovegift-sway relative z-10 flex cursor-pointer touch-none flex-col items-center rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e9c882]/60"
        >
          {/* Candle + Flame + Hold Progress Ring */}
          <div className="relative z-20 -mb-[44px] translate-x-1.5 flex flex-col items-center">
            <div className="relative h-[104px] w-[104px]">
              {/* Hold circular SVG progress ring */}
              <svg
                viewBox="0 0 104 104"
                className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx="52"
                  cy="52"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="rgba(246, 234, 216, 0.14)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="52"
                  cy="52"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#f4c76e"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>

              {/* Warm glow halo around the flame */}
              {!isExtinguished && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[18px] left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,190,95,0.42)_0%,rgba(255,140,60,0.12)_50%,transparent_75%)] transition-transform duration-200"
                  style={{
                    transform: `translateX(-50%) scale(${1 - holdProgress * 0.45})`,
                    opacity: 1 - holdProgress * 0.55,
                  }}
                />
              )}

              {/* Rising sparkle motes */}
              {!isExtinguished && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-1"
                >
                  <span
                    className="animate-lovegift-mote absolute left-[46%] h-1 w-1 rounded-full bg-[#ffe5a3]"
                    style={{ animationDelay: "0s" }}
                  />
                  <span
                    className="animate-lovegift-mote absolute left-[56%] h-1.5 w-1.5 rounded-full bg-[#ffd27d]"
                    style={{ animationDelay: "0.7s" }}
                  />
                  <span
                    className="animate-lovegift-mote absolute left-[41%] h-1 w-1 rounded-full bg-[#fff1c9]"
                    style={{ animationDelay: "1.4s" }}
                  />
                  <span
                    className="animate-lovegift-mote absolute left-[52%] h-1 w-1 rounded-full bg-[#ffc266]"
                    style={{ animationDelay: "2.0s" }}
                  />
                </div>
              )}

              {/* Multi-layer CSS flickering flame */}
              {!isExtinguished ? (
                <div
                  aria-hidden="true"
                  className="animate-lovegift-flicker pointer-events-none absolute bottom-[36px] left-1/2 h-[34px] w-[18px]"
                  style={{
                    opacity: Math.max(0.25, 1 - holdProgress * 0.65),
                  }}
                >
                  <div className="absolute inset-0 rounded-[50%_50%_50%_50%/68%_68%_32%_32%] bg-[radial-gradient(ellipse_at_50%_75%,#fff8db_0%,#ffc94d_48%,#ff6d1f_88%,transparent_100%)] shadow-[0_0_16px_rgba(255,175,65,0.8)]" />
                  <div className="absolute right-[4px] bottom-[3px] left-[4px] h-[16px] rounded-[50%_50%_50%_50%/70%_70%_30%_30%] bg-[#fffbe8]" />
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className="animate-smoke-wisp pointer-events-none absolute bottom-[40px] left-1/2 h-6 w-3 -translate-x-1/2 rounded-full bg-[#f6ead8]/45 blur-xs"
                />
              )}

              {/* Wick */}
              <div
                aria-hidden="true"
                className="absolute bottom-[30px] left-1/2 h-2 w-[2px] -translate-x-1/2 rounded-full bg-[#3a2016]"
              />

              {/* Striped gold-and-cream candle body */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-1/2 h-[32px] w-[10px] -translate-x-1/2 rounded-t-[3px] bg-[repeating-linear-gradient(135deg,#f6ead8_0px,#f6ead8_4px,#c89d54_4px,#c89d54_7px)] shadow-[inset_-2px_0_4px_rgba(60,30,15,0.28),0_2px_6px_rgba(0,0,0,0.35)]"
              />
            </div>
          </div>

          {/* Watercolor 2-tier cake */}
          <div className="relative w-[195px] sm:w-[220px]">
            <Image
              src={cakeImageSrc}
              alt={cakeAlt}
              width={525}
              height={865}
              priority
              draggable={false}
              className="pointer-events-none h-auto w-full select-none object-contain drop-shadow-[0_20px_38px_rgba(0,0,0,0.52)]"
            />
          </div>
        </div>

        {/* Prompt typography */}
        <div className="mt-2 flex flex-col items-center text-center">
          <p className="text-[20px] leading-relaxed text-[#f6ead8]/90 sm:text-[24px]">
            {preline}
          </p>
          <p className="mt-0.5 text-[16px] leading-relaxed text-[#f6ead8]/75 sm:text-[18px]">
            {heading}
          </p>

          <p
            className={`mt-3 font-[family-name:var(--font-sans-ui)] text-xs tracking-wide transition-colors duration-200 sm:text-[13px] ${
              isHolding ? "text-[#f4c76e]" : "text-[#f6ead8]/65"
            }`}
          >
            {isHolding ? promptHolding : promptIdle}
          </p>
        </div>
      </div>
    </section>
  );
}
