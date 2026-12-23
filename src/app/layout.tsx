import type { Metadata } from "next";
import { K2D } from "next/font/google";
import { LocaleProvider } from "@/context/LocaleContext";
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
    "หลับลึก. ตื่นชัด. ใช้ชีวิตให้สุด. ประสบการณ์ดูแลการนอนหลับแบบองค์รวมโดย สน ยุกต์ ส่งไพศาล พร้อม SON Sleep Lab, คู่มือโภชนาการการนอน และ SON Sleep AI",
  openGraph: {
    title: "SLEEP WITH SON — มานอนกับพี่สน | SON WELLNESS",
    description:
      "Rest Better. Live Better. หลับลึก. ตื่นชัด. ใช้ชีวิตให้สุด. โดย สน ยุกต์ ส่งไพศาล",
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
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
