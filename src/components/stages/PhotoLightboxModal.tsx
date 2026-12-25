"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import type { BirthdayPhoto } from "@/config/birthdayConfig";

interface PhotoLightboxModalProps {
  readonly photos: readonly BirthdayPhoto[];
  readonly activeIndex: number;
  readonly tapToCloseLabel: string;
  readonly onChangeIndex: (nextIndex: number) => void;
  readonly onClose: () => void;
}

export function PhotoLightboxModal({
  photos,
  activeIndex,
  tapToCloseLabel,
  onChangeIndex,
  onClose,
}: PhotoLightboxModalProps) {
  const safeIndex =
    ((activeIndex % photos.length) + photos.length) % photos.length;
  const activePhoto = photos[safeIndex];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        onChangeIndex((safeIndex - 1 + photos.length) % photos.length);
      } else if (event.key === "ArrowRight") {
        onChangeIndex((safeIndex + 1) % photos.length);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onChangeIndex, onClose, photos.length, safeIndex]);

  if (!activePhoto) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/88 px-5 py-8 backdrop-blur-xs"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex w-full max-w-[390px] flex-col items-center"
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#f6ead8]/15 bg-[#1a0c13] shadow-[0_24px_70px_rgba(0,0,0,0.8)]">
          <Image
            src={activePhoto.src}
            alt={activePhoto.alt}
            fill
            sizes="390px"
            className="object-cover"
          />

          {/* Subtle prev / next controls */}
          {photos.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  onChangeIndex((safeIndex - 1 + photos.length) % photos.length)
                }
                className="absolute top-1/2 left-2.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-[#f6ead8]/85 backdrop-blur-xs transition hover:bg-black/70"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => onChangeIndex((safeIndex + 1) % photos.length)}
                className="absolute top-1/2 right-2.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-[#f6ead8]/85 backdrop-blur-xs transition hover:bg-black/70"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          {/* Pagination dots */}
          <div className="pointer-events-none absolute inset-x-0 bottom-3.5 flex justify-center px-4">
            <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1.5 backdrop-blur-xs">
              {photos.map((photo, idx) => {
                const isCurrent = idx === safeIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    aria-label={`Photo ${idx + 1}`}
                    onClick={() => onChangeIndex(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      isCurrent
                        ? "w-4 bg-[#f6ead8]"
                        : "w-1.5 bg-[#f6ead8]/45 hover:bg-[#f6ead8]/75"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-4 font-[family-name:var(--font-sans-ui)] text-xs tracking-wide text-[#f6ead8]/55 transition hover:text-[#f6ead8]/90"
        >
          {tapToCloseLabel}
        </button>
      </div>
    </div>
  );
}
