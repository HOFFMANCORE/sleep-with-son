import type { Locale } from "./translations";
import type { WearablePreset } from "./wearables";

export interface AiQuickPrompt {
  id: string;
  label: Record<Locale, string>;
  query: Record<Locale, string>;
}

export interface AiActionLink {
  href: string;
  label: Record<Locale, string>;
}

export interface AiReply {
  text: string;
  steps?: string[];
  action?: AiActionLink;
  isMedicalNotice?: boolean;
}

export interface DiaryEntry {
  id: string;
  dateLabel: string;
  hours: number;
  energy: number; // 1-5
  habits: string[];
}

export const AI_QUICK_PROMPTS: AiQuickPrompt[] = [
  {
    id: "awake-1am",
    label: {
      th: "ตี 1 แล้วยังตาสว่าง ทำไงดี?",
      en: "Wide awake at 1 AM?",
      zh: "凌晨 1 点还很清醒怎么办？",
    },
    query: {
      th: "ตี 1 แล้วยังตาสว่างอยู่เลย นอนไม่หลับทำยังไงดี",
      en: "It is 1 AM and I am still wide awake. What should I do right now?",
      zh: "现在凌晨 1 点了还是很清醒，睡不着怎么办？",
    },
  },
  {
    id: "late-coffee",
    label: {
      th: "เผลอดื่มกาแฟตอนบ่าย 4 โมง",
      en: "Had coffee at 4 PM",
      zh: "下午 4 点喝了咖啡怎么补救？",
    },
    query: {
      th: "เผลอดื่มกาแฟตอนบ่าย 4 โมง คืนนี้จะแก้ยังไงให้ยังหลับลึกได้",
      en: "I had coffee at 4 PM today. How can I still protect my deep sleep tonight?",
      zh: "今天下午 4 点喝了咖啡，今晚怎么调整才能睡得好一点？",
    },
  },
  {
    id: "work-stress",
    label: {
      th: "เครียดเรื่องงาน หยุดคิดไม่ได้",
      en: "Can't stop thinking about work",
      zh: "工作压力大，思绪停不下来",
    },
    query: {
      th: "วันนี้เครียดเรื่องงานมาก หัวแล่นหยุดคิดไม่ได้เลยก่อนนอน",
      en: "My mind is racing with work stress tonight and I cannot switch off.",
      zh: "今天工作压力很大，躺下脑子一直转停不下来。",
    },
  },
  {
    id: "wake-3am",
    label: {
      th: "ตื่นกลางดึกตี 3 ตลอดเลย",
      en: "Keep waking up at 3 AM",
      zh: "总是凌晨 3 点半夜醒来",
    },
    query: {
      th: "ชอบสะดุ้งตื่นกลางดึกช่วงตี 3 ตลอดเลย แก้ยังไงดี",
      en: "I keep waking up around 3 AM and struggle to fall back asleep.",
      zh: "我经常在凌晨 3 点左右醒来，之后很难再入睡。",
    },
  },
  {
    id: "tonight-plan",
    label: {
      th: "จัดแผนก่อนนอนคืนนี้ให้หน่อย",
      en: "Build tonight's sleep plan",
      zh: "帮我安排今晚的睡前计划",
    },
    query: {
      th: "ช่วยจัดรูทีนก่อนนอนคืนนี้แบบสั้น ๆ ทำตามได้จริงหน่อย",
      en: "Create a concise, practical bedtime routine for me tonight.",
      zh: "请帮我定制一份今晚简单好执行的睡前流程。",
    },
  },
];

export const DEFAULT_DIARY_ENTRIES: DiaryEntry[] = [
  {
    id: "seed-1",
    dateLabel: "20 Dec",
    hours: 6.5,
    energy: 3,
    habits: ["exercise"],
  },
  {
    id: "seed-2",
    dateLabel: "21 Dec",
    hours: 7.5,
    energy: 4,
    habits: ["no-caffeine", "screen-off"],
  },
  {
    id: "seed-3",
    dateLabel: "22 Dec",
    hours: 8,
    energy: 5,
    habits: ["no-caffeine", "screen-off", "breathwork"],
  },
];

