import type { Locale } from "./translations";

export interface SleepDiscipline {
  number: string;
  enTitle: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  description: Record<Locale, string>;
  tags: Record<Locale, string[]>;
  image: string;
}

export const SLEEP_DISCIPLINES: SleepDiscipline[] = [
  {
    number: "01",
    enTitle: "Sleep Science",
    title: {
      th: "วิทยาศาสตร์การนอนหลับ",
      en: "Sleep Science",
      zh: "睡眠科学基础",
    },
    summary: {
      th: "นาฬิกาชีวิต วงจร Deep Sleep, REM และ HRV",
      en: "Circadian rhythm, Deep Sleep, REM & HRV fundamentals",
      zh: "生物钟、深睡周期、REM 与 HRV 解析",
    },
    description: {
      th: "เข้าใจกลไกนาฬิกาชีวิต (Circadian Rhythm) วงจรการหลับลึก Deep Sleep และ REM รวมถึงการอ่านค่า HRV และแนวโน้มการพักผ่อนจาก Smartwatch อย่างถูกวิธี เพื่อให้ปรับตารางชีวิตได้ตรงจุด",
      en: "Understand circadian biology, Deep Sleep and REM recovery stages, HRV trends, and how to interpret wearable metrics meaningfully without sleep anxiety.",
      zh: "深入了解人体昼夜节律、深度睡眠与快速眼动期（REM）循环，并学会科学解读智能手表 HRV 与睡眠趋势数据。",
    },
    tags: {
      th: ["นาฬิกาชีวิต", "Deep Sleep & REM", "HRV Insight"],
      en: ["Circadian Rhythm", "Deep & REM Cycles", "HRV Trends"],
      zh: ["昼夜节律", "深睡与 REM", "HRV 指标"],
    },
    image: "/images/son-portrait.webp",
  },
  {
    number: "02",
    enTitle: "Breathwork",
    title: {
      th: "การหายใจเพื่อคลายเครียดก่อนนอน",
      en: "Restorative Breathwork",
      zh: "睡前减压呼吸法",
    },
    summary: {
      th: "การหายใจด้วยกระบังลมอย่างนุ่มนวลและช้าลง",
      en: "Slow diaphragmatic cadence to calm the nervous system",
      zh: "温和腹式慢呼吸，切换副交感神经",
    },
    description: {
      th: "ฝึกการหายใจด้วยกระบังลมและการผ่อนลมหายใจช้า ๆ เพื่อกระตุ้นระบบประสาทพาราซิมพาเทติก โดยเน้นความนุ่มนวล ปลอดภัย ไม่กลั้นหายใจหรือหายใจรุนแรง เหมาะสำหรับทำทุกคืนบนเตียง",
      en: "Gentle diaphragmatic breathing and extended exhalations designed to signal safety to the nervous system—calm, slow, and accessible with zero forceful breath-holding.",
      zh: "通过轻柔的腹式呼吸与缓慢长呼气平复交感神经兴奋，避免剧烈憋气，适合每晚睡前安全练习。",
    },
    tags: {
      th: ["หายใจกระบังลม", "จังหวะ 4-7-8", "ลดความตึงเครียด"],
      en: ["Diaphragmatic", "4-7-8 Cadence", "Calm Vagus Nerve"],
      zh: ["腹式呼吸", "4-7-8 节律", "舒缓焦虑"],
    },
    image: "/images/son-breathwork.webp",
  },
  {
    number: "03",
    enTitle: "Sound Relaxation",
    title: {
      th: "คลื่นเสียงแห่งการพักผ่อน (Sound Healing)",
      en: "Sound Relaxation & Sound Bath",
      zh: "颂钵与自然声浴疗愈",
    },
    summary: {
      th: "Crystal Bowl, Tibetan Bowl, Gong และเสียงธรรมชาติ",
      en: "Crystal bowls, Tibetan bronze bowls, gong & acoustic landscapes",
      zh: "水晶钵、喜马拉雅颂钵、铜锣与自然音景",
    },
    description: {
      th: "ดื่มด่ำคลื่นเสียงฮาร์มอนิกจากขันทิเบต (Tibetan Bowl) คริสตัลโบวล์ ฆ้อง และเสียงธรรมชาติที่คัดสรรมาเพื่อชะลอคลื่นความคิดและโอบอุ้มร่างกายเข้าสู่ภาวะผ่อนคลายระดับลึก",
      en: "Harmonic resonance from hand-hammered Tibetan bowls, crystal bowls, gongs, and curated soundscapes that gently quiet mental chatter and invite deep somatic rest.",
      zh: "沉浸于手工喜马拉雅铜钵、水晶钵、铜锣与自然声波共振中，放缓思绪频率，引导身心步入深层安宁。",
    },
    tags: {
      th: ["Tibetan Bowl", "Crystal Bowl", "Acoustic Sound Bath"],
      en: ["Tibetan Bowls", "Crystal Acoustics", "Live Sound Bath"],
      zh: ["喜马拉雅颂钵", "水晶钵", "现场声浴"],
    },
    image: "/images/son-sound-bath.webp",
  },
  {
    number: "04",
    enTitle: "Sleep Meditation",
    title: {
      th: "สมาธิก่อนนอน (Body Scan & Yoga Nidra)",
      en: "Sleep Meditation & Yoga Nidra",
      zh: "睡前冥想与睡眠瑜伽",
    },
    summary: {
      th: "Body Scan, Yoga Nidra และการปล่อยวางความคิด",
      en: "Guided Body Scan, Yoga Nidra & letting go of mental loops",
      zh: "身体扫描、瑜伽休息术与情绪放下",
    },
    description: {
      th: "ฝึกสแกนผ่อนคลายร่างกายทีละส่วน (Body Scan) และศาสตร์ Yoga Nidra ประกอบเสียงนำที่อบอุ่นของพี่สน ช่วยวางเรื่องงานและความกังวลที่ค้างคาไว้ข้างเตียงก่อนหลับตา",
      en: "Progressive Body Scan and Yoga Nidra guided with Son’s calm vocal pacing, gently releasing the day’s unfinished loops and restless overthinking.",
      zh: "伴随 Son 温和的引导语进行全身扫描与瑜伽休息术（Yoga Nidra），卸下一整天的工作压力与焦虑思绪。",
    },
    tags: {
      th: ["Body Scan", "Yoga Nidra", "ปล่อยวางความกังวล"],
      en: ["Body Scan", "Yoga Nidra", "Mental Unwind"],
      zh: ["身体扫描", "瑜伽休息术", "释放思绪"],
    },
    image: "/images/hero-sanctuary.webp",
  },
  {
    number: "05",
    enTitle: "Sleep Yoga & Stretching",
    title: {
      th: "โยคะเบา ๆ และยืดเหยียดก่อนนอน",
      en: "Sleep Yoga & Gentle Stretching",
      zh: "睡前轻柔瑜伽与拉伸",
    },
    summary: {
      th: "คลายกล้ามเนื้อคอ บ่า ไหล่ และแผ่นหลัง",
      en: "Unwinding neck, shoulder, spine & hip tension before bed",
      zh: "放松肩颈、背部与下肢深层紧绷",
    },
    description: {
      th: "ชุดท่ายืดเหยียดและโยคะผ่อนคลายความเข้มข้นต่ำ ออกแบบเฉพาะสำหรับคนทำงานออฟฟิศและผู้บริหาร เพื่อคลายความตึงสะสมบริเวณคอ บ่า ไหล่ และหลังส่วนล่างก่อนเข้านอน",
      en: "Low-intensity restorative postures tailored for desk-bound professionals to melt accumulated neck, shoulder, and lower-back tension right before bedtime.",
      zh: "专为久坐办公与高压人群设计的低强度睡前拉伸序列，温柔舒展颈肩与腰背紧绷，让身体轻松入睡。",
    },
    tags: {
      th: ["คลายคอ บ่า ไหล่", "Restorative Yoga", "ทำได้บนเตียง"],
      en: ["Neck & Shoulders", "Restorative Flow", "Bedtime Ready"],
      zh: ["肩颈舒缓", "修复瑜伽", "床上可练"],
    },
    image: "/images/son-sleep-yoga.webp",
  },
  {
    number: "06",
    enTitle: "Sleep Aromatherapy",
    title: {
      th: "สุคนธบำบัดเพื่อการพักผ่อน",
      en: "Sleep Aromatherapy",
      zh: "睡前芳香疗愈仪式",
    },
    summary: {
      th: "Lavender, Chamomile และกลิ่นสร้างกิจวัตรก่อนนอน",
      en: "Lavender, chamomile & safe scent cues for sleep conditioning",
      zh: "薰衣草、洋甘菊与卧室助眠香氛",
    },
    description: {
      th: "คัดสรรน้ำมันหอมระเหยบริสุทธิ์อย่างลาเวนเดอร์และคาโมมายล์อย่างปลอดภัย เพื่อสร้าง “สัญญาณกลิ่น” (Olfactory Cue) ให้สมองจดจำว่าเมื่อได้กลิ่นนี้คือเวลาแห่งการพักผ่อนอย่างแท้จริง",
      en: "Safe botanical blending with lavender and chamomile to build a consistent olfactory anchor—training the brain to associate a signature evening scent with effortless sleep.",
      zh: "科学安全运用薰衣草与洋甘菊精油，为大脑建立专属“嗅觉入睡信号”，一闻便自然进入放松状态。",
    },
    tags: {
      th: ["Lavender", "Chamomile", "Evening Scent Ritual"],
      en: ["Lavender", "Chamomile", "Scent Anchoring"],
      zh: ["薰衣草", "洋甘菊", "香氛仪式"],
    },
    image: "/images/aroma-ritual.webp",
  },
  {
    number: "07",
    enTitle: "Relaxation Massage",
    title: {
      th: "การนวดผ่อนคลายและกดจุดด้วยตัวเอง",
      en: "Self-Relaxation Massage",
      zh: "自我舒缓按摩与轻压",
    },
    summary: {
      th: "คลายกล้ามเนื้อใบหน้า ฝ่ามือ ฝ่าเท้า และศีรษะ",
      en: "Gentle self-acupressure for face, temples, hands & feet",
      zh: "面部、头部、掌心与足部轻柔舒压",
    },
    description: {
      th: "เรียนรู้เทคนิคการนวดตัวเองและกดจุดเบา ๆ บริเวณขมับ ใบหน้า ฝ่ามือ ฝ่าเท้า และหนังศีรษะ ช่วยลดแรงเกร็งที่มองไม่เห็นและปลอบประโลมระบบประสาทในเวลาเพียง 5 นาที",
      en: "Five-minute self-massage and gentle acupressure sequences across the temples, jaw, palms, scalp, and soles to dissolve silent physical bracing before lights out.",
      zh: "仅需 5 分钟即可掌握的居家自我轻压技巧，舒缓太阳穴、下颌、掌心、头皮与足底隐性紧绷。",
    },
    tags: {
      th: ["กดจุดผ่อนคลาย", "คลายขมับและกราม", "5-Minute Ritual"],
      en: ["Gentle Acupressure", "Jaw & Temple Release", "Self-Care"],
      zh: ["轻柔指压", "头面部放松", "5 分钟仪式"],
    },
    image: "/images/son-sleep-yoga.webp",
  },
  {
    number: "08",
    enTitle: "Sleep Nutrition",
    title: {
      th: "โภชนาการและเวลาอาหารเพื่อการนอน",
      en: "Sleep Nutrition & Timing",
      zh: "助眠营养与饮食节律",
    },
    summary: {
      th: "จังหวะมื้ออาหาร คาเฟอีน ชาสมุนไพร และคำแนะนำผู้เชี่ยวชาญ",
      en: "Meal timing, caffeine cutoffs, herbal teas & expert guidance",
      zh: "进餐时间、咖啡因管理与晚安草本茶",
    },
    description: {
      th: "เข้าใจความสัมพันธ์ระหว่างช่วงเวลาการรับประทานอาหาร คาเฟอีน แอลกอฮอล์ และชาสมุนไพรอุ่น ๆ ก่อนนอน พร้อมแนวทางความรู้เรื่องสารอาหารที่พิจารณาโดยแพทย์และผู้เชี่ยวชาญ",
      en: "Practical clarity on evening meal timing, caffeine half-life, alcohol’s impact on REM sleep, and calming herbal infusions guided by qualified nutrition experts.",
      zh: "理清晚餐时间、咖啡因代谢、酒精对深睡的影响及晚安花草茶搭配，所有营养建议均由专业人士把关。",
    },
    tags: {
      th: ["Caffeine Cutoff", "Herbal Tea", "Meal Timing"],
      en: ["Caffeine Timing", "Herbal Infusions", "Nutrition Science"],
      zh: ["咖啡因管理", "草本晚安茶", "饮食时间"],
    },
    image: "/images/son-tea-ritual.webp",
  },
  {
    number: "09",
    enTitle: "Sleep Environment",
    title: {
      th: "การออกแบบสภาพแวดล้อมห้องนอน",
      en: "Sleep Sanctuary Design",
      zh: "五星级卧室环境设计",
    },
    summary: {
      th: "แสง อุณหภูมิ เสียง หมอน ที่นอน และ Digital Detox",
      en: "Light warmth, temperature, acoustics, bedding & digital detox",
      zh: "光线色温、室温、声学、寝具与数字排毒",
    },
    description: {
      th: "เปลี่ยนห้องนอนธรรมดาให้เป็น Sanctuary ระดับโรงแรม 5 ดาว ด้วยการคุมโทนแสงอุ่นก่อนนอน อุณหภูมิห้องที่เหมาะสม การเลือกหมอน-ที่นอนตามสรีระ และกติกา Digital Detox 60 นาทีก่อนหลับ",
      en: "Transform any bedroom into a quiet five-star sleep sanctuary through warm evening lighting, ideal thermal balance, ergonomic pillow selection, and a 60-minute digital sunset.",
      zh: "从暖色夜灯、理想室温、人体工学枕具到睡前 60 分钟数字排毒，把普通卧室升级为五星级静谧疗愈空间。",
    },
    tags: {
      th: ["แสงและอุณหภูมิ", "หมอนและที่นอน", "Digital Detox"],
      en: ["Warm Lighting", "Thermal Comfort", "Digital Sunset"],
      zh: ["光温控制", "奢华寝具", "睡前断网"],
    },
    image: "/images/retreat-suite.webp",
  },
  {
    number: "10",
    enTitle: "Sleep Technology & AI",
    title: {
      th: "เทคโนโลยีการนอน EEG และ AI Sleep Coach",
      en: "Sleep Technology, EEG & AI",
      zh: "智能睡眠科技、EEG 与 AI",
    },
    summary: {
      th: "EEG, BrainCo, Muse, Smartwatch และ SON Sleep AI",
      en: "EEG relaxation feedback, wearables & personalized AI coaching",
      zh: "脑电波放松反馈、穿戴设备与 AI 教练",
    },
    description: {
      th: "ผสานนวัตกรรมของ WOBR AI และ DEEP PEACE ทั้งการสาธิตสัญญาณคลื่นสมอง (EEG) ระหว่างฝึกผ่อนคลาย การเชื่อมต่อข้อมูลจาก Smartwatch และ AI Sleep Coach ที่ช่วยออกแบบกิจวัตรเฉพาะคุณ",
      en: "Integrating WOBR AI & DEEP PEACE technology—live EEG relaxation visualizations during workshops, smartwatch trend syncing, and a 24/7 personalized AI sleep habit coach.",
      zh: "结合 WOBR AI 与 DEEP PEACE 技术，在现场展示 EEG 脑波放松可视化，并与智能手表联动实现 24 小时 AI 个性化睡眠陪伴。",
    },
    tags: {
      th: ["EEG Visualization", "Smartwatch Sync", "AI Sleep Coach"],
      en: ["EEG Feedback", "Wearable API", "AI Sleep Coach"],
      zh: ["EEG 可视化", "手表互联", "AI 睡眠教练"],
    },
    image: "/images/son-breathwork.webp",
  },
];

