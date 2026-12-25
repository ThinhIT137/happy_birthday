"use client";

import { useCallback, useEffect, useState } from "react";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { MusicController } from "@/components/shared/MusicController";
import { BlackoutInterstitialStage } from "@/components/stages/BlackoutInterstitialStage";
import { CandleCakeStage } from "@/components/stages/CandleCakeStage";
import { HeartMosaicStage } from "@/components/stages/HeartMosaicStage";
import { IntroDateWheelStage } from "@/components/stages/IntroDateWheelStage";
import { KeepsakeCardStage } from "@/components/stages/KeepsakeCardStage";
import { LetterStage } from "@/components/stages/LetterStage";
import { ShootingStarStage } from "@/components/stages/ShootingStarStage";
import { WishSelectionStage } from "@/components/stages/WishSelectionStage";
import { BIRTHDAY_CONFIG, type StageKey } from "@/config/birthdayConfig";
import {
  BIRTHDAY_LOCALES,
  type LocaleCode,
  type WishId,
} from "@/i18n/birthdayLocales";

interface BirthdayGiftExperienceProps {
  readonly day: number;
  readonly month: number;
  readonly customReceiver?: string;
  readonly customSender?: string;
  readonly initialAutoplay: boolean;
  readonly initialMuted: boolean;
}

export function BirthdayGiftExperience({
  day,
  month,
  customReceiver,
  customSender,
  initialAutoplay,
  initialMuted,
}: BirthdayGiftExperienceProps) {
  const [stage, setStage] = useState<StageKey>("intro");
  const [locale, setLocale] = useState<LocaleCode>("vi");
  const [selectedWishId, setSelectedWishId] = useState<WishId>("happier");

  const strings = BIRTHDAY_LOCALES[locale];
  const receiver = customReceiver || strings.defaultReceiver;
  const sender = customSender || strings.defaultSender;

  useEffect(() => {
    document.title = strings.pageTitle;
  }, [strings.pageTitle]);

  const handleRestartToCandle = useCallback(() => {
    setStage("candle");
  }, []);

  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      {stage === "intro" && (
        <IntroDateWheelStage
          day={day}
          monthLabel={strings.formatMonth(month)}
          heading={strings.introHeading}
          durationMs={BIRTHDAY_CONFIG.introDurationMs}
          onComplete={() => setStage("candle")}
        />
      )}

      {stage === "candle" && (
        <CandleCakeStage
          cakeImageSrc={BIRTHDAY_CONFIG.cakeImageSrc}
          cakeAlt={strings.cakeAlt}
          preline={strings.candlePreline}
          heading={strings.candleHeading}
          promptIdle={strings.candlePromptIdle}
          promptHolding={strings.candlePromptHolding}
          candleAriaLabel={strings.candleAriaLabel}
          holdDurationMs={BIRTHDAY_CONFIG.candleHoldDurationMs}
          onExtinguished={() => setStage("blackout")}
        />
      )}

      {stage === "blackout" && (
        <BlackoutInterstitialStage
          line={strings.blackoutLine}
          durationMs={BIRTHDAY_CONFIG.blackoutDurationMs}
          onComplete={() => setStage("wish")}
        />
      )}

      {stage === "wish" && (
        <WishSelectionStage
          kicker={strings.wishKicker}
          heading={strings.wishHeading}
          wishes={strings.wishes}
          onSelectWish={(wishId) => {
            setSelectedWishId(wishId);
            setStage("mosaic");
          }}
        />
      )}

      {stage === "mosaic" && (
        <HeartMosaicStage
          photos={BIRTHDAY_CONFIG.photos}
          hint={strings.mosaicHint}
          tileLabel={strings.mosaicTileLabel}
          preline={strings.mosaicPreline}
          title={strings.formatMosaicTitle(receiver)}
          subline={strings.mosaicSubline}
          ctaLabel={strings.mosaicCta}
          tapToCloseLabel={strings.photoTapToClose}
          onNext={() => setStage("letter")}
        />
      )}

      {stage === "letter" && (
        <LetterStage
          kicker={strings.letterKicker}
          paragraphs={strings.letterParagraphs}
          signature={strings.formatLetterSignature(sender)}
          ctaLabel={strings.letterCta}
          polaroidPhoto={
            BIRTHDAY_CONFIG.photos[3] ?? BIRTHDAY_CONFIG.photos[0]
          }
          onNext={() => setStage("card")}
        />
      )}

      {stage === "card" && (
        <KeepsakeCardStage
          kicker={strings.cardKicker}
          title={strings.formatCardTitle(receiver)}
          fromLine={strings.formatCardFrom(sender)}
          wishMessage={strings.cardWishMessage}
          sendWishCta={strings.cardSendWishCta}
          restartCta={strings.cardRestartCta}
          onSendWish={() => setStage("sky")}
          onRestart={handleRestartToCandle}
        />
      )}

      {stage === "sky" && (
        <ShootingStarStage
          kicker={strings.skyKicker}
          heading={strings.skyHeading}
          wishLabel={strings.wishes[selectedWishId]}
          promptBefore={strings.skyPromptBefore}
          starAriaLabel={strings.skyStarAriaLabel}
          sentBadge={strings.skySentBadge}
          sentMessage={strings.skySentMessage}
          tapSkyHint={strings.skyTapSkyHint}
          backToCardCta={strings.skyBackToCardCta}
          restartCta={strings.cardRestartCta}
          onBackToCard={() => setStage("card")}
          onRestart={handleRestartToCandle}
        />
      )}

      <LanguageSwitcher locale={locale} onChangeLocale={setLocale} />

      <MusicController
        musicSrc={BIRTHDAY_CONFIG.musicSrc}
        initialAutoplay={initialAutoplay}
        initialMuted={initialMuted}
        onLabel={strings.musicOnLabel}
        offLabel={strings.musicOffLabel}
      />
    </main>
  );
}
