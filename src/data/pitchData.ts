export interface RoadmapPhase {
  step: string;
  window: string;
  title: string;
  items: string[];
}

export const LAUNCH_ROADMAP: RoadmapPhase[] = [
  {
    step: "01",
    window: "วันที่ 1–15",
    title: "สร้างตัวตนและหลักสูตร",
    items: [
      "คุยกับสนและพี่ส้ม กำหนดบทบาทและภาพลักษณ์แบรนด์แม่ SON WELLNESS",
      "เชิญแพทย์ที่ปรึกษาและผู้เชี่ยวชาญร่วมตรวจหลักสูตร 10 ศาสตร์",
      "เริ่มให้สนฝึกถ่ายทอดเทคนิค Sleep Coaching & Breathwork",
    ],
  },
  {
    step: "02",
    window: "วันที่ 16–30",
    title: "สร้างคอนเทนต์และทดลองกิจกรรม",
    items: [
      "ถ่ายทำคลิปสั้นซีรีส์ “ก่อนนอนกับพี่สน” 20–30 คลิป พร้อมระบบผลิตต่อเนื่อง",
      "เปิดเว็บไซต์ SLEEP WITH SON รับลงทะเบียน Priority Waitlist & Sleep Club",
      "จัด Mini Workshop นำร่อง 20–30 คน เพื่อเก็บ Feedback และฟุตเทจจริง",
    ],
  },
  {
    step: "03",
    window: "วันที่ 31–60",
    title: "หาสปอนเซอร์และเปิดขายบัตร",
    items: [
      "นำเสนอพาร์ตเนอร์ 12 กลุ่ม (โรงแรม 5 ดาว, แบรนด์ที่นอน, เครื่องหอม, Smartwatch)",
      "เปิดขายบัตร Early Bird งานใหญ่ครั้งแรกผ่านเว็บและช่องทางโซเชียลของสน",
      "เตรียมระบบ Demo แอป SON Sleep AI และจุดสาธิต EEG หน้างาน",
    ],
  },
  {
    step: "04",
    window: "วันที่ 61–90",
    title: "เปิดตัว SLEEP WITH SON เต็มรูปแบบ",
    items: [
      "จัดงาน Grand Event 100–300 คน พร้อมเปิดตัว SON Sleep AI & Sleep Club",
      "เปิดพรีออเดอร์ SON Sleep Products ชุดแรก (Co-branding ไม่แบกสต๊อกหนัก)",
      "ต่อยอดสู่ Sleep Retreat ภูเก็ต/สมุย/เชียงใหม่ และตลาด Wellness Tourism จีน",
    ],
  },
];

export interface PartnerCategory {
  category: string;
  synergy: string;
}

export const PARTNER_CATEGORIES: PartnerCategory[] = [
  { category: "โรงแรมและรีสอร์ต 4–5 ดาว", synergy: "สถานที่จัดงาน Ballroom & Luxury Sleep Retreat" },
  { category: "โรงพยาบาลชั้นนำ", synergy: "แพทย์ที่ปรึกษาและการตรวจสุขภาพการนอนหลับ" },
  { category: "แบรนด์ที่นอน", synergy: "Main Sponsor และโซนทดลองนอนจริงหน้างาน" },
  { category: "แบรนด์หมอนและเครื่องนอน", synergy: "Co-branded SON Sleep Experience" },
  { category: "Smartwatch / Smart Ring", synergy: "เทคโนโลยีวัดแนวโน้มการนอนและเชื่อมแอป" },
  { category: "บริษัทประกันชีวิตและสุขภาพ", synergy: "กิจกรรม Privilege ส่งเสริมสุขภาพลูกค้า" },
  { category: "Wellness Center", synergy: "โปรแกรมฟื้นฟูร่างกายและสุขภาพองค์รวม" },
  { category: "แบรนด์เครื่องหอม", synergy: "Aromatherapy Workshop & Co-branding Sleep Mist" },
  { category: "สายการบิน", synergy: "แคมเปญการพักผ่อนและฟื้นตัวจาก Jet Lag" },
  { category: "องค์กรขนาดใหญ่", synergy: "Corporate Employee Sleep Wellness" },
  { category: "แบรนด์ชุดนอนพรีเมียม", synergy: "SON Sleepwear Collection พิเศษ" },
  { category: "สถาบันวิจัย", synergy: "งานวิจัยและข้อมูลพฤติกรรมการนอนของคนไทย" },
];

export const ECOSYSTEM_NODES = [
  { id: "event", label: "EVENT", sub: "มานอนกับพี่สน", angle: -90 },
  { id: "academy", label: "ACADEMY", sub: "หลักสูตรและโค้ช", angle: -30 },
  { id: "products", label: "PRODUCTS", sub: "สินค้าเพื่อการนอน", angle: 30 },
  { id: "sleepai", label: "SLEEP AI", sub: "แอปและเทคโนโลยี", angle: 90 },
  { id: "retreat", label: "RETREAT", sub: "โรงแรมและรีสอร์ต", angle: 150 },
  { id: "media", label: "MEDIA", sub: "คอนเทนต์และเสียง", angle: 210 },
];

export const BRAND_OPTIONS = [
  { name: "SLEEP WITH SON", positioning: "สนุก เป็นไวรัล เข้าถึงแฟนคลับ (กิจกรรมเรือธง)" },
  { name: "SON WELLNESS", positioning: "แบรนด์แม่ระดับองค์กร ขยายไปสุขภาพด้านอื่นได้" },
  { name: "SON SLEEP CLUB", positioning: "สร้างชุมชนสมาชิกและรายได้ต่อเนื่องระยะยาว" },
  { name: "SON SLEEP LAB", positioning: "วิทยาศาสตร์การนอน AI และเทคโนโลยี EEG" },
  { name: "THE ART OF SLEEP by SON", positioning: "ภาพลักษณ์หรูหรา เหมาะกับโรงแรม 5 ดาว & Retreat" },
];
