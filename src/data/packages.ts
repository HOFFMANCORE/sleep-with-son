import type { Locale } from "./translations";

export interface FlagshipPass {
  id: string;
  sessions: Record<Locale, string>;
  price: string;
  perSession: Record<Locale, string>;
  savings?: Record<Locale, string>;
  featured?: boolean;
  features: Record<Locale, string[]>;
}

export const FLAGSHIP_PASSES: FlagshipPass[] = [
  {
    id: "single-pass",
    sessions: {
      th: "นอนกับพี่สน 1 ครั้ง",
      en: "1-Session Sanctuary Pass",
      zh: "单次深度疗愈席位",
    },
    price: "฿4,590",
    perSession: {
      th: "สำหรับเริ่มต้นสัมผัสประสบการณ์ครบ 4 ชั่วโมง",
      en: "Full 4-hour signature experience",
      zh: "完整体验 4 小时五星级睡眠工坊",
    },
    features: {
      th: [
        "เข้าร่วมเวิร์กช็อป 4 ชม. ในโรงแรมระดับ 5 ดาว",
        "ครบ 5 กิจกรรมหลัก (Yoga, Breathwork, Sound Bath, Aroma, AI)",
        "รับแผนปรับพฤติกรรมการนอน 7 วัน & ชุด Welcome Kit",
        "สิทธิ์ทดลอง SON Sleep AI & เสียงนำผ่อนคลายก่อนนอน",
      ],
      en: [
        "Full 4-hour 5-star hotel ballroom immersion",
        "Yoga, Breathwork, Sound Bath, Aromatherapy & AI Tracking",
        "Personal 7-Day Sleep Blueprint & Welcome Kit",
        "SON Sleep AI preview & guided bedtime audio access",
      ],
      zh: [
        "五星级酒店 4 小时沉浸式睡眠疗愈工坊",
        "涵盖瑜伽、呼吸法、颂钵声浴、芳疗与智能睡眠监测",
        "赠送 7 天睡眠计划与专属迎宾礼盒",
        "优先体验 SON Sleep AI 与睡前语音引导",
      ],
    },
  },
  {
    id: "ten-pass",
    sessions: {
      th: "นอนกับพี่สน 10 ครั้ง",
      en: "10-Session Restorative Club",
      zh: "10 次深度好眠会员卡",
    },
    price: "฿39,900",
    perSession: {
      th: "เฉลี่ย ฿3,990 / ครั้ง · สร้างนิสัยหลับลึกต่อเนื่อง",
      en: "฿3,990 / session · Build lasting nightly habits",
      zh: "折合 ฿3,990 / 次 · 持续养成深睡习惯",
    },
    savings: {
      th: "คุ้มกว่า 13%",
      en: "Save 13%",
      zh: "立省 13%",
    },
    features: {
      th: [
        "สิทธิ์เข้าร่วมเวิร์กช็อปต่อเนื่อง 10 ครั้ง (เลือกธีม/รอบได้)",
        "สมาชิก SON Sleep Club พร้อมโปรแกรมปรับการนอน 21 วัน",
        "ชุด SON Sleep Kit พรีเมียม (หมอน/ผ้าปิดตา/สเปรย์หอม)",
        "สิทธิ์จองที่นั่งโซนหน้าก่อนรอบบุคคลทั่วไป",
      ],
      en: [
        "10 flexible workshop & themed restorative passes",
        "SON Sleep Club membership + 21-Day Habit Program",
        "Signature SON Sleep Kit (mask, mist & essential oil)",
        "Priority front-zone seating before general release",
      ],
      zh: [
        "10 次灵活预约名额（可选不同主题专场）",
        "SON Sleep Club 会籍与 21 天睡眠重塑计划",
        "尊享 SON 睡眠礼盒（真丝眼罩、枕头喷雾、精油）",
        "优先选座与 VIP 专属通道",
      ],
    },
  },
  {
    id: "twenty-pass",
    sessions: {
      th: "นอนกับพี่สน 20 ครั้ง",
      en: "20-Session Inner Sanctuary VIP",
      zh: "20 次尊享黑金会员卡",
    },
    price: "฿59,000",
    perSession: {
      th: "เฉลี่ย ฿2,950 / ครั้ง · ดูแลการนอนครบวงจรตลอดปี",
      en: "฿2,950 / session · Year-round sleep transformation",
      zh: "折合 ฿2,950 / 次 · 全年睡眠焕新礼遇",
    },
    savings: {
      th: "คุ้มที่สุด 35% · VIP",
      en: "Best Value · Save 35%",
      zh: "超值立省 35% · VIP",
    },
    featured: true,
    features: {
      th: [
        "สิทธิ์เข้าร่วมกิจกรรม 20 ครั้ง พร้อมโซนที่นั่ง VIP ใกล้ชิด",
        "โปรแกรมปรับพฤติกรรมการนอน 90 วัน + SON Sleep AI เต็มรูปแบบ",
        "ตรวจติดตามแนวโน้มการนอนด้วย Wearable / EEG Session พิเศษ",
        "สิทธิ์เชิญแขกพิเศษและส่วนลด Luxury Sleep Retreat ตลอดปี",
      ],
      en: [
        "20 sessions with reserved VIP sanctuary lounge seating",
        "Full 90-Day Sleep Transformation + SON Sleep AI full access",
        "Dedicated wearable trend review & EEG relaxation session",
        "Guest privileges & preferred Luxury Retreat pricing",
      ],
      zh: [
        "20 次尊享席位与 VIP 前排专属疗愈区",
        "90 天全周期睡眠重塑计划 + SON Sleep AI 全权限",
        "专属穿戴设备数据分析与 EEG 脑波体验环节",
        "尊享亲友携伴礼遇与奢华睡眠静修营专属折扣",
      ],
    },
  },
];

