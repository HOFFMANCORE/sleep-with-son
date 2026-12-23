import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  IBM_Plex_Sans_Thai,
  Noto_Serif_Thai,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const notoSerifThai = Noto_Serif_Thai({
  variable: "--font-thai-serif",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600"],
});

const ibmPlexThai = IBM_Plex_Sans_Thai({
  variable: "--font-sans",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://sleep-with-son.vercel.app"
  ),
  title: "SLEEP WITH SON — มานอนกับพี่สน | SON WELLNESS",
  description:
    "เปลี่ยนการนอนให้เป็นศิลปะแห่งการใช้ชีวิต เวิร์กช็อปและประสบการณ์ดูแลการนอนหลับแบบองค์รวมโดย สน ยุกต์ ส่งไพศาล ผสาน 10 ศาสตร์ SON Sleep Method และเทคโนโลยี SON Sleep AI",
  openGraph: {
    title: "SLEEP WITH SON — มานอนกับพี่สน | SON WELLNESS",
    description:
      "Rest Better. Live Better. ประสบการณ์ดูแลการนอนหลับแบบองค์รวมระดับ 5 ดาว โดย สน ยุกต์ ส่งไพศาล",
    type: "website",
    locale: "th_TH",
    images: ["/images/hero-sanctuary.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${cormorant.variable} ${notoSerifThai.variable} ${ibmPlexThai.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
