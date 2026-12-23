import type { Locale } from "./translations";

export type WearableId =
  | "apple-watch"
  | "garmin"
  | "oura"
  | "fitbit"
  | "eeg";

export interface DeviceMetricCard {
  key: string;
  label: Record<Locale, string>;
  value: string;
  status: Record<Locale, string>;
  optimalRange: string;
  explanation: Record<Locale, string>;
  sonTip: Record<Locale, string>;
}

export interface HourlyStagePoint {
  hour: string;
  stage: "deep" | "rem" | "light" | "awake";
  hr: number;
  note: Record<Locale, string>;
}

export interface TrendPoint {
  label: string;
  score: number;
  secondaryVal: number;
}

export interface EegBandProfile {
  sessionKey: "before" | "breath" | "soundbath";
  label: Record<Locale, string>;
  bands: {
    name: string;
    hz: string;
    pct: number;
    meaning: Record<Locale, string>;
  }[];
}

export interface WearablePreset {
  id: WearableId;
  name: string;
  shortName: string;
  protocol: string;
  category: Record<Locale, string>;
  summary: Record<Locale, string>;
  score: number;
  totalSleep: string;
  restingHr: string;
  extraLabel: Record<Locale, string>;
  extraValue: string;
  stages: {
    awake: number;
    light: number;
    rem: number;
    deep: number;
  };
  aiInsight: Record<Locale, string>;
  secondaryTrendLabel: Record<Locale, string>;
  secondaryUnit: string;
  specificMetrics: DeviceMetricCard[];
  hourlyTimeline: HourlyStagePoint[];
  trends: {
    week7: TrendPoint[];
    month30: TrendPoint[];
  };
  eegProfiles?: EegBandProfile[];
}

export const WEARABLE_STORAGE_KEY = "son_wellness_demo_wearable";

export const DEFAULT_TELEMETRY = {
  score: 84,
  totalSleep: "7h 42m",
  restingHr: "58 bpm",
  extraLabel: {
    th: "HRV เฉลี่ย",
    en: "Avg HRV",
    zh: "平均 HRV",
  } as Record<Locale, string>,
  extraValue: "54 ms",
  stages: { awake: 8, light: 44, rem: 24, deep: 24 },
};

