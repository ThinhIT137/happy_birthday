export type StageKey =
  | "intro"
  | "candle"
  | "blackout"
  | "wish"
  | "mosaic"
  | "letter"
  | "card"
  | "sky";

export interface BirthdayPhoto {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
}

export interface BirthdayAppConfig {
  readonly day: number;
  readonly month: number;
  readonly defaultReceiver: string;
  readonly defaultSender: string;
  readonly cakeImageSrc: string;
  readonly musicSrc: string;
  readonly photos: readonly BirthdayPhoto[];
  readonly candleHoldDurationMs: number;
  readonly introDurationMs: number;
  readonly blackoutDurationMs: number;
}

export const BIRTHDAY_CONFIG: BirthdayAppConfig = {
  day: 25,
  month: 12,
  defaultReceiver: "con duyên húi",
  defaultSender: "Tớ",
  cakeImageSrc: "/images/cake.png",
  musicSrc: "/music/birthday.mp3",
  photos: [
    {
      id: "memory-1",
      src: "/04c7a6d1-e8f1-44c9-a8be-98ee930afc64.jpg",
      alt: "Kỷ niệm sinh nhật 1",
    },
    {
      id: "memory-2",
      src: "/167fd4c9-28e8-41bd-b3c9-9ba34fc19847.jpg",
      alt: "Kỷ niệm sinh nhật 2",
    },
    {
      id: "memory-3",
      src: "/3b3a8a88-c75b-49d1-a7ba-209690b66eff.jpg",
      alt: "Kỷ niệm sinh nhật 3",
    },
    {
      id: "memory-4",
      src: "/4e7a761c-564d-4545-8c19-9cc96021d2f7.jpg",
      alt: "Kỷ niệm sinh nhật 4",
    },
    {
      id: "memory-5",
      src: "/64ae9ca0-f9cd-4a27-ae9d-0b74dfb51303.jpg",
      alt: "Kỷ niệm sinh nhật 5",
    },
    {
      id: "memory-6",
      src: "/7adc83e9-4936-4f36-b365-5ff8ad640e04.jpg",
      alt: "Kỷ niệm sinh nhật 6",
    },
    {
      id: "memory-7",
      src: "/8db6a3b7-973a-4a11-9fcf-f23e659fc068.jpg",
      alt: "Kỷ niệm sinh nhật 7",
    },
    {
      id: "memory-8",
      src: "/a16c85db-2941-4b81-998d-ee257f698b7f.jpg",
      alt: "Kỷ niệm sinh nhật 8",
    },
    {
      id: "memory-9",
      src: "/c1469428-66c9-4b75-984c-fcec573f4517.jpg",
      alt: "Kỷ niệm sinh nhật 9",
    },
    {
      id: "memory-10",
      src: "/c5b42e5b-d1d7-4328-aee7-afcfd2bae774.jpg",
      alt: "Kỷ niệm sinh nhật 10",
    },
    {
      id: "memory-11",
      src: "/cf776bd1-c5c9-45ad-9644-4b1a6fcd3c15.jpg",
      alt: "Kỷ niệm sinh nhật 11",
    },
    {
      id: "memory-12",
      src: "/e22cfe15-e046-4c7b-bd62-35e65de39ef2.jpg",
      alt: "Kỷ niệm sinh nhật 12",
    },
    {
      id: "memory-13",
      src: "/e63b0205-1f9a-4bf7-a240-4d93293b19e1.jpg",
      alt: "Kỷ niệm sinh nhật 13",
    },
    {
      id: "memory-14",
      src: "/e8d478f6-37d2-42f6-b90e-3239e112d955.jpg",
      alt: "Kỷ niệm sinh nhật 14",
    },
    {
      id: "memory-15",
      src: "/efd2ee38-12ef-4057-a2a5-a0133c8c3dd6.jpg",
      alt: "Kỷ niệm sinh nhật 15",
    },
  ],
  candleHoldDurationMs: 2750,
  introDurationMs: 2400,
  blackoutDurationMs: 2500,
};
