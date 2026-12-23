import type { Locale } from "./translations";

export type DisciplineCategory = "body" | "mind" | "tech";

export interface SleepDiscipline {
  number: string;
  enTitle: string;
  category: DisciplineCategory;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  description: Record<Locale, string>;
  tags: Record<Locale, string[]>;
  image: string;
  actionRoute?: {
    href: string;
    label: Record<Locale, string>;
  };
}

export const SLEEP_DISCIPLINES: SleepDiscipline[] = [
  {
    number: "01",
    enTitle: "Sleep Science",
    category: "tech",
    title: {
      th: "วิทยาศาสตร์การนอนหลับ",
      en: "Sleep Science",
      zh: "睡眠科学基础",
    },
    summary: {
      th: "เข้าใจนาฬิกาชีวิต Deep Sleep, REM และค่า HRV",
      en: "Circadian rhythm, Deep Sleep, REM & HRV basics",
      zh: "掌握生物钟、深睡周期、REM 与 HRV",
    },
    description: {
      th: "เรียนรู้กลไกนาฬิกาชีวิตและวงจรการหลับลึก พร้อมวิธีอ่านค่า HRV จากสมาร์ทวอทช์อย่างเข้าใจ เพื่อปรับเวลานอนให้ตื่นสดชื่นจริง",
      en: "Understand circadian biology, Deep Sleep and REM cycles, and how to read smartwatch HRV trends without sleep anxiety.",
      zh: "理解昼夜节律与深睡修复机制，学会科学解读智能手表 HRV 数据，找准最佳入睡节奏。",
    },
    tags: {
      th: ["นาฬิกาชีวิต", "Deep Sleep", "HRV"],
      en: ["Circadian", "Deep & REM", "HRV"],
      zh: ["昼夜节律", "深睡周期", "HRV"],
    },
    image: "/images/son-sleep-science.webp",
    actionRoute: {
      href: "/devices",
      label: {
        th: "ดูข้อมูลจาก Smartwatch",
        en: "Explore Wearable Metrics",
        zh: "查看智能手表健康数据",
      },
    },
  },
  {
    number: "02",
    enTitle: "Breathwork",
    category: "mind",
    title: {
      th: "การหายใจคลายเครียดก่อนนอน",
      en: "Restorative Breathwork",
      zh: "睡前减压呼吸法",
    },
    summary: {
      th: "หายใจกระบังลมช้า ๆ จังหวะ 4-7-8",
      en: "Slow diaphragmatic 4-7-8 breathing cadence",
      zh: "温和腹式慢呼吸与 4-7-8 节律",
    },
    description: {
      th: "ฝึกผ่อนลมหายใจยาวอย่างนุ่มนวลเพื่อชะลออัตราการเต้นหัวใจและปลอบระบบประสาท ปลอดภัย ทำได้ทุกคืนบนเตียงโดยไม่ฝืนกลั้น",
      en: "Gentle diaphragmatic breathing and slow exhalations that calm the vagus nerve—safe, natural, and effortless right in bed.",
      zh: "通过轻柔腹式长呼气平复交感神经，不剧烈憋气，每晚躺在床上即可安全练习。",
    },
    tags: {
      th: ["หายใจ 4-7-8", "กระบังลม", "คลายระบบประสาท"],
      en: ["4-7-8 Pace", "Diaphragmatic", "Calm Nerves"],
      zh: ["4-7-8 呼吸", "腹式呼吸", "舒缓神经"],
    },
    image: "/images/son-breathwork.webp",
    actionRoute: {
      href: "/sleep-lab",
      label: {
        th: "ทดลองฝึกหายใจตอนนี้",
        en: "Open Breathing Studio",
        zh: "立即进入呼吸训练",
      },
    },
  },
  {
    number: "03",
    enTitle: "Sound Relaxation",
    category: "mind",
    title: {
      th: "คลื่นเสียงบำบัด (Sound Bath)",
      en: "Sound Bath & Acoustics",
      zh: "颂钵声浴疗愈",
    },
    summary: {
      th: "ขันทิเบต คริสตัลโบวล์ และคลื่นเสียงธรรมชาติ",
      en: "Tibetan singing bowls, crystal bowls & gongs",
      zh: "喜马拉雅颂钵、水晶钵与自然音景",
    },
    description: {
      th: "รับฟังคลื่นเสียงฮาร์มอนิกจากขันทิเบตและคริสตัลโบวล์ที่ช่วยชะลอความคิดฟุ้งซ่าน และพาร่างกายเข้าสู่ความสงบลึกอย่างเป็นธรรมชาติ",
      en: "Harmonic resonance from hand-hammered Tibetan bowls and crystal tones that quiet mental chatter and invite deep somatic rest.",
      zh: "手工喜马拉雅铜钵与水晶钵共振声波，轻柔放缓大脑杂念，引导全身步入静谧。",
    },
    tags: {
      th: ["ขันทิเบต", "Crystal Bowl", "Sound Bath"],
      en: ["Tibetan Bowl", "Crystal Tone", "Sound Bath"],
      zh: ["喜马拉雅颂钵", "水晶钵", "声浴"],
    },
    image: "/images/son-sound-bath.webp",
    actionRoute: {
      href: "/experience",
      label: {
        th: "ดูรอบ Sound Bath ในอีเวนต์",
        en: "View Live Event Schedule",
        zh: "查看现场声浴流程",
      },
    },
  },
  {
    number: "04",
    enTitle: "Sleep Meditation",
    category: "mind",
    title: {
      th: "สมาธิก่อนนอน & Yoga Nidra",
      en: "Body Scan & Yoga Nidra",
      zh: "睡前冥想与瑜伽休息术",
    },
    summary: {
      th: "นอนหงายสแกนร่างกาย ปล่อยวางความคิดค้างคา",
      en: "Supine Body Scan to release racing thoughts",
      zh: "仰卧身体扫描，放下睡前焦虑",
    },
    description: {
      th: "นอนพักบนเบาะพร้อมฝึกสแกนผ่อนคลายร่างกายทีละส่วนตามเสียงนำของพี่สน ช่วยวางเรื่องงานและความกังวลไว้ข้างเตียงก่อนหลับตา",
      en: "Recline comfortably for guided Body Scan and Yoga Nidra with Son’s calm pacing, releasing unfinished thoughts before sleep.",
      zh: "仰卧于舒适软垫上，跟随 Son 的温和引导进行全身扫描与瑜伽休息术，彻底卸下白日压力。",
    },
    tags: {
      th: ["Body Scan", "Yoga Nidra", "เสียงนำผ่อนคลาย"],
      en: ["Body Scan", "Yoga Nidra", "Guided Voice"],
      zh: ["身体扫描", "瑜伽休息术", "语音引导"],
    },
    image: "/images/son-yoga-nidra.webp",
  },
  {
    number: "05",
    enTitle: "Sleep Yoga & Stretching",
    category: "body",
    title: {
      th: "โยคะเบา ๆ และยืดเหยียดก่อนนอน",
      en: "Sleep Yoga & Stretching",
      zh: "睡前轻柔瑜伽与拉伸",
    },
    summary: {
      th: "คลายกล้ามเนื้อคอ บ่า ไหล่ และแผ่นหลัง",
      en: "Gentle neck, shoulder & spine release",
      zh: "舒展颈肩与腰背深层紧绷",
    },
    description: {
      th: "ชุดท่ายืดเหยียดความเข้มข้นต่ำสำหรับคนทำงาน ช่วยคลายอาการเกร็งสะสมบริเวณคอ บ่า ไหล่ และหลังส่วนล่างใน 5 นาที",
      en: "Low-intensity stretches tailored for desk workers to melt neck, shoulder, and lower-back tightness in five minutes.",
      zh: "专为久坐办公人群设计的 5 分钟低强度拉伸序列，温柔缓解颈肩与腰背酸紧。",
    },
    tags: {
      th: ["คลายคอ บ่า ไหล่", "5 นาทีก่อนนอน", "Restorative"],
      en: ["Neck Release", "5-Min Flow", "Restorative"],
      zh: ["肩颈放松", "睡前 5 分钟", "修复拉伸"],
    },
    image: "/images/son-sleep-yoga.webp",
  },
  {
    number: "06",
    enTitle: "Sleep Aromatherapy",
    category: "body",
    title: {
      th: "สุคนธบำบัดเพื่อการพักผ่อน",
      en: "Sleep Aromatherapy",
      zh: "睡前芳香疗愈",
    },
    summary: {
      th: "ลาเวนเดอร์ คาโมมายล์ และกลิ่นสร้างสัญญาณหลับ",
      en: "Lavender & chamomile olfactory sleep cues",
      zh: "薰衣草与洋甘菊睡眠香氛锚点",
    },
    description: {
      th: "ใช้น้ำมันหอมระเหยบริสุทธิ์อย่างปลอดภัยเพื่อสร้าง “สัญญาณกลิ่น” ให้สมองจดจำและผ่อนคลายอัตโนมัติทุกครั้งที่เข้าห้องนอน",
      en: "Safe botanical lavender and chamomile scent anchoring that trains your brain to shift into rest mode effortlessly.",
      zh: "安全运用薰衣草与洋甘菊纯精油建立嗅觉入睡信号，一闻便自然进入安宁状态。",
    },
    tags: {
      th: ["Lavender", "Chamomile", "Scent Ritual"],
      en: ["Lavender", "Chamomile", "Scent Cue"],
      zh: ["薰衣草", "洋甘菊", "香氛仪式"],
    },
    image: "/images/son-aromatherapy.webp",
  },
  {
    number: "07",
    enTitle: "Relaxation Massage",
    category: "body",
    title: {
      th: "นวดผ่อนคลายและกดจุดด้วยตัวเอง",
      en: "Self-Relaxation Massage",
      zh: "自我舒缓轻压按摩",
    },
    summary: {
      th: "กดจุดเบา ๆ บริเวณขมับ ใบหน้า ฝ่ามือ และศีรษะ",
      en: "Gentle acupressure for temples, jaw & palms",
      zh: "太阳穴、面部与掌心轻柔舒压",
    },
    description: {
      th: "เทคนิคกดจุดและนวดคลายขมับ กราม ฝ่ามือ และศีรษะด้วยปลายนิ้วตัวเอง ลดความตึงเครียดที่สะสมโดยไม่รู้ตัวก่อนเข้านอน",
      en: "Simple fingertip acupressure across the temples, jaw, and scalp to dissolve silent physical bracing right before lights out.",
      zh: "居家即可完成的太阳穴、下颌与头皮轻压技巧，快速消解隐性肌肉紧绷。",
    },
    tags: {
      th: ["กดจุดขมับ", "คลายกราม", "ทำเองได้"],
      en: ["Temple Release", "Jaw Calm", "Self-Care"],
      zh: ["太阳穴轻压", "放松下颌", "居家自疗"],
    },
    image: "/images/son-self-massage.webp",
  },
  {
    number: "08",
    enTitle: "Sleep Nutrition",
    category: "body",
    title: {
      th: "โภชนาการและเวลาอาหารก่อนนอน",
      en: "Sleep Nutrition & Timing",
      zh: "助眠营养与饮食节律",
    },
    summary: {
      th: "จุดตัดคาเฟอีน มื้อเย็น และชาสมุนไพรอุ่น",
      en: "Caffeine cutoff, dinner window & herbal tea",
      zh: "咖啡因截止、晚餐时间与晚安茶",
    },
    description: {
      th: "จัดจังหวะหยุดกาแฟ จบมื้อเย็น และเลือกอาหารกลุ่ม Magnesium–Tryptophan พร้อมจิบชาคาโมมายล์อุ่นปลอดคาเฟอีนก่อนเข้านอน",
      en: "Align your caffeine cutoff, dinner timing, and magnesium-rich evening snacks with warm caffeine-free chamomile tea.",
      zh: "科学规划咖啡因与晚餐截止点，配合富含镁与色氨酸食材及无因洋甘菊热茶。",
    },
    tags: {
      th: ["หยุดคาเฟอีน 8 ชม.", "ชาคาโมมายล์", "Magnesium"],
      en: ["8h Caffeine Rule", "Chamomile", "Magnesium"],
      zh: ["咖啡因管理", "洋甘菊茶", "镁元素"],
    },
    image: "/images/son-tea-ritual.webp",
    actionRoute: {
      href: "/nutrition",
      label: {
        th: "เปิดเครื่องคำนวณเวลากิน-ดื่ม",
        en: "Open Sleep Nutrition Lab",
        zh: "打开睡眠营养计算器",
      },
    },
  },
  {
    number: "09",
    enTitle: "Sleep Environment",
    category: "tech",
    title: {
      th: "ออกแบบห้องนอน & Digital Detox",
      en: "Sleep Sanctuary & Digital Detox",
      zh: "卧室环境与数字排毒",
    },
    summary: {
      th: "แสงอุ่น อุณหภูมิ หมอน และการวางจอก่อนหลับ",
      en: "Warm light, cool air, bedding & phone-free dusk",
      zh: "暖光、室温、寝具与睡前断网",
    },
    description: {
      th: "จัดแสงไฟโทนอุ่น ปรับอุณหภูมิห้องให้สบายตัว เลือกหมอนรองรับต้นคอ และคว่ำหน้าจอมือถือทิ้งไว้ 45–60 นาทีก่อนหลับ",
      en: "Create a five-star bedroom sanctuary with warm amber light, ideal room temperature, ergonomic support, and a screen-free hour.",
      zh: "用暖色夜灯、适宜室温与贴合枕具打造静谧卧室，并在睡前 45–60 分钟放下手机。",
    },
    tags: {
      th: ["แสงวอร์ม", "อุณหภูมิห้อง", "Digital Detox"],
      en: ["Warm Light", "Cool Room", "Digital Sunset"],
      zh: ["暖色光", "适宜室温", "睡前断网"],
    },
    image: "/images/son-sleep-environment.webp",
  },
  {
    number: "10",
    enTitle: "Sleep Tech & EEG",
    category: "tech",
    title: {
      th: "เทคโนโลยีคลื่นสมอง EEG & Sleep AI",
      en: "EEG Neuro-Feedback & Sleep AI",
      zh: "EEG 脑波科技与睡眠 AI",
    },
    summary: {
      th: "สายคาดคลื่นสมอง EEG, Smartwatch และ AI โค้ช",
      en: "EEG calm bands, smartwatch sync & AI coach",
      zh: "脑波放松可视化、手表互联与 AI",
    },
    description: {
      th: "ผสานสายคาดคลื่นสมอง EEG และข้อมูลจาก Smartwatch เข้ากับ SON Sleep AI เพื่อเห็นระดับคลื่นสงบ Alpha–Theta และรับแผนดูแลเฉพาะคุณ",
      en: "Combine EEG brainwave feedback and wearable data inside SON Sleep AI to track Alpha–Theta calm and tailor nightly routines.",
      zh: "结合 EEG 脑电头环与穿戴数据，在 SON Sleep AI 中直观追踪 Alpha–Theta 平静状态。",
    },
    tags: {
      th: ["EEG Alpha/Theta", "Smartwatch", "SON Sleep AI"],
      en: ["EEG Bands", "Wearable Sync", "SON Sleep AI"],
      zh: ["EEG 脑波", "手表同步", "AI 教练"],
    },
    image: "/images/son-eeg-tech.webp",
    actionRoute: {
      href: "/devices/eeg",
      label: {
        th: "ดูแดชบอร์ดคลื่นสมอง EEG",
        en: "Inspect EEG Telemetry",
        zh: "查看 EEG 脑波面板",
      },
    },
  },
];

