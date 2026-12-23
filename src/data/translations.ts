export type Locale = "th" | "en" | "zh";

export interface CopyBundle {
  nav: {
    home: string;
    method: string;
    experience: string;
    sleepLab: string;
    devices: string;
    nutrition: string;
    sleepAi: string;
    packages: string;
    collection: string;
    reserve: string;
  };
  hero: {
    kicker: string;
    titleEn: string;
    titleLocal: string;
    keywords: [string, string, string];
    motto: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    shortcutLab: string;
    shortcutNutrition: string;
    metric1Val: string;
    metric1Label: string;
    metric2Val: string;
    metric2Label: string;
    metric3Val: string;
    metric3Label: string;
    portraitRole: string;
  };
  vision: {
    kicker: string;
    title: string;
    quote: string;
    body: string;
    pillars: { title: string; desc: string }[];
  };
  method: {
    kicker: string;
    title: string;
    lead: string;
    disciplineLabel: string;
    note: string;
  };
  experience: {
    kicker: string;
    title: string;
    lead: string;
    venueTag: string;
    climaxTitle: string;
    climaxBody: string;
  };
  ai: {
    kicker: string;
    title: string;
    lead: string;
    tabBreath: string;
    tabQuiz: string;
    breathTitle: string;
    breathSubtitle: string;
    breathStart: string;
    breathStop: string;
    breathInhale: string;
    breathHold: string;
    breathExhale: string;
    breathReady: string;
    breathCycles: string;
    quizTitle: string;
    quizRestart: string;
    quizReserve: string;
    deviceGreeting: string;
    devicePrompt: string;
    deviceScoreLabel: string;
    deviceTotalSleep: string;
    deviceRestingHr: string;
    deviceTonight: string;
    deviceSession: string;
    deviceDisclaimer: string;
    appFeaturesTitle: string;
    appFeatures: string[];
  };
  packages: {
    kicker: string;
    title: string;
    lead: string;
    reserveBtn: string;
    allTiersTitle: string;
    allTiersSub: string;
    toggleShow: string;
    toggleHide: string;
    colProgram: string;
    colCapacity: string;
    colPrice: string;
    colAction: string;
    inquireBtn: string;
    pricingNote: string;
  };
  collection: {
    kicker: string;
    title: string;
    lead: string;
    comingSoon: string;
    waitlistBtn: string;
    contentKicker: string;
    contentTitle: string;
    contentLead: string;
    contentNote: string;
  };
  cta: {
    kicker: string;
    title: string;
    body: string;
    reserveBtn: string;
    sponsorBtn: string;
  };
  modal: {
    titleReserve: string;
    titleSponsor: string;
    tabMember: string;
    tabSponsor: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    packageLabel: string;
    orgLabel: string;
    orgPlaceholder: string;
    noteLabel: string;
    notePlaceholder: string;
    submitBtn: string;
    successTitle: string;
    successBody: string;
    closeBtn: string;
  };
  footer: {
    tagline: string;
    explore: string;
    connect: string;
    disclaimer: string;
    copyright: string;
  };
}

