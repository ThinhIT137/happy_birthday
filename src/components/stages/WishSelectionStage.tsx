"use client";

import type { WishId } from "@/i18n/birthdayLocales";

interface WishSelectionStageProps {
  readonly kicker: string;
  readonly heading: string;
  readonly wishes: Record<WishId, string>;
  readonly onSelectWish: (wishId: WishId) => void;
}

const WISH_ORDER: readonly WishId[] = [
  "happier",
  "lottery",
  "healthier",
  "peaceful",
];

function WishTagCard({
  label,
  onClick,
}: {
  readonly label: string;
  readonly onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex flex-col items-center pt-5 transition-transform duration-300 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e9c882]/70"
    >
      {/* Pink silk ribbon loop at the top */}
      <svg
        aria-hidden="true"
        viewBox="0 0 44 42"
        className="pointer-events-none absolute top-0 z-20 h-11 w-11 drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-105"
      >
        <path
          d="M17 34 C12 20, 11 6, 19 3 C24 1, 27 8, 24 21 L22 34 Z"
          fill="#f2c4ca"
          stroke="#d79ca5"
          strokeWidth="1"
        />
        <path
          d="M25 34 C23 22, 26 9, 32 7 C37 6, 37 15, 29 28 L26 35 Z"
          fill="#e7aeb7"
          stroke="#cc8e98"
          strokeWidth="1"
        />
      </svg>

      {/* Cream & gold scalloped omamori-style wish tag */}
      <div className="relative flex h-[176px] w-[124px] flex-col items-center justify-center overflow-hidden rounded-b-[14px] border border-[#d6b676]/85 bg-[#f7eedc] px-3 text-center shadow-[0_14px_32px_rgba(0,0,0,0.5),inset_0_0_0_2px_rgba(255,250,240,0.75)] transition-shadow duration-300 group-hover:shadow-[0_18px_38px_rgba(233,200,130,0.28)] sm:h-[192px] sm:w-[136px]">
        {/* Scalloped top shoulder via SVG border/wave pattern */}
        <svg
          aria-hidden="true"
          viewBox="0 0 136 192"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        >
          <defs>
            <pattern
              id="seigaiha"
              width="28"
              height="14"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 14 A14 14 0 0 1 28 14 M4 14 A10 10 0 0 1 24 14 M8 14 A6 6 0 0 1 20 14"
                fill="none"
                stroke="#c9a562"
                strokeWidth="0.9"
              />
            </pattern>
          </defs>
          <rect width="136" height="192" fill="url(#seigaiha)" />
        </svg>

        {/* Brass grommet hole */}
        <div
          aria-hidden="true"
          className="absolute top-3.5 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-[2.5px] border-[#b7893a] bg-[#2c1520] shadow-inner"
        />

        {/* Wish label */}
        <span className="relative z-10 text-[15px] leading-snug font-medium text-[#4a2b20] sm:text-[16px]">
          {label}
        </span>

        {/* Delicate cherry blossom cluster at bottom-left */}
        <svg
          aria-hidden="true"
          viewBox="0 0 60 54"
          className="pointer-events-none absolute bottom-1.5 left-1.5 h-12 w-12"
        >
          <path
            d="M6 48 Q20 34 36 22"
            fill="none"
            stroke="#7d5d4e"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <g transform="translate(18 36)">
            <circle cx="0" cy="-5" r="4" fill="#f4b7c2" />
            <circle cx="5" cy="-1" r="4" fill="#f7c7d0" />
            <circle cx="3" cy="5" r="4" fill="#f4b7c2" />
            <circle cx="-3" cy="5" r="4" fill="#f7c7d0" />
            <circle cx="-5" cy="-1" r="4" fill="#f4b7c2" />
            <circle cx="0" cy="0" r="2.2" fill="#e6a955" />
          </g>
          <g transform="translate(33 23) scale(0.72)">
            <circle cx="0" cy="-5" r="4" fill="#f7c7d0" />
            <circle cx="5" cy="-1" r="4" fill="#f4b7c2" />
            <circle cx="3" cy="5" r="4" fill="#f7c7d0" />
            <circle cx="-3" cy="5" r="4" fill="#f4b7c2" />
            <circle cx="-5" cy="-1" r="4" fill="#f7c7d0" />
            <circle cx="0" cy="0" r="2.2" fill="#e6a955" />
          </g>
        </svg>
      </div>
    </button>
  );
}

export function WishSelectionStage({
  kicker,
  heading,
  wishes,
  onSelectWish,
}: WishSelectionStageProps) {
  return (
    <section className="animate-stage-fade-in relative flex min-h-screen w-full flex-col items-center justify-center px-5 py-16">
      <div className="flex max-w-md flex-col items-center text-center">
        <span className="lovegift-kicker mb-2">{kicker}</span>
        <h2 className="mb-8 max-w-[360px] text-[24px] leading-snug font-normal text-[#f6ead8] sm:text-[28px]">
          {heading}
        </h2>

        <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:gap-x-8 sm:gap-y-6">
          {WISH_ORDER.map((wishId) => (
            <WishTagCard
              key={wishId}
              label={wishes[wishId]}
              onClick={() => onSelectWish(wishId)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