export interface ScheduleItem {
  time: string;
  title: Record<Locale, string>;
  note: Record<Locale, string>;
  highlight?: boolean;
}

export const EVENT_SCHEDULE: ScheduleItem[] = [
  {
    time: "13:00",
    title: {
      th: "ลงทะเบียน & ตรวจประเมินพฤติกรรมการนอน",
      en: "Check-in & Personal Sleep Habit Baseline",
      zh: "贵宾签到与个人睡眠习惯评估",
    },
    note: {
      th: "รับชุด Sleep Kit ส่วนตัว (เบาะ หมอน ผ้าห่ม ผ้าปิดตา)",
      en: "Receive your private lounge mat, pillow, throw & silk mask",
      zh: "领取专属软垫、枕具、毛毯与真丝眼罩礼盒",
    },
  },
  {
    time: "13:30",
    title: {
      th: "พี่สนเล่าเรื่องการดูแลร่างกายและการพักผ่อน",
      en: "Opening Talk with Son Yuke: The Art of Recovery",
      zh: "Son Yuke 开场分享：身心恢复与睡眠之道",
    },
    note: {
      th: "เบื้องหลังการดูแลพลังงานและความสมดุลชีวิตในฐานะนักแสดง",
      en: "Personal insights on sustaining vitality under demanding schedules",
      zh: "分享高强度演艺工作中保持充沛状态的核心秘诀",
    },
  },
  {
    time: "13:50",
    title: {
      th: "ผู้เชี่ยวชาญสอนวิทยาศาสตร์การนอน (Sleep Science)",
      en: "Sleep Science Masterclass with Specialists",
      zh: "专家主讲：现代睡眠科学解析",
    },
    note: {
      th: "เข้าใจนาฬิกาชีวิต Deep Sleep, REM และวิธีแก้ปัญหาตื่นไม่สดชื่น",
      en: "Circadian anchors, sleep architecture & waking refreshed",
      zh: "解析生物钟、深睡机制与告别晨起疲惫的方法",
    },
  },
  {
    time: "14:15",
    title: {
      th: "Breathwork กับพี่สน",
      en: "Guided Breathwork with Son",
      zh: "与 Son 共同练习睡前呼吸法",
    },
    note: {
      th: "ฝึกหายใจด้วยกระบังลมช้า ๆ คลายความตึงเครียดทั้งห้องพร้อมกัน",
      en: "Synchronized slow diaphragmatic breathing across the sanctuary",
      zh: "全场同步温和腹式呼吸，平复紧绷神经",
    },
  },
  {
    time: "14:35",
    title: {
      th: "Sleep Yoga & Gentle Stretching",
      en: "Sleep Yoga & Gentle Stretching",
      zh: "睡前轻柔瑜伽与拉伸",
    },
    note: {
      th: "คลายกล้ามเนื้อคอ บ่า ไหล่ และแผ่นหลังบนเบาะส่วนตัว",
      en: "Release neck, shoulder, and spine tightness on your private mat",
      zh: "在个人软垫上放松肩颈与腰背深层压力",
    },
  },
  {
    time: "15:00",
    title: {
      th: "พักดื่มชาสมุนไพรอุ่น ๆ (Herbal Tea Break)",
      en: "Warm Herbal Tea Intermission",
      zh: "晚安草本热茶小憩",
    },
    note: {
      th: "จิบชาคาโมมายล์และสมุนไพรปลอดคาเฟอีน พูดคุยแลกเปลี่ยนอย่างสบาย ๆ",
      en: "Caffeine-free chamomile & botanical infusions",
      zh: "品鉴无咖啡因洋甘菊花草茶，轻松交流",
    },
  },
  {
    time: "15:20",
    title: {
      th: "Aromatherapy และการนวดผ่อนคลายด้วยตัวเอง",
      en: "Aromatherapy & Self-Relaxation Massage",
      zh: "芳香疗愈与自我轻压放松",
    },
    note: {
      th: "ฝึกสร้างสัญญาณกลิ่นก่อนนอนและกดจุดคลายขมับ ฝ่ามือ ศีรษะ",
      en: "Botanical scent anchoring and 5-minute tension release points",
      zh: "体验助眠香氛仪式与 5 分钟面部头皮舒压",
    },
  },
  {
    time: "15:40",
    title: {
      th: "ทดลอง EEG และการวัดภาวะผ่อนคลาย",
      en: "Live EEG & Relaxation Tech Demonstration",
      zh: "EEG 脑波与放松科技现场体验",
    },
    note: {
      th: "สัมผัสการแสดงผลคลื่นสมองขณะฝึกความสงบ ร่วมกับเทคโนโลยี SON Sleep AI",
      en: "Interactive brainwave relaxation display powered by WOBR AI & DEEP PEACE",
      zh: "直观看见平静状态下的脑波变化与 AI 睡眠分析",
    },
  },
  {
    time: "16:00",
    title: {
      th: "Sound Bath & Guided Meditation",
      en: "Acoustic Sound Bath & Guided Meditation",
      zh: "颂钵声浴与引导冥想",
    },
    note: {
      th: "คลื่นเสียงขันทิเบต คริสตัลโบวล์ และฆ้องบำบัดระดับ 5 ดาว",
      en: "Tibetan bowls, crystal tones & resonant gong immersion",
      zh: "喜马拉雅颂钵、水晶钵与铜锣共鸣疗愈",
    },
  },
  {
    time: "16:20",
    title: {
      th: "มานอนกับพี่สน — Deep Rest Session (ไฮไลต์)",
      en: "Sleep with Son — Deep Rest Climax Session",
      zh: "与SON一起好好睡 — 全场熄灯深睡体验（核心高光）",
    },
    note: {
      th: "ปิดไฟทั้งห้อง นอนลงพร้อมกัน ฟังเสียงพี่สนนำผ่อนคลาย 20–30 นาที",
      en: "Lights dimmed · 20–30 min live vocal relaxation with Sound Bath",
      zh: "全场熄灯共躺，20–30 分钟 Son 亲声引导配颂钵声浴",
    },
    highlight: true,
  },
  {
    time: "16:50",
    title: {
      th: "สรุปผล & แจกแผนการนอน 7 วัน",
      en: "Take-Home 7-Day Sleep Blueprint",
      zh: "成果总结与 7 天居家好眠计划",
    },
    note: {
      th: "รับแผนปรับพฤติกรรมการนอนรายบุคคลเพื่อนำไปทำต่อทันทีคืนนี้",
      en: "Actionable 7-day evening routine synced to SON Sleep AI",
      zh: "带走个性化 7 天睡眠优化方案，当晚即可践行",
    },
  },
  {
    time: "17:00",
    title: {
      th: "ถ่ายภาพร่วมกันและปิดกิจกรรมอย่างอบอุ่น",
      en: "Group Portrait & Warm Farewell",
      zh: "贵宾合影与温馨闭幕",
    },
    note: {
      th: "เก็บความทรงจำสุดพิเศษก่อนกลับบ้านไปหลับสบาย",
      en: "Capture the evening before heading home deeply restored",
      zh: "珍藏专属时刻，满载宁静而归",
    },
  },
];
