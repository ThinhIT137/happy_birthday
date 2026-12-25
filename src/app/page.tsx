import { BirthdayGiftExperience } from "@/components/BirthdayGiftExperience";
import { BIRTHDAY_CONFIG } from "@/config/birthdayConfig";

interface HomePageProps {
  readonly searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function readSingleParam(
  value: string | string[] | undefined,
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function parsePositiveInt(
  rawValue: string | undefined,
  fallback: number,
  min: number,
  max: number,
): number {
  if (!rawValue) {
    return fallback;
  }
  const parsed = Number.parseInt(rawValue, 10);
  if (Number.isNaN(parsed) || parsed < min || parsed > max) {
    return fallback;
  }
  return parsed;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const day = parsePositiveInt(
    readSingleParam(params.day),
    BIRTHDAY_CONFIG.day,
    1,
    31,
  );
  const month = parsePositiveInt(
    readSingleParam(params.month),
    BIRTHDAY_CONFIG.month,
    1,
    12,
  );
  const customReceiver = readSingleParam(params.receiver)?.trim() || undefined;
  const customSender = readSingleParam(params.sender)?.trim() || undefined;
  const initialAutoplay = readSingleParam(params.autoplay) === "1";
  const initialMuted = readSingleParam(params.muted) === "1";

  return (
    <BirthdayGiftExperience
      day={day}
      month={month}
      customReceiver={customReceiver}
      customSender={customSender}
      initialAutoplay={initialAutoplay}
      initialMuted={initialMuted}
    />
  );
}
