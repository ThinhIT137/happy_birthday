"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { FallingPetals } from "@/components/shared/FallingPetals";
import type { BirthdayPhoto } from "@/config/birthdayConfig";

interface LetterStageProps {
  readonly kicker: string;
  readonly paragraphs: readonly string[];
  readonly signature: string;
  readonly ctaLabel: string;
  readonly polaroidPhoto: BirthdayPhoto;
  readonly onNext: () => void;
}

export function LetterStage({
  kicker,
  paragraphs,
  signature,
  ctaLabel,
  polaroidPhoto,
  onNext,
}: LetterStageProps) {
  const hasSignature = signature.trim().length > 0;
  const fullLines = useMemo(
    () => (hasSignature ? [...paragraphs, signature] : [...paragraphs]),
    [hasSignature, paragraphs, signature],
  );
  const fullText = useMemo(() => fullLines.join("\n\n"), [fullLines]);

  const [visibleChars, setVisibleChars] = useState(0);
  const isFinished = visibleChars >= fullText.length;

  useEffect(() => {
    setVisibleChars(0);
  }, [fullText]);

  useEffect(() => {
    if (visibleChars >= fullText.length) {
      return;
    }

    const timer = window.setTimeout(() => {
      setVisibleChars((prev) => Math.min(prev + 1, fullText.length));
    }, 34);

    return () => {
      window.clearTimeout(timer);
    };
  }, [fullText, visibleChars]);

  const revealedParagraphs = useMemo(() => {
    const sliced = fullText.slice(0, visibleChars);
    return sliced.split("\n\n");
  }, [fullText, visibleChars]);

  return (
    <section className="animate-stage-fade-in relative flex min-h-screen w-full flex-col items-center justify-center px-5 py-16">
      <FallingPetals />

      <div className="relative z-20 flex w-full max-w-[360px] flex-col items-center">
        <span className="lovegift-kicker mb-6">{kicker}</span>

        {/* Aged parchment paper + taped Polaroid */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => {
            if (!isFinished) {
              setVisibleChars(fullText.length);
            }
          }}
          onKeyDown={(event) => {
            if ((event.key === " " || event.key === "Enter") && !isFinished) {
              event.preventDefault();
              setVisibleChars(fullText.length);
            }
          }}
          className="relative w-full cursor-pointer rounded-[4px] border border-[#d6c297]/80 bg-[radial-gradient(ellipse_at_center,#f8eed3_0%,#efe0b9_75%,#e2cda0_100%)] px-7 pt-14 pb-10 text-[#3c271d] shadow-[0_24px_60px_rgba(0,0,0,0.6),inset_0_0_32px_rgba(148,110,60,0.18)] focus:outline-none sm:px-9 sm:pt-15 sm:pb-12"
        >
          {/* Tilted Polaroid taped to top-right corner */}
          <div className="pointer-events-none absolute -top-10 -right-5 z-20 rotate-[7deg] bg-[#faf7f0] p-1.5 pb-4 shadow-[0_10px_24px_rgba(0,0,0,0.45)]">
            <div
              aria-hidden="true"
              className="absolute -top-2.5 left-1/2 h-4 w-7 -translate-x-1/2 -rotate-2 bg-[#e8dcc0]/80 shadow-xs"
            />
            <div className="relative h-20 w-16 overflow-hidden bg-[#1e0e16]">
              <Image
                src={polaroidPhoto.src}
                alt={polaroidPhoto.alt}
                fill
                sizes="72px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="min-h-[300px] space-y-5 font-[family-name:var(--font-script-hand)] text-[20px] leading-[1.6] sm:text-[21px]">
            {revealedParagraphs.map((paragraph, idx) => {
              const isSignatureLine =
                hasSignature && isFinished && idx === fullLines.length - 1;
              return (
                <p
                  key={idx}
                  className={isSignatureLine ? "pt-2 text-right font-semibold" : ""}
                >
                  {paragraph}
                  {!isFinished && idx === revealedParagraphs.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-5 w-[1.5px] animate-pulse bg-[#5e3e2d] align-middle"
                    />
                  )}
                </p>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex min-h-[44px] items-center justify-center">
          {isFinished && (
            <button
              type="button"
              onClick={onNext}
              className="animate-stage-fade-in rounded-full border border-[#f6ead8]/30 bg-black/25 px-6 py-2.5 text-sm text-[#f6ead8] backdrop-blur-xs transition-all hover:border-[#e9c882]/70 hover:bg-[#c98a3a]/20"
            >
              {ctaLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
