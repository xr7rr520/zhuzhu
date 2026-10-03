/* 37 個注音＋4 聲調：幼兒用名稱、例詞、筆順路徑（100x100） */
window.ZHUYIN_DATA = {
  groups: [
    { id: "sheng", name: "聲符", color: "#5B8CFF", items: "ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙ".split("") },
    { id: "jie", name: "介符", color: "#A78BFA", items: "ㄧㄨㄩ".split("") },
    { id: "yun", name: "韻符", color: "#FF7A59", items: "ㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦ".split("") }
  ],
  tones: [
    { id: "t1", mark: " ", name: "一聲", hint: "平平的", speak: "一聲，平平的", demo: "媽" },
    { id: "t2", mark: "ˊ", name: "二聲", hint: "往上飛", speak: "二聲，往上揚", demo: "麻" },
    { id: "t3", mark: "ˇ", name: "三聲", hint: "先下再上", speak: "三聲，轉個彎", demo: "馬" },
    { id: "t4", mark: "ˋ", name: "四聲", hint: "往下砍", speak: "四聲，往下降", demo: "罵" },
    { id: "t5", mark: "˙", name: "輕聲", hint: "輕輕點", speak: "輕聲，輕輕的", demo: "嗎" }
  ]
};

window.SYMBOLS = {
  "ㄅ": { name: "玻", pinyin: "b", group: "sheng", strokes: 1, emoji: "🍞", words: ["爸爸", "包子", "餅乾"], hint: "一筆寫完，像包包蓋", confusable: ["ㄆ", "ㄈ"] },
  "ㄆ": { name: "坡", pinyin: "p", group: "sheng", strokes: 2, emoji: "🍎", words: ["蘋果", "葡萄", "泡泡"], hint: "比ㄅ多一撇", confusable: ["ㄅ", "ㄚ"] },
  "ㄇ": { name: "摸", pinyin: "m", group: "sheng", strokes: 2, emoji: "🐱", words: ["貓咪", "媽媽", "帽子"], hint: "像一扇小門", confusable: ["ㄈ", "ㄩ"] },
  "ㄈ": { name: "佛", pinyin: "f", group: "sheng", strokes: 2, emoji: "✈️", words: ["飛機", "房子", "風"], hint: "像打開的盒子", confusable: ["ㄅ", "ㄇ"] },
  "ㄉ": { name: "得", pinyin: "d", group: "sheng", strokes: 2, emoji: "🎂", words: ["蛋糕", "大象", "弟弟"], hint: "像一把小刀", confusable: ["ㄌ", "ㄊ"] },
  "ㄊ": { name: "特", pinyin: "t", group: "sheng", strokes: 3, emoji: "🐰", words: ["兔子", "太陽", "糖果"], hint: "先寫上面再寫人", confusable: ["ㄙ", "ㄒ"] },
  "ㄋ": { name: "訥", pinyin: "n", group: "sheng", strokes: 2, emoji: "🥛", words: ["牛奶", "鳥", "奶奶"], hint: "像一座小橋", confusable: ["ㄌ", "ㄢ"] },
  "ㄌ": { name: "勒", pinyin: "l", group: "sheng", strokes: 2, emoji: "🐯", words: ["老虎", "月亮", "樂樂"], hint: "先點再撇", confusable: ["ㄉ", "ㄋ"] },
  "ㄍ": { name: "哥", pinyin: "g", group: "sheng", strokes: 2, emoji: "🐶", words: ["哥哥", "鴿子", "果汁"], hint: "像一個小鉤子", confusable: ["ㄎ", "ㄑ"] },
  "ㄎ": { name: "科", pinyin: "k", group: "sheng", strokes: 2, emoji: "🦖", words: ["恐龍", "褲子", "口袋"], hint: "比ㄍ多一橫", confusable: ["ㄍ", "ㄏ"] },
  "ㄏ": { name: "喝", pinyin: "h", group: "sheng", strokes: 2, emoji: "🌸", words: ["花朵", "河馬", "蝴蝶"], hint: "像一個小屋頂", confusable: ["ㄎ", "ㄒ"] },
  "ㄐ": { name: "基", pinyin: "j", group: "sheng", strokes: 2, emoji: "🐔", words: ["雞蛋", "橘子", "剪刀"], hint: "像一把椅子", confusable: ["ㄑ", "ㄗ"] },
  "ㄑ": { name: "欺", pinyin: "q", group: "sheng", strokes: 2, emoji: "🎈", words: ["氣球", "汽車", "青蛙"], hint: "像左邊的半圓", confusable: ["ㄍ", "ㄐ"] },
  "ㄒ": { name: "希", pinyin: "x", group: "sheng", strokes: 2, emoji: "🍉", words: ["西瓜", "星星", "下雨"], hint: "像一個叉叉", confusable: ["ㄊ", "ㄏ"] },
  "ㄓ": { name: "知", pinyin: "zh", group: "sheng", strokes: 4, emoji: "🐷", words: ["豬", "蜘蛛", "中午"], hint: "翹舌音，舌頭往上捲", confusable: ["ㄗ", "ㄔ"] },
  "ㄔ": { name: "蚩", pinyin: "ch", group: "sheng", strokes: 3, emoji: "🚗", words: ["車子", "吃飯", "蟲子"], hint: "翹舌音，有氣音", confusable: ["ㄘ", "ㄓ"] },
  "ㄕ": { name: "詩", pinyin: "sh", group: "sheng", strokes: 3, emoji: "🦁", words: ["獅子", "老師", "水果"], hint: "翹舌音，像風聲", confusable: ["ㄙ", "ㄔ"] },
  "ㄖ": { name: "日", pinyin: "r", group: "sheng", strokes: 3, emoji: "🌞", words: ["日曆", "熱熱", "肉肉"], hint: "三筆，中間有一點", confusable: ["ㄗ", "ㄕ"] },
  "ㄗ": { name: "資", pinyin: "z", group: "sheng", strokes: 2, emoji: "👄", words: ["自己", "早點", "嘴巴"], hint: "平舌音，舌頭放平", confusable: ["ㄓ", "ㄘ"] },
  "ㄘ": { name: "雌", pinyin: "c", group: "sheng", strokes: 2, emoji: "🍓", words: ["草莓", "擦擦", "彩虹"], hint: "平舌音，有氣音", confusable: ["ㄔ", "ㄗ"] },
  "ㄙ": { name: "思", pinyin: "s", group: "sheng", strokes: 2, emoji: "🌲", words: ["森林", "松鼠", "四個"], hint: "平舌音，像蛇的聲音", confusable: ["ㄕ", "ㄒ"] },
  "ㄧ": { name: "衣", pinyin: "i", group: "jie", strokes: 1, emoji: "👕", words: ["衣服", "椅子", "一"], hint: "台灣教材寫成橫的一", confusable: ["ㄨ", "ㄟ"] },
  "ㄨ": { name: "屋", pinyin: "u", group: "jie", strokes: 1, emoji: "🐢", words: ["烏龜", "屋子", "五"], hint: "像一個彎彎的鉤", confusable: ["ㄩ", "ㄡ"] },
  "ㄩ": { name: "迂", pinyin: "ü", group: "jie", strokes: 2, emoji: "🐟", words: ["魚", "雨", "月亮"], hint: "像ㄨ再加一橫", confusable: ["ㄨ", "ㄇ"] },
  "ㄚ": { name: "啊", pinyin: "a", group: "yun", strokes: 3, emoji: "🦆", words: ["鸭子", "爸爸", "媽媽"], hint: "嘴巴張大大", confusable: ["ㄞ", "ㄛ"] },
  "ㄛ": { name: "喔", pinyin: "o", group: "yun", strokes: 2, emoji: "🍄", words: ["喔喔", "菠蘿", "摸"], hint: "嘴巴圓圓的", confusable: ["ㄜ", "ㄡ"] },
  "ㄜ": { name: "鵝", pinyin: "e", group: "yun", strokes: 2, emoji: "🪿", words: ["鵝", "哥哥", "喝水"], hint: "和ㄛ很像，口型扁一點", confusable: ["ㄛ", "ㄝ"] },
  "ㄝ": { name: "耶", pinyin: "ê", group: "yun", strokes: 3, emoji: "🍃", words: ["爺爺", "姐姐", "葉子"], hint: "像ㄝ的長尾巴", confusable: ["ㄜ", "ㄟ"] },
  "ㄞ": { name: "哀", pinyin: "ai", group: "yun", strokes: 2, emoji: "❤️", words: ["愛心", "來", "開"], hint: "先ㄚ再收到ㄧ", confusable: ["ㄚ", "ㄟ"] },
  "ㄟ": { name: "欸", pinyin: "ei", group: "yun", strokes: 3, emoji: "🥤", words: ["杯子", "妹妹", "飛"], hint: "先ㄝ再收到ㄧ", confusable: ["ㄝ", "ㄞ"] },
  "ㄠ": { name: "熬", pinyin: "ao", group: "yun", strokes: 3, emoji: "👒", words: ["帽子", "貓", "好"], hint: "先ㄚ再收到ㄡ", confusable: ["ㄡ", "ㄚ"] },
  "ㄡ": { name: "歐", pinyin: "ou", group: "yun", strokes: 2, emoji: "🐵", words: ["猴子", "口", "手"], hint: "像一個小鉤加點", confusable: ["ㄠ", "ㄨ"] },
  "ㄢ": { name: "安", pinyin: "an", group: "yun", strokes: 2, emoji: "☂️", words: ["雨傘", "山", "看"], hint: "扁扁的，不要唸成ㄤ", confusable: ["ㄤ", "ㄣ"] },
  "ㄣ": { name: "恩", pinyin: "en", group: "yun", strokes: 2, emoji: "🚪", words: ["門", "人", "真"], hint: "扁扁的，不要唸成ㄥ", confusable: ["ㄥ", "ㄢ"] },
  "ㄤ": { name: "昂", pinyin: "ang", group: "yun", strokes: 3, emoji: "🍬", words: ["糖果", "忙", "棒"], hint: "嘴巴張大再收鼻音", confusable: ["ㄢ", "ㄥ"] },
  "ㄥ": { name: "鞥", pinyin: "eng", group: "yun", strokes: 3, emoji: "🍋", words: ["風", "燈", "朋"], hint: "像後鼻音的ㄣ", confusable: ["ㄣ", "ㄤ"] },
  "ㄦ": { name: "兒", pinyin: "er", group: "yun", strokes: 2, emoji: "👂", words: ["耳朵", "兒子", "花兒"], hint: "舌頭輕輕捲一下", confusable: ["ㄜ", "ㄨ"] }
};