export interface ProgramTier {
  id: string;
  name: string;
  capacity: Record<Locale, string>;
  price: Record<Locale, string>;
  desc: Record<Locale, string>;
}

export const FULL_PROGRAM_TIERS: ProgramTier[] = [
  {
    id: "online",
    name: "Sleep with Son Online",
    capacity: { th: "ไม่จำกัด", en: "Unlimited", zh: "不限人数" },
    price: { th: "฿390 – 990 / คน", en: "฿390 – 990", zh: "฿390 – 990 / 人" },
    desc: {
      th: "คลาสออนไลน์และเสียงนำผ่อนคลายก่อนนอนสำหรับเริ่มต้นที่บ้าน",
      en: "Live online sessions & guided bedtime audio from home",
      zh: "线上睡眠课堂与居家睡前语音引导",
    },
  },
  {
    id: "mini",
    name: "Sleep with Son Mini Workshop",
    capacity: { th: "20 – 30 คน", en: "20 – 30 guests", zh: "20 – 30 人" },
    price: { th: "฿1,990 / คน", en: "฿1,990", zh: "฿1,990 / 人" },
    desc: {
      th: "เวิร์กช็อปกลุ่มเล็กใกล้ชิด ทดลองครบทั้ง Breathwork & Sound Healing",
      en: "Intimate studio workshop with close guidance",
      zh: "精品小班近距离体验呼吸法与颂钵声浴",
    },
  },
  {
    id: "grand",
    name: "Sleep with Son Grand Event",
    capacity: { th: "100 – 500 คน", en: "100 – 500 guests", zh: "100 – 500 人" },
    price: { th: "฿2,990 / คน", en: "฿2,990", zh: "฿2,990 / 人" },
    desc: {
      th: "อีเวนต์เรือธงในห้อง Ballroom โรงแรม 4–5 ดาว พร้อม Deep Rest Session",
      en: "Flagship 5-star ballroom experience & collective Deep Rest",
      zh: "五星级宴会厅旗舰盛会与全场共眠环节",
    },
  },
  {
    id: "vip",
    name: "VIP Sleep Experience",
    capacity: { th: "20 – 50 คน", en: "20 – 50 guests", zh: "20 – 50 人" },
    price: { th: "฿5,990 / คน", en: "฿5,990", zh: "฿5,990 / 人" },
    desc: {
      th: "โซน VIP ใกล้ชิด พร้อมชุด SON Sleep Kit และช่วง Q&A / ถ่ายภาพพิเศษ",
      en: "Front-row VIP lounge, Sleep Kit & exclusive Q&A photo moment",
      zh: "前排 VIP 礼遇、专属睡眠礼盒与近距离交流合影",
    },
  },
  {
    id: "retreat-2d",
    name: "Sleep Retreat 2 วัน 1 คืน",
    capacity: { th: "30 – 100 คน", en: "30 – 100 guests", zh: "30 – 100 人" },
    price: { th: "฿12,900 / คน", en: "฿12,900", zh: "฿12,900 / 人" },
    desc: {
      th: "ทริปพักผ่อนและรีเซ็ตการนอนที่รีสอร์ตชั้นนำ (กรุงเทพฯ / หัวหิน / เชียงใหม่)",
      en: "Overnight resort sleep reset in Hua Hin, Chiang Mai or Bangkok",
      zh: "两天一夜精品度假村睡眠重启之旅（曼谷/华欣/清迈）",
    },
  },
  {
    id: "retreat-3d",
    name: "Luxury Sleep Retreat 3 วัน 2 คืน",
    capacity: { th: "15 – 30 คน", en: "15 – 30 guests", zh: "15 – 30 人" },
    price: { th: "฿29,900 / คน", en: "฿29,900", zh: "฿29,900 / 人" },
    desc: {
      th: "ประสบการณ์ Wellness Tourism ระดับพรีเมียมที่ภูเก็ต / สมุย ครบ 10 ศาสตร์",
      en: "Ultra-luxury Phuket / Samui sanctuary immersion across all 10 pillars",
      zh: "普吉/苏梅三天两夜顶级奢华深度睡眠疗愈之旅",
    },
  },
  {
    id: "private",
    name: "Private Sleep Coaching Program",
    capacity: { th: "รายบุคคล (1:1)", en: "1-on-1 Private", zh: "一对一私教" },
    price: { th: "฿19,900", en: "฿19,900", zh: "฿19,900" },
    desc: {
      th: "วางแผนปรับกิจวัตรการนอนเฉพาะบุคคลร่วมกับทีมผู้เชี่ยวชาญและ AI Tracking",
      en: "Bespoke 1-on-1 sleep habit design with specialist & AI tracking",
      zh: "专属一对一睡眠习惯重塑与 AI 追踪指导",
    },
  },
  {
    id: "corporate",
    name: "Corporate Sleep Wellness",
    capacity: { th: "ต่อองค์กร", en: "Per Organization", zh: "企业专场" },
    price: { th: "฿80,000 – 350,000 / งาน", en: "฿80,000 – 350,000", zh: "฿80,000 – 350,000 / 场" },
    desc: {
      th: "ยกระดับสุขภาวะและประสิทธิภาพการทำงานให้ผู้บริหารและทีมงานในองค์กร",
      en: "Executive & employee burnout recovery and sleep performance workshops",
      zh: "助力企业高管与团队缓解倦怠、提升睡眠与专注表现",
    },
  },
];