export const WEARABLE_DEVICES: WearablePreset[] = [
  {
    id: "apple-watch",
    name: "Apple Watch Series / Ultra",
    shortName: "Apple Watch",
    protocol: "Apple HealthKit · Sleep & HRV",
    category: {
      th: "สมาร์ทวอทช์ · Sleep Stages, HRV & อุณหภูมิข้อมือ",
      en: "Smartwatch · Sleep Stages, HRV & Wrist Temp",
      zh: "智能手表 · 睡眠分期、HRV 与手腕体温",
    },
    summary: {
      th: "วิเคราะห์ช่วงหลับลึก, อัตราการหายใจ และอุณหภูมิข้อมือจาก HealthKit",
      en: "Deep stage tracking, respiratory rate & wrist temperature via HealthKit",
      zh: "通过 HealthKit 追踪睡眠分期、呼吸频率与手腕体温变化",
    },
    score: 88,
    totalSleep: "7h 54m",
    restingHr: "55 bpm",
    extraLabel: { th: "HRV คืนนี้", en: "Nightly HRV", zh: "夜间 HRV" },
    extraValue: "64 ms",
    stages: { awake: 6, light: 41, rem: 27, deep: 26 },
    aiInsight: {
      th: "HRV เพิ่มขึ้น +10 ms หลังฝึกหายใจ 4-7-8 แนะนำเข้านอนก่อน 23:00 น. เพื่อรักษาสัดส่วน Deep Sleep",
      en: "HRV climbed +10 ms after 4-7-8 breathwork. Aim for lights-out by 23:00 to sustain Deep Sleep.",
      zh: "4-7-8 呼吸后 HRV 提升 +10 ms，建议今晚 23:00 前入睡以延续深睡表现。",
    },
    secondaryTrendLabel: { th: "ค่า HRV (ms)", en: "HRV (ms)", zh: "HRV (ms)" },
    secondaryUnit: "ms",
    specificMetrics: [
      {
        key: "hrv",
        label: { th: "Heart Rate Variability (HRV)", en: "Heart Rate Variability", zh: "心率变异性 (HRV)" },
        value: "64 ms",
        status: { th: "ฟื้นตัวดีมาก (+10 ms)", en: "Strong Recovery (+10 ms)", zh: "恢复良好 (+10 ms)" },
        optimalRange: "55–85 ms",
        explanation: {
          th: "ค่า HRV ที่สูงขึ้นบ่งชี้ว่าระบบประสาทพาราซิมพาเทติกทำงานได้ดี ร่างกายคลายความเครียดได้เร็ว",
          en: "Higher overnight HRV reflects active parasympathetic recovery and lower nervous-system strain.",
          zh: "夜间 HRV 升高代表副交感神经活跃，身体压力释放充分。",
        },
        sonTip: {
          th: "ทำหายใจ 4-7-8 ก่อนปิดไฟอีก 4 รอบคืนนี้เพื่อรักษาแนวโน้ม HRV ให้คงที่",
          en: "Complete 4 gentle 4-7-8 breath cycles tonight to sustain your HRV rebound.",
          zh: "今晚继续睡前 4 组 4-7-8 呼吸以稳固 HRV 曲线。",
        },
      },
      {
        key: "wrist-temp",
        label: { th: "อุณหภูมิข้อมือขณะหลับ", en: "Sleeping Wrist Temp", zh: "睡眠手腕体温" },
        value: "-0.08 °C",
        status: { th: "สมดุลปกติ", en: "Baseline Normal", zh: "基线稳定" },
        optimalRange: "-0.3 to +0.2 °C",
        explanation: {
          th: "อุณหภูมิร่างกายที่ลดลงเล็กน้อยช่วงกลางคืนช่วยให้เข้าสู่ Deep Sleep ได้ต่อเนื่องไม่สะดุ้งตื่น",
          en: "A subtle thermal drop overnight supports uninterrupted Deep Sleep initiation.",
          zh: "夜间体温微降有助于平稳进入连续深度睡眠。",
        },
        sonTip: {
          th: "รักษาอุณหภูมิห้องนอนไว้ที่ 23–25 °C และเลี่ยงมื้อหนัก 3 ชม. ก่อนนอน",
          en: "Keep your room around 23–25 °C and finish dinner 3 hours before bed.",
          zh: "保持室温在 23–25 °C，睡前 3 小时结束正餐。",
        },
      },
      {
        key: "resp",
        label: { th: "อัตราการหายใจขณะหลับ", en: "Respiratory Rate", zh: "睡眠呼吸频率" },
        value: "13.8 / min",
        status: { th: "สงบสม่ำเสมอ", en: "Calm & Steady", zh: "平稳舒缓" },
        optimalRange: "12–16 breaths/min",
        explanation: {
          th: "จังหวะการหายใจที่ช้าและสม่ำเสมอตลอดคืนสะท้อนภาวะการพักผ่อนที่ลึกและปลอดความกังวล",
          en: "Slow, consistent breathing across the night points to relaxed, steady rest.",
          zh: "整夜呼吸缓慢均匀，反映身心处于安定修复状态。",
        },
        sonTip: {
          th: "เปิดกลิ่นลาเวนเดอร์อ่อน ๆ ในห้องนอนเพื่อช่วยให้ลมหายใจสม่ำเสมอตลอดคืน",
          en: "Use light lavender aromatherapy to anchor steady breathing through the night.",
          zh: "卧室轻点薰衣草香氛，有助于整夜保持平顺呼吸。",
        },
      },
      {
        key: "mindful",
        label: { th: "Mindful Minutes กับพี่สน", en: "Mindful Minutes", zh: "正念放松时长" },
        value: "20 min",
        status: { th: "ครบเป้าหมายรายวัน", en: "Daily Goal Met", zh: "已达每日目标" },
        optimalRange: "15–25 min/night",
        explanation: {
          th: "เวลาฝึกสมาธิและฝึกหายใจก่อนนอนที่บันทึกเข้า Apple Health ช่วยลดระยะเวลากว่าจะหลับได้ชัดเจน",
          en: "Evening meditation synced to Apple Health directly shortens sleep onset latency.",
          zh: "同步至 Apple Health 的睡前冥想时长可有效缩短入睡时间。",
        },
        sonTip: {
          th: "ลองสลับไปโหมด 4-4-4-4 Box Calm ใน Sleep Lab ช่วงบ่ายเมื่อรู้สึกตึงเครียด",
          en: "Try a quick 4-4-4-4 Box Calm reset in Sleep Lab during busy afternoons.",
          zh: "午后疲惫时可在睡眠实验室做 3 分钟 4-4-4-4 盒式呼吸。",
        },
      },
    ],
    hourlyTimeline: [
      { hour: "23:00", stage: "light", hr: 60, note: { th: "เริ่มเข้าสู่โหมดหลับเบา", en: "Gentle sleep onset", zh: "平稳进入浅睡" } },
      { hour: "00:00", stage: "deep", hr: 54, note: { th: "หลับลึกช่วงแรก ฟื้นฟูกล้ามเนื้อ", en: "First Deep Sleep recovery block", zh: "首个深睡修复阶段" } },
      { hour: "01:00", stage: "deep", hr: 52, note: { th: "อัตราหัวใจต่ำสุดของคืน", en: "Overnight lowest heart rate", zh: "整夜最低静息心率" } },
      { hour: "02:00", stage: "rem", hr: 57, note: { th: "REM รอบที่ 1 ฟื้นฟูความจำ", en: "REM Cycle 1 · memory consolidation", zh: "第一轮 REM 记忆整合" } },
      { hour: "03:00", stage: "light", hr: 55, note: { th: "ช่วงเปลี่ยนผ่านวงจรการนอน", en: "Smooth cycle transition", zh: "平稳周期过渡" } },
      { hour: "04:00", stage: "deep", hr: 53, note: { th: "หลับลึกช่วงที่สอง", en: "Secondary deep restoration", zh: "第二轮深睡修复" } },
      { hour: "05:00", stage: "rem", hr: 58, note: { th: "REM ยาวก่อนตื่น ลดอาการงัวเงีย", en: "Extended morning REM", zh: "晨前长周期 REM" } },
      { hour: "06:30", stage: "awake", hr: 64, note: { th: "ตื่นอย่างนุ่มนวลช่วง Light/REM", en: "Refreshed natural wake", zh: "轻盈自然醒来" } },
    ],
    trends: {
      week7: [
        { label: "จ.", score: 78, secondaryVal: 54 },
        { label: "อ.", score: 81, secondaryVal: 56 },
        { label: "พ.", score: 80, secondaryVal: 55 },
        { label: "พฤ.", score: 85, secondaryVal: 60 },
        { label: "ศ.", score: 83, secondaryVal: 58 },
        { label: "ส.", score: 87, secondaryVal: 62 },
        { label: "อา.", score: 88, secondaryVal: 64 },
      ],
      month30: [
        { label: "W1", score: 74, secondaryVal: 50 },
        { label: "W2", score: 79, secondaryVal: 55 },
        { label: "W3", score: 84, secondaryVal: 60 },
        { label: "W4", score: 88, secondaryVal: 64 },
      ],
    },
  },
  {
    id: "garmin",
    name: "Garmin Fenix / Venu",
    shortName: "Garmin",
    protocol: "Garmin Connect · Body Battery",
    category: {
      th: "นาฬิกาสุขภาพ · Body Battery, Stress & HRV Status",
      en: "Performance Watch · Body Battery, Stress & HRV",
      zh: "运动健康手表 · 身体电量、压力与 HRV",
    },
    summary: {
      th: "ติดตามการชาร์จพลัง Body Battery ระดับความเครียดตลอดคืน และ Pulse Ox",
      en: "Track overnight Body Battery recharge, low-stress hours & Pulse Ox",
      zh: "监测整夜身体电量充电曲线、压力水平与血氧饱和度",
    },
    score: 86,
    totalSleep: "7h 48m",
    restingHr: "53 bpm",
    extraLabel: { th: "Body Battery", en: "Body Battery", zh: "身体电量" },
    extraValue: "91 / 100",
    stages: { awake: 5, light: 43, rem: 25, deep: 27 },
    aiInsight: {
      th: "Body Battery ชาร์จคืนนี้ถึง +68 แต้ม แตะระดับ 91 ความเครียดขณะหลับต่ำมาก พร้อมลุยงานหนักวันนี้",
      en: "Body Battery recharged +68 points to 91 with minimal overnight stress—prime readiness today.",
      zh: "夜间身体电量回充 +68 至 91，整夜压力极低，今日状态充沛。",
    },
    secondaryTrendLabel: { th: "Body Battery", en: "Body Battery", zh: "身体电量" },
    secondaryUnit: "pts",
    specificMetrics: [
      {
        key: "body-battery",
        label: { th: "Body Battery™ Recharge", en: "Body Battery™ Recharge", zh: "Body Battery 充电量" },
        value: "91 (+68)",
        status: { th: "ชาร์จพลังเต็มเปี่ยม", en: "High Charge", zh: "满格恢复" },
        optimalRange: "80–100 morning",
        explanation: {
          th: "คำนวณจาก HRV ความเครียด และเวลานอน เพื่อบอกพลังงานคงเหลือของร่างกายแบบเข้าใจง่าย",
          en: "Combines HRV, stress, and sleep duration to quantify your morning energy reserve.",
          zh: "综合 HRV、压力与睡眠时长，直观呈现晨起体能储备。",
        },
        sonTip: {
          th: "งดกาแฟหลังบ่าย 2 เพื่อไม่ให้กราฟ Stress สูงช่วงก่อนเข้านอน",
          en: "Cut off caffeine by 2 PM so evening stress drops early for faster recharge.",
          zh: "下午 2 点后停饮咖啡，让晚间压力曲线提前回落。",
        },
      },
      {
        key: "stress",
        label: { th: "ความเครียดเฉลี่ยขณะหลับ", en: "Overnight Avg Stress", zh: "夜间平均压力" },
        value: "14 / 100",
        status: { th: "Rest State (ต่ำมาก)", en: "Rest State (Low)", zh: "静息放松态" },
        optimalRange: "< 20 during sleep",
        explanation: {
          th: "ระดับความเครียดต่ำกว่า 20 ตลอดคืนช่วยให้ Body Battery ชาร์จเร็วขึ้นตั้งแต่ชั่วโมงแรก",
          en: "Staying below 20 overnight allows uninterrupted physiological recharge from hour one.",
          zh: "夜间压力低于 20 时，身体从入睡第一小时起即可高效修复。",
        },
        sonTip: {
          th: "หากวันไหนประชุมหนัก ให้ยืดคอ บ่า ไหล่ 5 นาทีเพื่อลด Stress Score ก่อนนอน",
          en: "On heavy workday evenings, do 5 min of neck/shoulder stretching before bed.",
          zh: "高强度工作日晚间做 5 分钟肩颈拉伸可迅速拉低睡前压力。",
        },
      },
      {
        key: "hrv-status",
        label: { th: "สถานะ HRV 7 วัน", en: "7-Day HRV Status", zh: "7 天 HRV 状态" },
        value: "61 ms",
        status: { th: "Balanced (สมดุล)", en: "Balanced", zh: "平衡区间" },
        optimalRange: "54–72 ms baseline",
        explanation: {
          th: "ค่าเฉลี่ย 7 วันอยู่ในช่วงสมดุลของร่างกายคุณ แสดงว่าการพักผ่อนสอดคล้องกับกิจกรรมระหว่างวัน",
          en: "Your 7-day rolling HRV sits squarely in your personal balanced recovery zone.",
          zh: "过去 7 天均值稳定在个人平衡区间内，作息负荷匹配良好。",
        },
        sonTip: {
          th: "รักษาเวลาเข้านอนให้ต่างกันไม่เกิน ±30 นาทีในวันหยุดสุดสัปดาห์",
          en: "Keep weekend bedtimes within ±30 minutes to protect your balanced status.",
          zh: "周末入睡时间尽量保持在 ±30 分钟波动以内。",
        },
      },
      {
        key: "pulse-ox",
        label: { th: "ออกซิเจนในเลือด (Pulse Ox)", en: "Overnight Pulse Ox", zh: "夜间血氧 Pulse Ox" },
        value: "98%",
        status: { th: "ปกติสม่ำเสมอ", en: "Steady Normal", zh: "正常稳定" },
        optimalRange: "95–100%",
        explanation: {
          th: "ระดับความอิ่มตัวของออกซิเจนโดยประมาณตลอดคืน (ค่าประมาณเพื่อสุขภาวะ ไม่ใช่การวินิจฉัยโรค)",
          en: "Estimated overnight blood oxygen saturation (wellness metric, not medical advice).",
          zh: "夜间血氧饱和度估算均值（健康参考，非医疗诊断）。",
        },
        sonTip: {
          th: "จัดหมอนให้รองรับต้นคอพอดีและถ่ายเทอากาศห้องนอนให้โปร่งสบาย",
          en: "Use an ergonomic neck-supporting pillow and keep bedroom airflow fresh.",
          zh: "选择贴合颈椎的枕具并保持卧室空气流通。",
        },
      },
    ],
    hourlyTimeline: [
      { hour: "23:00", stage: "light", hr: 58, note: { th: "Body Battery 23 → เริ่มชาร์จ", en: "Body Battery 23 → recharging", zh: "身体电量 23 → 开始回充" } },
      { hour: "00:00", stage: "deep", hr: 51, note: { th: "Deep Sleep ยาว · Stress 11", en: "Deep Sleep · Stress 11", zh: "深睡阶段 · 压力 11" } },
      { hour: "01:00", stage: "deep", hr: 50, note: { th: "อัตราชาร์จสูงสุด (+14/ชม.)", en: "Peak recharge (+14/hr)", zh: "峰值回充 (+14/小时)" } },
      { hour: "02:00", stage: "light", hr: 53, note: { th: "Body Battery แตะ 58", en: "Body Battery reaches 58", zh: "身体电量达 58" } },
      { hour: "03:00", stage: "rem", hr: 56, note: { th: "REM ฟื้นฟูสมองและอารมณ์", en: "REM cognitive recovery", zh: "REM 认知与情绪修复" } },
      { hour: "04:00", stage: "deep", hr: 52, note: { th: "Body Battery แตะ 76", en: "Body Battery reaches 76", zh: "身体电量达 76" } },
      { hour: "05:00", stage: "rem", hr: 55, note: { th: "REM รอบสุดท้าย · Stress 14", en: "Final REM · Stress 14", zh: "末轮 REM · 压力 14" } },
      { hour: "06:45", stage: "awake", hr: 61, note: { th: "ตื่นพร้อม Body Battery 91", en: "Wake at Body Battery 91", zh: "醒来身体电量 91" } },
    ],
    trends: {
      week7: [
        { label: "จ.", score: 79, secondaryVal: 78 },
        { label: "อ.", score: 82, secondaryVal: 83 },
        { label: "พ.", score: 80, secondaryVal: 80 },
        { label: "พฤ.", score: 84, secondaryVal: 86 },
        { label: "ศ.", score: 81, secondaryVal: 82 },
        { label: "ส.", score: 88, secondaryVal: 93 },
        { label: "อา.", score: 86, secondaryVal: 91 },
      ],
      month30: [
        { label: "W1", score: 75, secondaryVal: 72 },
        { label: "W2", score: 80, secondaryVal: 81 },
        { label: "W3", score: 84, secondaryVal: 87 },
        { label: "W4", score: 86, secondaryVal: 91 },
      ],
    },
  },
  {
    id: "oura",
    name: "Oura Ring Gen 4",
    shortName: "Oura Ring",
    protocol: "Oura Cloud · Readiness & Temp",
    category: {
      th: "แหวนอัจฉริยะ · Readiness, อุณหภูมิแกนกลาง & Latency",
      en: "Smart Ring · Readiness, Temp & Latency",
      zh: "智能指环 · 就绪度、体温趋势与入睡速度",
    },
    summary: {
      th: "วัดความพร้อมรายวัน (Readiness) ประสิทธิภาพการนอน และช่วงเวลาเข้านอนทองคำ",
      en: "Readiness contributors, 94% sleep efficiency & optimal bedtime window",
      zh: "精准分析恢复就绪度、94% 睡眠效率与黄金入睡窗口",
    },
    score: 91,
    totalSleep: "8h 05m",
    restingHr: "52 bpm",
    extraLabel: { th: "อุณหภูมิร่างกาย", en: "Temp Trend", zh: "体温变化" },
    extraValue: "-0.1 °C",
    stages: { awake: 4, light: 39, rem: 28, deep: 29 },
    aiInsight: {
      th: "ประสิทธิภาพการนอนสูงถึง 94% และหลับภายใน 9 นาที ช่วงเวลาเข้านอนที่เหมาะกับคุณคือ 22:45–23:30 น.",
      en: "94% sleep efficiency with 9-minute onset latency. Your ideal chronotype bedtime window is 22:45–23:30.",
      zh: "睡眠效率高达 94%，9 分钟即可入睡。您的黄金入睡窗口为 22:45–23:30。",
    },
    secondaryTrendLabel: { th: "Readiness", en: "Readiness", zh: "就绪度" },
    secondaryUnit: "pts",
    specificMetrics: [
      {
        key: "readiness",
        label: { th: "Readiness Score", en: "Readiness Score", zh: "恢复就绪评分" },
        value: "91 / 100",
        status: { th: "Optimal (พร้อมเต็มที่)", en: "Optimal", zh: "绝佳状态" },
        optimalRange: "85–100",
        explanation: {
          th: "คะแนนรวมความพร้อมของร่างกายจากอุณหภูมิ อัตราหัวใจตอนหลับลึก และสมดุลการพักผ่อนสะสม",
          en: "Holistic recovery index blending lowest resting HR, temp trend, and sleep balance.",
          zh: "综合最低心率、体温变化与睡眠平衡得出的整体修复指数。",
        },
        sonTip: {
          th: "วันนี้ร่างกายพร้อมรับงานสำคัญและออกกำลังกายหนักได้เต็มที่",
          en: "Your physiology is primed for peak focus or higher-intensity training today.",
          zh: "今日体能与精力皆处于高点，适合攻克核心任务或进阶训练。",
        },
      },
      {
        key: "efficiency",
        label: { th: "ประสิทธิภาพการนอน (Efficiency)", en: "Sleep Efficiency", zh: "睡眠效率" },
        value: "94%",
        status: { th: "หลับต่อเนื่องดีเยี่ยม", en: "Unbroken Rest", zh: "连续极佳" },
        optimalRange: ">= 85%",
        explanation: {
          th: "สัดส่วนเวลาที่หลับจริงเทียบกับเวลาที่อยู่บนเตียง สูงกว่า 90% แสดงว่าแทบไม่ตื่นกลางดึก",
          en: "Percentage of time in bed spent truly asleep—above 90% signals minimal awakenings.",
          zh: "实际睡眠占卧床时间比例超过 90%，说明整夜几乎无打断。",
        },
        sonTip: {
          th: "วางมือถือนอกระยะเอื้อมมือเพื่อรักษาตัวเลข Efficiency ให้อยู่เหนือ 90%",
          en: "Keep phones out of arm's reach to maintain 90%+ sleep efficiency.",
          zh: "将手机远离床头，持续保持 90% 以上高效率睡眠。",
        },
      },
      {
        key: "latency",
        label: { th: "ระยะเวลากว่าจะหลับ (Latency)", en: "Sleep Latency", zh: "入睡耗时" },
        value: "9 min",
        status: { th: "กำลังพอดี (Ideal)", en: "Ideal Window", zh: "理想区间" },
        optimalRange: "8–20 min",
        explanation: {
          th: "หลับภายใน 8–20 นาทีถือเป็นจุดสมดุลที่ดีที่สุด (ถ้าเร็วเกิน 5 นาทีอาจแปลว่าอดนอนสะสม)",
          en: "Falling asleep in 8–20 minutes is ideal—under 5 min can actually indicate sleep debt.",
          zh: "8–20 分钟入睡最为理想（短于 5 分钟反而可能是睡眠债累积信号）。",
        },
        sonTip: {
          th: "จิบชาคาโมมายล์อุ่น 1 ชม. ก่อนนอนเพื่อคงจังหวะหลับสบายแบบนี้",
          en: "Keep your warm chamomile ritual 60 min before lights out.",
          zh: "继续保持睡前 1 小时温热洋甘菊茶仪式。",
        },
      },
      {
        key: "bedtime-window",
        label: { th: "ช่วงเวลาเข้านอนทองคำ", en: "Optimal Bedtime Window", zh: "黄金入睡窗口" },
        value: "22:45–23:30",
        status: { th: "ตรงกับนาฬิกาชีวิต", en: "Chronotype Aligned", zh: "节律同步" },
        optimalRange: "±20 min consistency",
        explanation: {
          th: "หน้าต่างเวลาที่เมลาโทนินธรรมชาติหลั่งสูงสุดตามสถิติการนอนย้อนหลังของคุณ",
          en: "Your personal melatonin onset window calculated from multi-week sleep patterns.",
          zh: "根据多周睡眠节律推算出的自然褪黑素分泌高峰时段。",
        },
        sonTip: {
          th: "ตั้งเตือนหรี่ไฟในห้องเวลา 22:15 น. เพื่อให้เข้าหน้าต่างเวลาทองคำพอดี",
          en: "Dim room lamps at 22:15 so you glide naturally into your bedtime window.",
          zh: "建议 22:15 调暗室内灯光，顺畅进入黄金窗口。",
        },
      },
    ],
    hourlyTimeline: [
      { hour: "23:00", stage: "light", hr: 56, note: { th: "หลับภายใน 9 นาที · Latency ดีเยี่ยม", en: "Asleep in 9 min · ideal latency", zh: "9 分钟顺利入睡" } },
      { hour: "00:00", stage: "deep", hr: 51, note: { th: "อุณหภูมิลด -0.1°C · Deep Sleep", en: "Temp -0.1°C · Deep Sleep", zh: "体温 -0.1°C · 深睡修复" } },
      { hour: "01:00", stage: "deep", hr: 49, note: { th: "หัวใจแตะจุดต่ำสุดเร็ว (Recovery Index ดี)", en: "Early lowest HR · strong recovery", zh: "前半夜即达最低心率" } },
      { hour: "02:00", stage: "rem", hr: 54, note: { th: "REM รอบที่ 1 สมบูรณ์", en: "Full REM Cycle 1", zh: "完整第一轮 REM" } },
      { hour: "03:00", stage: "deep", hr: 51, note: { th: "Deep Sleep ต่อเนื่อง", en: "Continued Deep Sleep", zh: "深睡延续" } },
      { hour: "04:00", stage: "light", hr: 52, note: { th: "นอนนิ่งสนิท ไม่มีการตื่น", en: "Still unbroken sleep", zh: "静谧无打断" } },
      { hour: "05:30", stage: "rem", hr: 55, note: { th: "REM ยาว 28% ฟื้นฟูสมาธิ", en: "28% REM cognitive boost", zh: "28% REM 专注力修复" } },
      { hour: "07:05", stage: "awake", hr: 60, note: { th: "ตื่นสดชื่น Readiness 91", en: "Wake refreshed · Readiness 91", zh: "满血醒来 · 就绪度 91" } },
    ],
    trends: {
      week7: [
        { label: "จ.", score: 85, secondaryVal: 84 },
        { label: "อ.", score: 87, secondaryVal: 86 },
        { label: "พ.", score: 86, secondaryVal: 85 },
        { label: "พฤ.", score: 89, secondaryVal: 88 },
        { label: "ศ.", score: 88, secondaryVal: 87 },
        { label: "ส.", score: 92, secondaryVal: 92 },
        { label: "อา.", score: 91, secondaryVal: 91 },
      ],
      month30: [
        { label: "W1", score: 82, secondaryVal: 80 },
        { label: "W2", score: 86, secondaryVal: 85 },
        { label: "W3", score: 89, secondaryVal: 89 },
        { label: "W4", score: 91, secondaryVal: 91 },
      ],
    },
  },
  {
    id: "fitbit",
    name: "Fitbit Sense / Charge",
    shortName: "Fitbit",
    protocol: "Fitbit Sleep Profile API",
    category: {
      th: "สายรัดข้อมือสุขภาพ · Sleep Profile, EOV & Restoration",
      en: "Wellness Tracker · Sleep Profile & Restoration",
      zh: "健康手环 · 睡眠档案、血氧波动与修复度",
    },
    summary: {
      th: "จำแนกบุคลิกการนอน (Sleep Profile) เช็กความผันผวนออกซิเจน และคะแนน Restoration",
      en: "Monthly Sleep Profile insights, oxygen variation & heart-rate restoration",
      zh: "解析个人睡眠档案类型、血氧波动与心率修复评分",
    },
    score: 82,
    totalSleep: "7h 28m",
    restingHr: "59 bpm",
    extraLabel: { th: "SpO2 เฉลี่ย", en: "Estimated SpO2", zh: "夜间血氧" },
    extraValue: "98%",
    stages: { awake: 9, light: 46, rem: 23, deep: 22 },
    aiInsight: {
      th: "มีช่วงตื่นสั้น 9% แถวตี 3 แนะนำหยุดน้ำหวาน/คาเฟอีนเร็วขึ้นและใช้ Digital Detox 45 นาทีก่อนหลับ",
      en: "9% brief wakefulness around 3 AM—try stopping caffeine earlier and a 45-min digital sunset tonight.",
      zh: "凌晨 3 点附近出现 9% 短暂清醒，建议提前停饮咖啡并坚持睡前 45 分钟远离屏幕。",
    },
    secondaryTrendLabel: { th: "Restoration %", en: "Restoration %", zh: "心率修复 %" },
    secondaryUnit: "%",
    specificMetrics: [
      {
        key: "profile",
        label: { th: "Sleep Profile ของคุณ", en: "Your Sleep Profile", zh: "您的睡眠档案类型" },
        value: "Bear · หมีหลับลึก",
        status: { th: "ตื่นตามจังหวะตะวัน", en: "Solar Rhythm", zh: "日出而作节律" },
        optimalRange: "Consistent schedule",
        explanation: {
          th: "บุคลิกการนอนแบบ Bear มักหลับได้ดีเมื่อเข้านอนเวลาเดิมทุกคืน แต่ไวต่อการนอนดึกวันศุกร์-เสาร์",
          en: "Bear sleepers thrive on steady nightly schedules and feel groggy after late weekend nights.",
          zh: "熊型睡眠者在固定作息下表现最佳，但对周末熬夜较为敏感。",
        },
        sonTip: {
          th: "รับแสงแดดเช้า 10 นาทีหลังตื่นเพื่อช่วยล็อกวงจรการหลับของคืนถัดไป",
          en: "Get 10 min of morning outdoor light to anchor tonight’s sleep drive.",
          zh: "晨起接触 10 分钟自然阳光，稳固当晚睡眠驱动力。",
        },
      },
      {
        key: "restoration",
        label: { th: "Restoration (หัวใจต่ำกว่าขณะพัก)", en: "Heart Rate Restoration", zh: "心率修复占比" },
        value: "86%",
        status: { th: "ฟื้นฟูระดับดี", en: "Good Restoration", zh: "修复良好" },
        optimalRange: "> 85% of night",
        explanation: {
          th: "สัดส่วนเวลาที่อัตราการเต้นหัวใจขณะหลับลดต่ำกว่าค่าขณะพักตอนตื่น แสดงว่าหัวใจได้พักจริง",
          en: "Share of sleep spent below your daytime resting heart rate—showing real cardiac rest.",
          zh: "睡眠心率低于日间静息心率的时间占比，代表心脏得到充分休整。",
        },
        sonTip: {
          th: "เว้นแอลกอฮอล์ 3–4 ชม. ก่อนนอนเพื่อไม่ให้อัตราหัวใจดีดขึ้นช่วงตี 2–3",
          en: "Avoid late alcohol within 3–4 hours of bed to keep overnight HR low.",
          zh: "睡前 3–4 小时避免饮酒，防止后半夜心率偏高。",
        },
      },
      {
        key: "eov",
        label: { th: "Estimated Oxygen Variation", en: "Oxygen Variation (EOV)", zh: "血氧波动 (EOV)" },
        value: "Low · 98%",
        status: { th: "ความผันผวนต่ำ (ดี)", en: "Low Variation", zh: "波动平稳" },
        optimalRange: "Low variation",
        explanation: {
          th: "ความผันผวนของระดับออกซิเจนอยู่ในเกณฑ์ต่ำสม่ำเสมอตลอดคืน (ข้อมูลเพื่อการดูแลสุขภาพเบื้องต้น)",
          en: "Minimal overnight oxygen fluctuations detected (general wellness indicator).",
          zh: "整夜血氧波动保持在低位平稳区间（日常健康指标）。",
        },
        sonTip: {
          th: "ลองนอนตะแคงหรือใช้หมอนรองรับศีรษะที่พอดีเพื่อช่วยให้ทางเดินหายใจโล่ง",
          en: "Side sleeping with proper neck alignment supports smooth overnight airflow.",
          zh: "侧卧配贴合高度枕头有助于保持夜间呼吸顺畅。",
        },
      },
      {
        key: "benchmark",
        label: { th: "เทียบเกณฑ์มาตรฐานช่วงวัย", en: "Age Benchmark", zh: "同龄睡眠基准" },
        value: "Top 22%",
        status: { th: "เหนือค่าเฉลี่ย", en: "Above Typical", zh: "高于平均水平" },
        optimalRange: "Deep 18–25% · REM 20–25%",
        explanation: {
          th: "สัดส่วน Deep 22% และ REM 23% ของคุณอยู่ในเกณฑ์ดี สามารถขยับขึ้นอีกได้ด้วยการลดช่วงตื่นสั้น",
          en: "Both Deep (22%) and REM (23%) sit cleanly inside healthy benchmarks.",
          zh: "深睡 22% 与 REM 23% 均处理想区间，减少夜间微醒可进一步提升。",
        },
        sonTip: {
          th: "ลองงดดื่มน้ำปริมาณมาก 45 นาทีก่อนเข้านอนเพื่อลดการตื่นกลางดึก",
          en: "Taper heavy fluid intake 45 minutes before bed to reduce 3 AM wakeups.",
          zh: "睡前 45 分钟减少大量饮水，降低凌晨起夜概率。",
        },
      },
    ],
    hourlyTimeline: [
      { hour: "23:15", stage: "light", hr: 63, note: { th: "เริ่มหลับเบาหลังวางมือถือ", en: "Light sleep after phone off", zh: "放下手机后进入浅睡" } },
      { hour: "00:15", stage: "deep", hr: 57, note: { th: "ช่วงหลับลึกหลักของคืน", en: "Primary Deep Sleep phase", zh: "主要深睡修复段" } },
      { hour: "01:15", stage: "light", hr: 58, note: { th: "หลับต่อเนื่องปกติ", en: "Steady light sleep", zh: "平稳浅睡" } },
      { hour: "02:15", stage: "rem", hr: 61, note: { th: "REM รอบที่ 1", en: "REM Cycle 1", zh: "第一轮 REM" } },
      { hour: "03:00", stage: "awake", hr: 66, note: { th: "ตื่นสั้น 12 นาที (แนะนำลดน้ำก่อนนอน)", en: "Brief 12-min wakefulness", zh: "短暂清醒 12 分钟" } },
      { hour: "04:00", stage: "deep", hr: 56, note: { th: "กลับเข้าสู่ Deep Sleep", en: "Returned to Deep Sleep", zh: "重回深度睡眠" } },
      { hour: "05:30", stage: "rem", hr: 60, note: { th: "REM ช่วงเช้ายาวขึ้น", en: "Extended morning REM", zh: "晨间长周期 REM" } },
      { hour: "06:45", stage: "awake", hr: 65, note: { th: "ตื่นตามนาฬิกาปลุกอัจฉริยะ", en: "Smart Wake alarm", zh: "智能浅睡唤醒" } },
    ],
    trends: {
      week7: [
        { label: "จ.", score: 76, secondaryVal: 79 },
        { label: "อ.", score: 78, secondaryVal: 81 },
        { label: "พ.", score: 77, secondaryVal: 80 },
        { label: "พฤ.", score: 81, secondaryVal: 84 },
        { label: "ศ.", score: 79, secondaryVal: 82 },
        { label: "ส.", score: 84, secondaryVal: 88 },
        { label: "อา.", score: 82, secondaryVal: 86 },
      ],
      month30: [
        { label: "W1", score: 73, secondaryVal: 76 },
        { label: "W2", score: 77, secondaryVal: 80 },
        { label: "W3", score: 80, secondaryVal: 84 },
        { label: "W4", score: 82, secondaryVal: 86 },
      ],
    },
  },
  {
    id: "eeg",
    name: "EEG Headband · Muse / BrainCo",
    shortName: "EEG Headband",
    protocol: "WOBR AI × DEEP PEACE Neuro-Sync",
    category: {
      th: "สายคาดคลื่นสมอง EEG · วัดคลื่น Alpha, Theta & Delta สด",
      en: "EEG Neuro-Headband · Live Alpha, Theta & Delta",
      zh: "EEG 脑电头环 · Alpha / Theta / Delta 实时监测",
    },
    summary: {
      th: "เทคโนโลยีเด่นของ WOBR AI แสดงสัดส่วนคลื่นสมองสงบ Alpha–Theta ระหว่างฝึกหายใจและ Sound Bath",
      en: "Signature WOBR AI neuro-feedback showing Alpha–Theta calm shift during breathwork & Sound Bath",
      zh: "WOBR AI 核心脑波科技，直观呈现呼吸与声浴中的 Alpha–Theta 平静转变",
    },
    score: 93,
    totalSleep: "7h 50m",
    restingHr: "54 bpm",
    extraLabel: { th: "คลื่นสงบ Alpha", en: "Alpha Calm Index", zh: "Alpha 平静指数" },
    extraValue: "84%",
    stages: { awake: 4, light: 38, rem: 27, deep: 31 },
    aiInsight: {
      th: "คลื่น Alpha–Theta นิ่งเร็วภายใน 7 นาทีระหว่างฟังขันทิเบต ช่วยลดคลื่น Beta ฟุ้งซ่านได้ถึง -46%",
      en: "Alpha–Theta calm stabilized in just 7 minutes during Sound Bath, lowering active Beta chatter by 46%.",
      zh: "聆听颂钵 7 分钟内即进入平稳 Alpha–Theta 波段，焦虑 Beta 波下降 46%。",
    },
    secondaryTrendLabel: { th: "Alpha Calm %", en: "Alpha Calm %", zh: "Alpha 平静 %" },
    secondaryUnit: "%",
    specificMetrics: [
      {
        key: "alpha",
        label: { th: "คลื่น Alpha (8–12 Hz · สงบผ่อนคลาย)", en: "Alpha Wave (8–12 Hz)", zh: "Alpha 放松波 (8–12 Hz)" },
        value: "84%",
        status: { th: "สงบลึกยอดเยี่ยม", en: "Deep Calm State", zh: "深度宁静" },
        optimalRange: "70–90% pre-sleep",
        explanation: {
          th: "คลื่น Alpha คือสะพานระหว่างความตื่นเครียดกับการหลับลึก เกิดขึ้นเด่นชัดเมื่อฝึกหายใจช้า ๆ และหลับตา",
          en: "Alpha waves bridge waking stress and deep rest, rising strongly during slow eyes-closed breathing.",
          zh: "Alpha 波是连接清醒压力与深度睡眠的桥梁，闭眼慢呼吸时显著上升。",
        },
        sonTip: {
          th: "เปิดเสียงขันทิเบตใน Sleep Lab พร้อมหายใจ 4-7-8 เพื่อกระตุ้นคลื่น Alpha ให้มาเร็วขึ้น",
          en: "Pair the Tibetan chime in Sleep Lab with 4-7-8 breathing to accelerate Alpha rise.",
          zh: "在睡眠实验室开启颂钵提示音配合 4-7-8 呼吸，可更快触发 Alpha 波。",
        },
      },
      {
        key: "theta",
        label: { th: "คลื่น Theta (4–8 Hz · กึ่งหลับลึก)", en: "Theta Wave (4–8 Hz)", zh: "Theta 冥想波 (4–8 Hz)" },
        value: "62%",
        status: { th: "เข้าสู่โหมด Yoga Nidra", en: "Yoga Nidra Zone", zh: "瑜伽休息态" },
        optimalRange: "45–70% deep unwind",
        explanation: {
          th: "คลื่น Theta สัมพันธ์กับภาวะผ่อนคลายระดับลึกใน Yoga Nidra และการปล่อยวางความเครียดสะสม",
          en: "Theta dominance appears in deep Yoga Nidra and restorative twilight meditation.",
          zh: "Theta 波主导深层瑜伽休息术与睡前临界放松状态。",
        },
        sonTip: {
          th: "ฝึก Body Scan 10 นาทีบนเตียงเพื่อปล่อยร่างกายให้ไหลสู่คลื่น Theta อย่างเป็นธรรมชาติ",
          en: "Practice a 10-minute supine Body Scan to ease smoothly into Theta stillness.",
          zh: "睡前躺卧做 10 分钟全身扫描，顺畅过渡至 Theta 平静区。",
        },
      },
      {
        key: "delta",
        label: { th: "สัดส่วน Delta (0.5–4 Hz · หลับลึก)", en: "Delta Recovery (0.5–4 Hz)", zh: "Delta 深睡波 (0.5–4 Hz)" },
        value: "31%",
        status: { th: "ซ่อมแซมร่างกายสูงมาก", en: "Peak Deep Recovery", zh: "极佳深睡修复" },
        optimalRange: "20–32% of night",
        explanation: {
          th: "คลื่นช้าที่สุดของสมอง เกิดขึ้นในช่วง Deep Sleep ที่ร่างกายหลั่งโกรทฮอร์โมนซ่อมแซมเซลล์",
          en: "Slowest brainwave band during Deep Sleep when physical cellular repair peaks.",
          zh: "大脑最慢频段，出现在深睡期并驱动身体细胞深度修复。",
        },
        sonTip: {
          th: "เข้านอนก่อนเที่ยงคืนเพื่อให้ช่วง Delta รอบแรกยาวและลึกที่สุด",
          en: "Aim for bedtime before midnight to maximize your primary Delta wave block.",
          zh: "尽量在午夜前入睡，充分把握前半夜最深沉的 Delta 波段。",
        },
      },
      {
        key: "stillness",
        label: { th: "เวลาเข้าสู่ความนิ่ง (Time to Calm)", en: "Time to Stillness", zh: "进入平静耗时" },
        value: "7 min",
        status: { th: "เร็วขึ้น 5 นาที", en: "5 min faster", zh: "提速 5 分钟" },
        optimalRange: "< 10 min",
        explanation: {
          th: "ระยะเวลาตั้งแต่เริ่มหลับตาจนคลื่น Beta (ความคิดฟุ้งซ่าน) ลดลงต่ำกว่าเกณฑ์ผ่อนคลาย",
          en: "Minutes from closing your eyes until active Beta mental chatter subsides.",
          zh: "从闭眼到高频思考 Beta 波回落至平静阈值以下所需的时间。",
        },
        sonTip: {
          th: "ฝึกสม่ำเสมอ 7 วันติดต่อกันจะช่วยให้สมองจำทางลัดเข้าสู่ความสงบได้เร็วขึ้น",
          en: "Seven consecutive nights train your brain to recall this calm state automatically.",
          zh: "连续坚持 7 晚训练，让大脑形成自动切换至平静的神经记忆。",
        },
      },
    ],
    hourlyTimeline: [
      { hour: "22:50", stage: "light", hr: 59, note: { th: "สวมสายคาด EEG ฝึกหายใจ 4-7-8", en: "EEG session · 4-7-8 breathwork", zh: "佩戴 EEG 进行 4-7-8 呼吸" } },
      { hour: "23:00", stage: "deep", hr: 54, note: { th: "คลื่น Alpha→Theta→Delta ภายใน 7 นาที", en: "Alpha → Theta → Delta in 7 min", zh: "7 分钟过渡至 Delta 深睡波" } },
      { hour: "00:30", stage: "deep", hr: 51, note: { th: "คลื่น Delta สูงสุด (31% Deep)", en: "Peak Delta wave amplitude", zh: "Delta 深睡波峰值" } },
      { hour: "02:00", stage: "rem", hr: 55, note: { th: "REM รอบที่ 1 สงบสม่ำเสมอ", en: "Balanced REM Cycle 1", zh: "平稳第一轮 REM" } },
      { hour: "03:30", stage: "deep", hr: 52, note: { th: "คลื่นช้า Delta รอบที่สอง", en: "Secondary Delta block", zh: "第二轮 Delta 深睡" } },
      { hour: "04:45", stage: "light", hr: 54, note: { th: "Alpha/Theta สงบต่อเนื่อง", en: "Calm Alpha/Theta continuity", zh: "Alpha/Theta 持续安定" } },
      { hour: "05:45", stage: "rem", hr: 56, note: { th: "REM รอบเช้า ฟื้นฟูความคิดสร้างสรรค์", en: "Morning REM clarity", zh: "晨间 REM 思维焕活" } },
      { hour: "06:40", stage: "awake", hr: 60, note: { th: "ตื่นชัด Score 93 · Alpha 84%", en: "Clear wake · Score 93", zh: "清醒焕新 · 评分 93" } },
    ],
    trends: {
      week7: [
        { label: "จ.", score: 84, secondaryVal: 68 },
        { label: "อ.", score: 86, secondaryVal: 72 },
        { label: "พ.", score: 88, secondaryVal: 75 },
        { label: "พฤ.", score: 89, secondaryVal: 78 },
        { label: "ศ.", score: 90, secondaryVal: 80 },
        { label: "ส.", score: 92, secondaryVal: 83 },
        { label: "อา.", score: 93, secondaryVal: 84 },
      ],
      month30: [
        { label: "W1", score: 80, secondaryVal: 62 },
        { label: "W2", score: 85, secondaryVal: 71 },
        { label: "W3", score: 90, secondaryVal: 79 },
        { label: "W4", score: 93, secondaryVal: 84 },
      ],
    },
    eegProfiles: [
      {
        sessionKey: "before",
        label: { th: "ก่อนฝึก (หลังเลิกงาน)", en: "Before Practice (Workday)", zh: "练习前（工作后）" },
        bands: [
          { name: "Beta", hz: "13–30 Hz", pct: 68, meaning: { th: "สมองตื่นตัว คิดวนเรื่องงาน", en: "Active analytical chatter", zh: "思绪活跃紧绷" } },
          { name: "Alpha", hz: "8–12 Hz", pct: 22, meaning: { th: "ความสงบยังต่ำ", en: "Low relaxation tone", zh: "放松度偏低" } },
          { name: "Theta", hz: "4–8 Hz", pct: 7, meaning: { th: "ยังไม่เข้าสู่ภาวะผ่อนคลายลึก", en: "Minimal deep unwind", zh: "尚未进入深放松" } },
          { name: "Delta", hz: "0.5–4 Hz", pct: 3, meaning: { th: "ยังไม่พร้อมเข้าสู่หลับลึก", en: "Pre-sleep baseline", zh: "深睡前基线" } },
        ],
      },
      {
        sessionKey: "breath",
        label: { th: "ระหว่างฝึกหายใจ 4-7-8", en: "During 4-7-8 Breathwork", zh: "4-7-8 呼吸练习中" },
        bands: [
          { name: "Beta", hz: "13–30 Hz", pct: 31, meaning: { th: "ความคิดฟุ้งซ่านลดลงกว่าครึ่ง", en: "Mental chatter drops in half", zh: "杂念减半" } },
          { name: "Alpha", hz: "8–12 Hz", pct: 49, meaning: { th: "คลื่นสงบ Alpha เพิ่มขึ้นเด่นชัด", en: "Alpha calm rises strongly", zh: "Alpha 平静波明显抬升" } },
          { name: "Theta", hz: "4–8 Hz", pct: 15, meaning: { th: "เริ่มเข้าสู่จังหวะผ่อนคลายลึก", en: "Entering twilight calm", zh: "开始过渡至深度舒缓" } },
          { name: "Delta", hz: "0.5–4 Hz", pct: 5, meaning: { th: "เตรียมร่างกายพร้อมหลับ", en: "Preparing deep rest", zh: "为深睡做准备" } },
        ],
      },
      {
        sessionKey: "soundbath",
        label: { th: "ช่วง Sound Bath & Deep Rest", en: "Sound Bath Climax", zh: "颂钵声浴高光时刻" },
        bands: [
          { name: "Beta", hz: "13–30 Hz", pct: 12, meaning: { th: "ปล่อยวางความกังวลเกือบสมบูรณ์", en: "Overthinking fully quieted", zh: "焦虑思维彻底安静" } },
          { name: "Alpha", hz: "8–12 Hz", pct: 46, meaning: { th: "นิ่ง สงบ อบอุ่น", en: "Sustained tranquil Alpha", zh: "稳定安宁 Alpha" } },
          { name: "Theta", hz: "4–8 Hz", pct: 32, meaning: { th: "ภาวะ Yoga Nidra ฟื้นฟูระบบประสาท", en: "Deep restorative Theta", zh: "深度修复 Theta 态" } },
          { name: "Delta", hz: "0.5–4 Hz", pct: 10, meaning: { th: "เข้าสู่ประตูแห่งการหลับลึก", en: "Gateway into Deep Sleep", zh: "迈入深度睡眠之门" } },
        ],
      },
    ],
  },
];

