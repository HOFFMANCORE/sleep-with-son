export type Locale = "th" | "en" | "zh";

export interface CopyBundle {
  nav: {
    home: string;
    method: string;
    experience: string;
    sleepLab: string;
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
      experience: "อีเวนต์ 4 ชม.",
      sleepLab: "Sleep Lab",
      nutrition: "โภชนาการ",
      sleepAi: "SON Sleep AI",
      packages: "แพ็กเกจ",
      collection: "ผลิตภัณฑ์",
      reserve: "จองสิทธิ์",
    },
    hero: {
      kicker: "SON WELLNESS · FLAGSHIP EXPERIENCE",
      titleEn: "SLEEP WITH SON",
      titleLocal: "มานอนกับพี่สน",
      keywords: ["หลับลึก.", "ตื่นชัด.", "ใช้ชีวิตให้สุด."],
      motto: "Rest Better. Live Better. — เปลี่ยนการนอนให้เป็นศิลปะแห่งการใช้ชีวิต",
      description:
        "เวิร์กช็อปและประสบการณ์ดูแลการนอนหลับแบบองค์รวมโดย สน ยุกต์ ส่งไพศาล ผสานศาสตร์การพักผ่อน 10 แขนง เสียงบำบัดระดับ 5 ดาว และเทคโนโลยี SON Sleep AI เพื่อคืนคุณภาพการหลับลึกให้ชีวิตคุณ",
      primaryCta: "จองสิทธิ์เข้าร่วมรอบแรก",
      secondaryCta: "เข้า SON Sleep Lab",
      shortcutLab: "เชื่อม Smartwatch (Demo) & ฝึกหายใจ",
      shortcutNutrition: "คู่มือโภชนาการและเวลาอาหารก่อนนอน",
      metric1Val: "10 ศาสตร์",
      metric1Label: "SON Sleep Method ครบวงจรกาย-ใจ-เทคโนโลยี",
      metric2Val: "4 ชั่วโมง",
      metric2Label: "Immersive Deep Rest ในห้อง Ballroom 5 ดาว",
      metric3Val: "24/7 AI",
      metric3Label: "SON Sleep AI & เสียงพี่สนนำผ่อนคลายก่อนนอน",
      portraitRole: "Celebrity Wellness & Sleep Coach",
    },
    vision: {
      kicker: "THE PHILOSOPHY · แนวคิดของ SON WELLNESS",
      title: "ไม่ใช่แค่งานอีเวนต์ แต่คือการยกระดับ “การนอน” ให้เป็นศิลปะการฟื้นฟูชีวิต",
      quote:
        "“การนอนหลับที่มีคุณภาพไม่ใช่เรื่องฟุ่มเฟือย แต่คือจุดเริ่มต้นของร่างกายที่แข็งแรง จิตใจที่นิ่ง และชีวิตที่เฉียบคมในทุกวัน”",
      body: "ภายใต้แบรนด์แม่ SON WELLNESS เราผสานเสน่ห์ที่เข้าถึงง่ายของกิจกรรม “มานอนกับพี่สน” เข้ากับวิทยาศาสตร์การนอน ทีมผู้เชี่ยวชาญด้านสุขภาพ และเทคโนโลยี AI / EEG เพื่อให้ทั้งผู้บริหาร คนทำงาน และแฟนคลับได้สัมผัสประสบการณ์การพักผ่อนอย่างลึกซึ้งและนำไปใช้ได้จริงทุกคืน",
      pillars: [
        {
          title: "หลับลึก ตื่นสดชื่น",
          desc: "ปรับนาฬิกาชีวิตและจังหวะก่อนเข้านอนอย่างเป็นระบบ",
        },
        {
          title: "ลดความเครียดและวิตกกังวล",
          desc: "คลายระบบประสาทด้วย Breathwork และคลื่นเสียงบำบัด",
        },
        {
          title: "ฟื้นฟูร่างกาย เพิ่มพลัง",
          desc: "ยกระดับ Deep Sleep และ REM เพื่อการซ่อมแซมระดับเซลล์",
        },
        {
          title: "สมาธิดี อารมณ์นิ่ง",
          desc: "ฝึกปล่อยวางความคิดก่อนนอน พร้อมแผนดูแลต่อเนื่อง 7–90 วัน",
        },
      ],
    },
    method: {
      kicker: "THE CURRICULUM · หลักสูตรเฉพาะตัว",
      title: "10 ศาสตร์หลักแห่ง SON Sleep Method",
      lead: "พัฒนาร่วมกับผู้เชี่ยวชาญด้านการนอนหลับ แพทย์ นักกายภาพ และผู้เชี่ยวชาญด้าน Wellness เพื่อให้คุณเข้าใจและลงมือปรับคุณภาพการนอนได้ครบทุกมิติ",
      disciplineLabel: "ศาสตร์ที่",
      note: "สน ยุกต์ ส่งไพศาล ทำหน้าที่เป็นผู้นำประสบการณ์และโค้ชพฤติกรรมการนอนร่วมกับทีมผู้เชี่ยวชาญเฉพาะทางในแต่ละศาสตร์",
    },
    experience: {
      kicker: "IMMERSIVE WELLNESS EXPERIENCE · 100–1,000 GUESTS",
      title: "ประสบการณ์ครึ่งวัน 4 ชั่วโมง ในห้อง Ballroom ระดับ 4–5 ดาว",
      lead: "เปลี่ยนห้องบอลรูมโรงแรมหรูให้เป็นพื้นที่พักผ่อนขนาดใหญ่ ทุกคนมีเบาะ หมอน ผ้าห่ม ผ้าปิดตา และชุดอุปกรณ์ผ่อนคลายส่วนตัว ไม่ใช่แค่นั่งฟังสัมมนา แต่ลงมือปฏิบัติจริงทุกขั้นตอน",
      venueTag: "สถานที่: โรงแรมระดับ 4–5 ดาว · Workshop · Retreat · Private",
      climaxTitle: "ไฮไลต์ 16:20 น. — มานอนกับพี่สน (Deep Rest Session)",
      climaxBody:
        "ช่วงเวลาที่ไฟทั้งห้องบอลรูมค่อย ๆ ดับลง ให้ทุกคนเอนกายลงบนเบาะนุ่มพร้อมกัน ฟังเสียงพี่สนนำการผ่อนคลายประกอบคลื่นเสียง Sound Bath นาน 20–30 นาที เพื่อให้ร่างกายได้สัมผัสความสงบลึกที่สุดและนำเทคนิคกลับไปหลับสบายที่บ้าน",
    },
    ai: {
      kicker: "SON SLEEP AI · POWERED BY WOBR AI & DEEP PEACE",
      title: "เทคโนโลยี AI & EEG จุดต่างที่ยกระดับการนอนเฉพาะบุคคล",
      lead: "ทดลองฝึกหายใจก่อนนอนและเช็กคะแนนความพร้อมการนอนเบื้องต้นได้ทันทีด้านล่าง พร้อมพรีวิวแอป SON Sleep AI ที่เชื่อมต่อ Smartwatch และติดตามพฤติกรรมคุณตลอด 24 ชั่วโมง",
      tabBreath: "ฝึกหายใจ 4-7-8 กับพี่สน",
      tabQuiz: "ประเมินการนอน 1 นาที",
      breathTitle: "จังหวะหายใจคลายระบบประสาท (4-7-8)",
      breathSubtitle:
        "หายใจเข้าช้า ๆ ทางจมูก 4 วินาที · ค้างเบา ๆ 7 วินาที · ผ่อนลมหายใจออกยาว 8 วินาที (ไม่ฝืนหรือกลั้นแรง)",
      breathStart: "เริ่มฝึกหายใจ",
      breathStop: "หยุดพัก",
      breathInhale: "หายใจเข้าช้า ๆ",
      breathHold: "คงลมหายใจเบา ๆ",
      breathExhale: "ผ่อนลมหายใจออกยาว",
      breathReady: "พร้อมผ่อนคลาย",
      breathCycles: "รอบที่ทำสำเร็จ",
      quizTitle: "แบบประเมินพฤติกรรมการนอนเบื้องต้น",
      quizRestart: "ทำแบบประเมินใหม่",
      quizReserve: "จองสิทธิ์รับแผนการนอน 7 วัน",
      deviceGreeting: "Good morning",
      devicePrompt: "เมื่อคืนคุณพักผ่อนเป็นอย่างไร?",
      deviceScoreLabel: "Sleep Score",
      deviceTotalSleep: "เวลานอนทั้งหมด",
      deviceRestingHr: "อัตราหัวใจขณะพัก",
      deviceTonight: "คืนนี้นอนกับพี่สน",
      deviceSession: "Guided Sleep Meditation · 20 นาที",
      deviceDisclaimer:
        "* ข้อมูลและหน้าจอนี้เป็นการจำลองเพื่อแสดงแนวคิด การแสดงสัญญาณ EEG และข้อมูล Sleep Stage จาก Smartwatch เป็นค่าประมาณเพื่อการดูแลสุขภาวะเบื้องต้น ไม่ใช่การตรวจวินิจฉัยทางการแพทย์",
      appFeaturesTitle: "ความสามารถหลักใน SON Sleep AI",
      appFeatures: [
        "AI Sleep Coach ภาษาไทย 24 ชม.",
        "เชื่อม Apple Watch, Garmin, Fitbit, Oura",
        "โปรแกรมปรับพฤติกรรม 7 / 21 / 90 วัน",
        "เสียงพี่สนนำสมาธิและการหายใจก่อนนอน",
        "Sleep Diary & Sleep Challenge แฟนคลับ",
        "จองเวิร์กช็อป ร้านค้า และสมาชิก Sleep Club",
      ],
    },
    packages: {
      kicker: "MEMBERSHIP & PASSES · เลือกระดับประสบการณ์",
      title: "แพ็กเกจ “มานอนกับพี่สน”",
      lead: "เริ่มต้นจากเวิร์กช็อปครั้งเดียว หรือดูแลการนอนต่อเนื่องตลอดฤดูกาล พร้อมโปรแกรมตั้งแต่ Online, Retreat หรู ไปจนถึง Corporate Wellness สำหรับองค์กร",
      reserveBtn: "จองสิทธิ์แพ็กเกจนี้",
      allTiersTitle: "รูปแบบกิจกรรมและแพ็กเกจทั้งหมด (Full Program Tiers)",
      allTiersSub: "รองรับทั้งบุคคลทั่วไป กลุ่ม VIP ทริป Retreat 2–3 วัน และองค์กร",
      toggleShow: "ดูโปรแกรมครบทั้ง 8 ระดับ",
      toggleHide: "ซ่อนตารางโปรแกรมทั้งหมด",
      colProgram: "โปรแกรม",
      colCapacity: "จำนวนผู้เข้าร่วม",
      colPrice: "ราคาเริ่มต้น",
      colAction: "ดำเนินการ",
      inquireBtn: "ลงทะเบียน / สอบถาม",
      pricingNote:
        "* ราคาที่แสดงเป็นราคาเปิดรับสิทธิ์รอบนำร่อง (Early Concept Pricing) สำหรับสำรวจความสนใจและจองสิทธิ์ล่วงหน้า",
    },
    collection: {
      kicker: "SON SLEEP COLLECTION · COMING SOON",
      title: "ผลิตภัณฑ์เพื่อการพักผ่อน ภายใต้แบรนด์ SON",
      lead: "ออกแบบอย่างประณีตเพื่อต่อยอดกิจวัตรก่อนนอนจากห้องเวิร์กช็อปสู่ห้องนอนของคุณ โดยเริ่มต้นจากการ Co-branding ร่วมกับผู้เชี่ยวชาญและโรงแรมชั้นนำ",
      comingSoon: "คอลเลกชันนำร่อง · เปิดลงทะเบียนรับสิทธิ์ก่อนใคร",
      waitlistBtn: "ลงทะเบียนรับข่าวสารสินค้า",
      contentKicker: "CONTENT SERIES · ก่อนนอนกับพี่สน",
      contentTitle: "คอนเทนต์เสียงและวิดีโอก่อนนอน ให้คุณกลับมาพักผ่อนด้วยกันทุกคืน",
      contentLead:
        "รายการสั้นบน TikTok, Instagram, Facebook และ YouTube รวมถึงเสียงนำผ่อนคลายที่ผู้ฟังสามารถเปิดฟังซ้ำได้ทุกค่ำคืน",
      contentNote:
        "หมายเหตุ: ผลิตภัณฑ์กลุ่มอาหารเสริมหรือสมุนไพรจะได้รับการพิจารณาโดยแพทย์และเภสัชกร และไม่อ้างสรรพคุณรักษาโรค",
    },
    cta: {
      kicker: "PRIORITY ACCESS · จำกัดจำนวนรอบเปิดตัว",
      title: "พร้อมเปลี่ยนค่ำคืนของคุณให้หลับลึกกว่าที่เคยหรือยัง?",
      body: "ลงทะเบียนรับสิทธิ์รอบแรก (Priority Waitlist) สำหรับกิจกรรม มานอนกับพี่สน ครั้งที่ 1 หรือแจ้งความสนใจร่วมเป็นพันธมิตร สปอนเซอร์ และจัด Corporate Sleep Wellness สำหรับองค์กรของคุณ",
      reserveBtn: "จองสิทธิ์รอบเปิดตัว",
      sponsorBtn: "ติดต่อสปอนเซอร์ / องค์กร",
    },
    modal: {
      titleReserve: "ลงทะเบียนจองสิทธิ์ — มานอนกับพี่สน",
      titleSponsor: "ติดต่อพันธมิตร สปอนเซอร์ & Corporate Wellness",
      tabMember: "ผู้สนใจเข้าร่วม",
      tabSponsor: "สปอนเซอร์ / องค์กร",
      nameLabel: "ชื่อ-นามสกุล หรือชื่อเล่น",
      namePlaceholder: "เช่น คุณนภา ใจดี",
      contactLabel: "LINE ID หรือ อีเมล / เบอร์ติดต่อ",
      contactPlaceholder: "เช่น @lineid หรือ email@example.com",
      packageLabel: "แพ็กเกจหรือโปรแกรมที่สนใจ",
      orgLabel: "ชื่อบริษัท / แบรนด์ / โรงแรม",
      orgPlaceholder: "เช่น โรงแรม / แบรนด์ที่นอน / องค์กรของคุณ",
      noteLabel: "ปัญหาการนอนหรือรายละเอียดเพิ่มเติม",
      notePlaceholder: "เช่น หลับยาก ตื่นกลางดึก หรือสนใจสปอนเซอร์งานรอบเปิดตัว...",
      submitBtn: "ยืนยันลงทะเบียนสิทธิ์",
      successTitle: "บันทึกสิทธิ์ของคุณเรียบร้อยแล้ว",
      successBody:
        "ขอบคุณที่ร่วมเป็นส่วนหนึ่งของ SON WELLNESS ทีมงานจะแจ้งวันจัดงาน สถานที่ และสิทธิ์ Early Bird ให้คุณทราบเป็นกลุ่มแรก",
      closeBtn: "ปิดหน้าต่าง",
    },
    footer: {
      tagline: "Rest Better. Live Better. เปลี่ยนการนอนให้เป็นศิลปะแห่งการใช้ชีวิต",
      explore: "สำรวจประสบการณ์",
      connect: "ติดตามและติดต่อ",
      disclaimer:
        "SON WELLNESS และ SLEEP WITH SON เป็นประสบการณ์และเทคโนโลยีเพื่อการดูแลสุขภาวะและพฤติกรรมการนอนเบื้องต้น ไม่ใช่บริการตรวจวินิจฉัยหรือรักษาโรคทางการแพทย์",
      copyright: "© 2026 SON WELLNESS · Sleep with Son Concept powered by WOBR AI & DEEP PEACE",
    },
  },

  en: {
    nav: {
      home: "Home",
      method: "10 Pillars",
      experience: "The Event",
      sleepLab: "Sleep Lab",
      nutrition: "Nutrition",
      sleepAi: "SON Sleep AI",
      packages: "Packages",
      collection: "Collection",
      reserve: "Reserve Access",
    },
    hero: {
      kicker: "SON WELLNESS · FLAGSHIP EXPERIENCE",
      titleEn: "SLEEP WITH SON",
      titleLocal: "มานอนกับพี่สน",
      keywords: ["Sleep Deep.", "Wake Sharp.", "Live Fully."],
      motto: "Rest Better. Live Better. — Elevating sleep into the art of living.",
      description:
        "A signature holistic sleep wellness experience led by Son Yuke Songpaisan—uniting the 10-pillar SON Sleep Method, five-star sound healing immersion, and SON Sleep AI to restore truly restorative nights.",
      primaryCta: "Reserve Priority Access",
      secondaryCta: "Open SON Sleep Lab",
      shortcutLab: "Smartwatch Demo & Breathing Studio",
      shortcutNutrition: "Sleep Nutrition & Cutoff Clock",
      metric1Val: "10 Pillars",
      metric1Label: "Comprehensive SON Sleep Method curriculum",
      metric2Val: "4 Hours",
      metric2Label: "Five-star ballroom deep rest immersion",
      metric3Val: "24/7 AI",
      metric3Label: "SON Sleep AI coach & guided bedtime audio",
      portraitRole: "Celebrity Wellness & Sleep Coach",
    },
    vision: {
      kicker: "THE PHILOSOPHY · SON WELLNESS",
      title: "More than an event—a sanctuary where restorative sleep becomes a daily art",
      quote:
        "“Deep, restorative sleep is not a luxury. It is the quiet foundation of physical vitality, emotional clarity, and a sharper life.”",
      body: "Under the parent brand SON WELLNESS, the playful magnetism of “Sleep with Son” meets clinical sleep science, certified wellness specialists, and AI/EEG technology—guiding executives, professionals, and fans toward lasting nightly calm.",
      pillars: [
        {
          title: "Deeper, Fresher Sleep",
          desc: "Realign circadian rhythms and nightly wind-down rituals.",
        },
        {
          title: "Release Stress & Tension",
          desc: "Down-regulate the nervous system with breathwork and sound.",
        },
        {
          title: "Restore Body & Energy",
          desc: "Support Deep Sleep and REM recovery cycles naturally.",
        },
        {
          title: "Calm Focus & Mood",
          desc: "Quiet racing thoughts with guided 7- to 90-day habits.",
        },
      ],
    },
    method: {
      kicker: "THE CURRICULUM · PROPRIETARY FRAMEWORK",
      title: "The 10 Disciplines of the SON Sleep Method",
      lead: "Co-developed with sleep specialists, physicians, physical therapists, and wellness practitioners to address every dimension of rest.",
      disciplineLabel: "Discipline",
      note: "Son Yuke Songpaisan serves as lead host and sleep-habit coach alongside credentialed specialists across all ten pillars.",
    },
    experience: {
      kicker: "IMMERSIVE WELLNESS EXPERIENCE · 100–1,000 GUESTS",
      title: "A 4-Hour Sanctuary Inside a 5-Star Hotel Ballroom",
      lead: "We transform a luxury hotel ballroom into an expansive restorative lounge—each guest receives a private mat, pillow, blanket, silk eye mask, and calming kit for hands-on practice.",
      venueTag: "Venue: 4–5 Star Luxury Hotels · Workshop · Retreat · Private",
      climaxTitle: "16:20 Climax — Sleep with Son Deep Rest Session",
      climaxBody:
        "As the ballroom dims into serene twilight, everyone reclines together for 20–30 minutes of Son’s calming vocal guidance woven with live Sound Bath acoustics—a pure taste of effortless rest you can bring home every night.",
    },
    ai: {
      kicker: "SON SLEEP AI · POWERED BY WOBR AI & DEEP PEACE",
      title: "AI & EEG Wellness Intelligence That Sets SON Apart",
      lead: "Experience a live 4-7-8 breathing cadence and 1-minute sleep readiness check below, alongside our SON Sleep AI app concept with wearable integration.",
      tabBreath: "4-7-8 Guided Breathing",
      tabQuiz: "1-Min Sleep Check",
      breathTitle: "Nervous System Wind-Down (4-7-8)",
      breathSubtitle:
        "Inhale gently through your nose for 4s · Hold softly for 7s · Exhale slowly for 8s.",
      breathStart: "Begin Breathing",
      breathStop: "Pause",
      breathInhale: "Inhale Gently",
      breathHold: "Soft Hold",
      breathExhale: "Slow Exhale",
      breathReady: "Ready to Unwind",
      breathCycles: "Completed Cycles",
      quizTitle: "Quick Sleep Readiness Check",
      quizRestart: "Retake Assessment",
      quizReserve: "Reserve & Receive 7-Day Plan",
      deviceGreeting: "Good morning",
      devicePrompt: "How did you rest last night?",
      deviceScoreLabel: "Sleep Score",
      deviceTotalSleep: "Total Sleep",
      deviceRestingHr: "Resting Heart Rate",
      deviceTonight: "Tonight with Son",
      deviceSession: "Guided Sleep Meditation · 20 min",
      deviceDisclaimer:
        "* Conceptual interface using illustrative data. Consumer EEG and smartwatch sleep stages provide wellness estimates and are not medical diagnostics.",
      appFeaturesTitle: "Core SON Sleep AI Capabilities",
      appFeatures: [
        "24/7 Multilingual AI Sleep Coach",
        "Apple Watch, Garmin, Fitbit & Oura sync",
        "7, 21 & 90-day sleep habit programs",
        "Son’s voice-guided meditation & breathwork",
        "Sleep Diary & community Sleep Challenges",
        "Event booking, shop & Sleep Club access",
      ],
    },
    packages: {
      kicker: "MEMBERSHIP & PASSES · CHOOSE YOUR SANCTUARY",
      title: "Sleep with Son Passes",
      lead: "Begin with a signature single session or build an ongoing restorative ritual—plus retreats, private coaching, and corporate wellness programs.",
      reserveBtn: "Reserve This Pass",
      allTiersTitle: "Full Experience Tiers (8 Formats)",
      allTiersSub: "From online sessions and grand ballroom events to luxury multi-day retreats",
      toggleShow: "View All 8 Program Tiers",
      toggleHide: "Hide Full Tier Table",
      colProgram: "Program",
      colCapacity: "Group Size",
      colPrice: "Starting From",
      colAction: "Action",
      inquireBtn: "Register / Inquire",
      pricingNote:
        "* Pricing reflects early concept release rates for priority registration and demand validation.",
    },
    collection: {
      kicker: "SON SLEEP COLLECTION · COMING SOON",
      title: "Curated Evening Rituals by SON",
      lead: "Thoughtfully crafted tools to extend the sanctuary into your bedroom—launching through co-branding partnerships with premier hotels and wellness makers.",
      comingSoon: "Inaugural Collection · Early Access Waitlist",
      waitlistBtn: "Join Collection Waitlist",
      contentKicker: "CONTENT SERIES · BEDTIME WITH SON",
      contentTitle: "Nightly Audio & Video Rituals Designed for Repeat Listening",
      contentLead:
        "Short-form educational series across TikTok, Instagram, Facebook, and YouTube paired with calming bedtime audio.",
      contentNote:
        "Note: Any herbal or supplement line will be reviewed by qualified physicians and pharmacists with no medical treatment claims.",
    },
    cta: {
      kicker: "PRIORITY ACCESS · LIMITED INAUGURAL SEATS",
      title: "Ready to reclaim deeper, quieter nights?",
      body: "Join the Priority Waitlist for the inaugural Sleep with Son experience, or connect with our team regarding brand sponsorships, luxury hotel retreats, and Corporate Sleep Wellness.",
      reserveBtn: "Reserve Priority Spot",
      sponsorBtn: "Sponsor / Corporate Inquiry",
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
      orgLabel: "Company / Brand / Hotel Name",
      orgPlaceholder: "e.g., Luxury Hotel or Mattress Brand",
      noteLabel: "Sleep goals or partnership notes",
      notePlaceholder: "Tell us what kind of sleep experience or partnership you are exploring...",
      submitBtn: "Confirm Priority Registration",
      successTitle: "Your Priority Spot Is Recorded",
      successBody:
        "Thank you for joining SON WELLNESS. Our team will notify you first once inaugural dates and venues open.",
      closeBtn: "Close",
    },
    footer: {
      tagline: "Rest Better. Live Better. Elevating sleep into the art of living.",
      explore: "Explore",
      connect: "Connect",
      disclaimer:
        "SON WELLNESS and SLEEP WITH SON offer lifestyle wellness experiences and non-medical sleep habit guidance; they do not diagnose or treat medical sleep disorders.",
      copyright: "© 2026 SON WELLNESS · Sleep with Son Concept powered by WOBR AI & DEEP PEACE",
    },
  },

  zh: {
    nav: {
      home: "首页",
      method: "十大体系",
      experience: "沉浸体验",
      sleepLab: "睡眠实验室",
      nutrition: "睡眠营养",
      sleepAi: "SON 睡眠 AI",
      packages: "尊享套餐",
      collection: "睡眠好物",
      reserve: "优先预约",
    },
    hero: {
      kicker: "SON WELLNESS · 泰国奢华疗愈旗舰体验",
      titleEn: "SLEEP WITH SON",
      titleLocal: "与SON一起好好睡",
      keywords: ["深度好眠.", "清醒焕新.", "掌控人生."],
      motto: "Rest Better. Live Better. — 让睡眠成为一门精致的生活艺术",
      description:
        "由泰国知名演员颂恩·宋帕山（Son Yuke）倾力领衔的整体睡眠疗愈项目「SON 深度睡眠疗愈之旅」，融合十大睡眠科学体系、五星级颂钵声浴与 SON Sleep AI 智能陪伴，带您重拾深睡力量。",
      primaryCta: "预约首场优先席位",
      secondaryCta: "进入 SON 睡眠实验室",
      shortcutLab: "智能手表模拟连接 & 呼吸练习",
      shortcutNutrition: "助眠营养与饮食节律计算器",
      metric1Val: "10 大体系",
      metric1Label: "SON Sleep Method 身心与科技融合课程",
      metric2Val: "4 小时",
      metric2Label: "五星级酒店宴会厅沉浸式深睡体验",
      metric3Val: "24/7 AI",
      metric3Label: "SON 睡眠 AI 教练与多语言睡前语音引导",
      portraitRole: "明星健康与睡眠教练",
    },
    vision: {
      kicker: "品牌理念 · SON WELLNESS",
      title: "不止于一场活动，而是将“好好睡觉”升华为高端生活艺术",
      quote: "“高质量的深度睡眠并非奢侈品，而是强健体魄、平和心境与高效人生的起点。”",
      body: "以 SON WELLNESS 为母品牌，我们将「与SON一起好好睡」的亲和魅力与现代睡眠科学、专业疗愈师团队及 AI/EEG 科技融为一体，服务企业高管、都市职场人、康养旅居客与粉丝群体。",
      pillars: [
        { title: "深度好眠，神清气爽", desc: "系统调节生物钟与睡前放松仪式。" },
        { title: "释放压力与焦虑", desc: "通过呼吸法与颂钵声浴安抚神经系统。" },
        { title: "焕活身心机能", desc: "优化深睡与 REM 恢复周期。" },
        { title: "专注从容，情绪稳定", desc: "搭配 7 至 90 天习惯养成计划。" },
      ],
    },
    method: {
      kicker: "核心课程 · 专属方法论",
      title: "SON Sleep Method 十大核心睡眠体系",
      lead: "联合睡眠专家、医师、物理治疗师及康养导师共同打造，从科学、身心到智能科技全方位改善睡眠质量。",
      disciplineLabel: "体系",
      note: "Son Yuke 携手专业健康导师团队共同呈现体验与睡眠习惯引导。",
    },
    experience: {
      kicker: "沉浸式疗愈盛会 · 100–1,000 位贵宾",
      title: "五星级酒店宴会厅 · 4 小时深度放松之旅",
      lead: "将五星级宴会厅化身为静谧的夜间疗愈空间，每位贵宾均配备专属软垫、枕头、毛毯、真丝眼罩与芳香放松礼盒，全程沉浸实操。",
      venueTag: "场地：曼谷 / 普吉 / 苏梅 / 清迈 4–5 星级奢华酒店",
      climaxTitle: "16:20 高光时刻 — 与SON一起好好睡（深度休憩）",
      climaxBody:
        "全场灯光渐暗，贵宾们一同躺下，在颂钵声浴与 Son 温和沉静的语音引导中进入 20–30 分钟的深度放松体验，并将这套方法带回每个夜晚。",
    },
    ai: {
      kicker: "SON SLEEP AI · WOBR AI 与 DEEP PEACE 科技赋能",
      title: "AI 与脑电波 EEG 科技，打造专属睡眠陪伴",
      lead: "立即在线体验 4-7-8 睡前呼吸练习与 1 分钟睡眠状态评估，并预览支持智能穿戴设备的 SON Sleep AI 概念应用。",
      tabBreath: "4-7-8 睡前呼吸体验",
      tabQuiz: "1 分钟睡眠评估",
      breathTitle: "放松神经呼吸节奏 (4-7-8)",
      breathSubtitle: "鼻吸 4 秒 · 轻缓屏息 7 秒 · 缓慢吐气 8 秒，让身心回归宁静。",
      breathStart: "开始呼吸练习",
      breathStop: "暂停",
      breathInhale: "缓慢吸气",
      breathHold: "轻缓保持",
      breathExhale: "深长呼气",
      breathReady: "准备放松",
      breathCycles: "已完成循环",
      quizTitle: "睡眠状态快速自测",
      quizRestart: "重新测试",
      quizReserve: "预约并获取 7 天睡眠计划",
      deviceGreeting: "Good morning",
      devicePrompt: "昨晚休息得怎么样？",
      deviceScoreLabel: "睡眠评分",
      deviceTotalSleep: "总睡眠时长",
      deviceRestingHr: "静息心率",
      deviceTonight: "今晚与 Son 共眠",
      deviceSession: "语音引导睡前冥想 · 20 分钟",
      deviceDisclaimer:
        "* 以上为概念展示与模拟数据。消费级 EEG 与智能手表睡眠分期仅作健康参考，不构成医疗诊断。",
      appFeaturesTitle: "SON Sleep AI 核心功能",
      appFeatures: [
        "24 小时多语言 AI 睡眠教练",
        "支持 Apple Watch、Garmin、Fitbit、Oura",
        "7 / 21 / 90 天睡眠习惯重塑计划",
        "Son 授权语音冥想与睡前呼吸引导",
        "睡眠日记与粉丝共创睡眠挑战",
        "疗愈行程预约、好物商城与会员俱乐部",
      ],
    },
    packages: {
      kicker: "尊享席位与行程 · 多种体验等级",
      title: "「与SON一起好好睡」尊享套餐",
      lead: "从单次旗舰工坊到长期疗愈席位，亦涵盖线上课程、普吉/清迈奢华睡眠静修营与企业健康专场。",
      reserveBtn: "预约此套餐",
      allTiersTitle: "全系列 8 大体验等级",
      allTiersSub: "覆盖个人体验、VIP 专席、多日奢华静修营与企业定制",
      toggleShow: "查看全部 8 级行程价格",
      toggleHide: "收起完整价目表",
      colProgram: "项目名称",
      colCapacity: "规模人数",
      colPrice: "参考起价",
      colAction: "操作",
      inquireBtn: "登记 / 咨询",
      pricingNote: "* 以上价格为前期概念与优先登记参考价。",
    },
    collection: {
      kicker: "SON SLEEP COLLECTION · 即将发布",
      title: "SON 专属夜间疗愈好物系列",
      lead: "将五星级睡眠仪式延续至您的卧室，首阶段与优质酒店及健康品牌联名共创。",
      comingSoon: "首发系列 · 优先候补登记",
      waitlistBtn: "加入新品优先名单",
      contentKicker: "睡前内容专栏 · 睡前陪你放松",
      contentTitle: "每晚可反复聆听的睡前音频与短视频系列",
      contentLead: "覆盖 TikTok、Instagram、YouTube 与小红书/微信生态的晚安疗愈内容。",
      contentNote: "注：营养或草本类产品均由专业医师及药师把关，不作医疗功效宣称。",
    },
    cta: {
      kicker: "优先席位 · 首期限量开放",
      title: "准备好迎接更深沉、安宁的夜晚了吗？",
      body: "立即登记「与SON一起好好睡」首场优先名额，或联系我们洽谈品牌赞助、酒店康养合作与企业定制专场。",
      reserveBtn: "登记优先席位",
      sponsorBtn: "商务赞助 / 企业合作",
    },
    modal: {
      titleReserve: "优先席位登记 — 与SON一起好好睡",
      titleSponsor: "品牌赞助与企业合作咨询",
      tabMember: "个人预约",
      tabSponsor: "赞助 / 企业合作",
      nameLabel: "姓名或称呼",
      namePlaceholder: "例如：林先生 / Anna",
      contactLabel: "微信号 / LINE / 邮箱",
      contactPlaceholder: "例如：WeChat / LINE / email@example.com",
      packageLabel: "意向套餐或项目",
      orgLabel: "公司 / 品牌 / 酒店名称",
      orgPlaceholder: "请输入机构或品牌名称",
      noteLabel: "睡眠需求或合作说明",
      notePlaceholder: "请简述您的睡眠目标或商务合作方向...",
      submitBtn: "提交优先登记",
      successTitle: "已收到您的优先登记",
      successBody: "感谢关注 SON WELLNESS，首期活动档期与早鸟权益开启时我们将第一时间通知您。",
      closeBtn: "关闭",
    },
    footer: {
      tagline: "Rest Better. Live Better. 让睡眠成为精致的生活艺术",
      explore: "探索体验",
      connect: "关注与联系",
      disclaimer:
        "SON WELLNESS 与 SLEEP WITH SON 提供生活方式与睡眠习惯改善体验，不替代专业医疗诊断或治疗。",
      copyright: "© 2026 SON WELLNESS · Sleep with Son Concept powered by WOBR AI & DEEP PEACE",
    },
  },
};
