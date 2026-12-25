"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { FallingPetals } from "@/components/shared/FallingPetals";
import { PhotoLightboxModal } from "@/components/stages/PhotoLightboxModal";
import type { BirthdayPhoto } from "@/config/birthdayConfig";
import {
  buildHeartTileCells,
  HEART_GRID_COLS,
  HEART_GRID_ROWS,
} from "@/utils/heartGridLayout";

interface HeartMosaicStageProps {
  readonly photos: readonly BirthdayPhoto[];
  readonly hint: string;
  readonly tileLabel: string;
  readonly preline: string;
  readonly title: string;
  readonly subline: string;
  readonly ctaLabel: string;
  readonly tapToCloseLabel: string;
  readonly onNext: () => void;
}

export function HeartMosaicStage({
  photos,
  hint,
  tileLabel,
  preline,
  title,
  subline,
  ctaLabel,
  tapToCloseLabel,
  onNext,
}: HeartMosaicStageProps) {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(
    null,
  );

  const cells = useMemo(
    () => buildHeartTileCells(photos.length),
    [photos.length],
  );

  return (
    <section className="animate-stage-fade-in relative flex min-h-screen w-full flex-col items-center justify-center px-5 py-14">
      <FallingPetals />

      <div className="relative z-20 flex w-full max-w-[440px] flex-col items-center">
        {/* Heart-shaped mosaic of photo tiles */}
        <div
          className="grid w-full max-w-[330px] gap-[3px] sm:max-w-[360px]"
          style={{
            gridTemplateColumns: `repeat(${HEART_GRID_COLS}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${HEART_GRID_ROWS}, minmax(0, 1fr))`,
          }}
        >
          {cells.map((cell) => {
            const photo = photos[cell.photoIndex];
            if (!photo) {
              return null;
            }
            return (
              <button
                key={cell.tileIndex}
                type="button"
                aria-label={tileLabel}
                onClick={() => setSelectedPhotoIndex(cell.photoIndex)}
                style={{
                  gridColumnStart: cell.col + 1,
                  gridRowStart: cell.row + 1,
                }}
                className="group relative aspect-square w-full overflow-hidden rounded-[4px] border border-[#f6ead8]/20 bg-[#231018] shadow-[0_2px_8px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:z-10 hover:scale-125 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e9c882]"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="48px"
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </button>
            );
          })}
        </div>

        <p className="mt-4 font-[family-name:var(--font-sans-ui)] text-xs text-[#f6ead8]/55">
          {hint}
        </p>

        <div className="mt-6 flex flex-col items-center text-center">
          <p className="text-[15px] text-[#f6ead8]/75 sm:text-base">
            {preline}
          </p>
          <h2 className="mt-1.5 text-[30px] leading-tight font-normal text-[#f6ead8] sm:text-[36px]">
            {title}
          </h2>
          <p className="mt-2 text-[15px] text-[#f6ead8]/75 sm:text-base">
            {subline}
          </p>

          <button
            type="button"
            onClick={onNext}
            className="mt-7 rounded-full border border-[#f6ead8]/30 bg-black/25 px-6 py-2.5 text-sm text-[#f6ead8] backdrop-blur-xs transition-all hover:border-[#e9c882]/70 hover:bg-[#c98a3a]/20"
          >
            {ctaLabel}
          </button>
        </div>
      </div>

      {selectedPhotoIndex !== null && (
        <PhotoLightboxModal
          photos={photos}
          activeIndex={selectedPhotoIndex}
          tapToCloseLabel={tapToCloseLabel}
          onChangeIndex={setSelectedPhotoIndex}
          onClose={() => setSelectedPhotoIndex(null)}
        />
      )}
    </section>
  );
}