/* 筆順：每筆是 SVG path，viewBox 0 0 100 100 */
window.STROKES = {
  "ㄅ": ["M 22 22 H 72 Q 78 22 78 30 V 48 Q 78 78 42 86", "M 46 38 Q 62 44 64 62"],
  "ㄆ": ["M 28 18 L 58 34", "M 22 28 H 72 Q 78 28 78 36 V 52 Q 78 80 42 88"],
  "ㄇ": ["M 20 28 V 82", "M 20 28 H 80 V 82"],
  "ㄈ": ["M 24 22 H 78", "M 24 22 V 80 H 72"],
  "ㄉ": ["M 22 30 H 78", "M 62 30 Q 50 52 28 82"],
  "ㄊ": ["M 22 24 H 78", "M 50 24 V 46", "M 28 78 Q 50 42 72 78"],
  "ㄋ": ["M 28 22 Q 22 50 30 78", "M 28 22 H 70 Q 82 22 78 40 Q 70 62 42 66"],
  "ㄌ": ["M 58 18 L 42 34", "M 70 28 Q 30 36 26 78 Q 48 62 78 84"],
  "ㄍ": ["M 24 28 H 76", "M 62 28 Q 78 48 70 78 Q 66 88 52 86"],
  "ㄎ": ["M 24 26 H 76", "M 58 26 L 28 86", "M 58 50 H 80"],
  "ㄏ": ["M 22 32 Q 50 12 78 32", "M 50 30 V 84"],
  "ㄐ": ["M 50 18 V 82", "M 26 46 H 74 L 78 58"],
  "ㄑ": ["M 78 22 Q 28 20 24 50 Q 28 82 78 80"],
  "ㄒ": ["M 22 28 L 78 78", "M 78 28 L 22 78"],
  "ㄓ": ["M 22 24 H 78", "M 50 24 V 46", "M 28 46 H 72", "M 50 46 V 84 Q 50 88 38 88"],
  "ㄔ": ["M 50 16 V 34", "M 24 40 H 76 Q 82 40 80 52 V 70 Q 78 86 48 88 Q 28 86 26 70", "M 50 52 V 78"],
  "ㄕ": ["M 24 24 H 76", "M 50 24 V 46", "M 28 78 Q 50 48 78 78"],
  "ㄖ": ["M 30 22 V 80 H 72 V 22 H 30", "M 30 50 H 72", "M 50 50 L 58 62"],
  "ㄗ": ["M 28 28 H 72 V 48 H 28 V 28", "M 50 48 V 84 Q 50 88 38 88"],
  "ㄘ": ["M 28 26 H 72 V 48 H 28 V 26", "M 22 62 Q 50 48 78 78"],
  "ㄙ": ["M 70 22 Q 22 28 28 78 Q 50 62 78 84", "M 62 46 L 74 58"],
  "ㄧ": ["M 18 50 H 82"],
  "ㄨ": ["M 28 22 Q 18 50 32 78 Q 70 86 78 48 Q 62 42 58 62"],
  "ㄩ": ["M 24 38 H 78", "M 30 22 Q 18 52 32 80 Q 70 88 80 48 Q 64 42 60 64"],
  "ㄚ": ["M 50 18 V 82", "M 50 48 L 22 82", "M 50 48 L 78 82"],
  "ㄛ": ["M 30 22 Q 20 50 34 80 Q 62 88 78 58", "M 54 50 Q 78 46 82 64"],
  "ㄜ": ["M 32 22 Q 20 50 34 80 Q 64 88 80 56", "M 58 46 H 84"],
  "ㄝ": ["M 28 22 H 78", "M 28 22 V 80", "M 28 50 H 72 Q 84 50 82 68 V 80"],
  "ㄞ": ["M 50 18 V 78", "M 50 46 L 24 80", "M 50 46 L 70 66 Q 86 54 78 84"],
  "ㄟ": ["M 26 22 V 80", "M 26 50 H 68 Q 82 50 80 68", "M 62 28 L 78 42"],
  "ㄠ": ["M 48 18 V 56", "M 48 46 L 24 80", "M 48 46 L 62 62 Q 86 40 74 84"],
  "ㄡ": ["M 32 22 Q 18 40 36 52 Q 78 40 70 22", "M 52 48 Q 28 62 40 84 Q 72 90 80 62"],
  "ㄢ": ["M 22 28 Q 18 55 30 80", "M 22 28 H 62 Q 86 28 78 58 Q 70 82 40 78"],
  "ㄣ": ["M 26 24 Q 18 55 30 82", "M 26 24 H 58 Q 82 28 70 52 L 84 78"],
  "ㄤ": ["M 48 16 V 46", "M 48 46 L 22 82", "M 48 46 L 62 64 Q 86 48 74 84"],
  "ㄥ": ["M 28 20 Q 16 40 34 52 Q 76 38 68 20", "M 50 50 L 28 82", "M 50 50 L 78 82"],
  "ㄦ": ["M 28 22 Q 18 50 32 80 Q 50 90 62 70", "M 54 22 V 58 Q 54 78 78 82"]
};