export interface SleepProduct {
  enName: string;
  desc: Record<Locale, string>;
}

export const SON_PRODUCTS: SleepProduct[] = [
  {
    enName: "SON Sleep Mist",
    desc: { th: "สเปรย์ฉีดหมอนกลิ่นผ่อนคลาย", en: "Botanical pillow mist", zh: "植物舒缓枕头喷雾" },
  },
  {
    enName: "SON Sleep Oil",
    desc: { th: "น้ำมันหอมระเหยเบลนด์พิเศษก่อนนอน", en: "Signature calming essential oil", zh: "专属晚安芳疗精油" },
  },
  {
    enName: "SON Sleep Mask",
    desc: { th: "ผ้าปิดตาพรีเมียมสัมผัสนุ่มสนิทแสง", en: "Mulberry silk blackout mask", zh: "遮光真丝奢华眼罩" },
  },
  {
    enName: "SON Sleep Tea",
    desc: { th: "ชาสมุนไพรปลอดคาเฟอีนก่อนนอน", en: "Evening chamomile herbal blend", zh: "无咖啡因晚安草本茶" },
  },
  {
    enName: "SON Sleep Pillow",
    desc: { th: "หมอนออกแบบตามสรีระเพื่อการพักผ่อน", en: "Ergonomic sanctuary pillow", zh: "人体工学深睡枕" },
  },
  {
    enName: "SON Sleep Kit",
    desc: { th: "ชุดกิจวัตรก่อนนอนครบเซ็ตพร้อมพกพา", en: "Complete evening ritual kit", zh: "完整夜间仪式礼盒" },
  },
  {
    enName: "SON Sleep Ring",
    desc: { th: "อุปกรณ์สวมใส่ติดตามแนวโน้มการนอน", en: "Minimalist sleep-tracking ring", zh: "智能睡眠监测戒指" },
  },
  {
    enName: "SON Sleep Light",
    desc: { th: "โคมไฟแสงอุ่นเตรียมร่างกายก่อนหลับ", en: "Circadian amber bedside lamp", zh: "助眠暖光床头氛围灯" },
  },
  {
    enName: "SON Sleepwear",
    desc: { th: "ชุดนอนพรีเมียมระบายอากาศนุ่มสบาย", en: "Breathable luxury sleepwear", zh: "透气奢华真丝/亚麻睡衣" },
  },
];

