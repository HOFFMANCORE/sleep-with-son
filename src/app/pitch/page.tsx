import type { Metadata } from "next";
import PitchDeckClient from "@/components/PitchDeckClient";

export const metadata: Metadata = {
  title: "Executive Pitch & Business Model | SON WELLNESS — Sleep with Son",
  description:
    "Interactive Event Business Model Calculator, 90-Day Launch Roadmap, and Strategic Sponsorship Matrix for SON WELLNESS / Sleep with Son.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PitchPage() {
  return <PitchDeckClient />;
}
