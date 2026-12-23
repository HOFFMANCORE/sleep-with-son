import type { Metadata } from "next";
import ExperiencePageClient from "@/components/ExperiencePageClient";

export const metadata: Metadata = {
  title: "4-Hour Deep Rest Event — อีเวนต์ 4 ชั่วโมง | SLEEP WITH SON",
  description:
    "กำหนดการประสบการณ์พักผ่อน 4 ชั่วโมงในห้อง Ballroom โรงแรม 5 ดาว พร้อมไฮไลต์ 16:20 น. มานอนกับพี่สน",
};

export default function ExperiencePage() {
  return <ExperiencePageClient />;
}
