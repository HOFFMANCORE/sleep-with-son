import type { Locale } from "./translations";

export type FoodCategory = "boost" | "drink" | "avoid";

export interface NutritionItem {
  id: string;
  category: FoodCategory;
  image: string;
  name: Record<Locale, string>;
  compound: Record<Locale, string>;
  timing: Record<Locale, string>;
  benefit: Record<Locale, string>;
}

export const SLEEP_NUTRITION_ITEMS: NutritionItem[] = [
  {
    id: "kiwi",
    category: "boost",
    image: "/images/nutrition/kiwi.webp",
    name: { th: "กีวีสด (1–2 ผล)", en: "Fresh Kiwi (1–2 fruits)", zh: "新鲜猕猴桃（1–2 颗）" },
    compound: { th: "Serotonin & Antioxidants", en: "Serotonin & Antioxidants", zh: "血清素与抗氧化物" },
    timing: { th: "1 ชม. ก่อนนอน", en: "1 hr before bed", zh: "睡前 1 小时" },
    benefit: {
      th: "งานวิจัยด้านการนอนพบว่าการกินกีวีช่วงค่ำช่วยให้หลับไวขึ้นและนอนต่อเนื่องดีขึ้น",
      en: "Rich in natural serotonin precursors and antioxidants linked to smoother sleep onset.",
      zh: "富含天然血清素前体与抗氧化物，有助于温和缩短入睡时间。",
    },
  },
  {
    id: "almonds",
    category: "boost",
    image: "/images/nutrition/almonds.webp",
    name: { th: "อัลมอนด์ / วอลนัต (1 กำมือเล็ก)", en: "Almonds & Walnuts (small handful)", zh: "杏仁与核桃（一小把）" },
    compound: { th: "Magnesium & Natural Melatonin", en: "Magnesium & Natural Melatonin", zh: "镁元素与天然褪黑素" },
    timing: { th: "1.5–2 ชม. ก่อนนอน", en: "1.5–2 hrs before bed", zh: "睡前 1.5–2 小时" },
    benefit: {
      th: "แมกนีเซียมช่วยคลายกล้ามเนื้อและลดระดับฮอร์โมนความเครียด (Cortisol) ช่วงค่ำ",
      en: "Magnesium supports muscle relaxation and calmer evening nervous-system tone.",
      zh: "镁元素帮助放松紧绷肌肉，缓解晚间压力皮质醇水平。",
    },
  },
  {
    id: "banana",
    category: "boost",
    image: "/images/nutrition/banana.webp",
    name: { th: "กล้วยหอม / ข้าวโอ๊ตอุ่น", en: "Banana & Warm Oats", zh: "香蕉与温热燕麦" },
    compound: { th: "Tryptophan, Potassium & B6", en: "Tryptophan, Potassium & B6", zh: "色氨酸、钾与维生素 B6" },
    timing: { th: "1.5–2 ชม. ก่อนนอน", en: "1.5–2 hrs before bed", zh: "睡前 1.5–2 小时" },
    benefit: {
      th: "คาร์โบไฮเดรตเชิงซ้อนร่วมกับทริปโตเฟนช่วยให้สมองสร้างสารสื่อประสาทแห่งความสงบได้ง่ายขึ้น",
      en: "Complex carbs paired with tryptophan assist natural serotonin and melatonin pathways.",
      zh: "复合碳水搭配色氨酸，协助大脑自然合成舒缓神经递质。",
    },
  },
  {
    id: "salmon",
    category: "boost",
    image: "/images/nutrition/salmon.webp",
    name: { th: "ปลาแซลมอน / ปลาทะเลน้ำลึก (มื้อเย็น)", en: "Salmon / Fatty Fish (Dinner)", zh: "三文鱼 / 深海鱼（晚餐）" },
    compound: { th: "Omega-3 & Vitamin D", en: "Omega-3 & Vitamin D", zh: "Omega-3 与维生素 D" },
    timing: { th: "มื้อเย็น (3+ ชม. ก่อนนอน)", en: "Dinner (3+ hrs before bed)", zh: "晚餐（睡前 3 小时以上）" },
    benefit: {
      th: "โปรตีนย่อยง่ายพร้อม Omega-3 ช่วยสนับสนุนวงจร Deep Sleep โดยไม่หนักกระเพาะตอนดึก",
      en: "Light protein with Omega-3 and Vitamin D supports deeper restorative cycles.",
      zh: "易消化优质蛋白配 Omega-3，为夜间深睡修复提供支持且不加重胃部负担。",
    },
  },
  {
    id: "chamomile",
    category: "drink",
    image: "/images/nutrition/chamomile.webp",
    name: { th: "ชาคาโมมายล์อุ่น (ปลอดคาเฟอีน)", en: "Warm Chamomile Tea (Caffeine-Free)", zh: "温热洋甘菊茶（无咖啡因）" },
    compound: { th: "Apigenin", en: "Apigenin", zh: "芹菜素（Apigenin）" },
    timing: { th: "45–60 นาทีก่อนนอน", en: "45–60 min before bed", zh: "睡前 45–60 分钟" },
    benefit: {
      th: "สาร Apigenin จับกับตัวรับในสมองช่วยให้รู้สึกผ่อนคลาย เป็นสัญลักษณ์ว่าถึงเวลาพักผ่อนแล้ว",
      en: "Contains apigenin, a gentle botanical compound known for calming evening restlessness.",
      zh: "天然芹菜素温和安抚思绪，搭配温热口感形成绝佳睡前仪式感。",
    },
  },
  {
    id: "tart-cherry",
    category: "drink",
    image: "/images/nutrition/tart-cherry.webp",
    name: { th: "น้ำเชอร์รี่ทาร์ตไม่เติมน้ำตาล", en: "Unsweetened Tart Cherry Juice", zh: "无糖酸樱桃汁" },
    compound: { th: "Phyto-Melatonin", en: "Phyto-Melatonin", zh: "植物褪黑素" },
    timing: { th: "1 ชม. ก่อนนอน", en: "1 hr before bed", zh: "睡前 1 小时" },
    benefit: {
      th: "แหล่งเมลาโทนินธรรมชาติที่อ่อนโยน ช่วยส่งสัญญาณบอกนาฬิกาชีวิตว่าเข้าสู่ช่วงกลางคืน",
      en: "One of the few natural food sources of gentle melatonin supporting circadian timing.",
      zh: "天然温和植物褪黑素来源，帮助生物钟识别夜晚休息信号。",
    },
  },
  {
    id: "warm-milk",
    category: "drink",
    image: "/images/nutrition/warm-milk.webp",
    name: { th: "นมอุ่น / นมโอ๊ตอุ่นไม่หวาน", en: "Warm Milk or Unsweetened Oat Milk", zh: "温牛奶 / 无糖温燕麦奶" },
    compound: { th: "Tryptophan & Calcium", en: "Tryptophan & Calcium", zh: "色氨酸与钙质" },
    timing: { th: "60 นาทีก่อนนอน", en: "60 min before bed", zh: "睡前 60 分钟" },
    benefit: {
      th: "ความอุ่นและแคลเซียมช่วยลดอาการหิวดึกและช่วยให้ร่างกายผ่อนคลายเข้าสู่โหมดพักผ่อน",
      en: "Soothing warmth plus calcium and tryptophan help calm late-evening hunger.",
      zh: "温润饮品配钙与色氨酸，缓解睡前微饿并带来安定感。",
    },
  },
  {
    id: "caffeine",
    category: "avoid",
    image: "/images/nutrition/caffeine.webp",
    name: { th: "กาแฟ / ชาเขียว / ชานมช่วงบ่ายแก่", en: "Late-Afternoon Coffee & Matcha", zh: "午后咖啡、抹茶与奶茶" },
    compound: { th: "Caffeine (Half-life 5–8 ชม.)", en: "Caffeine (5–8 hr half-life)", zh: "咖啡因（半衰期 5–8 小时）" },
    timing: { th: "หยุดอย่างน้อย 8 ชม. ก่อนนอน", en: "Cut off 8+ hrs before bed", zh: "建议睡前 8 小时停饮" },
    benefit: {
      th: "แม้จะหลับได้แต่คาเฟอีนที่ตกค้างจะลดสัดส่วน Deep Sleep ทำให้ตื่นมาไม่สดชื่น",
      en: "Even if you fall asleep, residual caffeine quietly reduces Deep Sleep quality.",
      zh: "即便能睡着，残留咖啡因仍会显著削减深睡比例，导致次日疲惫。",
    },
  },
  {
    id: "alcohol",
    category: "avoid",
    image: "/images/nutrition/alcohol.webp",
    name: { th: "แอลกอฮอล์ก่อนเข้านอน (Nightcap)", en: "Late-Night Alcohol", zh: "睡前饮酒" },
    compound: { th: "REM Suppressor", en: "REM Sleep Disruptor", zh: "抑制 REM 周期" },
    timing: { th: "เว้น 3–4 ชม. ก่อนนอน", en: "Avoid 3–4 hrs before bed", zh: "建议睡前 3–4 小时避免" },
    benefit: {
      th: "อาจทำให้ง่วงเร็วช่วงแรก แต่จะทำลายช่วง REM และทำให้ตื่นกลางดึก หัวใจเต้นเร็ว",
      en: "May sedate initially, yet fragments REM sleep and elevates overnight heart rate.",
      zh: "虽能短暂助困，但会打断后半夜 REM 睡眠并升高静息心率、导致易醒。",
    },
  },
  {
    id: "heavy-spicy",
    category: "avoid",
    image: "/images/nutrition/heavy-spicy.webp",
    name: { th: "มื้อดึกทอดมัน / อาหารรสจัด / ของหวานจัด", en: "Heavy, Spicy & High-Sugar Late Meals", zh: "高油辛辣夜宵与高糖甜品" },
    compound: { th: "Core Temp & Glucose Spike", en: "Core Temp & Glucose Spike", zh: "升高体温与血糖波动" },
    timing: { th: "จบมื้อหนัก 3 ชม. ก่อนนอน", en: "Finish heavy meals 3 hrs prior", zh: "正餐宜在睡前 3 小时结束" },
    benefit: {
      th: "ทำให้อุณหภูมิแกนกลางร่างกายสูงขึ้น เสี่ยงกรดไหลย้อน และรบกวนจังหวะการหลับลึก",
      en: "Raises core body temperature, triggers reflux, and keeps digestion active overnight.",
      zh: "消化耗能使核心体温升高，易引起反酸并干扰深睡进入。",
    },
  },
];