window.COMBOS = [
  { parts: ["ㄅ", "ㄚ"], word: "八", emoji: "8️⃣", speak: "ㄅㄚ，八" },
  { parts: ["ㄅ", "ㄠ"], word: "包", emoji: "bao", speak: "ㄅㄠ，包" },
  { parts: ["ㄇ", "ㄠ"], word: "貓", emoji: "🐱", speak: "ㄇㄠ，貓" },
  { parts: ["ㄊ", "ㄨ", "ˋ"], word: "兔", emoji: "🐰", speak: "ㄊㄨˋ，兔" },
  { parts: ["ㄏ", "ㄨㄚ"], word: "花", emoji: "🌸", speak: "ㄏㄨㄚ，花" },
  { parts: ["ㄒ", "ㄧ", "ㄚ"], word: "蝦", emoji: "🦐", speak: "ㄒㄧㄚ，蝦" },
  { parts: ["ㄍ", "ㄡ"], word: "狗", emoji: "🐶", speak: "ㄍㄡˇ，狗" },
  { parts: ["ㄩ", "ˊ"], word: "魚", emoji: "🐟", speak: "ㄩˊ，魚" },
  { parts: ["ㄕ", "ㄡ"], word: "手", emoji: "✋", speak: "ㄕㄡˇ，手" },
  { parts: ["ㄈ", "ㄟ"], word: "飛", emoji: "✈️", speak: "ㄈㄟ，飛" },
  { parts: ["ㄉ", "ㄚ", "ˋ"], word: "大", emoji: "🐘", speak: "ㄉㄚˋ，大" },
  { parts: ["ㄒ", "ㄧ", "ㄤ"], word: "香", emoji: "🍌", speak: "ㄒㄧㄤ，香" }
];
/* 修正 ducks 用字 */
window.SYMBOLS["ㄚ"].words = ["鴨子", "爸爸", "媽媽"];
window.SYMBOLS["ㄅ"].emoji = "🍞";
window.COMBOS[1].emoji = "🥟";
