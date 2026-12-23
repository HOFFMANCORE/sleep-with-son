import type { Metadata } from "next";
import { K2D } from "next/font/google";
import "./globals.css";

const k2d = K2D({
  variable: "--font-k2d",
  subsets: ["thai", "latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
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
    images: ["/images/hero-sanctuary.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={k2d.variable}>
      <body>{children}</body>
    </html>
  );
}
