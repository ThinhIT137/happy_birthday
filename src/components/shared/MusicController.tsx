"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MusicBoxSynthesizer } from "@/utils/musicSynthesizer";

interface MusicControllerProps {
  readonly musicSrc: string;
  readonly initialAutoplay: boolean;
  readonly initialMuted: boolean;
  readonly onLabel: string;
  readonly offLabel: string;
}

export function MusicController({
  musicSrc,
  initialAutoplay,
  initialMuted,
  onLabel,
  offLabel,
}: MusicControllerProps) {
  const [isPlaying, setIsPlaying] = useState(
    initialAutoplay && !initialMuted,
  );
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<MusicBoxSynthesizer | null>(null);
  const useExternalAudioRef = useRef(false);

  useEffect(() => {
    const synth = new MusicBoxSynthesizer();
    synthRef.current = synth;

    return () => {
      synth.dispose();
      synthRef.current = null;
    };
  }, []);

  useEffect(() => {
    const audioEl = audioRef.current;

    if (!isPlaying) {
      if (audioEl && !audioEl.paused) {
        audioEl.pause();
      }
      synthRef.current?.stop();
      return;
    }

    if (useExternalAudioRef.current && audioEl) {
      void audioEl.play().catch(() => {
        synthRef.current?.start();
      });
      return;
    }

    synthRef.current?.start();
  }, [isPlaying]);

  return (
    <>
      <audio
        ref={audioRef}
        src={musicSrc}
        loop
        preload="none"
        onCanPlayThrough={() => {
          useExternalAudioRef.current = true;
        }}
        onError={() => {
          useExternalAudioRef.current = false;
        }}
      />
      <button
        type="button"
        aria-pressed={isPlaying}
        onClick={() => setIsPlaying((prev) => !prev)}
        className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full border border-[#f6ead8]/20 bg-[#1a0c13]/85 px-3.5 py-2 font-[family-name:var(--font-sans-ui)] text-xs text-[#f6ead8]/85 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all hover:border-[#c98a3a]/55 hover:text-[#f6ead8]"
      >
        {isPlaying ? (
          <Volume2 className="h-3.5 w-3.5 text-[#e6b667]" />
        ) : (
          <VolumeX className="h-3.5 w-3.5 text-[#f6ead8]/55" />
        )}
        <span>{isPlaying ? onLabel : offLabel}</span>
      </button>
    </>
  );
}
