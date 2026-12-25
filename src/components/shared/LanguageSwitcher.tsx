"use client";

import { Globe } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  LOCALE_OPTIONS,
  type LocaleCode,
} from "@/i18n/birthdayLocales";

interface LanguageSwitcherProps {
  readonly locale: LocaleCode;
  readonly onChangeLocale: (nextLocale: LocaleCode) => void;
}

export function LanguageSwitcher({
  locale,
  onChangeLocale,
}: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentOption =
    LOCALE_OPTIONS.find((item) => item.code === locale) ?? LOCALE_OPTIONS[0];

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleOutsidePointer = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointer);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointer);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 left-4 z-40 font-[family-name:var(--font-sans-ui)]"
    >
      {isOpen && (
        <ul
          role="listbox"
          aria-label="Language"
          className="mb-2 w-48 overflow-hidden rounded-2xl border border-[#f6ead8]/15 bg-[#1e0e16]/95 p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.6)] backdrop-blur-md"
        >
          {LOCALE_OPTIONS.map((option) => {
            const isSelected = option.code === locale;
            return (
              <li key={option.code} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChangeLocale(option.code);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                    isSelected
                      ? "bg-[#c98a3a]/25 text-[#f6ead8]"
                      : "text-[#f6ead8]/75 hover:bg-[#f6ead8]/10 hover:text-[#f6ead8]"
                  }`}
                >
                  <span aria-hidden="true">{option.flag}</span>
                  <span className="flex-1 font-medium">{option.label}</span>
                  <span className="text-[10px] tracking-wider text-[#f6ead8]/45">
                    {option.shortCode}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 rounded-full border border-[#f6ead8]/20 bg-[#1a0c13]/85 px-3.5 py-2 text-xs text-[#f6ead8]/90 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all hover:border-[#c98a3a]/55 hover:text-[#f6ead8]"
      >
        <Globe className="h-3.5 w-3.5 text-[#7ab4ff]" />
        <span className="text-[10px] font-semibold tracking-wider text-[#f6ead8]/75">
          {currentOption.shortCode}
        </span>
        <span className="font-medium">{currentOption.label}</span>
      </button>
    </div>
  );
}