export const CONTENT_EPISODES: Record<Locale, string[]> = {
  th: [
    "คืนนี้พี่สนจะพาทุกคนหายใจก่อนนอน 3 นาที",
    "ทำไมเรานอน 8 ชั่วโมงแต่ตื่นมายังเหนื่อย",
    "พี่สนทำอะไรบ้าง 60 นาทีก่อนเข้านอน",
    "5 สิ่งที่ไม่ควรทำก่อนนอนถ้าอยากหลับลึก",
    "ท่ายืดกล้ามเนื้อคอ บ่า ไหล่ ก่อนนอนของพี่สน",
    "นอนอย่างไรให้ตื่นมาสดชื่นและสมองโล่ง",
    "พี่สนทดลองวัดคลื่นสมอง (EEG) ขณะทำสมาธิ",
    "พี่สนพาดาราและเพื่อนร่วมวงการมาลอง Sound Bath",
    "ทดลองปรับพฤติกรรมการนอน 7 วันแบบจับต้องได้",
    "พี่สนอ่านนิทานและบทความสั้นให้ฟังก่อนนอน",
    "10 นาทีปล่อยวางเรื่องราวหนัก ๆ ของวันนี้",
    "คืนนี้ไม่ต้องคิดเรื่องงานแล้ว มาพักผ่อนกัน",
  ],
  en: [
    "3-Minute Guided Bedtime Breathing with Son",
    "Why You Still Wake Up Tired After 8 Hours",
    "Son’s Personal 60-Minute Evening Wind-Down",
    "5 Evening Habits Quietly Sabotaging Deep Sleep",
    "Son’s Gentle Neck & Shoulder Stretches Before Bed",
    "How to Wake Up Clear-Headed Without Hitting Snooze",
    "Measuring Brainwaves (EEG) Live During Meditation",
    "Celebrity Guests Try Five-Star Sound Bath with Son",
    "7-Day Sleep Habit Reset Challenge",
    "Bedtime Stories Read in Son’s Calm Voice",
    "10 Minutes to Let Go of Today’s Stress",
    "Leave Work Behind Tonight—Time to Rest",
  ],
  zh: [
    "今晚与 Son 一起做 3 分钟睡前呼吸",
    "为什么睡满 8 小时醒来依然疲惫？",
    "Son 的睡前 60 分钟放松仪式揭秘",
    "睡前最该戒掉的 5 个隐形坏习惯",
    "Son 亲授睡前肩颈舒缓拉伸",
    "如何每天醒来神清气爽、专注高效",
    "现场实测：冥想时的 EEG 脑电波变化",
    "邀请明星好友共同体验五星级颂钵声浴",
    "7 天睡眠习惯重启打卡挑战",
    "晚安故事：伴着 Son 的声音安静入睡",
    "10 分钟放下今天的所有压力与焦虑",
    "今晚别再想工作了，安心休息吧",
  ],
};