export function getWearableById(id: string | null): WearablePreset | null {
  if (!id) return null;
  return WEARABLE_DEVICES.find((d) => d.id === id) ?? null;
}

export interface QuizQuestion {
  id: string;
  q: Record<Locale, string>;
  options: { label: Record<Locale, string>; score: number }[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "latency",
    q: {
      th: "1. หลังปิดไฟ คุณใช้เวลานานแค่ไหนกว่าจะหลับ?",
      en: "1. How long does it take you to fall asleep?",
      zh: "1. 关灯后通常需要多久入睡？",
    },
    options: [
      { label: { th: "ไม่เกิน 15 นาที", en: "Under 15 minutes", zh: "15 分钟以内" }, score: 25 },
      { label: { th: "20–40 นาที ยังคิดเรื่องต่าง ๆ อยู่", en: "20–40 minutes", zh: "20–40 分钟" }, score: 16 },
      { label: { th: "เกิน 45 นาที พลิกตัวไปมา", en: "Over 45 minutes", zh: "超过 45 分钟" }, score: 8 },
    ],
  },
  {
    id: "screen",
    q: {
      th: "2. ช่วง 1 ชั่วโมงก่อนนอน คุณมักทำอะไร?",
      en: "2. What is your habit 1 hour before bed?",
      zh: "2. 睡前一小时您通常在做什么？",
    },
    options: [
      { label: { th: "หรี่ไฟ อ่านหนังสือ งดดูจอ", en: "Dim lights, screen-free", zh: "调暗灯光、远离屏幕" }, score: 25 },
      { label: { th: "ดูมือถือหรือซีรีส์เล็กน้อย", en: "Light phone scrolling", zh: "略微刷手机或看剧" }, score: 15 },
      { label: { th: "ตอบงานหรือไถฟีดจนหลับคามือถือ", en: "Working/scrolling until asleep", zh: "工作或刷手机直到睡着" }, score: 7 },
    ],
  },
  {
    id: "morning",
    q: {
      th: "3. ตื่นเช้ามาคุณรู้สึกอย่างไร?",
      en: "3. How do you feel upon waking?",
      zh: "3. 早晨醒来状态如何？",
    },
    options: [
      { label: { th: "สดชื่น ตื่นเต็มตา", en: "Refreshed & clear", zh: "神清气爽" }, score: 25 },
      { label: { th: "งัวเงีย ต้องพึ่งกาแฟ", en: "Groggy until coffee", zh: "略困倦需咖啡" }, score: 15 },
      { label: { th: "นอนครบแต่ยังเพลีย", en: "Still exhausted", zh: "睡够仍疲惫" }, score: 8 },
    ],
  },
  {
    id: "goal",
    q: {
      th: "4. เป้าหมายการนอนที่อยากได้ที่สุด?",
      en: "4. Your primary sleep goal?",
      zh: "4. 您最期待的睡眠改善？",
    },
    options: [
      { label: { th: "หลับไวขึ้น หยุดคิดเรื่องงาน", en: "Fall asleep faster", zh: "更快入睡、减少焦虑" }, score: 20 },
      { label: { th: "เพิ่ม Deep Sleep ตื่นมีพลัง", en: "Deeper physical recovery", zh: "提升深睡恢复精力" }, score: 22 },
      { label: { th: "สร้างกิจวัตรผ่อนคลายทุกคืน", en: "Calming nightly ritual", zh: "建立每晚放松仪式" }, score: 25 },
    ],
  },
];