export interface MealCheckItem {
  id: string;
  label: Record<Locale, string>;
  delta: number;
  positive: boolean;
}

export const TONIGHT_MEAL_CHECKLIST: MealCheckItem[] = [
  {
    id: "no-late-caffeine",
    label: {
      th: "งดกาแฟ/ชาที่มีคาเฟอีนหลังบ่าย 2–3 โมงแล้ว",
      en: "Stopped caffeinated coffee/tea 8+ hours before bed",
      zh: "睡前 8 小时以上已停止摄入咖啡因",
    },
    delta: 20,
    positive: true,
  },
  {
    id: "early-dinner",
    label: {
      th: "กินมื้อเย็นเสร็จก่อนเวลานอนอย่างน้อย 3 ชั่วโมง",
      en: "Finished main dinner at least 3 hours before bedtime",
      zh: "晚餐在睡前至少 3 小时完成",
    },
    delta: 18,
    positive: true,
  },
  {
    id: "magnesium-food",
    label: {
      th: "มีอาหารกลุ่ม Magnesium / Tryptophan (ปลา, กีวี, ถั่ว, กล้วย, โอ๊ต)",
      en: "Included sleep-friendly nutrients (kiwi, almonds, fish, oats)",
      zh: "摄入了助眠营养食材（猕猴桃、杏仁、深海鱼、燕麦）",
    },
    delta: 14,
    positive: true,
  },
  {
    id: "herbal-tea",
    label: {
      th: "จิบชาสมุนไพรอุ่นปลอดคาเฟอีน (คาโมมายล์ / เลมอนบาล์ม)",
      en: "Sipped warm caffeine-free herbal tea (chamomile)",
      zh: "睡前饮用温热无咖啡因花草茶（洋甘菊）",
    },
    delta: 12,
    positive: true,
  },
  {
    id: "late-sugar",
    label: {
      th: "เพิ่งกินของหวานจัด / ชานมไข่มุก / มื้อดึกหนัก ๆ",
      en: "Had high-sugar dessert or heavy late-night meal",
      zh: "刚吃了高糖甜品或油腻辛辣夜宵",
    },
    delta: -18,
    positive: false,
  },
  {
    id: "alcohol-tonight",
    label: {
      th: "ดื่มแอลกอฮอล์ในช่วง 3 ชั่วโมงก่อนนอน",
      en: "Consumed alcohol within 3 hours of bedtime",
      zh: "睡前 3 小时内饮用了酒精饮品",
    },
    delta: -20,
    positive: false,
  },
];
