import type { Metadata } from "next";
import {
  Be_Vietnam_Pro,
  Cormorant_Garamond,
  Dancing_Script,
} from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif-display",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  variable: "--font-script-hand",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-ui",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chúc Mừng Sinh Nhật Con Duyên Húi 🎂",
  description:
    "Món quà sinh nhật tương tác: thổi nến, chọn điều ước, ghép ảnh trái tim, lá thư nhỏ và thả sao băng.",
};

interface RootLayoutProps {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="vi"
      className={`${cormorant.variable} ${dancingScript.variable} ${beVietnamPro.variable}`}
    >
      <body className="birthday-backdrop min-h-screen text-[#f6ead8] selection:bg-[#c98a3a]/30 selection:text-[#f6ead8]">
        {children}
      </body>
    </html>
  );
}