export const COPY: Record<Locale, CopyBundle> = {
  th: {
    nav: {
      home: "หน้าแรก",
      method: "10 ศาสตร์",
      experience: "อีเวนต์",
      sleepLab: "Sleep Lab",
      devices: "อุปกรณ์",
      nutrition: "โภชนาการ",
      sleepAi: "Sleep AI",
      packages: "แพ็กเกจ",
      collection: "ผลิตภัณฑ์",
      reserve: "จองสิทธิ์",
    },
    hero: {
      kicker: "SON WELLNESS",
      titleEn: "SLEEP WITH SON",
      titleLocal: "มานอนกับพี่สน",
      keywords: ["หลับลึก.", "ตื่นชัด.", "ใช้ชีวิตให้สุด."],
      motto: "Rest Better. Live Better.",
      description:
        "ประสบการณ์ดูแลการนอนแบบองค์รวมโดย สน ยุกต์ ผสาน 10 ศาสตร์การพักผ่อน เสียงบำบัด 5 ดาว และ SON Sleep AI",
      primaryCta: "จองสิทธิ์รอบเปิดตัว",
      secondaryCta: "เข้า SON Sleep Lab",
      shortcutLab: "เชื่อมต่ออุปกรณ์สุขภาพ",
      shortcutNutrition: "คู่มือโภชนาการการนอน",
      metric1Val: "10 ศาสตร์",
      metric1Label: "SON Sleep Method",
      metric2Val: "4 ชั่วโมง",
      metric2Label: "Ballroom Deep Rest",
      metric3Val: "AI & EEG",
      metric3Label: "เชื่อม Smartwatch 24/7",
      portraitRole: "Celebrity Wellness & Sleep Coach",
    },
    vision: {
      kicker: "SON WELLNESS PHILOSOPHY",
      title: "ยกระดับการนอน ให้เป็นศิลปะการฟื้นฟูชีวิต",
      quote: "“การนอนที่ดีไม่ใช่เรื่องฟุ่มเฟือย แต่คือจุดเริ่มต้นของร่างกายที่แข็งแรงและชีวิตที่เฉียบคม”",
      body: "เราผสานวิทยาศาสตร์การนอน ทีมผู้เชี่ยวชาญ และเทคโนโลยี AI / EEG เพื่อช่วยให้คุณหลับลึกขึ้นและนำกลับไปใช้ได้จริงทุกคืน",
      pillars: [
        { title: "หลับลึก ตื่นสดชื่น", desc: "ปรับนาฬิกาชีวิตและจังหวะก่อนเข้านอน" },
        { title: "คลายเครียดทันที", desc: "ลดความตึงระบบประสาทด้วยลมหายใจและคลื่นเสียง" },
        { title: "ฟื้นฟูระดับเซลล์", desc: "เพิ่มสัดส่วน Deep Sleep และ REM อย่างเป็นธรรมชาติ" },
        { title: "ใช้ได้จริงทุกคืน", desc: "ต่อยอดด้วยแผน 7 วันและอุปกรณ์สุขภาพของคุณ" },
      ],
    },
    method: {
      kicker: "THE 10 DISCIPLINES",
      title: "10 ศาสตร์แห่ง SON Sleep Method",
      lead: "ออกแบบร่วมกับแพทย์และผู้เชี่ยวชาญด้านการนอน ครอบคลุมตั้งแต่ร่างกาย จิตใจ โภชนาการ จนถึงเทคโนโลยี EEG",
      disciplineLabel: "ศาสตร์ที่",
      note: "สน ยุกต์ ทำหน้าที่ผู้นำประสบการณ์และโค้ชพฤติกรรมการนอนร่วมกับทีมผู้เชี่ยวชาญแต่ละด้าน",
    },
    experience: {
      kicker: "4-HOUR SANCTUARY EVENT",
      title: "อีเวนต์ 4 ชั่วโมง ในห้อง Ballroom 5 ดาว",
      lead: "เปลี่ยนห้องบอลรูมให้เป็นพื้นที่พักผ่อนขนาดใหญ่ พร้อมชุด Sleep Kit ส่วนตัวและลงมือปฏิบัติจริงทุกช่วง",
      venueTag: "โรงแรมระดับ 4–5 ดาว · 100–1,000 ที่นั่ง",
      climaxTitle: "ไฮไลต์ 16:20 น. — มานอนกับพี่สน (Deep Rest)",
      climaxBody:
        "หรี่ไฟทั้งห้อง เอนกายลงบนเบาะนุ่มพร้อมกัน ฟังเสียงพี่สนนำผ่อนคลายคลอคลื่นเสียงขันทิเบตนาน 25 นาที",
    },
    ai: {
      kicker: "SON SLEEP AI · WOBR AI & DEEP PEACE",
      title: "เทคโนโลยี AI, EEG & Smartwatch",
      lead: "เชื่อมต่ออุปกรณ์สุขภาพ ฝึกหายใจ และติดตามคุณภาพการนอนได้ครบในที่เดียว",
      tabBreath: "ฝึกหายใจ 4-7-8",
      tabQuiz: "ประเมินการนอน 1 นาที",
      breathTitle: "จังหวะหายใจคลายระบบประสาท (4-7-8)",
      breathSubtitle: "หายใจเข้า 4 วิ · ค้างเบา ๆ 7 วิ · ผ่อนออกยาว 8 วิ",
      breathStart: "เริ่มฝึกหายใจ",
      breathStop: "หยุดพัก",
      breathInhale: "หายใจเข้าช้า ๆ",
      breathHold: "คงลมหายใจเบา ๆ",
      breathExhale: "ผ่อนลมหายใจออกยาว",
      breathReady: "พร้อมผ่อนคลาย",
      breathCycles: "รอบที่ทำสำเร็จ",
      quizTitle: "แบบประเมินความพร้อมการนอน",
      quizRestart: "ประเมินใหม่",
      quizReserve: "จองสิทธิ์รับแผน 7 วัน",
      deviceGreeting: "Good morning",
      devicePrompt: "สรุปคุณภาพการพักผ่อนล่าสุด",
      deviceScoreLabel: "Sleep Score",
      deviceTotalSleep: "เวลานอนทั้งหมด",
      deviceRestingHr: "หัวใจขณะพัก",
      deviceTonight: "คืนนี้นอนกับพี่สน",
      deviceSession: "Guided Sleep Meditation · 20 นาที",
      deviceDisclaimer:
        "* ข้อมูลจำลองเพื่อแสดงแนวคิด การแสดงผลจาก Smartwatch และ EEG เป็นค่าประมาณเพื่อสุขภาวะ ไม่ใช่การวินิจฉัยทางการแพทย์",
      appFeaturesTitle: "ฟีเจอร์หลัก SON Sleep AI",
      appFeatures: [
        "AI Sleep Coach 24 ชม.",
        "เชื่อม Apple Watch, Garmin, Oura, Fitbit",
        "โปรแกรมปรับนิสัย 7 / 21 / 90 วัน",
        "เสียงพี่สนนำผ่อนคลายก่อนนอน",
      ],
    },
    packages: {
      kicker: "PASSES & PROGRAMS",
      title: "แพ็กเกจ “มานอนกับพี่สน”",
      lead: "เลือกเข้าร่วมได้ตั้งแต่รอบเวิร์กช็อป 1 ครั้ง สมาชิกรายฤดูกาล ทริป Retreat ไปจนถึง Corporate Wellness",
      reserveBtn: "จองสิทธิ์แพ็กเกจนี้",
      allTiersTitle: "เปรียบเทียบโปรแกรมทั้ง 8 ระดับ",
      allTiersSub: "ครอบคลุมตั้งแต่ Online, Ballroom Workshop, Luxury Retreat และองค์กร",
      toggleShow: "ดูโปรแกรมครบทั้ง 8 ระดับ",
      toggleHide: "ซ่อนตารางโปรแกรม",
      colProgram: "โปรแกรม",
      colCapacity: "จำนวนผู้เข้าร่วม",
      colPrice: "ราคาเริ่มต้น",
      colAction: "ดำเนินการ",
      inquireBtn: "ลงทะเบียน",
      pricingNote: "* ราคาเปิดรับสิทธิ์รอบนำร่อง (Early Concept Pricing) สำหรับลงทะเบียนล่วงหน้า",
    },
    collection: {
      kicker: "SON SLEEP COLLECTION",
      title: "ผลิตภัณฑ์เพื่อการพักผ่อนโดย SON",
      lead: "ต่อยอดบรรยากาศห้องเวิร์กช็อปสู่ห้องนอนของคุณ ผ่านการ Co-branding กับแบรนด์และโรงแรมชั้นนำ",
      comingSoon: "คอลเลกชันนำร่อง · เปิดลงทะเบียนล่วงหน้า",
      waitlistBtn: "ลงทะเบียนรับข่าวสารสินค้า",
      contentKicker: "CONTENT SERIES · ก่อนนอนกับพี่สน",
      contentTitle: "คอนเทนต์เสียงและวิดีโอก่อนนอน",
      contentLead: "เปิดฟังซ้ำได้ทุกคืนบน TikTok, Instagram, Facebook และ YouTube",
      contentNote: "หมายเหตุ: ผลิตภัณฑ์อาหารเสริมและสมุนไพรผ่านการพิจารณาโดยแพทย์/เภสัชกร และไม่อ้างสรรพคุณรักษาโรค",
    },
    cta: {
      kicker: "PRIORITY ACCESS",
      title: "พร้อมหลับลึกกว่าที่เคยหรือยัง?",
      body: "ลงทะเบียนรับสิทธิ์รอบแรก (Early Bird) หรือติดต่อจัด Corporate Sleep Wellness และสปอนเซอร์",
      reserveBtn: "จองสิทธิ์รอบเปิดตัว",
      sponsorBtn: "ติดต่อสปอนเซอร์ / องค์กร",
    },
    modal: {
      titleReserve: "ลงทะเบียนจองสิทธิ์ — มานอนกับพี่สน",
      titleSponsor: "ติดต่อพันธมิตร & Corporate Wellness",
      tabMember: "ผู้สนใจเข้าร่วม",
      tabSponsor: "สปอนเซอร์ / องค์กร",
      nameLabel: "ชื่อ-นามสกุล หรือชื่อเล่น",
      namePlaceholder: "เช่น คุณนภา ใจดี",
      contactLabel: "LINE ID / อีเมล / เบอร์โทร",
      contactPlaceholder: "เช่น @lineid หรือ email@example.com",
      packageLabel: "แพ็กเกจที่สนใจ",
      orgLabel: "ชื่อบริษัท / แบรนด์ / โรงแรม",
      orgPlaceholder: "เช่น โรงแรมหรือองค์กรของคุณ",
      noteLabel: "รายละเอียดเพิ่มเติม",
      notePlaceholder: "เช่น หลับยาก ตื่นกลางดึก หรือสนใจสปอนเซอร์...",
      submitBtn: "ยืนยันลงทะเบียนสิทธิ์",
      successTitle: "บันทึกสิทธิ์ของคุณเรียบร้อยแล้ว",
      successBody: "ขอบคุณที่ร่วมเป็นส่วนหนึ่งของ SON WELLNESS ทีมงานจะแจ้งสิทธิ์ Early Bird ให้คุณทราบเป็นกลุ่มแรก",
      closeBtn: "ปิดหน้าต่าง",
    },
    footer: {
      tagline: "Rest Better. Live Better. เปลี่ยนการนอนให้เป็นศิลปะแห่งการใช้ชีวิต",
      explore: "หน้าทั้งหมด",
      connect: "ติดต่อ",
      disclaimer:
        "SON WELLNESS และ SLEEP WITH SON เป็นประสบการณ์เพื่อดูแลสุขภาวะและพฤติกรรมการนอน ไม่ใช่บริการตรวจวินิจฉัยหรือรักษาโรคทางการแพทย์",
      copyright: "© 2026 SON WELLNESS · Powered by WOBR AI & DEEP PEACE",
    },
  },

  en: {
    nav: {
      home: "Home",
      method: "10 Pillars",
      experience: "Event",
      sleepLab: "Sleep Lab",
      devices: "Devices",
      nutrition: "Nutrition",
      sleepAi: "Sleep AI",
      packages: "Packages",
      collection: "Collection",
      reserve: "Reserve",
    },
    hero: {
      kicker: "SON WELLNESS",
      titleEn: "SLEEP WITH SON",
      titleLocal: "มานอนกับพี่สน",
      keywords: ["Sleep Deep.", "Wake Sharp.", "Live Fully."],
      motto: "Rest Better. Live Better.",
      description:
        "Holistic sleep wellness led by Son Yuke—uniting 10 restorative disciplines, five-star sound healing, and SON Sleep AI.",
      primaryCta: "Reserve Priority Access",
      secondaryCta: "Open SON Sleep Lab",
      shortcutLab: "Connect Health Devices",
      shortcutNutrition: "Sleep Nutrition Lab",
      metric1Val: "10 Pillars",
      metric1Label: "SON Sleep Method",
      metric2Val: "4 Hours",
      metric2Label: "Ballroom Deep Rest",
      metric3Val: "AI & EEG",
      metric3Label: "24/7 Wearable Sync",
      portraitRole: "Celebrity Wellness & Sleep Coach",
    },
    vision: {
      kicker: "SON WELLNESS PHILOSOPHY",
      title: "Elevating Sleep Into the Art of Restoration",
      quote: "“Restorative sleep isn’t a luxury—it is the foundation of vitality, calm focus, and a sharper life.”",
      body: "Combining clinical sleep science, certified specialists, and AI/EEG technology into nightly rituals you can practice anywhere.",
      pillars: [
        { title: "Deeper Rest", desc: "Realign circadian rhythm and evening cues." },
        { title: "Release Tension", desc: "Calm the nervous system via breath & sound." },
        { title: "True Recovery", desc: "Support Deep Sleep and REM cycles naturally." },
        { title: "Nightly Habits", desc: "Backed by 7-day trackers and wearable sync." },
      ],
    },
    method: {
      kicker: "THE 10 DISCIPLINES",
      title: "The 10 Pillars of SON Sleep Method",
      lead: "Co-developed with sleep specialists and physicians across body, mind, nutrition, and neuro-technology.",
      disciplineLabel: "Pillar",
      note: "Son Yuke leads each experience alongside credentialed wellness and sleep specialists.",
    },
    experience: {
      kicker: "4-HOUR SANCTUARY EVENT",
      title: "4-Hour Deep Rest in a 5-Star Ballroom",
      lead: "An expansive luxury lounge where every guest practices hands-on with a private Sleep Kit.",
      venueTag: "4–5 Star Luxury Hotels · 100–1,000 Guests",
      climaxTitle: "16:20 Climax — Sleep with Son Deep Rest",
      climaxBody:
        "Lights dim across the ballroom as guests recline together for 25 minutes of Son’s vocal guidance and live Tibetan Sound Bath.",
    },
    ai: {
      kicker: "SON SLEEP AI · WOBR AI & DEEP PEACE",
      title: "AI, EEG & Smartwatch Telemetry",
      lead: "Sync wearables, inspect tailored health metrics, and practice guided nightly wind-downs.",
      tabBreath: "4-7-8 Breathwork",
      tabQuiz: "1-Min Sleep Check",
      breathTitle: "Nervous System Wind-Down (4-7-8)",
      breathSubtitle: "Inhale 4s · Soft Hold 7s · Slow Exhale 8s",
      breathStart: "Begin Breathing",
      breathStop: "Pause",
      breathInhale: "Inhale Gently",
      breathHold: "Soft Hold",
      breathExhale: "Slow Exhale",
      breathReady: "Ready to Unwind",
      breathCycles: "Completed Cycles",
      quizTitle: "Quick Sleep Readiness Check",
      quizRestart: "Retake",
      quizReserve: "Reserve & Get 7-Day Plan",
      deviceGreeting: "Good morning",
      devicePrompt: "Latest overnight recovery snapshot",
      deviceScoreLabel: "Sleep Score",
      deviceTotalSleep: "Total Sleep",
      deviceRestingHr: "Resting HR",
      deviceTonight: "Tonight with Son",
      deviceSession: "Guided Sleep Meditation · 20 min",
      deviceDisclaimer:
        "* Interactive conceptual telemetry. Consumer wearables and EEG offer wellness estimates and are not medical diagnostics.",
      appFeaturesTitle: "Core Capabilities",
      appFeatures: [
        "24/7 AI Sleep Coach",
        "Apple Watch, Garmin, Oura & Fitbit",
        "7 / 21 / 90-day habit plans",
        "Son’s voice-guided meditation",
      ],
    },
    packages: {
      kicker: "PASSES & PROGRAMS",
      title: "Sleep with Son Passes",
      lead: "Choose a single flagship session, seasonal membership, luxury multi-day retreat, or corporate wellness.",
      reserveBtn: "Reserve This Pass",
      allTiersTitle: "Compare All 8 Program Tiers",
      allTiersSub: "Online, Grand Ballroom, Luxury Retreats & Corporate Wellness",
      toggleShow: "View All 8 Tiers",
      toggleHide: "Hide Full Table",
      colProgram: "Program",
      colCapacity: "Group Size",
      colPrice: "Starting From",
      colAction: "Action",
      inquireBtn: "Register",
      pricingNote: "* Early Concept Pricing for priority waitlist registration.",
    },
    collection: {
      kicker: "SON SLEEP COLLECTION",
      title: "Curated Evening Rituals by SON",
      lead: "Bring the five-star sanctuary home through co-branded sleep essentials.",
      comingSoon: "Inaugural Collection · Early Waitlist",
      waitlistBtn: "Join Product Waitlist",
      contentKicker: "CONTENT SERIES · BEDTIME WITH SON",
      contentTitle: "Nightly Audio & Video Rituals",
      contentLead: "Designed for repeat bedtime listening across TikTok, Instagram, and YouTube.",
      contentNote: "Note: Herbal and nutrition items are reviewed by qualified physicians/pharmacists with no medical claims.",
    },
    cta: {
      kicker: "PRIORITY ACCESS",
      title: "Ready for Deeper, Quieter Nights?",
      body: "Join the inaugural Priority Waitlist or inquire about sponsorships and Corporate Sleep Wellness.",
      reserveBtn: "Reserve Priority Spot",
      sponsorBtn: "Sponsor / Corporate",
    },
    modal: {
      titleReserve: "Priority Registration — Sleep with Son",
      titleSponsor: "Brand Partnership & Corporate Inquiry",
      tabMember: "Guest Waitlist",
      tabSponsor: "Sponsor / Corporate",
      nameLabel: "Full Name or Nickname",
      namePlaceholder: "e.g., Alex Chen",
      contactLabel: "LINE ID, Email, or Phone",
      contactPlaceholder: "e.g., @lineid or alex@example.com",
      packageLabel: "Preferred Pass or Program",
      orgLabel: "Company / Brand / Hotel",
      orgPlaceholder: "Your organization or brand name",
      noteLabel: "Notes",
      notePlaceholder: "Share your sleep goals or partnership ideas...",
      submitBtn: "Confirm Registration",
      successTitle: "Your Priority Spot Is Recorded",
      successBody: "Thank you for joining SON WELLNESS. We will notify you first once inaugural dates open.",
      closeBtn: "Close",
    },
    footer: {
      tagline: "Rest Better. Live Better. Elevating sleep into the art of living.",
      explore: "Pages",
      connect: "Connect",
      disclaimer:
        "SON WELLNESS and SLEEP WITH SON provide lifestyle wellness experiences and non-medical sleep guidance.",
      copyright: "© 2026 SON WELLNESS · Powered by WOBR AI & DEEP PEACE",
    },
  },

  zh: {
    nav: {
      home: "首页",
      method: "十大体系",
      experience: "沉浸盛会",
      sleepLab: "睡眠实验室",
      devices: "健康设备",
      nutrition: "睡眠营养",
      sleepAi: "睡眠 AI",
      packages: "尊享套餐",
      collection: "睡眠好物",
      reserve: "预约",
    },
    hero: {
      kicker: "SON WELLNESS",
      titleEn: "SLEEP WITH SON",
      titleLocal: "与SON一起好好睡",
      keywords: ["深度好眠.", "清醒焕新.", "掌控人生."],
      motto: "Rest Better. Live Better.",
      description:
        "由颂恩·宋帕山（Son Yuke）领衔的整体睡眠疗愈，融合十大体系、五星级颂钵声浴与 SON Sleep AI。",
      primaryCta: "预约首场席位",
      secondaryCta: "进入睡眠实验室",
      shortcutLab: "连接智能穿戴设备",
      shortcutNutrition: "助眠营养指南",
      metric1Val: "10 大体系",
      metric1Label: "SON Sleep Method",
      metric2Val: "4 小时",
      metric2Label: "五星级深度休憩",
      metric3Val: "AI & EEG",
      metric3Label: "穿戴设备互联",
      portraitRole: "明星健康与睡眠教练",
    },
    vision: {
      kicker: "SON WELLNESS 理念",
      title: "将“好好睡觉”升华为生活艺术",
      quote: "“高质量的深度睡眠并非奢侈品，而是强健体魄与从容人生的起点。”",
      body: "融合睡眠科学、专业疗愈团队与 AI/EEG 科技，让每晚都能享受五星级修复体验。",
      pillars: [
        { title: "深度好眠", desc: "科学调节昼夜节律与睡前状态。" },
        { title: "释放压力", desc: "以温和呼吸与声浴平复神经。" },
        { title: "焕活修复", desc: "自然提升深睡与 REM 修复比例。" },
        { title: "每晚践行", desc: "配合 7 天计划与智能穿戴追踪。" },
      ],
    },
    method: {
      kicker: "十大核心体系",
      title: "SON Sleep Method 十大睡眠体系",
      lead: "联合医师与康养专家打造，涵盖身体、心智、营养与智能科技。",
      disciplineLabel: "体系",
      note: "Son Yuke 与专业睡眠及健康导师团队共同呈现全部体验。",
    },
    experience: {
      kicker: "4 小时沉浸疗愈",
      title: "五星级宴会厅 · 4 小时深度放松",
      lead: "每位贵宾配备专属 Sleep Kit 软垫与眼罩，沉浸式全程实操。",
      venueTag: "曼谷 / 普吉 / 清迈 4–5 星级酒店",
      climaxTitle: "16:20 高光时刻 — 与SON一起好好睡",
      climaxBody: "全场熄灯共躺，伴随颂钵声浴与 Son 25 分钟温和语音进入深层宁静。",
    },
    ai: {
      kicker: "SON SLEEP AI · WOBR AI & DEEP PEACE",
      title: "AI、EEG 与智能穿戴互联",
      lead: "按设备查看专属睡眠指标、体验呼吸引导并记录 7 天习惯。",
      tabBreath: "4-7-8 呼吸练习",
      tabQuiz: "1 分钟自测",
      breathTitle: "放松神经呼吸节奏 (4-7-8)",
      breathSubtitle: "吸气 4 秒 · 轻缓屏息 7 秒 · 缓慢呼气 8 秒",
      breathStart: "开始练习",
      breathStop: "暂停",
      breathInhale: "缓慢吸气",
      breathHold: "轻缓保持",
      breathExhale: "深长呼气",
      breathReady: "准备放松",
      breathCycles: "已完成循环",
      quizTitle: "睡眠就绪度自测",
      quizRestart: "重测",
      quizReserve: "预约并领取 7 天计划",
      deviceGreeting: "Good morning",
      devicePrompt: "昨晚睡眠恢复概览",
      deviceScoreLabel: "睡眠评分",
      deviceTotalSleep: "总睡眠时长",
      deviceRestingHr: "静息心率",
      deviceTonight: "今晚与 Son 共眠",
      deviceSession: "睡前语音冥想 · 20 分钟",
      deviceDisclaimer:
        "* 演示数据仅作健康参考，消费级穿戴设备与 EEG 不构成医疗诊断。",
      appFeaturesTitle: "SON Sleep AI 核心能力",
      appFeatures: [
        "24 小时 AI 睡眠教练",
        "支持 Apple Watch、Garmin、Oura、Fitbit",
        "7 / 21 / 90 天习惯计划",
        "Son 授权语音冥想引导",
      ],
    },
    packages: {
      kicker: "尊享席位与行程",
      title: "「与SON一起好好睡」套餐",
      lead: "覆盖单次工坊、会员卡、海岛静修营与企业健康专场。",
      reserveBtn: "预约此套餐",
      allTiersTitle: "全部 8 级体验对照",
      allTiersSub: "线上课程、宴会厅工坊、多日静修营与企业定制",
      toggleShow: "查看全部 8 级价目",
      toggleHide: "收起价目表",
      colProgram: "项目",
      colCapacity: "规模",
      colPrice: "参考起价",
      colAction: "操作",
      inquireBtn: "登记",
      pricingNote: "* 以上为首期优先登记参考价。",
    },
    collection: {
      kicker: "SON SLEEP COLLECTION",
      title: "SON 专属晚安好物",
      lead: "将五星级睡眠仪式延续至您的卧室。",
      comingSoon: "首发系列 · 优先候补",
      waitlistBtn: "加入新品候补",
      contentKicker: "睡前内容专栏",
      contentTitle: "每晚可反复聆听的晚安内容",
      contentLead: "覆盖 TikTok、Instagram 与 YouTube 的晚安疗愈音视频。",
      contentNote: "注：营养草本类产品由医师与药师把关，不作医疗宣称。",
    },
    cta: {
      kicker: "优先席位",
      title: "准备好迎接更深沉的夜晚了吗？",
      body: "立即登记首场早鸟优先名额，或联系我们洽谈品牌赞助与企业专场。",
      reserveBtn: "登记优先席位",
      sponsorBtn: "商务赞助 / 企业合作",
    },
    modal: {
      titleReserve: "优先席位登记 — 与SON一起好好睡",
      titleSponsor: "品牌赞助与企业合作咨询",
      tabMember: "个人预约",
      tabSponsor: "赞助 / 企业",
      nameLabel: "姓名或称呼",
      namePlaceholder: "例如：林先生 / Anna",
      contactLabel: "微信号 / LINE / 邮箱",
      contactPlaceholder: "请输入您的联系方式",
      packageLabel: "意向套餐",
      orgLabel: "公司 / 品牌 / 酒店名称",
      orgPlaceholder: "请输入机构名称",
      noteLabel: "备注说明",
      notePlaceholder: "请简述您的睡眠需求或合作意向...",
      submitBtn: "提交登记",
      successTitle: "已收到您的优先登记",
      successBody: "感谢关注 SON WELLNESS，首期档期开启时我们将第一时间通知您。",
      closeBtn: "关闭",
    },
    footer: {
      tagline: "Rest Better. Live Better. 让睡眠成为精致的生活艺术",
      explore: "页面导航",
      connect: "联系",
      disclaimer: "SON WELLNESS 与 SLEEP WITH SON 提供生活方式睡眠体验，不替代医疗诊断或治疗。",
      copyright: "© 2026 SON WELLNESS · Powered by WOBR AI & DEEP PEACE",
    },
  },
};
