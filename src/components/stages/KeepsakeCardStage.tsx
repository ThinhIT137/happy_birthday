"use client";

import { FallingPetals } from "@/components/shared/FallingPetals";

interface KeepsakeCardStageProps {
  readonly kicker: string;
  readonly title: string;
  readonly fromLine: string;
  readonly wishMessage: string;
  readonly sendWishCta: string;
  readonly restartCta: string;
  readonly onSendWish: () => void;
  readonly onRestart: () => void;
}

export function KeepsakeCardStage({
  kicker,
  title,
  fromLine,
  wishMessage,
  sendWishCta,
  restartCta,
  onSendWish,
  onRestart,
}: KeepsakeCardStageProps) {
  return (
    <section className="animate-stage-fade-in relative flex min-h-screen w-full flex-col items-center justify-center px-5 py-16">
      <FallingPetals />

      <div className="relative z-20 flex w-full max-w-[450px] flex-col items-center">
        {/* Framed dark translucent keepsake card */}
        <div className="relative w-full rounded-2xl border border-[#f6ead8]/12 bg-black/40 px-7 py-10 text-center shadow-[0_24px_65px_rgba(0,0,0,0.55)] backdrop-blur-xs sm:px-10 sm:py-12">
          {/* Four subtle gold corner brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 left-3.5 h-5 w-5 border-t border-l border-[#d4af68]/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 right-3.5 h-5 w-5 border-t border-r border-[#d4af68]/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3.5 left-3.5 h-5 w-5 border-b border-l border-[#d4af68]/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 bottom-3.5 h-5 w-5 border-r border-b border-[#d4af68]/45"
          />

          <span className="lovegift-kicker">{kicker}</span>
          <h2 className="mt-3 text-[28px] leading-snug font-normal text-[#f6ead8] sm:text-[32px]">
            {title}
          </h2>
          <p className="mt-1.5 text-lg text-[#e0b86d]">{fromLine}</p>

          <div
            aria-hidden="true"
            className="mx-auto my-6 h-px w-16 bg-[#d4af68]/35"
          />

          <p className="mx-auto max-w-[340px] text-[15px] leading-relaxed text-[#f6ead8]/80 sm:text-base">
            {wishMessage}
          </p>
        </div>

        <button
          type="button"
          onClick={onSendWish}
          className="mt-8 rounded-full bg-[#c98a3a] px-7 py-3 font-[family-name:var(--font-sans-ui)] text-sm font-semibold text-[#241108] shadow-[0_0_28px_rgba(201,138,58,0.45)] transition-all hover:scale-[1.03] hover:bg-[#d79745]"
        >
          {sendWishCta}
        </button>

        <button
          type="button"
          onClick={onRestart}
          className="mt-4 text-xs text-[#f6ead8]/65 underline underline-offset-4 transition hover:text-[#f6ead8]"
        >
          {restartCta}
        </button>
      </div>
    </section>
  );
}
