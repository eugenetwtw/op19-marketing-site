import type { Metadata } from "next";
import { Noto_Sans_TC, Noto_Serif_TC } from "next/font/google";
import { book } from "@/lib/content";
import "./globals.css";

const notoSans = Noto_Sans_TC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans",
  display: "swap",
});

const notoSerif = Noto_Serif_TC({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-noto-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "基督徒的怪異行為和瘋狂想法｜張渝江",
  description: `一本用反諷語氣向非基督徒傳遞福音的書。張渝江以工程師、法律人、財經經理人與資安稽核員的眼光，對基督教做一場誠實的盡職調查。${book.donationNote}`,
  openGraph: {
    title: "基督徒的怪異行為和瘋狂想法",
    description: `一本用反諷語氣向非基督徒傳遞福音的書。${book.donationNote}`,
    locale: "zh_TW",
    type: "website",
    images: ["/images/01_cover_front.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant"
      className={`${notoSans.variable} ${notoSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