export interface ScheduleItem {
  time: string;
  phase: "prepare" | "practice" | "climax";
  title: Record<Locale, string>;
  note: Record<Locale, string>;
  highlight?: boolean;
}

export const EVENT_SCHEDULE: ScheduleItem[] = [
  {
    time: "13:00",
    phase: "prepare",
    title: {
      th: "ลงทะเบียน & รับชุด Sleep Kit ส่วนตัว",
      en: "Check-in & Private Sleep Kit",
      zh: "签到与领取专属助眠礼盒",
    },
    note: {
      th: "เบาะพักผ่อน หมอน ผ้าห่ม และผ้าปิดตาผ้าไหมประจำที่นั่ง",
      en: "Personal lounge mat, pillow, blanket & silk eye mask",
      zh: "含专属软垫、枕具、毛毯与真丝眼罩",
    },
  },
  {
    time: "13:30",
    phase: "prepare",
    title: {
      th: "เปิดงานโดยพี่สน: ศิลปะแห่งการฟื้นฟูร่างกาย",
      en: "Opening Talk with Son Yuke",
      zh: "Son Yuke 开场分享：身心恢复之道",
    },
    note: {
      th: "แชร์วิธีดูแลพลังงานและคุณภาพการนอนท่ามกลางงานหนัก",
      en: "How Son restores energy under demanding schedules",
      zh: "分享高强度工作中保持精力充沛的睡眠秘诀",
    },
  },
  {
    time: "13:50",
    phase: "prepare",
    title: {
      th: "Sleep Science โดยผู้เชี่ยวชาญ",
      en: "Sleep Science Masterclass",
      zh: "专家主讲：现代睡眠科学",
    },
    note: {
      th: "นาฬิกาชีวิต Deep Sleep, REM และวิธีแก้ตื่นไม่สดชื่น",
      en: "Circadian anchors, sleep stages & waking refreshed",
      zh: "解析生物钟、深睡机制与晨起焕活方法",
    },
  },
  {
    time: "14:15",
    phase: "practice",
    title: {
      th: "Breathwork & Sleep Yoga กับพี่สน",
      en: "Guided Breathwork & Sleep Yoga",
      zh: "睡前呼吸法与轻柔拉伸",
    },
    note: {
      th: "ฝึกหายใจ 4-7-8 และยืดคลายคอ บ่า ไหล่ บนเบาะส่วนตัว",
      en: "4-7-8 diaphragmatic breathing plus neck & spine stretch",
      zh: "4-7-8 呼吸练习结合肩颈与背部舒展",
    },
  },
  {
    time: "15:00",
    phase: "practice",
    title: {
      th: "พักดื่มชาสมุนไพรอุ่น (Herbal Tea Break)",
      en: "Warm Herbal Tea Intermission",
      zh: "晚安草本热茶小憩",
    },
    note: {
      th: "ชาคาโมมายล์ปลอดคาเฟอีน พร้อมแลกเปลี่ยนสบาย ๆ",
      en: "Caffeine-free chamomile & botanical infusions",
      zh: "品鉴无咖啡因洋甘菊热茶，轻松交流",
    },
  },
  {
    time: "15:20",
    phase: "practice",
    title: {
      th: "Aromatherapy & กดจุดผ่อนคลายตัวเอง",
      en: "Aromatherapy & Self-Acupressure",
      zh: "芳香疗愈与自我轻压",
    },
    note: {
      th: "สร้างกลิ่นก่อนนอนและกดจุดคลายขมับ ฝ่ามือ ศีรษะ",
      en: "Lavender scent anchor & 5-minute temple release",
      zh: "薰衣草嗅觉仪式与 5 分钟头面部舒压",
    },
  },
  {
    time: "15:40",
    phase: "practice",
    title: {
      th: "สาธิตคลื่นสมอง EEG & SON Sleep AI",
      en: "Live EEG & SON Sleep AI Demo",
      zh: "EEG 脑波与 AI 现场体验",
    },
    note: {
      th: "ดูคลื่น Alpha–Theta แบบสด ๆ ขณะฝึกความสงบ",
      en: "Real-time Alpha–Theta calm feedback visualization",
      zh: "直观呈现平静状态下的 Alpha–Theta 脑波变化",
    },
  },
  {
    time: "16:00",
    phase: "climax",
    title: {
      th: "Sound Bath คลื่นเสียงขันทิเบตระดับ 5 ดาว",
      en: "Acoustic Tibetan Sound Bath",
      zh: "五星级喜马拉雅颂钵声浴",
    },
    note: {
      th: "ขันทิเบต คริสตัลโบวล์ และฆ้องบำบัดทั่วห้องบอลรูม",
      en: "Harmonic Tibetan bowls, crystal tones & resonant gong",
      zh: "铜钵、水晶钵与铜锣环绕共振疗愈",
    },
  },
  {
    time: "16:20",
    phase: "climax",
    title: {
      th: "ไฮไลต์: มานอนกับพี่สน (Deep Rest Session)",
      en: "Climax: Sleep with Son Deep Rest",
      zh: "核心高光：与SON一起好好睡（深度休憩）",
    },
    note: {
      th: "หรี่ไฟทั้งห้อง เอนกายพร้อมกัน ฟังเสียงพี่สนนำผ่อนคลาย 25 นาที",
      en: "Dimmed ballroom · 25 min live guided vocal rest with Sound Bath",
      zh: "全场熄灯共躺，25 分钟 Son 亲声引导伴声浴",
    },
    highlight: true,
  },
  {
    time: "16:50",
    phase: "climax",
    title: {
      th: "รับแผนการนอน 7 วัน & ถ่ายภาพปิดงาน",
      en: "7-Day Sleep Blueprint & Group Portrait",
      zh: "领取 7 天好眠计划与贵宾合影",
    },
    note: {
      th: "นำเทคนิคและแผนดูแลกลับไปหลับลึกต่อทันทีคืนนี้",
      en: "Take home your personalized nightly routine",
      zh: "带走专属 7 天方案，当晚即可践行",
    },
  },
];