export function generateSleepAiReply(
  rawInput: string,
  locale: Locale,
  device: WearablePreset | null
): AiReply {
  const q = rawInput.toLowerCase();
  const deviceTag = device
    ? {
        th: ` (อ้างอิงข้อมูลล่าสุดจาก ${device.shortName} · Score ${device.score})`,
        en: ` (Synced with your ${device.shortName} · Score ${device.score})`,
        zh: `（已结合您的 ${device.shortName} · 评分 ${device.score}）`,
      }[locale]
    : "";

  // 1. Medical / Clinical safety red-flag compliance check
  if (
    /หยุดหายใจ|กรนหนัก|ยานอนหลับ|ซึมเศร้า|เรื้อรัง|apnea|sleeping pill|chronic insomnia|medication|抑郁|安眠药|呼吸暂停/.test(
      q
    )
  ) {
    return {
      isMedicalNotice: true,
      text: {
        th: "หากมีอาการนอนไม่หลับเรื้อรัง หยุดหายใจขณะหลับ หรือต้องพึ่งยานอนหลับ SON Sleep AI แนะนำให้ปรึกษาแพทย์เฉพาะทางด้านการนอนหลับโดยตรงนะครับ เพื่อความปลอดภัยสูงสุด เพราะระบบนี้ช่วยดูแลเฉพาะพฤติกรรมและสุขภาวะเบื้องต้นเท่านั้นครับ",
        en: "For persistent insomnia, suspected sleep apnea, or sleep medication questions, please consult a qualified sleep physician directly. SON Sleep AI provides lifestyle and habit coaching only—not medical diagnosis or treatment.",
        zh: "如果您长期严重失眠、怀疑睡眠呼吸暂停或涉及安眠药物调整，请优先咨询专业睡眠科医师。SON Sleep AI 仅提供日常作息与放松引导，不替代医疗诊断。",
      }[locale],
      steps: {
        th: [
          "จดบันทึกเวลาเข้านอนและอาการที่พบเพื่อนำไปปรึกษาแพทย์",
          "ระหว่างรอพบแพทย์ สามารถฝึกหายใจช้า ๆ เพื่อคลายความตึงเครียดได้โดยไม่ฝืน",
        ],
        en: [
          "Keep a brief 7-day sleep log to share with your physician",
          "Use gentle breathing only for mild relaxation without forcing sleep",
        ],
        zh: ["记录近 7 天睡眠日志方便就诊参考", "仅可配合轻柔呼吸舒缓紧张情绪"],
      }[locale],
    };
  }

  // 2. Late caffeine / coffee / matcha
  if (/กาแฟ|คาเฟอีน|ชาเขียว|มัทฉะ|ชานม|coffee|caffeine|matcha|espresso|咖啡|奶茶/.test(q)) {
    return {
      text: {
        th: `คาเฟอีนมีครึ่งชีวิตประมาณ 5–8 ชม. ครับ${deviceTag} คืนนี้อย่าเพิ่งกังวลจนกดดันตัวเอง ลองทำ 3 ขั้นตอนนี้เพื่อช่วยให้ร่างกายยังลงสู่ Deep Sleep ได้ดีที่สุด:`,
        en: `Caffeine lingers for 5–8 hours${deviceTag}. Don’t stress—use these 3 steps tonight to cushion your Deep Sleep:`,
        zh: `咖啡因半衰期约 5–8 小时${deviceTag}。不必过度焦虑，今晚按以下 3 步帮身体平稳入睡：`,
      }[locale],
      steps: {
        th: [
          "ดื่มน้ำเปล่าอุ่น ๆ จิบเรื่อย ๆ ช่วงเย็น (และหยุดน้ำเยอะก่อนนอน 45 นาที)",
          "เลี่ยงของหวานจัดหรือมื้อหนักตอนค่ำ เพื่อไม่ให้กระตุ้นระบบประสาทซ้ำ",
          "ฝึกหายใจ 4-7-8 สัก 4–6 รอบ + เปิดเสียงขันทิเบตเบา ๆ เพื่อชะลออัตราหัวใจ",
        ],
        en: [
          "Hydrate steadily through early evening, then taper fluids 45 min before bed",
          "Skip late sugar or heavy meals to avoid stacking stimulation",
          "Do 4–6 slow 4-7-8 breath cycles with soft Tibetan acoustics to lower HR",
        ],
        zh: [
          "傍晚少量多次饮温水，睡前 45 分钟减少饮水",
          "避免叠加高糖甜食或辛辣夜宵",
          "睡前做 4–6 组 4-7-8 慢呼吸配合颂钵声波放缓心率",
        ],
      }[locale],
      action: {
        href: "/nutrition",
        label: {
          th: "เปิดเครื่องคำนวณเวลาหยุดคาเฟอีน",
          en: "Open Caffeine Cutoff Clock",
          zh: "打开咖啡因截止计算器",
        },
      },
    };
  }

  // 3. Work stress / racing thoughts
  if (/เครียด|งาน|คิดมาก|หัวแล่น|กังวล|stress|work|racing|anxious|overthink|压力|焦虑|工作/.test(q)) {
    return {
      text: {
        th: `เวลาสมองยังติดอยู่กับโหมดแก้ปัญหา คลื่น Beta จะทำงานสูงกว่าปกติครับ${deviceTag} มาช่วยร่างกายสับสวิตช์เข้าสู่โหมดพักผ่อนด้วย 3 ขั้นตอนนี้:`,
        en: `When your brain stays in problem-solving mode, active Beta waves stay elevated${deviceTag}. Switch gears smoothly with these 3 steps:`,
        zh: `大脑停留在“处理问题模式”时，Beta 活跃波偏高${deviceTag}。用这 3 步轻柔切换至休息档：`,
      }[locale],
      steps: {
        th: [
          "Brain Dump 2 นาที: เขียนสิ่งที่ค้างคาลงกระดาษไว้ทำพรุ่งนี้ แล้วปิดสมุดทันที",
          "กดจุดคลายขมับและกรามเบา ๆ 60 วินาที พร้อมยืดคอ บ่า ไหล่",
          "เอนกายทำหายใจ 4-4-4-4 Box Calm หรือ 4-7-8 เพื่อดึงคลื่น Alpha ขึ้นมาแทน",
        ],
        en: [
          "2-Minute Brain Dump: write tomorrow's top 3 tasks on paper so your mind stops rehearsing",
          "60-second gentle temple & jaw self-massage to release silent bracing",
          "Practice 4-7-8 or Box Calm breathwork to trigger calming Alpha waves",
        ],
        zh: [
          "2 分钟思绪清仓：把明天要办的事写到纸上，告诉大脑今晚已下班",
          "轻柔按压太阳穴与下颌 60 秒并舒展肩颈",
          "进入 4-7-8 或 4-4-4-4 呼吸，引导 Alpha 平静波上升",
        ],
      }[locale],
      action: {
        href: "/sleep-lab",
        label: {
          th: "เริ่มฝึกหายใจพร้อมเสียงขันทิเบต",
          en: "Start Breathing Studio Now",
          zh: "立即开始颂钵呼吸练习",
        },
      },
    };
  }

  // 4. Waking up at 3 AM / fragmented sleep
  if (/ตี 3|กลางดึก|สะดุ้งตื่น|ตื่นบ่อย|3 am|wake up|middle of the night|凌晨|半夜醒/.test(q)) {
    return {
      text: {
        th: `การตื่นช่วงตี 2–3 มักเกิดจากอุณหภูมิห้อง น้ำตาลในเลือดแกว่ง หรือแอลกอฮอล์/น้ำก่อนนอนครับ${deviceTag} ถ้าตื่นกลางดึกให้ทำตามกฎ 3 ข้อนี้:`,
        en: `3 AM awakenings often tie back to room warmth, glucose dips, or late fluids/alcohol${deviceTag}. Follow this calm 3-step protocol:`,
        zh: `凌晨 2–3 点醒来常与室温偏高、夜间血糖波动或睡前饮酒/饮水有关${deviceTag}。建议按以下 3 步应对：`,
      }[locale],
      steps: {
        th: [
          "ห้ามหยิบมือถือดูนาฬิกา — แสงหน้าจอและความกังวลเรื่องเวลาจะปลุกสมองให้ตื่นเต็มที่",
          "ผ่อนคลายกราม ไหล่ และหายใจออกให้ยาวกว่าหายใจเข้า (เข้า 4 วิ / ออก 8 วิ)",
          "พรุ่งนี้ลองจบมื้อเย็นก่อนนอน 3 ชม. และลดน้ำปริมาณมาก 45 นาทีก่อนหลับ",
        ],
        en: [
          "Never check the clock on your phone—blue light and time math spike alertness",
          "Drop your jaw and shoulders, extending exhales twice as long as inhales",
          "Tomorrow, finish dinner 3h prior and taper fluids 45 min before lights out",
        ],
        zh: [
          "千万别拿手机看时间——蓝光和算时间会让大脑瞬间清醒",
          "放松下颌与双肩，保持“吸 4 秒、呼 8 秒”缓慢长呼气",
          "明天起尝试睡前 3 小时结束晚餐、睡前 45 分钟少饮水",
        ],
      }[locale],
      action: {
        href: device ? `/devices/${device.id}` : "/devices",
        label: {
          th: "ดูกราฟช่วงตื่นรายชั่วโมง",
          en: "Inspect Hourly Sleep Stages",
          zh: "查看整夜分时段曲线",
        },
      },
    };
  }

  // 5. Alcohol / late heavy food
  if (/แอลกอฮอล์|เหล้า|เบียร์|ไวน์|มื้อดึก|หิว|alcohol|wine|beer|dinner|hungry|酒|夜宵/.test(q)) {
    return {
      text: {
        th: `แอลกอฮอล์และมื้อดึกหนัก ๆ ทำให้อุณหภูมิแกนกลางสูงและลดช่วง REM ครับ${deviceTag} คืนนี้แนะนำปรับสมดุลเบา ๆ ดังนี้:`,
        en: `Alcohol and heavy late meals elevate core temperature and fragment REM${deviceTag}. Rebalance tonight with these steps:`,
        zh: `酒精与油腻夜宵会升高核心体温并压缩 REM 睡眠${deviceTag}。今晚建议这样温和缓解：`,
      }[locale],
      steps: {
        th: [
          "จิบน้ำเปล่า 1 แก้วเล็กเพื่อช่วยลดภาวะขาดน้ำ แต่ไม่ดื่มรวดเดียวเยอะเกินไป",
          "ถ้าหิวจริง ๆ เลือกกีวี 1 ผล อัลมอนด์เล็กน้อย หรือนมอุ่นไม่หวานแทนของทอด/ของหวาน",
          "ปรับแอร์ให้เย็นลง 1 °C เพื่อให้ร่างกายระบายความร้อนได้ง่ายขึ้น",
        ],
        en: [
          "Sip a small glass of plain water to counter dehydration without overloading fluids",
          "If genuinely hungry, opt for fresh kiwi, a few almonds, or warm oat milk",
          "Cool your bedroom by 1 °C to help core temperature drop smoothly",
        ],
        zh: [
          "小口喝半杯温水缓解脱水，避免一次大量饮水",
          "若真微饿，可选 1 颗猕猴桃、少量杏仁或温燕麦奶替代高糖夜宵",
          "将空调微调低 1 °C，协助核心体温平稳回落",
        ],
      }[locale],
      action: {
        href: "/nutrition",
        label: {
          th: "ดูเมนูอาหารช่วยหลับ 10 รายการ",
          en: "Browse 10 Sleep Foods & Drinks",
          zh: "查看 10 款助眠食材指南",
        },
      },
    };
  }

  // 6. Wide awake at 1 AM / general bedtime plan
  return {
    text: {
      th: `รับทราบครับ${deviceTag} ยิ่งพยายามบังคับให้หลับ สมองจะยิ่งตื่นตัว — ลองปล่อยความคาดหวังแล้วทำตามแผนปลอบประสาท 15 นาทีนี้ของ SON Sleep AI นะครับ:`,
      en: `Got it${deviceTag}. Trying harder to force sleep wakes the brain up—drop the pressure and follow this 15-minute SON wind-down:`,
      zh: `收到${deviceTag}。越强迫自己睡着大脑反而越清醒——放下压力，跟随这套 15 分钟 SON 晚安舒缓流程：`,
    }[locale],
    steps: {
      th: [
        "หรี่ไฟห้องให้มืดอุ่นที่สุด และคว่ำหน้าจอมือถือทิ้งไว้",
        "สลับไปแท็บ “แผนคืนนี้ & เสียงบำบัด” เพื่อเปิดเสียงขันทิเบตหรือฝนตกพร้อมตั้งเวลาปิด 30 นาที",
        "ทำ Body Scan ผ่อนคลายตั้งแต่ปลายเท้า ขา หน้าท้อง ไหล่ จนถึงเปลือกตาอย่างช้า ๆ",
      ],
      en: [
        "Dim all room lighting to soft amber and place your phone face-down",
        "Switch to the 'Tonight & Audio' tab to play Tibetan Drone or Night Rain with a 30-min Sleep Timer",
        "Run a slow Body Scan relaxing toes, calves, shoulders, jaw, and eyelids",
      ],
      zh: [
        "将灯光调至最暗暖色，把手机屏幕朝下放置",
        "切换至“今晚计划与助眠音景”标签，开启颂钵或轻雨声并设 30 分钟定时关闭",
        "从足尖、小腿、肩颈到眉心缓慢做一遍全身扫描放松",
      ],
    }[locale],
    action: {
      href: "/sleep-lab",
      label: {
        th: "ไปฝึกหายใจ 4-7-8 กับพี่สน",
        en: "Start 4-7-8 Guided Breathing",
        zh: "前往 4-7-8 呼吸引导",
      },
    },
  };
}