export interface SevenDayHabit {
  day: number;
  pillar: string;
  title: Record<Locale, string>;
  action: Record<Locale, string>;
}

export const SEVEN_DAY_PLAN: SevenDayHabit[] = [
  {
    day: 1,
    pillar: "01 · Sleep Science",
    title: { th: "รับแสงเช้า 10 นาที", en: "10-Min Morning Daylight", zh: "晨间 10 分钟自然光" },
    action: {
      th: "รับแสงแดดธรรมชาติภายใน 30 นาทีหลังตื่น เพื่อรีเซ็ตนาฬิกาชีวิต",
      en: "Step into daylight within 30 minutes of waking to anchor melatonin timing.",
      zh: "起床后 30 分钟内接触自然光，校准人体生物钟。",
    },
  },
  {
    day: 2,
    pillar: "08 · Sleep Nutrition",
    title: { th: "หยุดคาเฟอีน 8 ชม. ก่อนนอน", en: "8-Hour Caffeine Cutoff", zh: "睡前 8 小时停咖啡因" },
    action: {
      th: "งดกาแฟและชาเขียวหลังบ่าย 2–3 โมง เปลี่ยนเป็นชาสมุนไพรอุ่นช่วงค่ำ",
      en: "Stop coffee and matcha 8 hours before bed; switch to herbal tea at night.",
      zh: "午后 2–3 点后停饮含因饮品，晚间换温热花草茶。",
    },
  },
  {
    day: 3,
    pillar: "02 · Breathwork",
    title: { th: "ฝึกหายใจ 4-7-8 จำนวน 4 รอบ", en: "4 Cycles of 4-7-8", zh: "睡前 4 组 4-7-8 呼吸" },
    action: {
      th: "เอนตัวบนเตียงแล้วผ่อนลมหายใจยาวอย่างนุ่มนวลเพื่อคลายระบบประสาท",
      en: "Complete 4 gentle 4-7-8 cycles in bed to shift into parasympathetic calm.",
      zh: "躺卧床上完成 4 组轻柔呼气练习，安抚神经系统。",
    },
  },
  {
    day: 4,
    pillar: "05 · Sleep Yoga",
    title: { th: "ยืดคอ บ่า ไหล่ 5 นาที", en: "5-Min Neck & Shoulder Release", zh: "5 分钟肩颈舒展" },
    action: {
      th: "คลายกล้ามเนื้อคอ บ่า และแผ่นหลังเบา ๆ ก่อนเอนตัวลงนอน",
      en: "Release desk-bound neck and spine tightness right before lying down.",
      zh: "睡前舒展久坐紧绷的肩颈与背部肌肉。",
    },
  },
  {
    day: 5,
    pillar: "09 · Sleep Environment",
    title: { th: "Digital Detox 45 นาทีก่อนหลับ", en: "45-Min Digital Sunset", zh: "睡前 45 分钟数字日落" },
    action: {
      th: "หรี่ไฟเป็นโทนอุ่น ปรับแอร์สบายตัว และคว่ำมือถือไว้นอกระยะเอื้อม",
      en: "Dim room lamps, cool the room, and set your phone face-down away from bed.",
      zh: "调暗暖灯、微调室温，将手机反扣远离床头。",
    },
  },
  {
    day: 6,
    pillar: "06 · Aroma & Sound",
    title: { th: "กลิ่นลาเวนเดอร์ + เสียงขันทิเบต", en: "Lavender + Tibetan Sound", zh: "薰衣草香氛 + 颂钵声景" },
    action: {
      th: "แตะกลิ่นลาเวนเดอร์ที่หมอน พร้อมฟังเสียงขันทิเบตเบา ๆ 10 นาที",
      en: "Add a subtle lavender scent cue with 10 minutes of soft Tibetan bowl acoustics.",
      zh: "枕边轻点薰衣草香氛，聆听 10 分钟舒缓颂钵声波。",
    },
  },
  {
    day: 7,
    pillar: "04 · Body Scan",
    title: { th: "Body Scan & เช็กแนวโน้มการนอน", en: "Body Scan & Weekly Check", zh: "全身扫描与一周复盘" },
    action: {
      th: "ผ่อนคลายตั้งแต่ปลายเท้าถึงศีรษะ และดูคะแนนในหน้าอุปกรณ์สุขภาพของคุณ",
      en: "Scan from toes to temples and review your weekly wearable trend.",
      zh: "从足尖至眉心放松，并在设备页复盘本周睡眠趋势。",
    },
  },
];
