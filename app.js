// ===== Myanmar EPI Schedule (WHO SEARO Factsheet 2024) =====
const MYANMAR_VACCINES = [
  { id: 'v_birth', ageMonths: 0, ageLabel: 'မွေးကင်းစ (၂၄ နာရီအတွင်း)', name: 'BCG (တီဘီ) + HepB (အသည်းရောင်ဘီ မွေးစ)' },
  { id: 'v_2m', ageMonths: 2, ageLabel: 'အသက် ၂ လ', name: 'Penta-1 (DTP-Hib-HepB) + OPV-1 + PCV-1 + Rota-1' },
  { id: 'v_4m', ageMonths: 4, ageLabel: 'အသက် ၄ လ', name: 'Penta-2 + OPV-2 + PCV-2 + Rota-2 + IPV-1' },
  { id: 'v_6m', ageMonths: 6, ageLabel: 'အသက် ၆ လ', name: 'Penta-3 + OPV-3 + PCV-3 (+ Vitamin A စတင်နိုင်)' },
  { id: 'v_9m', ageMonths: 9, ageLabel: 'အသက် ၉ လ', name: 'MR-1 (ဝက်သက်-ဂျိုက်သိုး) + JE (ဂျပန်ဦးနှောက်ရောင်)' },
  { id: 'v_18m', ageMonths: 18, ageLabel: 'အသက် ၁ နှစ်ခွဲ (၁၈ လ)', name: 'MR-2 + Penta/DPT Booster' }
];

// Default Emergency Pediatric Hospitals in Myanmar
const DEFAULT_EMERGENCY_HOSPITALS = [
  { id: 'emg_ygh', name: 'ရန်ကုန်ကလေးဆေးရုံကြီး (ဟယ်လ်ပင်လမ်း)', phone: '01222807', isDefault: true },
  { id: 'emg_yankin', name: 'ရန်ကင်းကလေးဆေးရုံကြီး (ရန်ကုန်)', phone: '01542971', isDefault: true },
  { id: 'emg_mdy', name: 'မန္တလေး ခုတင်-၅၅၀ ကလေးဆေးရုံကြီး', phone: '024036051', isDefault: true },
  { id: 'emg_amb', name: 'အရေးပေါ် လူနာတင်ယာဉ် (Myanmar Rescue)', phone: '192', isDefault: true }
];

const MILESTONES_DATA = [
  { id: 'm_2m', age: '၂ လ', text: 'လူကြီးမျက်နှာကိုကြည့်ပြီး ပြန်ပြုံးပြနိုင်ခြင်း၊ အသံလာရာဘက် လှည့်ကြည့်ခြင်း' },
  { id: 'm_4m', age: '၄ လ', text: 'မှောက်လျက်ထားလျှင် ခေါင်းကို ၉၀ ဒီဂရီ မတ်မတ်ထောင်နိုင်ခြင်း၊ အသံထွက်ရယ်မောခြင်း' },
  { id: 'm_6m', age: '၆ လ', text: 'ပက်လက်မှ မှောက်လျက်သို့ လှိမ့်နိုင်ခြင်း၊ အမှီအတွယ်ဖြင့် ထိုင်နိုင်ခြင်း' },
  { id: 'm_9m', age: '၉ လ', text: 'အကူအညီမပါဘဲ ခါးမတ်မတ်ထိုင်နိုင်ခြင်း၊ လေးဖက်ထောက်သွားခြင်း၊ မေမေ/ဖေဖေ ခေါ်စပြုခြင်း' },
  { id: 'm_12m', age: '၁ နှစ်', text: 'ပရိဘောဂများကို ကိုင်၍ မတ်တပ်ရပ်နိုင်ခြင်း၊ လက်တွဲ၍ လမ်းလျှောက်နိုင်ခြင်း' },
  { id: 'm_18m', age: '၁ နှစ်ခွဲ', text: 'တစ်ယောက်တည်း လမ်းကောင်းကောင်းလျှောက်နိုင်ခြင်း၊ စကားလုံး ၅–၁၀ လုံးခန့် ပြောနိုင်ခြင်း' },
  { id: 'm_24m', age: '၂ နှစ်', text: 'ပြေးနိုင်ခြင်း၊ ဘောလုံးကန်နိုင်ခြင်း၊ စကားလုံး ၂ လုံးတွဲ (ဥပမာ - ရေသောက်မယ်) ပြောနိုင်ခြင်း' }
];


// Weekly Care & Stimulation Tips by Month/Week
const WEEKLY_CARE_TIPS = [
  { maxW: 4, title: 'မွေးကင်းစ (၁–၄ ပတ်သား) ပြုစုမှု', play: 'ကလေးမျက်နှာနှင့် ၈–၁၂ လက်မအကွာမှ မေမေ/ဖေဖေ မျက်နှာပြပြီး ညင်သာစွာ စကားပြောပေးပါ။', health: 'ချက်ကြိုးခြောက်သည်အထိ သန့်ရှင်းခြောက်သွေ့အောင်ထားပါ။ တစ်နေ့ ဆီး ၆ ကြိမ်အထက် သွား/မသွား စစ်ဆေးပါ။' },
  { maxW: 8, title: 'အသက် ၅–၈ ပတ်သား ပြုစုမှု', play: 'အဖြူအမည်း သို့မဟုတ် အရောင်တောက်သော အရုပ်လေးများကို ဘယ်/ညာ ဖြည်းညှင်းစွာ ရွှေ့ပြပြီး မျက်လုံးလိုက်ကြည့်စေပါ။', health: '၂ လပြည့် ကာကွယ်ဆေးထိုးရန် ကြိုတင်ပြင်ဆင်ပါ။ နေ့စဉ် မိနစ်အနည်းငယ် မှောက်လျက် (Tummy Time) လေ့ကျင့်ပေးပါ။' },
  { maxW: 16, title: 'အသက် ၂–၄ လသား ပြုစုမှု', play: 'ခြူသံမြည်သော အရုပ်လေးများ လက်ထဲထည့်ကိုင်စေခြင်း၊ ရယ်မောအောင် ချော့မြှူကစားခြင်း ပြုလုပ်ပေးပါ။', health: 'သွားရည်ကျများလာတတ်ပါသည်။ သန့်ရှင်းသော အဝတ်နုလေးဖြင့် ညင်သာစွာ သုတ်ပေးပါ။' },
  { maxW: 26, title: 'အသက် ၄–၆ လသား ပြုစုမှု', play: 'မှန်ထဲတွင် ကိုယ့်ပုံရိပ်ကိုယ် ပြန်ကြည့်စေခြင်း၊ ပက်လက်မှ မှောက်လျက်သို့ လှိမ့်နိုင်အောင် အားပေးခြင်း လုပ်ဆောင်ပါ။', health: '၆ လပြည့်လျှင် ဖြည့်စွက်စာ စတင်ကျွေးရန် အာဟာရပြင်ဆင်ပါ။' },
  { maxW: 40, title: 'အသက် ၆–၉ လသား ပြုစုမှု', play: 'မျက်နှာဖုံးကွယ်တမ်း (Peek-a-boo) ကစားခြင်းနှင့် အတုံးလေးများ တစ်ခုနှင့်တစ်ခု တီးခေါက်ကစားခြင်း ပြုလုပ်ပေးပါ။', health: 'ကလေး လေးဖက်ထောက်သွားနိုင်ပြီဖြစ်၍ အိမ်တွင်းရှိ ချွန်ထက်သော အရာများနှင့် ပလပ်ပေါက်များကို လုံခြုံအောင် ဖုံးအုပ်ထားပါ။' },
  { maxW: 60, title: 'အသက် ၉–၁၄ လသား ပြုစုမှု', play: 'ပုံပြင်စာအုပ် အထူလေးများ အတူတူဖတ်ပြခြင်း၊ ဘောလုံးအပျော့လေး လှိမ့်ပေးပြီး ပြန်ယူခိုင်းခြင်း ကစားပေးပါ။', health: 'သွားစပေါက်လာပြီဖြစ်၍ နူးညံ့သော ကလေးသွားပွတ်တံဖြင့် သွားသန့်ရှင်းရေး စတင်ပေးပါ။' },
  { maxW: 999, title: 'အသက် ၁ နှစ်ခွဲနှင့် အထက် ပြုစုမှု', play: 'အရောင်နှင့် ပုံသဏ္ဌာန် ခွဲခြားသည့် ဘလောက်တုံးလေးများ ဆက်ကစားခြင်း၊ သီချင်းဆိုပြခြင်း ပြုလုပ်ပါ။', health: 'နေ့စဉ် အာဟာရမျှတသော ထမင်းဟင်းနှင့် အသီးအနှံများ ကျွေးမွေးပါ။' }
];

// Wonder Weeks (Developmental Leap Weeks)
const WONDER_WEEKS = [
  { week: 5, title: 'အာရုံခံစားမှုများ ပြောင်းလဲချိန် (Leap 1)', desc: 'ပတ်ဝန်းကျင် အလင်း/အသံများကို ပိုသိလာ၍ ဂျီကျတတ်ပါသည်။ ပွေ့ဖက်နှစ်သိမ့်ပေးပါ။' },
  { week: 8, title: 'ပုံစံများကို မှတ်မိစပြုချိန် (Leap 2)', desc: 'လက်ချောင်းလေးများကို စူးစမ်းလာပြီး မိခင်အနား ပိုကပ်တတ်ပါသည်။' },
  { week: 12, title: 'ချောမွေ့သော လှုပ်ရှားမှုများ (Leap 3)', desc: 'ခေါင်းနှင့် ခြေလက် လှုပ်ရှားမှု ပိုသွက်လာပြီး အိပ်ချိန် အနည်းငယ် ပြောင်းလဲနိုင်ပါသည်။' },
  { week: 19, title: 'အဖြစ်အပျက်များကို ဆက်စပ်သိမြင်ချိန် (Leap 4)', desc: 'အရုပ်လှမ်းယူခြင်း၊ အသံတုပြုခြင်းများ စတင်လာပြီး ညဘက် နိုးတတ်ပါသည်။' },
  { week: 26, title: 'အကွာအဝေးနှင့် ဆက်နွှယ်မှု သိမြင်ချိန် (Leap 5)', desc: 'မေမေ/ဖေဖေ ခွဲခွာသွားမည်ကို စိုးရိမ်စိတ် (Separation Anxiety) စတင်တတ်ပါသည်။' },
  { week: 37, title: 'အမျိုးအစားခွဲခြား သိမြင်ချိန် (Leap 6)', desc: 'အစားအစာနှင့် အရုပ်များကို ခွဲခြားစူးစမ်းလာပြီး စိတ်ဆတ်တတ်ပါသည်။' },
  { week: 46, title: 'အစီအစဉ်တကျ လုပ်ဆောင်တတ်ချိန် (Leap 7)', desc: 'အရာဝတ္ထုများကို နေရာချခြင်း၊ စကားလုံးများ နားလည်စပြုခြင်း ဖြစ်ပေါ်ပါသည်။' }
];

// Comprehensive Age-Based Care Guide (8 Stages: Newborn to 5 Years, Detailed & Bilingual)
const AGE_CARE_GUIDES = [
  {
    minM: 0, maxM: 1,
    title: 'မွေးကင်းစ – ၁ လအထိ (Newborn 0–1 Month)',
    titleEn: 'Newborn (0–1 Month)',
    sleep: 'တစ်နေ့ ၁၅–၁၈ နာရီ (၂–၃ နာရီခြား တစ်ကြိမ် နို့စို့ရန် နိုးတတ်သည်)',
    sleepEn: '15–18 hrs/day (wakes every 2–3 hrs to feed)',
    feed: 'မိခင်နို့ တစ်မျိုးတည်းသာ (Exclusive Breastfeeding) တစ်နေ့ ၈–၁၂ ကြိမ် တိုက်ပါ။ ရေနှင့် အခြားအရည် လုံးဝမတိုက်ရပါ။',
    feedEn: 'Exclusive breastfeeding 8–12 times/day. Do NOT give water or other fluids.',
    play: 'ကလေးမျက်နှာနှင့် ၈–၁၂ လက်မအကွာမှ မျက်လုံးချင်းဆုံ၍ ညင်သာစွာ စကားပြောပေးပါ။ အသားချင်းထိတွေ့မှု (Skin-to-Skin) များများပေးပါ။',
    playEn: 'Make eye contact 8–12 inches away, speak softly, and practice daily Skin-to-Skin contact.',
    safety: 'ပက်လက်အနေအထားဖြင့်သာ အိပ်စက်စေပါ (Back to Sleep)။ ချက်ကြိုးခြောက်သည်အထိ သန့်ရှင်းခြောက်သွေ့အောင် ထားပါ။',
    safetyEn: 'Always place baby on their back to sleep. Keep umbilical cord stump clean and dry.',
    redFlag: 'ကိုယ်အပူချိန် 100.4°F (38°C) အထက်တက်ခြင်း၊ နို့မစို့နိုင်ခြင်း၊ တစ်နေ့ ဆီး ၆ ကြိမ်အောက် နည်းခြင်း ဖြစ်ပါက ဆေးရုံအမြန်ပြပါ။',
    redFlagEn: 'Seek urgent care if temp ≥ 38°C (100.4°F), poor feeding, or fewer than 6 wet diapers/day.'
  },
  {
    minM: 1, maxM: 3,
    title: 'အသက် ၁ လ – ၃ လ (1–3 Months)',
    titleEn: 'Infant (1–3 Months)',
    sleep: 'တစ်နေ့ ၁၄–၁၆ နာရီ (ညဘက် ဆက်တိုက်အိပ်ချိန် ၄–၅ နာရီခန့် စတင်ရရှိလာပါမည်)',
    sleepEn: '14–16 hrs/day (longer 4–5 hr night stretches begin)',
    feed: 'မိခင်နို့ သို့မဟုတ် ဖော်မြူလာနို့ တစ်ကြိမ်လျှင် 90–120 ml ခန့် (တစ်နေ့ ၇–၉ ကြိမ်) တိုက်ကျွေးပါ။ နို့တိုက်ပြီးတိုင်း လေထုတ်ပေးပါ။',
    feedEn: 'Breastmilk or formula 90–120 ml per feed (7–9 times/day). Always burp after feeds.',
    play: 'နေ့စဉ် မှောက်လျက်လေ့ကျင့်ခန်း (Tummy Time) ၃–၅ မိနစ်ခန့် စတင်ပေးပါ။ အရောင်တောက်သော အရုပ်လေးများ ဘယ်/ညာ ရွှေ့ပြကစားပါ။',
    playEn: 'Start supervised Tummy Time 3–5 mins daily; move high-contrast toys side-to-side.',
    safety: 'ကလေးကို ကုတင်/ဆိုဖာပေါ်တွင် တစ်ယောက်တည်း လုံးဝမထားခဲ့ပါနှင့်။ ၂ လပြည့် ကာကွယ်ဆေး မပျက်မကွက် ထိုးနှံပါ။',
    safetyEn: 'Never leave baby unattended on beds/sofas. Complete 2-month immunizations on time.',
    redFlag: 'အသံကျယ်လောင်သော်လည်း တုံ့ပြန်မှုမရှိခြင်း၊ မျက်လုံးချင်း မဆုံခြင်း၊ ကိုယ်လက်ပျော့ခွေလွန်းခြင်း ရှိပါက ဆရာဝန်ပြပါ။',
    redFlagEn: 'Consult a doctor if baby does not respond to loud sounds, avoids eye contact, or feels floppy.'
  },
  {
    minM: 3, maxM: 6,
    title: 'အသက် ၃ လ – ၆ လ (3–6 Months)',
    titleEn: 'Infant (3–6 Months)',
    sleep: 'တစ်နေ့ ၁၂–၁၅ နာရီ (နေ့ခင်း ၃ ကြိမ်ခန့် တစ်ရေးအိပ် + ညအိပ်ချိန် ပိုမှန်လာပါမည်)',
    sleepEn: '12–15 hrs/day (3 daytime naps + steadier nighttime sleep)',
    feed: 'မိခင်နို့ တစ်မျိုးတည်းသာ ဆက်တိုက်ပါ (တစ်ကြိမ် 120–180 ml ခန့်)။ ၆ လမပြည့်မီ ဖြည့်စွက်စာ စောမကျွေးသင့်သေးပါ။',
    feedEn: 'Continue exclusive milk feeds (120–180 ml/feed). Wait until 6 months before starting solids.',
    play: 'Tummy Time ကို တစ်နေ့ စုစုပေါင်း မိနစ် ၂၀–၃၀ အထိ တိုးပေးပါ။ ခြူသံမြည်သော အရုပ်များ ကိုင်စေခြင်း၊ ပက်လက်မှ မှောက်လျက် လှိမ့်စေခြင်း လေ့ကျင့်ပါ။',
    playEn: 'Increase Tummy Time to 20–30 mins/day; offer rattles to grasp and encourage rolling over.',
    safety: 'ကလေး စတင်လှိမ့်တတ်ပြီဖြစ်၍ အိပ်ရာဘေး အကာအရံများ စစ်ဆေးပါ။ ပါးစပ်ထဲ ဝင်နိုင်သော အရုပ်အသေးလေးများ ဖယ်ရှားထားပါ။',
    safetyEn: 'Baby can roll over now—use crib rails and remove small objects that pose choking hazards.',
    redFlag: '၄ လကျော်သည်အထိ ခေါင်းမထောင်နိုင်ခြင်း သို့မဟုတ် အရာဝတ္ထုများကို လက်ဖြင့် လှမ်းမကိုင်ခြင်း ရှိပါက စစ်ဆေးပါ။',
    redFlagEn: 'Have baby evaluated if unable to hold head steady by 4 months or not reaching for objects.'
  },
  {
    minM: 6, maxM: 9,
    title: 'အသက် ၆ လ – ၉ လ (6–9 Months)',
    titleEn: 'Crawler Stage (6–9 Months)',
    sleep: 'တစ်နေ့ ၁၂–၁၄ နာရီ (နေ့ခင်း ၂ ကြိမ် တစ်ရေးအိပ် - မနက်ပိုင်း နှင့် နေ့လယ်ပိုင်း)',
    sleepEn: '12–14 hrs/day (2 consistent naps: morning and afternoon)',
    feed: 'မိခင်နို့အပြင် ဖြည့်စွက်စာ တစ်နေ့ ၂ ကြိမ် စတင်ကျွေးပါ (ဆန်ပြုတ်ပျော့ပျော့၊ ကြက်ဥအနှစ်၊ ရွှေဖရုံသီး၊ ငှက်ပျောသီး၊ အသား/ငါး ကြိတ်ချေ)။ ပျားရည်၊ ဆား၊ သကြား လုံးဝမထည့်ပါနှင့်။',
    feedEn: 'Start solids 2x/day alongside milk (soft rice porridge, egg yolk, pumpkin, mashed meat/fish). No honey, salt, or sugar.',
    play: 'မှီစရာမလိုဘဲ ထိုင်နိုင်အောင် လေ့ကျင့်ပေးပါ။ မျက်နှာဖုံးကွယ်တမ်း (Peek-a-boo) ကစားခြင်းနှင့် အတုံးလေးများ ကိုင်ဆော့စေခြင်း ပြုလုပ်ပါ။',
    playEn: 'Practice unsupported sitting, play Peek-a-boo, and offer safe blocks for hand-to-hand transfer.',
    safety: 'လေးဖက်ထောက်သွားနိုင်ပြီဖြစ်၍ ပလပ်ပေါက်အဖုံးများ တပ်ဆင်ပါ၊ ကြမ်းပြင်ပေါ်ရှိ အမှိုက်နှင့် အစေ့အဆန်များ ရှင်းလင်းထားပါ။',
    safetyEn: 'Cover electrical outlets and keep floors free of coins, batteries, and small choking items.',
    redFlag: 'အစားအစာအသစ် ကျွေးပြီး အနီစက်ထွက်ခြင်း၊ နှုတ်ခမ်းရောင်ခြင်း သို့မဟုတ် အဆက်မပြတ် အန်ခြင်း ဖြစ်ပါက ဆေးခန်းပြပါ။',
    redFlagEn: 'Watch for food allergy signs (hives, lip swelling, repeated vomiting) when introducing new foods.'
  },
  {
    minM: 9, maxM: 12,
    title: 'အသက် ၉ လ – ၁၂ လ (9–12 Months)',
    titleEn: 'Cruiser Stage (9–12 Months)',
    sleep: 'တစ်နေ့ ၁၂–၁၄ နာရီ (ညအိပ်ချိန် ၁၀–၁၁ နာရီ + နေ့ခင်း ၂ ကြိမ် တစ်ရေးအိပ်)',
    sleepEn: '12–14 hrs/day (10–11 hrs at night + 2 daytime naps)',
    feed: 'ဖြည့်စွက်စာ တစ်နေ့ ၃ ကြိမ် + သရေစာ ၁–၂ ကြိမ် ကျွေးပါ။ လက်ချောင်းလေးများဖြင့် ကိုယ်တိုင်ကိုင်စားနိုင်သော (Finger Foods) အသီးပျော့ပျော့လေးများ ပေးပါ။',
    feedEn: '3 solid meals + 1–2 healthy snacks/day. Introduce soft finger foods to build self-feeding skills.',
    play: 'ပရိဘောဂများကို ကိုင်၍ မတ်တပ်ရပ်ခြင်း၊ လက်ခုပ်တီးခြင်း၊ တာ့တာပြခြင်းနှင့် စာအုပ်အထူလေးများ လှန်ကြည့်ခြင်း ကစားပေးပါ။',
    playEn: 'Encourage cruising along furniture, clapping, waving bye-bye, and turning board book pages.',
    safety: 'စားပွဲထောင့်ချွန်များတွင် အကာတပ်ပါ၊ မီးဖိုချောင်နှင့် လှေကားထိပ်များတွင် အကာအရံတံခါး (Safety Gate) တပ်ဆင်ပါ။',
    safetyEn: 'Pad sharp table corners and install safety gates at stairs and kitchen entrances.',
    redFlag: 'နာမည်ခေါ်သော်လည်း လှည့်မကြည့်ခြင်း၊ ကိုယ်အလေးချိန် မတိုးဘဲ လျော့ကျလာခြင်း ရှိပါက ဆရာဝန်နှင့် တိုင်ပင်ပါ။',
    redFlagEn: 'Consult a pediatrician if baby does not respond to their name or shows poor weight gain.'
  },
  {
    minM: 12, maxM: 18,
    title: 'အသက် ၁ နှစ် – ၁ နှစ်ခွဲ (12–18 Months)',
    titleEn: 'Early Toddler (12–18 Months)',
    sleep: 'တစ်နေ့ ၁၁–၁၄ နာရီ (နေ့ခင်း တစ်ရေးအိပ်ချိန်ကို နေ့လယ်ပိုင်း ၁ ကြိမ်တည်းသို့ ပြောင်းလဲလာပါမည်)',
    sleepEn: '11–14 hrs/day (transitions to 1 afternoon nap of 1.5–2.5 hrs)',
    feed: 'မိသားစု ထမင်းဟင်း (အစပ်နှင့် ဆီလျှော့၍) စားသုံးနိုင်ပါပြီ။ နွားနို့စစ်စစ် (Whole Milk) နှင့် ရေကို ခွက်ဖြင့် စတင်တိုက်ကျွေးပါ။',
    feedEn: 'Family meals (low spice/salt) 3x/day + 2 snacks. Introduce whole cow’s milk and open-cup drinking.',
    play: 'လမ်းစလျှောက်ခြင်း၊ ဘောလုံးလှိမ့်ကစားခြင်း၊ အတုံး ၂–၃ တုံး ထပ်ဆင့်ခြင်းနှင့် ခန္ဓာကိုယ်အစိတ်အပိုင်းများ လက်ညှိုးထိုးပြခြင်း လေ့ကျင့်ပါ။',
    playEn: 'Practice walking, rolling a ball, stacking 2–3 blocks, and naming body parts.',
    safety: 'ရေပုံး၊ ရေကန်များအနီး ကလေးတစ်ယောက်တည်း မထားပါနှင့်။ ဆေးဝါးနှင့် အိမ်သုံးဓာတုပစ္စည်းများကို သော့ခတ်သိမ်းဆည်းပါ။',
    safetyEn: 'Never leave toddlers near water buckets/tubs unattended; lock away all medicines and cleaners.',
    redFlag: '၁၈ လပြည့်သည်အထိ လမ်းမလျှောက်နိုင်သေးခြင်း သို့မဟုတ် အဓိပ္ပာယ်ရှိသော စကားလုံး ၃–၅ လုံးမျှ မပြောနိုင်သေးပါက စစ်ဆေးပါ။',
    redFlagEn: 'Evaluate if not walking independently by 18 months or using fewer than 3–5 meaningful words.'
  },
  {
    minM: 18, maxM: 24,
    title: 'အသက် ၁ နှစ်ခွဲ – ၂ နှစ် (18–24 Months)',
    titleEn: 'Active Toddler (18–24 Months)',
    sleep: 'တစ်နေ့ ၁၁–၁၄ နာရီ (ညအိပ်ရာဝင်ချိန် ပုံမှန်သတ်မှတ်ပြီး ပုံပြင်ဖတ်ပြ၍ သိပ်ပါ)',
    sleepEn: '11–14 hrs/day (consistent bedtime routine with storybooks)',
    feed: 'အသား၊ ငါး၊ ဥ၊ ပဲ၊ အသီးအရွက် မျှတအောင် ကျွေးပါ။ အချိုရည်နှင့် အသင့်စား မုန့်ထုပ်များ လျှော့ကျွေးပါ။',
    feedEn: 'Balanced diet of protein, veggies, fruits, and grains. Avoid sugary drinks and ultra-processed snacks.',
    play: 'ပြေးလွှားခြင်း၊ ဘောလုံးကန်ခြင်း၊ စာရွက်ပေါ်တွင် ခဲတံဖြင့် ခြစ်ဆွဲခြင်းနှင့် စကားလုံး ၂ လုံးတွဲ (ဥပမာ - "မေမေ ရေ") ပြောတတ်အောင် သင်ပေးပါ။',
    playEn: 'Encourage running, kicking a ball, scribbling with crayons, and combining 2-word phrases.',
    safety: 'ဖုန်း/တီဗီ (Screen Time) ကို တတ်နိုင်သမျှ ရှောင်ကြဉ်ပါ (၂ နှစ်အောက် ကလေးများအတွက် Screen Time မသင့်တော်ပါ)။',
    safetyEn: 'Avoid screen time under age 2; prioritize interactive play and outdoor movement.',
    redFlag: 'အခြားသူများနှင့် မဆက်ဆံဘဲ တစ်ယောက်တည်း နေလွန်းခြင်း၊ စကားလုံး ၂ လုံးတွဲ မပြောနိုင်သေးခြင်း ရှိပါက ဆရာဝန်ပြပါ။',
    redFlagEn: 'Seek developmental check if not using 2-word phrases by age 2 or showing minimal social interaction.'
  },
  {
    minM: 24, maxM: 60,
    title: 'အသက် ၂ နှစ် – ၅ နှစ် (2–5 Years Preschool)',
    titleEn: 'Preschooler (2–5 Years)',
    sleep: 'တစ်နေ့ ၁၀–၁၃ နာရီ (ညဘက် ၁၀–၁၁ နာရီခန့် ကောင်းစွာ အိပ်စက်ရန် လိုအပ်ပါသည်)',
    sleepEn: '10–13 hrs/day (including 10–11 hrs of uninterrupted night sleep)',
    feed: 'မိသားစုနှင့်အတူ ထမင်းဝိုင်းတွင် ကိုယ်တိုင်ဇွန်းဖြင့် စားသုံးစေပါ။ နေ့စဉ် အသီးအရွက်နှင့် ရေလုံလောက်စွာ တိုက်ကျွေးပါ။',
    feedEn: 'Encourage independent eating with a spoon at family mealtimes with plenty of water and veggies.',
    play: 'အရောင်နှင့် ပုံသဏ္ဌာန် ခွဲခြားခြင်း၊ ပုံပြင်ပြန်ပြောခိုင်းခြင်း၊ အခြားကလေးများနှင့် အတူတကွ မျှဝေကစားခြင်း (Cooperative Play) လေ့ကျင့်ပါ။',
    playEn: 'Practice sorting colors/shapes, storytelling, tricycles, and cooperative play with peers.',
    safety: 'မနက်/ည ဖလိုရိုက်ပါသော ကလေးသွားတိုက်ဆေး (ပဲစေ့ခန့်) ဖြင့် သွားတိုက်ပေးပါ။ လမ်းဖြတ်ကူးရာတွင် လက်ကိုမြဲမြဲဆွဲထားပါ။',
    safetyEn: 'Brush teeth twice daily with a pea-sized amount of fluoride toothpaste; hold hands near traffic.',
    redFlag: 'စကားပြောရာတွင် မပီသလွန်းခြင်း၊ အမြင်အာရုံ သို့မဟုတ် အကြားအာရုံ အားနည်းသည့် လက္ခဏာများ ရှိပါက စစ်ဆေးပါ။',
    redFlagEn: 'Have speech, vision, or hearing evaluated if speech is unclear to family or child squints/struggles to hear.'
  }
];

// Primary Baby Teeth (20 deciduous teeth)
const UPPER_TEETH = [
  { id: 'ut_r5', label: 'အံ၂' }, { id: 'ut_r4', label: 'အံ၁' }, { id: 'ut_r3', label: 'စွယ်' }, { id: 'ut_r2', label: 'ဘေး' }, { id: 'ut_r1', label: 'ရှေ့' },
  { id: 'ut_l1', label: 'ရှေ့' }, { id: 'ut_l2', label: 'ဘေး' }, { id: 'ut_l3', label: 'စွယ်' }, { id: 'ut_l4', label: 'အံ၁' }, { id: 'ut_l5', label: 'အံ၂' }
];
const LOWER_TEETH = [
  { id: 'lt_r5', label: 'အံ၂' }, { id: 'lt_r4', label: 'အံ၁' }, { id: 'lt_r3', label: 'စွယ်' }, { id: 'lt_r2', label: 'ဘေး' }, { id: 'lt_r1', label: 'ရှေ့' },
  { id: 'lt_l1', label: 'ရှေ့' }, { id: 'lt_l2', label: 'ဘေး' }, { id: 'lt_l3', label: 'စွယ်' }, { id: 'lt_l4', label: 'အံ၁' }, { id: 'lt_l5', label: 'အံ၂' }
];

// WHO 2006 Child Growth Standards (median)
const WHO_WEIGHT_BOY = { 0:3.3,1:4.5,2:5.6,3:6.4,4:7.0,5:7.5,6:7.9,7:8.3,8:8.6,9:8.9,10:9.2,11:9.4,12:9.6,15:10.3,18:10.9,21:11.5,24:12.2 };
const WHO_WEIGHT_GIRL = { 0:3.2,1:4.2,2:5.1,3:5.8,4:6.4,5:6.9,6:7.3,7:7.6,8:7.9,9:8.2,10:8.5,11:8.7,12:8.9,15:9.6,18:10.2,21:10.9,24:11.5 };
const WHO_LENGTH_BOY = { 0:49.9,2:58.4,4:63.9,6:67.6,9:72.0,12:75.7,18:82.3,24:87.8 };
const WHO_LENGTH_GIRL = { 0:49.1,2:57.1,4:62.1,6:65.7,9:70.1,12:74.0,18:80.7,24:86.4 };
const WHO_HEAD_BOY = { 0:34.5,2:39.1,4:41.6,6:43.3,9:45.0,12:46.1,18:47.4,24:48.3 };
const WHO_HEAD_GIRL = { 0:33.9,2:38.3,4:40.7,6:42.2,9:43.8,12:44.9,18:46.2,24:47.2 };

// ===== Permanent Store & Settings (v19.2: IndexedDB is the primary storage) =====
function defaultStore() {
  return {
    activeChildId: null,
    children: [],
    emergencyContacts: [],
    momCareLogs: [],
    momWaterByDate: {},
    lastBackupAt: null,
    settings: { dark: false, weightUnit: 'kg', lengthUnit: 'cm', pinCode: null }
  };
}
let store = defaultStore();

function normalizeStore() {
  if (!store || typeof store !== 'object') store = defaultStore();
  if (!Array.isArray(store.children)) store.children = [];
  if (!store.settings) store.settings = { dark: false, weightUnit: 'kg', lengthUnit: 'cm', pinCode: null };
  if (!store.emergencyContacts) store.emergencyContacts = [];
  if (!store.momCareLogs) store.momCareLogs = [];
  if (!store.momWaterByDate) store.momWaterByDate = {};
}

// ---- IndexedDB key/value layer (no 5 MB limit, so photos are safe) ----
const IDB_NAME = 'babycare_db';
const IDB_STORE = 'kv';
const LEGACY_LS_KEY = 'babycare_mm_store';
let idbOk = true;
let _idbPromise = null;

function idbOpen() {
  if (_idbPromise) return _idbPromise;
  _idbPromise = new Promise((resolve, reject) => {
    if (!window.indexedDB) { reject(new Error('no indexedDB')); return; }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => { req.result.createObjectStore(IDB_STORE); };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error('idb blocked'));
  });
  return _idbPromise;
}
async function idbGet(key) {
  const db = await idbOpen();
  return new Promise((resolve, reject) => {
    const r = db.transaction(IDB_STORE, 'readonly').objectStore(IDB_STORE).get(key);
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}
async function idbSet(key, val) {
  const db = await idbOpen();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(val, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error('tx aborted'));
  });
}
async function idbDel(key) {
  const db = await idbOpen();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
async function idbKeys() {
  const db = await idbOpen();
  return new Promise((resolve, reject) => {
    const r = db.transaction(IDB_STORE, 'readonly').objectStore(IDB_STORE).getAllKeys();
    r.onsuccess = () => resolve(r.result || []);
    r.onerror = () => reject(r.error);
  });
}

// v19.0/19.1 used a second, separate IndexedDB as a "mirror". It is only READ here (once) for migration.
function readLegacyMirror() {
  return new Promise((resolve) => {
    if (!window.indexedDB) return resolve(null);
    let req;
    try { req = indexedDB.open('YinthwayDB_v18', 1); } catch (e) { return resolve(null); }
    req.onupgradeneeded = () => { try { req.transaction.abort(); } catch (e) {} };
    req.onerror = () => resolve(null);
    req.onsuccess = () => {
      try {
        const db = req.result;
        if (!db.objectStoreNames.contains('kv_store')) { db.close(); return resolve(null); }
        const g = db.transaction('kv_store', 'readonly').objectStore('kv_store').get('main_store');
        g.onsuccess = () => { db.close(); resolve(g.result || null); };
        g.onerror = () => { db.close(); resolve(null); };
      } catch (e) { resolve(null); }
    };
  });
}

// Loads the store from IndexedDB. First run on the new storage: migrate from the old
// localStorage copy and/or the old mirror DB (whichever holds more data), verify, then clean up.
async function loadStore() {
  try {
    const raw = await idbGet('store');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.children)) { store = parsed; normalizeStore(); return; }
    }
  } catch (e) { idbOk = false; }

  let ls = null;
  try { const raw = localStorage.getItem(LEGACY_LS_KEY); if (raw) ls = JSON.parse(raw); } catch (e) {}
  let mirror = null;
  try { mirror = await readLegacyMirror(); } catch (e) {}
  const cands = [ls, mirror].filter(c => c && typeof c === 'object' && Array.isArray(c.children));
  if (cands.length) {
    cands.sort((a, b) => JSON.stringify(b).length - JSON.stringify(a).length);
    store = cands[0];
    normalizeStore();
    if (idbOk) {
      try {
        await idbSet('store', JSON.stringify(store));
        const chk = JSON.parse(await idbGet('store'));
        if (chk && Array.isArray(chk.children) && chk.children.length === store.children.length) {
          try { localStorage.removeItem(LEGACY_LS_KEY); } catch (e) {} // only after the copy is verified
        }
      } catch (e) { idbOk = false; }
    }
    return;
  }
  normalizeStore();
}

let _saveTimer = null;
function saveStore() {
  if (!idbOk) { saveStoreToLocalStorage(); return; }
  clearTimeout(_saveTimer);
  _saveTimer = setTimeout(flushStore, 120);
}
async function flushStore() {
  clearTimeout(_saveTimer);
  _saveTimer = null;
  if (!idbOk) { saveStoreToLocalStorage(); return; }
  try {
    await idbSet('store', JSON.stringify(store));
  } catch (e) {
    idbOk = false;
    saveStoreToLocalStorage();
  }
}
function saveStoreToLocalStorage() {
  try {
    localStorage.setItem(LEGACY_LS_KEY, JSON.stringify(store));
  } catch (e) {
    alert('ဖုန်း Storage ပြည့်နေပါသည်။ Backup ထုတ်ပြီး ပုံအရွယ်အစား လျှော့ပါ။');
  }
}
// Make sure a pending write is not lost when the app goes to background / closes.
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && _saveTimer) flushStore(); });
window.addEventListener('pagehide', () => { if (_saveTimer) flushStore(); });

// v19.1 fix: these state variables were referenced but their declarations were missing
let activeLibraryTab = 'recipes';
let calendarCursorDate = new Date();
let selectedCalendarDayStr = getLocalDateStr();
let tempPhotoBase64 = null;
let milestoneCardImg = null;
let activeGrowthMetric = 'weight';
let activeDailyChartMetric = 'sleep';
let toastTimeoutId = null;

// PIN Lock State
let pinEntryBuffer = '';
let pinSetupMode = false;


let sleepTimer = { startTime: null, elapsedSec: 0, intervalId: null };


function showToast(msg) {
  if (navigator.vibrate) {
    try { navigator.vibrate(35); } catch (e) {}
  }
  const el = document.getElementById('toastBanner');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    el.classList.remove('show');
  }, 2400);
}

function getLocalDateStr(dateObj = new Date()) {
  const offset = dateObj.getTimezoneOffset() * 60000;
  return new Date(dateObj.getTime() - offset).toISOString().split('T')[0];
}

function getLocalDateTimeStr(dateObj = new Date()) {
  const offset = dateObj.getTimezoneOffset() * 60000;
  return new Date(dateObj.getTime() - offset).toISOString().slice(0, 16);
}

// ===== 4-Digit PIN Lock Logic (SHA-256 Cryptographic Hash) =====
function checkPinOnStartup() {
  if (store.settings.pinHash || (store.settings.pinCode && store.settings.pinCode.length === 4)) {
    pinSetupMode = false;
    pinEntryBuffer = '';
    document.getElementById('pinPromptText').textContent = 'ဂဏန်း ၄ လုံး PIN နံပါတ် ရိုက်ထည့်ပါ';
    document.getElementById('pinErrorMsg').textContent = '';
    updatePinDotsUI();
    document.getElementById('pinLockOverlay').style.display = 'flex';
  }
}

function configurePinLock() {
  closeSettings();
  if (store.settings.pinHash || store.settings.pinCode) {
    if (confirm('PIN Lock ကို ပိတ်ရန် သေချာပါသလား?')) {
      store.settings.pinCode = null;
      store.settings.pinHash = null;
      saveStore();
      applySettingsUI();
      applyV10DisplaySettings();
      showToast('🔓 PIN Lock ပိတ်လိုက်ပါပြီ');
    }
    return;
  }
  pinSetupMode = true;
  pinEntryBuffer = '';
  document.getElementById('pinPromptText').textContent = 'PIN Lock အသစ် (ဂဏန်း ၄ လုံး) သတ်မှတ်ပါ';
  document.getElementById('pinErrorMsg').textContent = '';
  updatePinDotsUI();
  document.getElementById('pinLockOverlay').style.display = 'flex';
}

function pressPinKey(digit) {
  if (pinEntryBuffer.length >= 4) return;
  pinEntryBuffer += digit;
  updatePinDotsUI();

  if (pinEntryBuffer.length === 4) {
    setTimeout(async () => {
      const enteredHash = await hashPinSHA256(pinEntryBuffer);
      if (pinSetupMode) {
        store.settings.pinHash = enteredHash;
        store.settings.pinCode = null;
        saveStore();
        applySettingsUI();
        applyV10DisplaySettings();
        document.getElementById('pinLockOverlay').style.display = 'none';
        showToast('🔒 SHA-256 Encrypted PIN Lock ဖွင့်ပြီးပါပြီ');
      } else {
        const legacyMatch = store.settings.pinCode && pinEntryBuffer === store.settings.pinCode;
        const hashMatch = store.settings.pinHash && enteredHash === store.settings.pinHash;
        if (hashMatch || legacyMatch) {
          if (legacyMatch) {
            store.settings.pinHash = enteredHash;
            store.settings.pinCode = null;
            saveStore();
          }
          document.getElementById('pinLockOverlay').style.display = 'none';
        } else {
          document.getElementById('pinErrorMsg').textContent = '❌ PIN နံပါတ် မှားယွင်းနေပါသည်';
          pinEntryBuffer = '';
          updatePinDotsUI();
        }
      }
    }, 120);
  }
}

function clearPinInput() {
  pinEntryBuffer = '';
  document.getElementById('pinErrorMsg').textContent = '';
  updatePinDotsUI();
}

function backspacePinInput() {
  pinEntryBuffer = pinEntryBuffer.slice(0, -1);
  updatePinDotsUI();
}

function updatePinDotsUI() {
  const spans = document.querySelectorAll('#pinDotsDisplay span');
  spans.forEach((sp, idx) => {
    sp.classList.toggle('filled', idx < pinEntryBuffer.length);
  });
}

function applySettingsUI() {
  const s = store.settings;
  document.body.classList.toggle('dark', !!s.dark);
  const darkToggle = document.getElementById('darkToggle');
  if (darkToggle) darkToggle.checked = !!s.dark;

  const pinBtn = document.getElementById('pinSettingBtn');
  if (pinBtn) {
    pinBtn.textContent = s.pinCode ? 'ဖွင့်ထားသည် (ပိတ်ရန်)' : 'ဖွင့်မည်';
    pinBtn.style.background = s.pinCode ? 'var(--success)' : 'var(--primary)';
  }

  document.getElementById('unitKg')?.classList.toggle('active', s.weightUnit === 'kg');
  document.getElementById('unitLb')?.classList.toggle('active', s.weightUnit === 'lb');
  document.getElementById('unitCm')?.classList.toggle('active', s.lengthUnit === 'cm');
  document.getElementById('unitIn')?.classList.toggle('active', s.lengthUnit === 'in');

  const elW = document.getElementById('lblWeight');
  const elH = document.getElementById('lblHeight');
  const elHd = document.getElementById('lblHead');
  if (elW) elW.textContent = s.weightUnit === 'lb' ? 'ကိုယ်အလေးချိန် (lb)' : 'ကိုယ်အလေးချိန် (kg)';
  if (elH) elH.textContent = s.lengthUnit === 'in' ? 'အရပ်အမြင့် (in)' : 'အရပ်အမြင့် (cm)';
  if (elHd) elHd.textContent = s.lengthUnit === 'in' ? 'ဦးခေါင်းလုံးပတ် (in)' : 'ဦးခေါင်းလုံးပတ် (cm)';

  const backupTxt = document.getElementById('lastBackupStatusText');
  if (backupTxt) {
    backupTxt.textContent = store.lastBackupAt
      ? `နောက်ဆုံး Backup သိမ်းခဲ့သည့်ရက်: ${store.lastBackupAt}`
      : 'Backup မသိမ်းရသေးပါ (မှတ်တမ်းများ အမြဲတမ်း သိမ်းဆည်းထားပါသည်)';
  }
}

function toDisplayWeight(kg) {
  if (kg == null) return '';
  return store.settings.weightUnit === 'lb' ? +(kg * 2.20462).toFixed(2) : +kg.toFixed(2);
}
function fromInputWeight(val) {
  if (!val && val !== 0) return null;
  const n = parseFloat(val);
  if (isNaN(n)) return null;
  return store.settings.weightUnit === 'lb' ? +(n / 2.20462).toFixed(3) : n;
}
function toDisplayLength(cm) {
  if (cm == null) return '';
  return store.settings.lengthUnit === 'in' ? +(cm / 2.54).toFixed(1) : +cm.toFixed(1);
}
function fromInputLength(val) {
  if (!val && val !== 0) return null;
  const n = parseFloat(val);
  if (isNaN(n)) return null;
  return store.settings.lengthUnit === 'in' ? +(n * 2.54).toFixed(2) : n;
}
function formatWeight(kg) {
  if (kg == null) return '-';
  return store.settings.weightUnit === 'lb' ? `${toDisplayWeight(kg)} lb` : `${(+kg).toFixed(2)} kg`;
}
function formatLength(cm) {
  if (cm == null) return '-';
  return store.settings.lengthUnit === 'in' ? `${toDisplayLength(cm)} in` : `${(+cm).toFixed(1)} cm`;
}


// ===== Native Android Capacitor Bridge (Notifications, Back Button, StatusBar) =====
function initCapacitorNative() {
  const Cap = window.Capacitor;
  if (!Cap || !Cap.Plugins) return;

  // 1. Android Hardware Back Button Handler
  if (Cap.Plugins.App) {
    Cap.Plugins.App.addListener('backButton', () => {
      const openModal = document.querySelector('.modal.open');
      if (openModal) {
        openModal.classList.remove('open');
      } else {
        Cap.Plugins.App.exitApp();
      }
    });
  }

  // 2. Status Bar Color Sync
  if (Cap.Plugins.StatusBar) {
    try {
      Cap.Plugins.StatusBar.setBackgroundColor({ color: '#0284c7' });
    } catch (e) {}
  }
}


// ===== Custom Notification Sound Engine (v19.0.0) =====
const NOTIFICATION_TONE_PRESETS = {
  lullaby: {
    labelMy: 'ချော့သိပ်သံစဉ် (Gentle Lullaby)',
    labelEn: 'Gentle Lullaby',
    wavFile: 'sounds/tone_lullaby.wav',
    androidRaw: 'tone_lullaby',
    channelId: 'babycare_tone_lullaby',
    notes: [[523.25, 0.24], [659.25, 0.24], [783.99, 0.32], [1046.5, 0.42]]
  },
  chime: {
    labelMy: 'ကြည်လင်ခေါင်းလောင်းသံ (Soft Chime)',
    labelEn: 'Soft Chime',
    wavFile: 'sounds/tone_chime.wav',
    androidRaw: 'tone_chime',
    channelId: 'babycare_tone_chime',
    notes: [[659.25, 0.18], [880.0, 0.22], [1174.66, 0.34]]
  },
  bell: {
    labelMy: 'နှိုးစက်ခေါင်းလောင်းသံ (Clear Bell)',
    labelEn: 'Clear Bell',
    wavFile: 'sounds/tone_bell.wav',
    androidRaw: 'tone_bell',
    channelId: 'babycare_tone_bell',
    notes: [[783.99, 0.15], [783.99, 0.15], [1046.5, 0.38]]
  },
  marimba: {
    labelMy: 'မာရင်ဘာ ဂီတသံ (Sweet Marimba)',
    labelEn: 'Sweet Marimba',
    wavFile: 'sounds/tone_marimba.wav',
    androidRaw: 'tone_marimba',
    channelId: 'babycare_tone_marimba',
    notes: [[440.0, 0.16], [554.37, 0.16], [659.25, 0.16], [880.0, 0.3]]
  },
  custom: {
    labelMy: 'ကိုယ်ပိုင် အသံဖိုင် (Custom Audio)',
    labelEn: 'Custom Audio File',
    wavFile: null,
    androidRaw: 'tone_chime',
    channelId: 'babycare_tone_chime',
    notes: [[587.33, 0.2], [880.0, 0.3]]
  },
  silent: {
    labelMy: 'အသံပိတ် / တုန်ခါမှုသာ (Silent)',
    labelEn: 'Silent / Vibrate Only',
    wavFile: null,
    androidRaw: null,
    channelId: 'babycare_tone_silent',
    notes: []
  }
};

function getSelectedNotificationTone() {
  return store.settings?.notifTone || 'lullaby';
}

function syncNotificationToneUI() {
  const tone = getSelectedNotificationTone();
  const customName = store.settings?.customToneName || '';
  ['alarmToneSelect', 'settingsToneSelect'].forEach(id => {
    const el = document.getElementById(id);
    if (el && el.value !== tone) el.value = tone;
  });
  const showCustom = tone === 'custom';
  const r1 = document.getElementById('customTonePickerRow');
  const r2 = document.getElementById('settingsCustomToneRow');
  if (r1) r1.style.display = showCustom ? 'flex' : 'none';
  if (r2) r2.style.display = showCustom ? 'flex' : 'none';
  const n1 = document.getElementById('customToneFileName');
  const n2 = document.getElementById('settingsCustomToneName');
  if (n1) n1.textContent = customName ? `🎵 ${customName}` : '';
  if (n2) n2.textContent = customName ? `🎵 ${customName}` : '';
}

async function ensureAndroidNotificationChannels() {
  const Cap = window.Capacitor;
  if (!Cap?.Plugins?.LocalNotifications?.createChannel) return;
  const channels = [
    { id: 'babycare_tone_lullaby', name: 'Gentle Lullaby Alerts', sound: 'tone_lullaby', importance: 4, vibration: true },
    { id: 'babycare_tone_chime', name: 'Soft Chime Alerts', sound: 'tone_chime', importance: 4, vibration: true },
    { id: 'babycare_tone_bell', name: 'Clear Bell Alerts', sound: 'tone_bell', importance: 5, vibration: true },
    { id: 'babycare_tone_marimba', name: 'Sweet Marimba Alerts', sound: 'tone_marimba', importance: 4, vibration: true },
    { id: 'babycare_tone_silent', name: 'Silent / Vibrate Alerts', importance: 3, vibration: true }
  ];
  for (const ch of channels) {
    try { await Cap.Plugins.LocalNotifications.createChannel(ch); } catch (e) {}
  }
}

function setNotificationSoundPref(toneKey) {
  if (!store.settings) store.settings = {};
  store.settings.notifTone = toneKey;
  saveStore();
  syncNotificationToneUI();
  ensureAndroidNotificationChannels();
  initV18Suite(); // v19.1: loads vaccines.json, IDB fallback, vaccine notifications, widget deep link (was never called)
  runAutoBackupIfDue();
  previewNotificationSound(toneKey);
  const isEn = store.settings?.lang === 'en';
  const preset = NOTIFICATION_TONE_PRESETS[toneKey] || NOTIFICATION_TONE_PRESETS.lullaby;
  showToast(isEn
    ? `🔔 Notification sound: ${preset.labelEn}`
    : `🔔 သတိပေးချက်အသံ: ${preset.labelMy}`);
}

function handleCustomNotificationAudioUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  if (file.size > 2.5 * 1024 * 1024) {
    alert('အသံဖိုင်အရွယ်အစား 2.5MB ထက် မကြီးရပါ (တိုတောင်းသော Notification အသံဖိုင် ရွေးပါ)။');
    event.target.value = '';
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    if (!store.settings) store.settings = {};
    store.settings.notifTone = 'custom';
    store.settings.customToneDataUrl = e.target.result;
    store.settings.customToneName = file.name;
    saveStore();
    syncNotificationToneUI();
    previewNotificationSound('custom');
    showToast(`🎵 ကိုယ်ပိုင်အသံဖိုင် (${file.name}) သိမ်းဆည်းပြီးပါပြီ`);
  };
  reader.readAsDataURL(file);
  event.target.value = '';
}

function playSynthNotificationFallback(notes) {
  if (!notes || !notes.length) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    let startAt = ctx.currentTime + 0.02;
    notes.forEach(([freq, dur]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startAt);
      gain.gain.setValueAtTime(0.001, startAt);
      gain.gain.exponentialRampToValueAtTime(0.32, startAt + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, startAt + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startAt);
      osc.stop(startAt + dur + 0.02);
      startAt += dur + 0.05;
    });
    setTimeout(() => { try { ctx.close(); } catch (e) {} }, Math.ceil((startAt - ctx.currentTime + 0.3) * 1000));
  } catch (e) {}
}

function previewNotificationSound(overrideTone = null) {
  const tone = overrideTone || getSelectedNotificationTone();
  if (tone === 'silent') {
    if (navigator.vibrate) navigator.vibrate([180, 90, 180]);
    return;
  }
  if (tone === 'custom' && store.settings?.customToneDataUrl) {
    try {
      const audio = new Audio(store.settings.customToneDataUrl);
      audio.volume = 0.85;
      audio.play().catch(() => playSynthNotificationFallback(NOTIFICATION_TONE_PRESETS.custom.notes));
      return;
    } catch (e) {}
  }
  const preset = NOTIFICATION_TONE_PRESETS[tone] || NOTIFICATION_TONE_PRESETS.lullaby;
  if (preset.wavFile) {
    try {
      const audio = new Audio(preset.wavFile);
      audio.volume = 0.85;
      audio.play().catch(() => playSynthNotificationFallback(preset.notes));
      return;
    } catch (e) {}
  }
  playSynthNotificationFallback(preset.notes);
}

async function requestNativeNotificationPerm() {
  previewNotificationSound();
  const tone = getSelectedNotificationTone();
  const preset = NOTIFICATION_TONE_PRESETS[tone] || NOTIFICATION_TONE_PRESETS.lullaby;
  const Cap = window.Capacitor;
  if (Cap && Cap.Plugins && Cap.Plugins.LocalNotifications) {
    try {
      const res = await Cap.Plugins.LocalNotifications.requestPermissions();
      if (res.display === 'granted') {
        await ensureAndroidNotificationChannels();
        const notifObj = {
          id: 1001,
          title: '👶 ရင်သွေးမှတ်တမ်း သတိပေးချက်',
          body: `ရွေးချယ်ထားသော အသံ (${preset.labelMy}) ဖြင့် စမ်းသပ်နေပါသည်။`,
          channelId: preset.channelId,
          schedule: { at: new Date(Date.now() + 1500) }
        };
        if (preset.androidRaw) notifObj.sound = preset.androidRaw;
        await Cap.Plugins.LocalNotifications.schedule({ notifications: [notifObj] });
        showToast('🔔 Android အသံမြည် သတိပေးချက် စမ်းသပ်ပြီးပါပြီ');
        return;
      }
    } catch (e) {}
  }
  if ('Notification' in window) {
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      new Notification('👶 ရင်သွေးမှတ်တမ်း', {
        body: `သတိပေးချက် စနစ် အလုပ်လုပ်နေပါပြီ! (${preset.labelMy})`,
        icon: 'icons/icon-192.png',
        silent: tone === 'silent'
      });
      showToast('🔔 သတိပေးချက် စနစ် ဖွင့်ပြီးပါပြီ');
    } else {
      alert('ဖုန်း Settings ထဲတွင် Notification ခွင့်ပြုချက် ဖွင့်ပေးပါ။');
    }
  }
}

async function scheduleNativeReminder(idNum, title, body, triggerDate) {
  if (!triggerDate || triggerDate <= new Date()) return;
  const tone = getSelectedNotificationTone();
  const preset = NOTIFICATION_TONE_PRESETS[tone] || NOTIFICATION_TONE_PRESETS.lullaby;
  const Cap = window.Capacitor;
  if (Cap && Cap.Plugins && Cap.Plugins.LocalNotifications) {
    try {
      await ensureAndroidNotificationChannels();
      const notifObj = {
        id: idNum,
        title,
        body,
        channelId: preset.channelId,
        schedule: { at: triggerDate }
      };
      if (preset.androidRaw) notifObj.sound = preset.androidRaw;
      await Cap.Plugins.LocalNotifications.schedule({ notifications: [notifObj] });
    } catch (e) {}
  }
}

// ===== Init =====
function init() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().catch(() => {});
  }
  initCapacitorNative();
  checkPinOnStartup();
  applySettingsUI();
  applyV10DisplaySettings();
  syncNotificationToneUI();
  ensureAndroidNotificationChannels();

  const today = getLocalDateStr();
  const nowLocal = getLocalDateTimeStr();
  ['gDate', 'mDate', 'fDate', 'jDate', 'docDate', 'expDate'].forEach(id => {
    if (document.getElementById(id)) document.getElementById(id).value = today;
  });
  if (document.getElementById('dTime')) document.getElementById('dTime').value = nowLocal;
  if (document.getElementById('hTime')) document.getElementById('hTime').value = nowLocal;
  if (document.getElementById('todayDateBadge')) document.getElementById('todayDateBadge').textContent = today;

  const savedSleepStart = localStorage.getItem('babycare_active_sleep_start');
  if (savedSleepStart) {
    sleepTimer.startTime = parseInt(savedSleepStart, 10);
    startSleepIntervalUI();
  }

  setInterval(() => {
    renderSmartFeedWakeAndTrends(getActiveChild());
  renderPredictors();
    renderMedCooldown();
  }, 60000);

  if (store.children.length === 0) {
    renderNoChildWelcomeState();
    if (typeof renderSafetyChecklist === 'function') renderSafetyChecklist();
    if (typeof renderRecipeStoryLibrary === 'function') renderRecipeStoryLibrary();
    if (typeof renderCareGuideTopic === 'function') renderCareGuideTopic();
    if (typeof renderDiaperSizePredictor === 'function') renderDiaperSizePredictor();
    if (typeof renderVaccineCountdown === 'function') renderVaccineCountdown();
    if (typeof renderInteractiveTeethingChart === 'function') renderInteractiveTeethingChart();
    if (typeof renderEarlyScreening === 'function') renderEarlyScreening();
    if (typeof renderEPDSQuestions === 'function') renderEPDSQuestions();
    if (typeof renderParentingMyths === 'function') renderParentingMyths();
    if (typeof renderMomCare === 'function') renderMomCare();
    if (typeof renderEmergencyContacts === 'function') renderEmergencyContacts();
    if (typeof renderDoctorDirectory === 'function') renderDoctorDirectory();
    if (typeof renderMedicalVault === 'function') renderMedicalVault();
  } else {
    if (!store.activeChildId) store.activeChildId = store.children[0].id;
    renderAll();
    checkVaccineReminders();
  }
  registerRepeatingAlarmActionListeners();
  onDailyTypeChange();
  drawMilestoneCardCanvas();
}

function getActiveChild() {
  return store.children.find(c => c.id === store.activeChildId);
}

function calculateAgeText(dobStr) {
  const dob = new Date(dobStr);
  const now = new Date();
  let months = (now.getFullYear() - dob.getFullYear()) * 12 + (now.getMonth() - dob.getMonth());
  let days = now.getDate() - dob.getDate();
  if (days < 0) { months--; days += 30; }
  if (months < 0) return 'မမွေးဖွားသေးပါ';
  const years = Math.floor(months / 12);
  const remMonths = months % 12;
  if (years > 0) return `${years} နှစ် ${remMonths} လ (${days} ရက်)`;
  if (remMonths === 0) return `မွေးကင်းစ (${days} ရက်သား)`;
  return `${remMonths} လ နှင့် ${days} ရက်`;
}

function getAgeInMonths(dobStr, targetDateStr = null) {
  const dob = new Date(dobStr);
  const target = targetDateStr ? new Date(targetDateStr) : new Date();
  const diffDays = (target - dob) / (1000 * 60 * 60 * 24);
  return Math.max(0, +(diffDays / 30.4375).toFixed(1));
}

function getAgeInWeeks(dobStr) {
  const dob = new Date(dobStr);
  const diffDays = (new Date() - dob) / (1000 * 60 * 60 * 24);
  return Math.max(0, Math.floor(diffDays / 7));
}

function addMonthsToDate(dobStr, months) {
  const d = new Date(dobStr);
  d.setMonth(d.getMonth() + months);
  return d.toISOString().split('T')[0];
}

// ===== Child Photo Upload =====
function handleChildPhoto(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const size = 200;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      const minSide = Math.min(img.width, img.height);
      const sx = (img.width - minSide) / 2;
      const sy = (img.height - minSide) / 2;
      ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
      tempPhotoBase64 = canvas.toDataURL('image/jpeg', 0.8);
      updatePhotoPreviewUI(tempPhotoBase64);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  event.target.value = '';
}

function updatePhotoPreviewUI(photoData) {
  const preview = document.getElementById('cPhotoPreview');
  const placeholder = document.getElementById('cPhotoPlaceholder');
  const removeBtn = document.getElementById('btnRemovePhoto');
  if (photoData) {
    preview.src = photoData;
    preview.style.display = 'block';
    placeholder.style.display = 'none';
    removeBtn.style.display = 'inline-block';
  } else {
    preview.src = '';
    preview.style.display = 'none';
    placeholder.style.display = 'flex';
    removeBtn.style.display = 'none';
  }
}

function removeChildPhoto() {
  tempPhotoBase64 = null;
  updatePhotoPreviewUI(null);
}

// ===== Child Management =====
function openChildModal(isFirst = false) {
  document.getElementById('editChildId').value = '';
  document.getElementById('modalTitle').innerText = isFirst ? '👶 ပထမဆုံး ကလေးအချက်အလက် ထည့်သွင်းပါ' : '👶 ကလေးအသစ် ထည့်သွင်းရန်';
  document.getElementById('cName').value = '';
  document.getElementById('cDob').value = getLocalDateStr();
  document.getElementById('cGender').value = 'boy';
  document.getElementById('cBlood').value = 'မသိရသေး';
  document.getElementById('cBirthWeight').value = '';
  document.getElementById('cAllergy').value = '';
  document.getElementById('deleteChildBtn').style.display = 'none';
  tempPhotoBase64 = null;
  updatePhotoPreviewUI(null);
  document.getElementById('childModal').classList.add('open');
}

function editCurrentChild() {
  const child = getActiveChild();
  if (!child) {
    renderNoChildWelcomeState();
    return;
  }
  document.getElementById('editChildId').value = child.id;
  document.getElementById('modalTitle').innerText = '✏️ ကလေးအချက်အလက် ပြင်ဆင်ရန်';
  document.getElementById('cName').value = child.name;
  document.getElementById('cDob').value = child.dob;
  document.getElementById('cGender').value = child.gender;
  document.getElementById('cBlood').value = child.blood;
  document.getElementById('cBirthWeight').value = child.birthWeight || '';
  document.getElementById('cAllergy').value = child.allergy || '';
  document.getElementById('deleteChildBtn').style.display = store.children.length > 1 ? 'block' : 'none';
  tempPhotoBase64 = child.photo || null;
  updatePhotoPreviewUI(tempPhotoBase64);
  document.getElementById('childModal').classList.add('open');
}

function closeChildModal() {
  document.getElementById('childModal').classList.remove('open');
  if (store.children.length === 0) {
    renderNoChildWelcomeState();
    if (typeof renderSafetyChecklist === 'function') renderSafetyChecklist();
    if (typeof renderRecipeStoryLibrary === 'function') renderRecipeStoryLibrary();
    if (typeof renderDiaperSizePredictor === 'function') renderDiaperSizePredictor();
    if (typeof renderVaccineCountdown === 'function') renderVaccineCountdown();
    if (typeof renderInteractiveTeethingChart === 'function') renderInteractiveTeethingChart();
    if (typeof renderEarlyScreening === 'function') renderEarlyScreening();
  }
}


function purgeDemoChildrenIfRealAdded() {
  const prevLen = (store.children || []).length;
  store.children = (store.children || []).filter(c =>
    !c.isDemo &&
    !String(c.id || '').startsWith('demo_') &&
    !String(c.name || '').includes('မောင်မင်းခန့်') &&
    !String(c.name || '').includes('(Demo)')
  );
  return prevLen - store.children.length;
}

function saveChild() {
  const name = document.getElementById('cName').value.trim();
  const dob = document.getElementById('cDob').value;
  if (!name || !dob) {
    alert('ကလေးအမည်နှင့် မွေးသက္ကရာဇ် မဖြစ်မနေ ဖြည့်စွက်ပါ။');
    return;
  }
  if (new Date(dob) > new Date()) {
    alert('မွေးသက္ကရာဇ်သည် အနာဂတ်ရက် မဖြစ်ရပါ။');
    return;
  }
  const editId = document.getElementById('editChildId').value;
  const gender = document.getElementById('cGender').value;
  const blood = document.getElementById('cBlood').value;
  const birthWeight = parseFloat(document.getElementById('cBirthWeight').value) || null;
  const allergy = document.getElementById('cAllergy').value.trim() || 'မရှိပါ';

  if (editId) {
    const child = store.children.find(c => c.id === editId);
    if (child) {
      const wasDemo = child.isDemo || String(child.id).startsWith('demo_') || String(child.name).includes('မောင်မင်းခန့်');
      Object.assign(child, { name, dob, gender, blood, birthWeight, allergy, photo: tempPhotoBase64 });
      if (wasDemo && !name.includes('မောင်မင်းခန့်') && !name.includes('(Demo)')) {
        delete child.isDemo;
        if (String(child.id).startsWith('demo_')) {
          const newId = 'c_' + Date.now();
          child.id = newId;
          store.activeChildId = newId;
        }
      }
    }
  } else {
    const newChild = {
      id: 'c_' + Date.now(),
      name, dob, gender, blood, birthWeight, allergy,
      photo: tempPhotoBase64,
      milkStashMl: 0,
      stockItems: [],
      vaccinesDone: {},
      growthLogs: birthWeight ? [{ id: 'g_birth', date: dob, weight: birthWeight, height: null, head: null }] : [],
      dailyLogs: [],
      milestonesDone: {},
      teethErupted: {},
      foodTrials: [],
      doctorVisits: [],
      jaundiceLogs: [],
      memoryNotes: [],
      healthLogs: []
    };
    const removedDemos = purgeDemoChildrenIfRealAdded();
    store.children.push(newChild);
    store.activeChildId = newChild.id;
    saveStore();
    document.getElementById('childModal').classList.remove('open');
    renderAll();
    checkVaccineReminders();
    showToast(removedDemos > 0
      ? '✅ ကလေးအချက်အလက် သိမ်းဆည်းပြီး နမူနာ (Demo) ကို အလိုအလျောက် ဖယ်ရှားလိုက်ပါပြီ'
      : '✅ ကလေးအချက်အလက် သိမ်းဆည်းပြီးပါပြီ');
    return;
  }
  saveStore();
  document.getElementById('childModal').classList.remove('open');
  renderAll();
  checkVaccineReminders();
  showToast('✅ ကလေးအချက်အလက် သိမ်းဆည်းပြီးပါပြီ');
}

function deleteCurrentChild() {
  if (!confirm('ဤကလေး၏ မှတ်တမ်းအားလုံးကို ဖျက်ပစ်ရန် သေချာပါသလား?')) return;
  store.children = store.children.filter(c => c.id !== store.activeChildId);
  store.activeChildId = store.children[0]?.id || null;
  saveStore();
  document.getElementById('childModal').classList.remove('open');
  if (store.children.length === 0) renderNoChildWelcomeState();
  else renderAll();
}

function switchChild() {
  store.activeChildId = document.getElementById('childSelect').value;
  saveStore();
  renderAll();
  checkVaccineReminders();
}

function switchTab(tabName, btn) {
  const _ac = typeof getActiveChild === 'function' ? getActiveChild() : null;
  if (_ac && typeof renderSmartFeedWakeAndTrends === 'function') renderSmartFeedWakeAndTrends(_ac);
  document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tabName).classList.add('active');
  btn.classList.add('active');
  if (tabName === 'vaccines') { renderVaccines(); if (typeof renderVaccineCountdown === 'function') renderVaccineCountdown(); }
  if (tabName === 'growth') { renderGrowth(); renderDiaperSizePredictor(); }
  if (tabName === 'daily') renderDaily();
  if (tabName === 'milestones') {
    renderMilestones();
    drawMilestoneCardCanvas();
    if (typeof renderSafetyChecklist === 'function') renderSafetyChecklist();
    if (typeof renderRecipeStoryLibrary === 'function') renderRecipeStoryLibrary();
    if (typeof renderCareGuideTopic === 'function') renderCareGuideTopic();
    if (typeof renderInteractiveTeethingChart === 'function') renderInteractiveTeethingChart();
    if (typeof renderEarlyScreening === 'function') renderEarlyScreening();
  }
  if (tabName === 'health') {
    renderHealth();
    updateDoseHint();
    if (typeof renderEPDSQuestions === 'function') renderEPDSQuestions();
    if (typeof renderParentingMyths === 'function') renderParentingMyths();
    if (typeof renderMomCare === 'function') renderMomCare();
    if (typeof renderEmergencyContacts === 'function') renderEmergencyContacts();
    if (typeof renderDoctorDirectory === 'function') renderDoctorDirectory();
    if (typeof renderMedicalVault === 'function') renderMedicalVault();
  }
}


function adjustStockQty(id, delta) {
  const child = getActiveChild();
  const item = (child.stockItems || []).find(s => s.id === id);
  if (!item) return;
  item.qty = Math.max(0, item.qty + delta);
  saveStore();
  renderStockItems();
  renderExpenses();
  renderParentShiftAndTwinBox();
  renderBreastmilkStash();
  renderSafetyChecklist();
  renderAntibioticCourses();
  evaluateSymptomGuide();
  renderTwinComparisonAndRoutine();
  renderRecipeStoryLibrary();
  calculateSafeMedDose();
  renderMonthlyCalendar();
  renderScheduledAlarms();
  refreshTargetedSuite();
}

function deleteStockItem(id) {
  if (!confirm('ဤပစ္စည်းစာရင်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.stockItems = (child.stockItems || []).filter(s => s.id !== id);
  saveStore();
  renderStockItems();
  renderExpenses();
  renderParentShiftAndTwinBox();
  renderBreastmilkStash();
  renderSafetyChecklist();
  renderAntibioticCourses();
  evaluateSymptomGuide();
  renderTwinComparisonAndRoutine();
  renderRecipeStoryLibrary();
  calculateSafeMedDose();
  renderMonthlyCalendar();
  renderScheduledAlarms();
  refreshTargetedSuite();
}

function renderStockItems() {
  const child = getActiveChild();
  if (!child) return;
  const items = child.stockItems || [];
  const lowItems = items.filter(i => i.qty <= i.minQty);

  const alertBanner = document.getElementById('stockAlertBanner');
  if (alertBanner) {
    alertBanner.innerHTML = lowItems.length === 0 ? '' : `
      <div class="reminder-banner" style="background:#fee2e2; border-color:#f87171; color:#991b1b;">
        <strong>📦 လက်ကျန်နည်းနေပြီ (ကြိုဝယ်ရန်):</strong> ${lowItems.map(i => `${i.name} (${i.qty} ${i.unit} သာကျန်)`).join(' · ')}
      </div>`;
  }

  const listEl = document.getElementById('stockItemList');
  if (!listEl) return;
  listEl.innerHTML = items.length === 0 ? '' : items.map(s => {
    const isLow = s.qty <= s.minQty;
    return `
      <div class="list-item" style="align-items:center;">
        <div>
          <div style="font-weight:700; font-size:0.88rem;">${s.name} ${isLow ? '<span class="badge badge-danger">နည်းနေပြီ</span>' : ''}</div>
          <div style="font-size:0.82rem; color:var(--muted);">လက်ကျန်: <strong>${s.qty} ${s.unit}</strong></div>
        </div>
        <div style="display:flex; gap:5px; align-items:center;">
          <button class="btn-sm" style="background:var(--warning);" onclick="adjustStockQty('${s.id}', -1)">-1</button>
          <button class="btn-sm" style="background:var(--success);" onclick="adjustStockQty('${s.id}', 1)">+1</button>
          <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteStockItem('${s.id}')">✕</button>
        </div>
      </div>`;
  }).join('');
}

// ===== Monthly Photo Milestone Card Generator =====
function handleMilestoneCardPhoto(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      milestoneCardImg = img;
      drawMilestoneCardCanvas();
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  event.target.value = '';
}

function drawMilestoneCardCanvas() {
  const canvas = document.getElementById('milestoneCardCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const child = getActiveChild();

  // Gradient Frame Background
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#e0f2fe');
  grad.addColorStop(0.5, '#fdf2f8');
  grad.addColorStop(1, '#fef3c7');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Decorative Border
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 14, W - 28, H - 28);

  // Photo Box on Left
  const px = 38, py = 45, pSize = 230;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(px - 6, py - 6, pSize + 12, pSize + 12);

  if (milestoneCardImg) {
    const minSide = Math.min(milestoneCardImg.width, milestoneCardImg.height);
    const sx = (milestoneCardImg.width - minSide) / 2;
    const sy = (milestoneCardImg.height - minSide) / 2;
    ctx.drawImage(milestoneCardImg, sx, sy, minSide, minSide, px, py, pSize, pSize);
  } else {
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(px, py, pSize, pSize);
    ctx.fillStyle = '#0369a1';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('👶 ဓာတ်ပုံရွေးပါ', px + pSize / 2, py + pSize / 2);
  }

  // Right Side Text Details
  ctx.textAlign = 'left';
  const tx = 295;
  const titleTxt = document.getElementById('mcTitle')?.value.trim() || 'လပြည့် အမှတ်တရ';
  const noteTxt = document.getElementById('mcNote')?.value.trim() || 'ကျန်းမာပျော်ရွှင်စွာ ကြီးပြင်းလာပါပြီ';
  const cName = child ? child.name : 'ရင်သွေးလေး';
  const latestW = (child?.growthLogs || []).filter(g => g.weight != null).slice(-1)[0];
  const latestH = (child?.growthLogs || []).filter(g => g.height != null).slice(-1)[0];

  ctx.fillStyle = '#be185d';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(titleTxt, tx, 80);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(`👶 ${cName}`, tx, 120);

  ctx.fillStyle = '#334155';
  ctx.font = '16px sans-serif';
  if (child) ctx.fillText(`🎂 မွေးနေ့: ${child.dob}`, tx, 155);
  if (latestW) ctx.fillText(`⚖️ ကိုယ်အလေးချိန်: ${latestW.weight} kg`, tx, 185);
  if (latestH) ctx.fillText(`📏 အရပ်အမြင့်: ${latestH.height} cm`, tx, 215);

  // Bottom Note Box
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(38, 305, W - 76, 75);
  ctx.fillStyle = '#0369a1';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText(`✨ ${noteTxt}`, 54, 348);
}

function downloadMilestoneCard() {
  drawMilestoneCardCanvas();
  const canvas = document.getElementById('milestoneCardCanvas');
  const dataUrl = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = `milestone-card-${getLocalDateStr()}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast('📸 Milestone Card ပုံ သိမ်းဆည်းပြီးပါပြီ');
}

// ===== Mom Care & Postpartum Check-in =====
function addMomWaterGlass() {
  const today = getLocalDateStr();
  store.momWaterByDate[today] = (store.momWaterByDate[today] || 0) + 1;
  saveStore();
  renderMomCare();
  showToast(`💧 မေမေ ရေ ${store.momWaterByDate[today]} ခွက်မြောက် သောက်ပြီးပါပြီ`);
}

function saveMomCheckin() {
  const mood = document.getElementById('momMood').value;
  const note = document.getElementById('momNote').value.trim();
  store.momCareLogs.unshift({
    id: 'mom_' + Date.now(),
    time: getLocalDateTimeStr().replace('T', ' '),
    mood,
    note
  });
  saveStore();
  document.getElementById('momNote').value = '';
  renderMomCare();
  showToast('🌸 မိခင်ကျန်းမာရေး မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteMomCheckin(id) {
  store.momCareLogs = (store.momCareLogs || []).filter(m => m.id !== id);
  saveStore();
  renderMomCare();
}

function renderMomCare() {
  const today = getLocalDateStr();
  const count = store.momWaterByDate[today] || 0;
  const waterEl = document.getElementById('momWaterCountDisplay');
  if (waterEl) waterEl.textContent = `${count} / 8 ခွက်`;

  const listEl = document.getElementById('momCheckinList');
  if (!listEl) return;
  const logs = store.momCareLogs || [];
  listEl.innerHTML = logs.length === 0 ? '' : logs.slice(0, 10).map(m => `
    <div class="list-item">
      <div>
        <div style="font-weight:700; font-size:0.86rem;">${m.mood} · <span style="color:var(--muted); font-size:0.78rem;">${m.time}</span></div>
        ${m.note ? `<div style="font-size:0.82rem; color:var(--muted);">${m.note}</div>` : ''}
      </div>
      <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteMomCheckin('${m.id}')">ဖျက်</button>
    </div>`).join('');
}

// ===== Emergency Hospital & Doctor Directory =====
function addEmergencyContact() {
  const name = document.getElementById('emgName').value.trim();
  const phone = document.getElementById('emgPhone').value.trim();
  if (!name || !phone) {
    alert('ဆရာဝန်/ဆေးရုံအမည်နှင့် ဖုန်းနံပါတ် ဖြည့်ပါ။');
    return;
  }
  store.emergencyContacts.unshift({ id: 'emg_' + Date.now(), name, phone, isDefault: false });
  saveStore();
  document.getElementById('emgName').value = '';
  document.getElementById('emgPhone').value = '';
  renderEmergencyContacts();
  showToast('🚑 အရေးပေါ် ဖုန်းနံပါတ် ထည့်ပြီးပါပြီ');
}

function deleteEmergencyContact(id) {
  store.emergencyContacts = (store.emergencyContacts || []).filter(c => c.id !== id);
  saveStore();
  renderEmergencyContacts();
}

function renderEmergencyContacts() {
  const listEl = document.getElementById('emergencyContactList');
  if (!listEl) return;
  const allContacts = [...(store.emergencyContacts || []), ...DEFAULT_EMERGENCY_HOSPITALS];
  listEl.innerHTML = allContacts.map(c => `
    <div class="list-item" style="align-items:center;">
      <div>
        <div style="font-weight:700; font-size:0.88rem;">${c.name}</div>
        <div style="font-size:0.82rem; color:var(--muted);">📞 ${c.phone}</div>
      </div>
      <div style="display:flex; gap:6px; align-items:center;">
        <a href="tel:${c.phone}" class="call-btn">📞 ဖုန်းခေါ်ရန်</a>
        ${!c.isDefault ? `<button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteEmergencyContact('${c.id}')">ဖျက်</button>` : ''}
      </div>
    </div>`).join('');
}

// ===== Global Search & Age-Based Care Guide Modals =====
function openSearchModal() {
  document.getElementById('globalSearchInput').value = '';
  document.getElementById('globalSearchResults').innerHTML = `<div class="empty-state"><p>ရှာဖွေလိုသော စကားလုံး ရိုက်ထည့်ပါ</p></div>`;
  document.getElementById('searchModal').classList.add('open');
  setTimeout(() => document.getElementById('globalSearchInput').focus(), 100);
}
function closeSearchModal() {
  document.getElementById('searchModal').classList.remove('open');
}

function runGlobalSearch() {
  const q = document.getElementById('globalSearchInput').value.trim().toLowerCase();
  const resEl = document.getElementById('globalSearchResults');
  if (!q) {
    resEl.innerHTML = `<div class="empty-state"><p>ရှာဖွေလိုသော စကားလုံး ရိုက်ထည့်ပါ</p></div>`;
    return;
  }
  const child = getActiveChild();
  if (!child) return;

  let results = [];
  (child.dailyLogs || []).forEach(d => {
    if ((d.type + ' ' + d.detail + ' ' + d.time).toLowerCase().includes(q)) {
      results.push({ tag: '🍼 နေ့စဉ်', title: `${d.type} (${d.time})`, sub: d.detail });
    }
  });
  (child.healthLogs || []).forEach(h => {
    if ((h.med + ' ' + (h.displayTemp || '') + ' ' + h.time).toLowerCase().includes(q)) {
      results.push({ tag: '💊 ဆေး/အဖျား', title: `${h.time} ${h.displayTemp || ''}`, sub: h.med });
    }
  });
  (child.foodTrials || []).forEach(f => {
    if ((f.name + ' ' + f.note + ' ' + f.date).toLowerCase().includes(q)) {
      results.push({ tag: '🥣 အစားအစာ', title: `${f.name} (${f.date})`, sub: f.note || f.reaction });
    }
  });
  (child.doctorVisits || []).forEach(v => {
    if ((v.docName + ' ' + v.diag + ' ' + v.date).toLowerCase().includes(q)) {
      results.push({ tag: '🩺 ဆေးခန်း', title: `${v.date} · ${v.docName}`, sub: v.diag });
    }
  });
  (child.memoryNotes || []).forEach(m => {
    if ((m.note + ' ' + m.date).toLowerCase().includes(q)) {
      results.push({ tag: '📝 အမှတ်တရ', title: m.date, sub: m.note });
    }
  });

  resEl.innerHTML = results.length === 0
    ? `<div class="empty-state"><p>"${q}" နှင့် ကိုက်ညီသော မှတ်တမ်း မတွေ့ပါ</p></div>`
    : results.map(r => `
      <div class="list-item">
        <div>
          <span class="badge badge-info">${r.tag}</span>
          <strong style="font-size:0.86rem; margin-left:4px;">${r.title}</strong>
          <div style="font-size:0.82rem; color:var(--muted); margin-top:2px;">${r.sub || '-'}</div>
        </div>
      </div>`).join('');
}

function openGuideModal() {
  const child = getActiveChild();
  const ageM = child ? getAgeInMonths(child.dob) : 0;
  const isEn = store.settings?.lang === 'en';
  const container = document.getElementById('ageGuideContent');
  container.innerHTML = AGE_CARE_GUIDES.map(g => {
    const isCurrent = ageM >= g.minM && ageM < g.maxM;
    const title = isEn ? g.titleEn : g.title;
    const sleep = isEn ? g.sleepEn : g.sleep;
    const feed = isEn ? g.feedEn : g.feed;
    const play = isEn ? g.playEn : g.play;
    const safety = isEn ? g.safetyEn : g.safety;
    const redFlag = isEn ? g.redFlagEn : g.redFlag;
    return `
      <div class="guide-card ${isCurrent ? 'current-age' : ''}" style="margin-bottom:10px;">
        <div style="font-weight:700; color:var(--primary); margin-bottom:6px; font-size:0.92rem;">
          ${title} ${isCurrent ? `<span class="badge badge-success">${isEn ? 'Current Age' : 'လက်ရှိအသက်အရွယ်'}</span>` : ''}
        </div>
        <div><strong>😴 ${isEn ? 'Sleep' : 'အိပ်စက်ချိန်'}:</strong> ${sleep}</div>
        <div style="margin-top:4px;"><strong>🍼 ${isEn ? 'Nutrition' : 'အာဟာရနှင့် အစားအစာ'}:</strong> ${feed}</div>
        <div style="margin-top:4px;"><strong>🧸 ${isEn ? 'Play & Stimulation' : 'ကစားနည်းနှင့် ဖွံ့ဖြိုးမှု'}:</strong> ${play}</div>
        <div style="margin-top:4px;"><strong>🛡️ ${isEn ? 'Safety & Hygiene' : 'ဘေးကင်းရေးနှင့် ကျန်းမာရေး'}:</strong> ${safety}</div>
        <div style="margin-top:5px; padding:5px 8px; border-radius:6px; background:rgba(239,68,68,0.12); color:var(--danger); font-size:0.8rem;">
          <strong>🚨 ${isEn ? 'When to See a Doctor' : 'ဆရာဝန် အမြန်ပြသင့်သည့် လက္ခဏာ'}:</strong> ${redFlag}
        </div>
      </div>`;
  }).join('');
  document.getElementById('guideModal').classList.add('open');
}
function closeGuideModal() {
  document.getElementById('guideModal').classList.remove('open');
}


function renderWeeklyCareTip(child) {
  const el = document.getElementById('weeklyCareTipCard');
  if (!el || !child) return;
  const ageW = getAgeInWeeks(child.dob);
  const tip = WEEKLY_CARE_TIPS.find(t => ageW <= t.maxW) || WEEKLY_CARE_TIPS[WEEKLY_CARE_TIPS.length - 1];
  el.innerHTML = `
    <div class="weekly-tip-card">
      <div style="font-weight:700; margin-bottom:3px;">💡 ${tip.title} (အသက် ${ageW} ပတ်)</div>
      <div><strong>🧸 ကစားနည်း:</strong> ${tip.play}</div>
      <div style="margin-top:2px;"><strong>🩺 ကျန်းမာရေး:</strong> ${tip.health}</div>
    </div>`;
}

// ===== Wonder Weeks, Doctor Follow-up & Backup Reminders =====
function renderWonderWeeksBanner(child) {
  const el = document.getElementById('wonderWeekBanner');
  if (!el || !child) return;
  const ageWeeks = getAgeInWeeks(child.dob);
  const activeLeap = WONDER_WEEKS.find(w => Math.abs(w.week - ageWeeks) <= 1);
  if (!activeLeap) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = `
    <div class="wonder-banner">
      <strong>🧠 Wonder Week အသိပေးချက် (အသက် ${ageWeeks} ပတ်):</strong> ${activeLeap.title}<br>
      <span style="font-size:0.8rem;">${activeLeap.desc}</span>
    </div>`;
}

function renderDoctorFollowupBanner(child) {
  const el = document.getElementById('doctorFollowupBanner');
  if (!el || !child) return;
  const today = getLocalDateStr();
  const upcoming = (child.doctorVisits || []).filter(v => v.followup && v.followup >= today);
  if (upcoming.length === 0) {
    el.innerHTML = '';
    return;
  }
  upcoming.sort((a, b) => new Date(a.followup) - new Date(b.followup));
  const nextV = upcoming[0];
  el.innerHTML = `
    <div class="reminder-banner" style="background:var(--primary-light); border-color:var(--primary); color:var(--text);">
      <strong>🩺 ဆေးခန်းပြန်ပြရမည့် ရက်ချိန်း:</strong> ${nextV.followup} (${nextV.docName || 'ဆေးခန်း'})
    </div>`;
}


// ===== Render All =====
function renderAll() {
  if ((store.children || []).length > 1) {
    const hasReal = store.children.some(c =>
      !c.isDemo &&
      !String(c.id || '').startsWith('demo_') &&
      !String(c.name || '').includes('မောင်မင်းခန့်') &&
      !String(c.name || '').includes('(Demo)')
    );
    if (hasReal) {
      const removed = purgeDemoChildrenIfRealAdded();
      if (removed > 0) {
        if (!store.children.some(c => c.id === store.activeChildId)) {
          store.activeChildId = store.children[0]?.id || null;
        }
        saveStore();
      }
    }
  }
  applySettingsUI();
  applyV10DisplaySettings();
  const select = document.getElementById('childSelect');
  select.innerHTML = store.children.map(c =>
    `<option value="${c.id}" ${c.id === store.activeChildId ? 'selected' : ''}>${c.gender === 'boy' ? '👦' : '👧'} ${c.name}</option>`
  ).join('');

  const child = getActiveChild();
  if (!child) return;
  if (typeof renderMicronutrientLogs === 'function') renderMicronutrientLogs();

  const nextVac = MYANMAR_VACCINES.find(v => !child.vaccinesDone[v.id]);
  const nextVacText = nextVac
    ? `${nextVac.ageLabel} (${addMonthsToDate(child.dob, nextVac.ageMonths)})`
    : 'ကာကွယ်ဆေးအားလုံး ထိုးပြီးပါပြီ ✅';

  const avatarHtml = child.photo
    ? `<img src="${child.photo}" class="avatar-img" alt="${child.name}" />`
    : `<div class="avatar-fallback">${child.gender === 'boy' ? '👦' : '👧'}</div>`;

  document.getElementById('profileSummaryCard').innerHTML = `
    <div style="display:flex; gap:12px; align-items:center; margin-bottom:10px;">
      ${avatarHtml}
      <div style="flex:1;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="font-size:1.12rem; font-weight:700;">${child.name}</div>
          <span class="badge badge-info">သွေး: ${child.blood}</span>
        </div>
        <div style="font-size:0.83rem; color:var(--muted);">အသက် - ${calculateAgeText(child.dob)}</div>
        <div style="font-size:0.78rem; color:var(--muted);">မွေးနေ့ - ${child.dob}</div>
      </div>
    </div>
    <div style="font-size:0.82rem; background:var(--bg); padding:8px 10px; border-radius:10px; border:1px solid var(--border);">
      <div><strong>💉 နောက်ထိုးရမည့် ကာကွယ်ဆေး:</strong> <span style="color:var(--primary); font-weight:700;">${nextVacText}</span></div>
      <div style="margin-top:2px;"><strong>⚠️ ဓာတ်မတည့်မှု:</strong> ${child.allergy}</div>
    </div>
  `;

  renderWonderWeeksBanner(child);
  renderWeeklyCareTip(child);
  renderDoctorFollowupBanner(child);
  renderDaily();
  renderVaccines();
  renderGrowth();
  renderMilestones();
  renderHealth();
  updateDoseHint();
}

// ===== Last Breast Side Indicator =====
function updateLastBreastIndicator() {
  const el = document.getElementById('lastBreastHint');
  if (!el) return;
  const child = getActiveChild();
  const logs = (child?.dailyLogs || []).filter(l => l.type === 'မိခင်နို့တိုက်');
  if (logs.length === 0) {
    el.textContent = '🤱 ပထမဆုံး အကြိမ် နို့တိုက်မှတ်တမ်း စတင်နိုင်ပါသည်';
    return;
  }
  const latest = logs[0];
  const det = latest.detail || '';
  const hasLeft = det.includes('ဘယ်');
  const hasRight = det.includes('ညာ');
  if (hasLeft && !hasRight) {
    el.textContent = `👈 နောက်ဆုံးတိုက်ခဲ့သည်: ဘယ်ဘက် (${latest.time.slice(11,16)}) → ဒီတစ်ခါ ညာဘက် တိုက်ရန် အကြံပြုပါသည်`;
  } else if (hasRight && !hasLeft) {
    el.textContent = `👉 နောက်ဆုံးတိုက်ခဲ့သည်: ညာဘက် (${latest.time.slice(11,16)}) → ဒီတစ်ခါ ဘယ်ဘက် တိုက်ရန် အကြံပြုပါသည်`;
  } else {
    el.textContent = `🤱 နောက်ဆုံးနို့တိုက်ချိန်: ${latest.time.slice(11,16)} (${det})`;
  }
}

// ===== Smart Predictors: Next Feeding & SweetSpot Nap =====
function getRecommendedWakeWindowMin(ageMonths) {
  if (ageMonths < 1) return 50;
  if (ageMonths < 2) return 60;
  if (ageMonths < 3) return 80;
  if (ageMonths < 5) return 105;
  if (ageMonths < 7) return 135;
  if (ageMonths < 10) return 180;
  if (ageMonths < 15) return 210;
  return 270;
}

function renderPredictors() {
  const child = getActiveChild();
  if (!child) return;

  const feedEl = document.getElementById('nextFeedingBanner');
  if (feedEl) {
    const feedLogs = (child.dailyLogs || []).filter(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်');
    if (feedLogs.length === 0) {
      feedEl.className = 'feeding-countdown-card';
      feedEl.innerHTML = `
        <div style="font-size:0.74rem; color:var(--muted); font-weight:700;">🍼 နောက်ဆုံးနို့တိုက်ချိန်</div>
        <div style="font-size:0.86rem; font-weight:700; margin-top:2px;">မှတ်တမ်းမရှိသေးပါ</div>
      `;
    } else {
      const sorted = feedLogs.slice().sort((a, b) => new Date(b.time.replace(' ', 'T')) - new Date(a.time.replace(' ', 'T')));
      const lastDate = new Date(sorted[0].time.replace(' ', 'T'));
      const diffMin = Math.max(0, Math.floor((Date.now() - lastDate.getTime()) / 60000));
      const hrs = Math.floor(diffMin / 60);
      const mins = diffMin % 60;
      const isOverdue = hrs >= 3;
      feedEl.className = isOverdue ? 'feeding-countdown-card overdue' : 'feeding-countdown-card';
      feedEl.innerHTML = `
        <div style="font-size:0.74rem; color:var(--muted); font-weight:700;">${isOverdue ? '⏰ နို့တိုက်ချိန်တန်ပြီ' : '🍼 နို့တိုက်ပြီးချိန်'}</div>
        <div style="font-size:0.9rem; font-weight:700; margin-top:2px;">${hrs > 0 ? `${hrs}နာရီ ` : ''}${mins}မိနစ် ကြာပြီ</div>
        <div style="font-size:0.72rem; color:var(--muted);">နောက်ဆုံး: ${sorted[0].time.slice(11, 16)}</div>
      `;
    }
  }

  const napEl = document.getElementById('sweetSpotNapBanner');
  if (napEl) {
    const wakeLogs = (child.dailyLogs || []).filter(l => l.type === 'နိုးထချိန်' || l.type === 'အိပ်ချိန်');
    const ageM = getAgeInMonths(child.dob);
    const wakeWinMin = getRecommendedWakeWindowMin(ageM);

    if (wakeLogs.length === 0) {
      napEl.className = 'nap-predictor-card';
      napEl.innerHTML = `
        <div style="font-size:0.74rem; color:var(--muted); font-weight:700;">😴 SweetSpot အိပ်ချိန်</div>
        <div style="font-size:0.86rem; font-weight:700; margin-top:2px;">~${wakeWinMin} မိနစ်ခြား သိပ်ပါ</div>
        <div style="font-size:0.72rem; color:var(--muted);">နိုးထချိန် မှတ်ထားပါ</div>
      `;
    } else {
      const sorted = wakeLogs.slice().sort((a, b) => new Date(b.time.replace(' ', 'T')) - new Date(a.time.replace(' ', 'T')));
      const lastWakeDate = new Date(sorted[0].time.replace(' ', 'T'));
      const nextNapDate = new Date(lastWakeDate.getTime() + wakeWinMin * 60000);
      const minsLeft = Math.round((nextNapDate.getTime() - Date.now()) / 60000);
      const nextTimeStr = `${String(nextNapDate.getHours()).padStart(2, '0')}:${String(nextNapDate.getMinutes()).padStart(2, '0')}`;
      const isNapTime = minsLeft <= 10;

      napEl.className = isNapTime ? 'nap-predictor-card nap-now' : 'nap-predictor-card';
      napEl.innerHTML = `
        <div style="font-size:0.74rem; color:var(--muted); font-weight:700;">${isNapTime ? '🌙 ပြန်သိပ်သင့်ချိန်!' : '😴 SweetSpot အိပ်ချိန်'}</div>
        <div style="font-size:0.9rem; font-weight:700; margin-top:2px;">${nextTimeStr} ဝန်းကျင်</div>
        <div style="font-size:0.72rem; color:var(--muted);">${minsLeft > 0 ? `နောက် ${minsLeft} မိနစ်အတွင်း` : 'အိပ်ချိန်ရောက်နေပါပြီ'}</div>
      `;
    }
  }
}

// ===== One-Tap Instant Log with Toast & Vibration =====
function quickLogPreset(kind) {
  const child = getActiveChild();
  if (!child) {
    showToast('⚠️ ကလေးအချက်အလက် အရင်ရွေးပါ');
    return;
  }
  const isEn = store.settings?.lang === 'en';
  const nowMs = Date.now();
  const nowStr = getLocalDateTimeStr().replace('T', ' ');

  if (kind === 'sleep') {
    child.activeSleepStartMs = nowMs;
    child.activeSleepStartStr = nowStr;
    saveStore();
    renderDaily();
    showToast(isEn ? `😴 Sleep started at ${nowStr.slice(11, 16)} — tap "Woke Up" when baby wakes!` : `😴 အိပ်ပျော်ချိန် (${nowStr.slice(11, 16)}) မှတ်သားပြီးပါပြီ — နိုးလာပါက "အိပ်ရာနိုးပြီ" နှိပ်ပါ`);
    return;
  }

  if (kind === 'wake') {
    if (child.activeSleepStartMs) {
      const diffMin = Math.max(1, Math.round((nowMs - child.activeSleepStartMs) / 60000));
      const startStr = child.activeSleepStartStr || nowStr;
      delete child.activeSleepStartMs;
      delete child.activeSleepStartStr;
      const hrs = Math.floor(diffMin / 60);
      const mins = diffMin % 60;
      const durLabel = hrs > 0 ? `${hrs} နာရီ ${mins} မိနစ်` : `${mins} မိနစ်`;
      child.dailyLogs = child.dailyLogs || [];
      child.dailyLogs.unshift({
        id: 'd_' + nowMs,
        type: 'အိပ်ချိန်',
        time: startStr,
        detail: `ကြာချိန် - ${durLabel} (${startStr.slice(11, 16)} → ${nowStr.slice(11, 16)})`,
        rawDetail: `ကြာချိန် - ${durLabel}`,
        sleepMin: diffMin,
        bottleMl: 0
      });
      saveStore();
      renderDaily();
      showToast(isEn ? `☀️ Woke up! Sleep logged: ${hrs}h ${mins}m` : `☀️ အိပ်ရာနိုးပြီ! အိပ်ချိန် ${durLabel} အလိုအလျောက် မှတ်တမ်းဝင်သွားပါပြီ`);
      return;
    }
    instantLog('နိုးထချိန်', 'ကလေး အိပ်ရာနိုးပြီ');
    return;
  }

  const presets = {
    feed: { type: 'မိခင်နို့တိုက်', detail: 'အမြန်မှတ်တမ်း (မိခင်နို့တိုက်ပြီး)' },
    pee:  { type: 'ဆီး/ဝမ်း', detail: 'ဆီး (Wet)' },
    poop: { type: 'ဆီး/ဝမ်း', detail: 'ဝမ်း (Dirty) (အဝါရောင် (ပုံမှန်))' }
  };
  const p = presets[kind];
  if (!p) return;
  instantLog(p.type, p.detail);
}

function cancelActiveSleepTimer() {
  const child = getActiveChild();
  if (!child) return;
  delete child.activeSleepStartMs;
  delete child.activeSleepStartStr;
  saveStore();
  renderDaily();
}

function instantLog(type, detailText) {
  const child = getActiveChild();
  if (!child) {
    showToast('⚠️ ကလေးအချက်အလက် အရင်ရွေးပါ');
    return;
  }
  child.dailyLogs = child.dailyLogs || [];
  const nowStr = getLocalDateTimeStr().replace('T', ' ');
  const isTwinBatch = document.getElementById('twinBatchCheckbox')?.checked && store.children.length > 1;
  const targets = isTwinBatch ? store.children : [child];
  targets.forEach((tChild, idx) => {
    tChild.dailyLogs = tChild.dailyLogs || [];
    tChild.dailyLogs.unshift({
      id: 'd_' + (Date.now() + idx),
      type: String(type),
      time: nowStr,
      detail: String(detailText || ''),
      rawDetail: String(detailText || ''),
      sleepMin: 0,
      bottleMl: 0
    });
  });
  saveStore();
  renderDaily();
  const isEn = store.settings?.lang === 'en';
  const labelMap = {
    'မိခင်နို့တိုက်': isEn ? 'Breastfeeding' : 'နို့တိုက်ပြီး',
    'ဆီး/ဝမ်း': detailText.includes('ဝမ်း') ? (isEn ? 'Poop (Dirty)' : 'ဝမ်းသွားပြီ') : (isEn ? 'Pee (Wet)' : 'ဆီးသွားပြီ'),
    'နိုးထချိန်': isEn ? 'Woke Up' : 'အိပ်ရာနိုးပြီ'
  };
  const niceName = labelMap[type] || type;
  showToast(isEn ? `✅ ${niceName} logged (${nowStr.slice(11, 16)})` : `✅ ${niceName} မှတ်တမ်းဝင်သွားပါပြီ (${nowStr.slice(11, 16)})`);
}

function renderSmartFeedWakeAndTrends(child) {
  const isEn = store.settings?.lang === 'en';
  const sleepBadgeBox = document.getElementById('activeSleepBadgeBox');
  if (sleepBadgeBox) {
    if (child && child.activeSleepStartMs) {
      const elapsedMin = Math.max(1, Math.round((Date.now() - child.activeSleepStartMs) / 60000));
      const h = Math.floor(elapsedMin / 60);
      const m = elapsedMin % 60;
      sleepBadgeBox.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; background:#eef2ff; border:1px solid #c7d2fe; color:#3730a3; padding:6px 10px; border-radius:8px; font-size:0.78rem; font-weight:700;">
          <span>😴 ${isEn ? `Sleeping since ${child.activeSleepStartStr?.slice(11, 16)} (${h}h ${m}m)` : `အိပ်ပျော်နေဆဲ: ${child.activeSleepStartStr?.slice(11, 16)} မှစ၍ (${h > 0 ? h + ' နာရီ ' : ''}${m} မိနစ်)`}</span>
          <button type="button" class="btn-sm" style="background:#e0e7ff; color:#3730a3; padding:2px 7px;" onclick="cancelActiveSleepTimer()">✕</button>
        </div>`;
    } else {
      sleepBadgeBox.innerHTML = '';
    }
  }

  const predBox = document.getElementById('smartFeedWakePredictorBox');
  const trendBox = document.getElementById('weeklyTrendBadgeBox');
  if (!child) return;

  const logs = child.dailyLogs || [];
  const ageMonths = getAgeInMonths(child.dob);

  // Age-based recommended feed interval (hours) & wake window (minutes)
  const feedIntervalMin = ageMonths < 1 ? 150 : (ageMonths < 4 ? 180 : (ageMonths < 8 ? 210 : 240));
  const wakeWindowMin = ageMonths < 1 ? 60 : (ageMonths < 3 ? 90 : (ageMonths < 6 ? 135 : (ageMonths < 12 ? 195 : 270)));

  const lastFeed = logs.find(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်');
  const lastWake = logs.find(l => l.type === 'နိုးထချိန်' || l.type === 'အိပ်ချိန်');

  let feedText = isEn ? 'No feeding logged yet' : 'နို့တိုက်မှတ်တမ်း မရှိသေးပါ';
  if (lastFeed) {
    const fMs = new Date(lastFeed.time.replace(' ', 'T')).getTime();
    if (!isNaN(fMs)) {
      const nextFeedMs = fMs + feedIntervalMin * 60000;
      const remMin = Math.round((nextFeedMs - Date.now()) / 60000);
      if (remMin > 0) {
        const rh = Math.floor(remMin / 60), rm = remMin % 60;
        feedText = isEn
          ? `Next feed in ${rh}h ${rm}m`
          : `နောက်တစ်ကြိမ် နို့တိုက်ရန် ${rh > 0 ? rh + ' နာရီ ' : ''}${rm} မိနစ် လိုပါသေးသည်`;
      } else {
        feedText = isEn
          ? `Feed due now (${Math.abs(remMin)}m past)`
          : `နို့တိုက်ချိန် ရောက်ပါပြီ (${Math.abs(remMin)} မိနစ် ကျော်နေပါပြီ)`;
      }
    }
  }

  let wakeText = isEn ? 'Tap "Woke Up" to track wake window' : 'နိုးထချိန် မှတ်ပါက အိပ်ချိန် ခန့်မှန်းပေးပါမည်';
  if (child.activeSleepStartMs) {
    wakeText = isEn ? 'Baby is currently sleeping 💤' : 'ကလေး အိပ်ပျော်နေပါသည် 💤';
  } else if (lastWake) {
    let wMs = new Date(lastWake.time.replace(' ', 'T')).getTime();
    if (lastWake.type === 'အိပ်ချိန်' && lastWake.sleepMin) {
      wMs += lastWake.sleepMin * 60000;
    }
    if (!isNaN(wMs)) {
      const nextNapMs = wMs + wakeWindowMin * 60000;
      const remNap = Math.round((nextNapMs - Date.now()) / 60000);
      if (remNap > 0) {
        const nh = Math.floor(remNap / 60), nm = remNap % 60;
        wakeText = isEn
          ? `Next nap in ${nh}h ${nm}m`
          : `နောက်တစ်ကြိမ် အိပ်ချိန်တန်ရန် ${nh > 0 ? nh + ' နာရီ ' : ''}${nm} မိနစ်`;
      } else {
        wakeText = isEn
          ? `Ready for sleep now! 🌙`
          : `အိပ်ချိန်တန်ပါပြီ 🌙`;
      }
    }
  }

  if (predBox) {
    predBox.innerHTML = `
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; font-size:0.75rem;">
        <div style="background:#fdf2f8; border:1px solid #fbcfe8; color:#9d174d; padding:7px 9px; border-radius:9px; font-weight:700;">
          🍼 ${feedText}
        </div>
        <div style="background:#f5f3ff; border:1px solid #ddd6fe; color:#5b21b6; padding:7px 9px; border-radius:9px; font-weight:700;">
          ⏰ ${wakeText}
        </div>
      </div>`;
  }

  // 7-Day Trend Comparison Badge (This Week vs Last Week)
  if (trendBox) {
    const now = Date.now();
    const d7 = 7 * 86400000;
    const thisWk = logs.filter(l => {
      const t = new Date(l.time.replace(' ', 'T')).getTime();
      return !isNaN(t) && t >= now - d7;
    });
    const prevWk = logs.filter(l => {
      const t = new Date(l.time.replace(' ', 'T')).getTime();
      return !isNaN(t) && t >= now - 2 * d7 && t < now - d7;
    });
    const fThis = thisWk.filter(l => l.type.includes('နို့')).length;
    const fPrev = prevWk.filter(l => l.type.includes('နို့')).length;
    const sThisHrs = (thisWk.reduce((a, b) => a + (b.sleepMin || 0), 0) / 60).toFixed(1);
    const dThis = thisWk.filter(l => l.type === 'ဆီး/ဝမ်း').length;

    const fDiff = fThis - fPrev;
    const fArrow = fPrev === 0 ? '' : (fDiff >= 0 ? ` (+${fDiff})` : ` (${fDiff})`);
    trendBox.innerHTML = `
      <div style="background:var(--bg); border:1px solid var(--border); padding:6px 10px; border-radius:8px; font-size:0.74rem; color:var(--text); display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;">
        <span>📊 <strong>${isEn ? '7-Day Trend:' : '၇ ရက်စာ အကျဉ်းချုပ်:'}</strong></span>
        <span>🍼 ${fThis}${fArrow} ${isEn ? 'feeds' : 'ကြိမ်'} · 😴 ${sThisHrs}h · 🧷 ${dThis} ${isEn ? 'diapers' : 'ကြိမ်'}</span>
      </div>`;
  }

  // Age-Smart UI Filter:
  // 1) Hide Teething Chart if baby < 3 months old
  const teethGrid = document.getElementById('interactiveTeethingGrid');
  if (teethGrid) {
    const teethCard = teethGrid.closest('.card');
    if (teethCard) {
      teethCard.style.display = ageMonths < 3 ? 'none' : '';
    }
  }
  // 2) Auto-show Potty Training & Tantrum/Sleep Regression cards only when baby is 18+ months old
  const showToddlerCards = ageMonths >= 18;
  const pottyWrap = document.getElementById('ageGatePottyCard');
  if (pottyWrap) {
    pottyWrap.style.display = showToddlerCards ? '' : 'none';
    if (showToddlerCards && typeof renderPottyTracker === 'function') renderPottyTracker();
  }
  const tantrumWrap = document.getElementById('ageGateTantrumCard');
  if (tantrumWrap) {
    tantrumWrap.style.display = showToddlerCards ? '' : 'none';
    if (showToddlerCards && typeof renderTantrumLogs === 'function') renderTantrumLogs();
  }
}


function startSleepIntervalUI() {
  document.getElementById('btnToggleSleep').style.display = 'none';
  document.getElementById('btnSaveSleep').style.display = 'block';
  document.getElementById('sleepStatusText').textContent = '🌙 ကလေး အိပ်ပျော်နေပါသည်...';
  const tick = () => {
    const sec = Math.floor((Date.now() - sleepTimer.startTime) / 1000);
    sleepTimer.elapsedSec = sec;
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    document.getElementById('sleepTimerDisplay').textContent = `${h}:${m}:${s}`;
  };
  tick();
  clearInterval(sleepTimer.intervalId);
  sleepTimer.intervalId = setInterval(tick, 1000);
}


// ===== 24-Hour Visual Timeline Grid =====
function render24hTimeline(logs, dateStr) {
  const container = document.getElementById('timeline24hGrid');
  if (!container) return;
  const dayLogs = logs.filter(l => l.time.startsWith(dateStr));

  let cellsHtml = '';
  for (let h = 0; h < 24; h++) {
    const hh = String(h).padStart(2, '0');
    const hourLogs = dayLogs.filter(l => l.time.slice(11, 13) === hh);
    const hasFeed = hourLogs.some(l => l.type.includes('နို့'));
    const hasSleep = hourLogs.some(l => l.type.includes('အိပ်') || l.type.includes('နိုး'));
    const hasDiaper = hourLogs.some(l => l.type.includes('ဆီး/ဝမ်း'));

    cellsHtml += `
      <div class="t24-cell">
        <div>${hh}</div>
        <div class="t24-dots">
          ${hasFeed ? '<span class="t24-dot dot-feed"></span>' : ''}
          ${hasSleep ? '<span class="t24-dot dot-sleep"></span>' : ''}
          ${hasDiaper ? '<span class="t24-dot dot-diaper"></span>' : ''}
        </div>
      </div>`;
  }
  container.innerHTML = cellsHtml;
}

// ===== Daily Care, Hydration Target, Day/Night Sleep & Permanent Storage =====
function quickPreset(type) {
  cancelEditDaily();
  const sel = document.getElementById('dType');
  sel.value = type;
  document.getElementById('dTime').value = getLocalDateTimeStr();
  onDailyTypeChange();
  document.getElementById('dDetail').focus();
}

function onDailyTypeChange() {
  const type = document.getElementById('dType')?.value;
  const sideGroup = document.getElementById('breastSideGroup');
  const diaperGroup = document.getElementById('diaperTypeGroup');
  const detailLabel = document.getElementById('dDetailLabel');
  if (!sideGroup) return;

  sideGroup.style.display = type === 'မိခင်နို့တိုက်' ? 'block' : 'none';
  if (diaperGroup) diaperGroup.style.display = type === 'ဆီး/ဝမ်း' ? 'block' : 'none';
  onDiaperKindChange();

  if (detailLabel) {
    if (type === 'မိခင်နို့တိုက်') detailLabel.textContent = 'ကြာချိန် (မိနစ်)';
    else if (type === 'နို့ဘူးတိုက်') detailLabel.textContent = 'ပမာဏ (ml)';
    else if (type === 'အိပ်ချိန်') detailLabel.textContent = 'ကြာချိန် (ဥပမာ - 90 မိနစ် သို့မဟုတ် 2 နာရီ)';
    else if (type === 'ဆီး/ဝမ်း') detailLabel.textContent = 'ထပ်ဆောင်း မှတ်ချက်';
    else detailLabel.textContent = 'အသေးစိတ်';
  }
}

function onDiaperKindChange() {
  const kind = document.getElementById('dDiaperKind')?.value || '';
  const colorWrap = document.getElementById('diaperColorWrap');
  if (colorWrap) {
    colorWrap.style.display = kind.includes('ဝမ်း') ? 'block' : 'none';
  }
}

function editDailyLog(id) {
  const child = getActiveChild();
  const log = child.dailyLogs.find(d => d.id === id);
  if (!log) return;

  document.getElementById('editDailyId').value = log.id;
  document.getElementById('dailyFormTitle').textContent = '✏️ မှတ်တမ်း ပြင်ဆင်ရန်';
  document.getElementById('cancelEditDailyBtn').style.display = 'inline-block';
  document.getElementById('saveDailyBtn').textContent = 'ပြင်ဆင်ချက် သိမ်းမည်';
  document.getElementById('dType').value = log.type;
  document.getElementById('dTime').value = log.time.replace(' ', 'T').slice(0, 16);
  onDailyTypeChange();
  document.getElementById('dDetail').value = log.rawDetail || log.detail || '';
  document.getElementById('dailyFormCard').scrollIntoView({ behavior: 'smooth' });
}

function cancelEditDaily() {
  document.getElementById('editDailyId').value = '';
  document.getElementById('dailyFormTitle').textContent = '🍼 အသေးစိတ် မှတ်တမ်းသွင်းရန်';
  document.getElementById('cancelEditDailyBtn').style.display = 'none';
  document.getElementById('saveDailyBtn').textContent = 'မှတ်တမ်းထည့်မည်';
  document.getElementById('dDetail').value = '';
}

function addDailyLog() {
  const child = getActiveChild();
  const editId = document.getElementById('editDailyId').value;
  const type = document.getElementById('dType').value;
  const time = document.getElementById('dTime').value.replace('T', ' ');
  const rawDetail = document.getElementById('dDetail').value.trim();
  let detail = rawDetail;
  const side = document.getElementById('dSide')?.value || '';
  const diaperKind = document.getElementById('dDiaperKind')?.value || '';
  const diaperColor = document.getElementById('dDiaperColor')?.value || '';

  if (!time) {
    alert('အချိန်ကို ရွေးချယ်ပါ။');
    return;
  }

  let sleepMin = 0;
  let bottleMl = 0;
  if (type === 'မိခင်နို့တိုက်' && side && !editId) {
    detail = `${side} — ${detail || ''}`.trim();
  } else if (type === 'ဆီး/ဝမ်း' && !editId) {
    const colorPart = diaperKind.includes('ဝမ်း') ? ` (${diaperColor})` : '';
    detail = `${diaperKind}${colorPart}${detail ? ' — ' + detail : ''}`;
  } else if (type === 'နို့ဘူးတိုက်') {
    const m = detail.match(/(\d+(\.\d+)?)/);
    if (m) bottleMl = parseFloat(m[1]);
  } else if (type === 'အိပ်ချိန်') {
    const hMatch = detail.match(/(\d+)\s*(နာရီ|h|hr)/i);
    const mMatch = detail.match(/(\d+)\s*(မိနစ်|m|min)/i);
    if (hMatch) sleepMin += parseInt(hMatch[1], 10) * 60;
    if (mMatch) sleepMin += parseInt(mMatch[1], 10);
    if (!hMatch && !mMatch) {
      const num = parseFloat(detail);
      if (!isNaN(num)) sleepMin = num <= 12 ? Math.round(num * 60) : Math.round(num);
    }
  }

  if (editId) {
    const idx = child.dailyLogs.findIndex(d => d.id === editId);
    if (idx !== -1) {
      child.dailyLogs[idx] = { ...child.dailyLogs[idx], type, time, detail, rawDetail, sleepMin, bottleMl };
    }
    cancelEditDaily();
    showToast('✅ မှတ်တမ်း ပြင်ဆင်ပြီးပါပြီ');
  } else {
    const isTwinBatch = document.getElementById('twinBatchCheckbox')?.checked && store.children.length > 1;
    const targets = isTwinBatch ? store.children : [child];
    targets.forEach((tChild, idx) => {
      tChild.dailyLogs.unshift({ id: 'd_' + (Date.now() + idx), type, time, detail, rawDetail, sleepMin, bottleMl });
      tChild.dailyLogs.sort((a, b) => new Date(b.time.replace(' ', 'T')) - new Date(a.time.replace(' ', 'T')));
    });
    document.getElementById('dDetail').value = '';
    showToast(isTwinBatch
      ? `👯 ကလေး ${targets.length} ဦးလုံးအတွက် ${type} မှတ်တမ်းသိမ်းပြီးပါပြီ`
      : `✅ ${type} မှတ်တမ်းသိမ်းပြီးပါပြီ`);
  }

  child.dailyLogs.sort((a, b) => new Date(b.time.replace(' ', 'T')) - new Date(a.time.replace(' ', 'T')));
  saveStore();
  renderDaily();
}

function deleteDaily(id) {
  if (!confirm('ဤမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.dailyLogs = child.dailyLogs.filter(d => d.id !== id);
  saveStore();
  renderDaily();
  showToast('🗑️ မှတ်တမ်း ဖျက်ပြီးပါပြီ');
}

function clearDailyDateFilter() {
  const el = document.getElementById('dailyFilterDate');
  if (el) el.value = '';
  renderDaily();
}

function renderDaily() {
  const child = getActiveChild();
  if (!child) return;
  const logs = child.dailyLogs || [];
  const today = getLocalDateStr();
  const yestObj = new Date();
  yestObj.setDate(yestObj.getDate() - 1);
  const yesterday = getLocalDateStr(yestObj);

  const filterDate = document.getElementById('dailyFilterDate')?.value || '';
  const targetDateForGrid = filterDate || today;

  renderPredictors();
  updateLastBreastIndicator();
  render24hTimeline(logs, targetDateForGrid);
  renderStockItems();
  renderExpenses();
  renderParentShiftAndTwinBox();
  renderBreastmilkStash();
  renderSafetyChecklist();
  renderAntibioticCourses();
  evaluateSymptomGuide();
  renderTwinComparisonAndRoutine();
  renderRecipeStoryLibrary();
  calculateSafeMedDose();
  renderMonthlyCalendar();
  renderScheduledAlarms();
  refreshTargetedSuite();

  const todayLogs = logs.filter(l => l.time.startsWith(today));
  const yestLogs = logs.filter(l => l.time.startsWith(yesterday));

  const milkLogs = todayLogs.filter(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်');
  const yestMilkCount = yestLogs.filter(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်').length;
  const totalMl = milkLogs.reduce((acc, l) => acc + (l.bottleMl || 0), 0);

  // Daily Hydration & Milk Target Progress
  const hydBox = document.getElementById('hydrationTargetBox');
  if (hydBox) {
    const wLogs = (child.growthLogs || []).filter(g => g.weight != null);
    const latestW = wLogs.length ? wLogs[wLogs.length - 1].weight : (child.birthWeight || 4.0);
    const targetMl = Math.min(950, Math.round(latestW * 150));
    const estTotalMl = totalMl + (todayLogs.filter(l => l.type === 'မိခင်နို့တိုက်').length * 80);
    const pct = Math.min(100, Math.round((estTotalMl / targetMl) * 100));
    hydBox.innerHTML = `
      <div class="hydration-bar-wrap">
        <div style="display:flex; justify-content:space-between; font-size:0.78rem; font-weight:700;">
          <span>💧 တစ်နေ့တာ နို့/ရေဓာတ် ပန်းတိုင် (${latestW} kg အရ)</span>
          <span style="color:var(--primary);">~${estTotalMl} / ${targetMl} ml (${pct}%)</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
      </div>`;
  }

  // Sleep & Day vs Night Sleep Analytics
  const sleepLogs = todayLogs.filter(l => l.type === 'အိပ်ချိန်');
  const totalSleepMin = sleepLogs.reduce((acc, l) => acc + (l.sleepMin || 0), 0);
  const yestSleepMin = yestLogs.filter(l => l.type === 'အိပ်ချိန်').reduce((acc, l) => acc + (l.sleepMin || 0), 0);
  const sH = Math.floor(totalSleepMin / 60);
  const sM = totalSleepMin % 60;

  let daySleepMin = 0, nightSleepMin = 0;
  sleepLogs.forEach(s => {
    const hr = parseInt(s.time.slice(11, 13), 10);
    if (hr >= 7 && hr < 19) daySleepMin += (s.sleepMin || 0);
    else nightSleepMin += (s.sleepMin || 0);
  });
  const dnBox = document.getElementById('dayNightSleepBox');
  if (dnBox) {
    dnBox.innerHTML = `
      <div class="day-night-box">
        <span>☀️ <strong>နေ့ခင်းအိပ် (Naps):</strong> ${(daySleepMin / 60).toFixed(1)} နာရီ</span>
        <span>🌙 <strong>ညဘက်အိပ် (Night):</strong> ${(nightSleepMin / 60).toFixed(1)} နာရီ</span>
      </div>`;
  }

  const diaperLogs = todayLogs.filter(l => l.type === 'ဆီး/ဝမ်း');
  const wetCount = diaperLogs.filter(l => l.detail.includes('ဆီး')).length;
  const dirtyCount = diaperLogs.filter(l => l.detail.includes('ဝမ်း')).length;
  const yestWetCount = yestLogs.filter(l => l.type === 'ဆီး/ဝမ်း' && l.detail.includes('ဆီး')).length;

  const solidLogs = todayLogs.filter(l => l.type === 'ဖြည့်စွက်စာ');

  const glanceEl = document.getElementById('todayGlanceGrid');
  if (glanceEl) {
    glanceEl.innerHTML = `
      <div class="glance-item glance-pink">
        <div class="glance-label">🍼 နို့တိုက်အကြိမ်</div>
        <div class="glance-val">${milkLogs.length} ကြိမ်</div>
        <div class="glance-sub">${totalMl > 0 ? `${totalMl} ml · ` : ''}မနေ့က ${yestMilkCount} ကြိမ်</div>
      </div>
      <div class="glance-item glance-purple">
        <div class="glance-label">😴 အိပ်ချိန်စုစုပေါင်း</div>
        <div class="glance-val">${totalSleepMin > 0 ? `${sH}နာရီ ${sM}မိနစ်` : `${sleepLogs.length} ကြိမ်`}</div>
        <div class="glance-sub">မနေ့က ${(yestSleepMin / 60).toFixed(1)} နာရီ</div>
      </div>
      <div class="glance-item glance-amber">
        <div class="glance-label">🧷 ဆီး / ဝမ်း</div>
        <div class="glance-val">${diaperLogs.length} ကြိမ်</div>
        <div class="glance-sub">ဆီး ${wetCount} (မနေ့က ${yestWetCount}) · ဝမ်း ${dirtyCount}</div>
      </div>
      <div class="glance-item glance-green">
        <div class="glance-label">🥣 ဖြည့်စွက်စာ</div>
        <div class="glance-val">${solidLogs.length} ကြိမ်</div>
        <div class="glance-sub">ဒီနေ့ ကျွေးပြီး</div>
      </div>
    `;
  }

  const insightEl = document.getElementById('dailyInsightBox');
  if (insightEl) {
    const currentHour = new Date().getHours();
    if (currentHour >= 14 && yestWetCount >= 4 && wetCount <= 1) {
      insightEl.innerHTML = `<div class="reminder-banner" style="margin-bottom:0;">💧 <strong>သတိပြုရန်:</strong> ဒီနေ့ ဆီးသွားသည့်အကြိမ်ရေ ယမန်နေ့ထက် နည်းနေပါသည်။ ကလေး ရေဓာတ်ပြည့်ဝစေရန် နို့/ရေ ပိုတိုက်ပေးပါ။</div>`;
    } else {
      insightEl.innerHTML = '';
    }
  }

  const totalCountEl = document.getElementById('totalDailyCount');
  if (totalCountEl) totalCountEl.textContent = logs.length;

  const visibleLogs = filterDate ? logs.filter(l => l.time.startsWith(filterDate)) : logs;

  document.getElementById('dailyList').innerHTML = visibleLogs.length === 0
    ? `<div class="empty-state"><div class="icon">🍼</div><p>${filterDate ? filterDate + ' ရက်စွဲတွင် မှတ်တမ်းမရှိပါ' : 'နေ့စဉ် မှတ်တမ်း မရှိသေးပါ'}</p></div>`
    : visibleLogs.map(d => `
      <div class="list-item">
        <div style="flex:1;">
          <div style="font-weight:700; font-size:0.9rem;">${d.type} · <span style="color:var(--primary);">${d.time}</span></div>
          <div style="font-size:0.85rem; color:var(--muted);">${d.detail || '-'}</div>
        </div>
        <div style="display:flex; gap:4px;">
          <button class="btn-sm" style="background:var(--primary-light); color:var(--primary);" onclick="editDailyLog('${d.id}')">ပြင်</button>
          <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteDaily('${d.id}')">ဖျက်</button>
        </div>
      </div>`).join('');

  drawSleepChart(logs);
}


function switchDailyChartMetric(metric) {
  activeDailyChartMetric = metric;
  document.getElementById('dChartTabSleep')?.classList.toggle('active', metric === 'sleep');
  document.getElementById('dChartTabFeed')?.classList.toggle('active', metric === 'feed');
  document.getElementById('dChartTabDiaper')?.classList.toggle('active', metric === 'diaper');
  renderDaily();
}

function drawSleepChart(logs) {
  const canvas = document.getElementById('sleepChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const isDark = document.body.classList.contains('dark');
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const metric = activeDailyChartMetric || 'sleep';
  const barColor = metric === 'sleep'
    ? (isDark ? '#a78bfa' : '#7c3aed')
    : metric === 'feed'
      ? (isDark ? '#f472b6' : '#ec4899')
      : (isDark ? '#fbbf24' : '#f59e0b');
  const unitSuffix = metric === 'sleep' ? 'h' : 'x';
  const rangeVal = document.getElementById('sleepChartRange')?.value || '7';

  const getMetricValue = (filteredLogs) => {
    if (metric === 'sleep') {
      const mins = filteredLogs.filter(l => l.type === 'အိပ်ချိန်').reduce((a, l) => a + (l.sleepMin || 0), 0);
      return +(mins / 60).toFixed(1);
    } else if (metric === 'feed') {
      return filteredLogs.filter(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်').length;
    } else {
      return filteredLogs.filter(l => l.type === 'ဆီး/ဝမ်း').length;
    }
  };

  let buckets = [];
  if (rangeVal === 'all') {
    const monthKeys = [...new Set(logs.map(l => l.time.slice(0, 7)))].sort();
    buckets = monthKeys.length > 0
      ? monthKeys.map(m => ({ label: m.slice(2), val: getMetricValue(logs.filter(l => l.time.startsWith(m))) }))
      : [{ label: getLocalDateStr().slice(2, 7), val: 0 }];
  } else {
    const numDays = parseInt(rangeVal, 10) || 7;
    for (let i = numDays - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = getLocalDateStr(d);
      const label = numDays <= 14 ? key.slice(5) : key.slice(8);
      buckets.push({ label, val: getMetricValue(logs.filter(l => l.time.startsWith(key))) });
    }
  }

  const avgVal = buckets.length ? (buckets.reduce((s, b) => s + b.val, 0) / buckets.length).toFixed(1) : 0;
  const sumEl = document.getElementById('dailyChartSummaryText');
  if (sumEl) {
    const labelMap = { sleep: 'ပျမ်းမျှ အိပ်ချိန်', feed: 'ပျမ်းမျှ နို့တိုက်အကြိမ်', diaper: 'ပျမ်းမျှ ဆီး/ဝမ်း အကြိမ်' };
    sumEl.textContent = `📊 ${labelMap[metric]}: ${avgVal}${unitSuffix} / ရက်`;
  }

  const maxV = Math.max(metric === 'sleep' ? 12 : 8, ...buckets.map(d => d.val));
  const padL = 28, padR = 14, padT = 22, padB = 26;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;
  const slotW = chartW / buckets.length;
  const barW = Math.max(4, slotW * 0.55);

  ctx.strokeStyle = isDark ? '#334155' : '#e2e8f0';
  ctx.beginPath();
  ctx.moveTo(padL, padT + chartH);
  ctx.lineTo(padL + chartW, padT + chartH);
  ctx.stroke();

  buckets.forEach((d, i) => {
    const x = padL + i * slotW + (slotW - barW) / 2;
    const bh = (d.val / maxV) * chartH;
    const y = padT + chartH - bh;

    ctx.fillStyle = barColor;
    ctx.fillRect(x, y, barW, bh);

    ctx.fillStyle = textColor;
    ctx.font = buckets.length > 15 ? '8px sans-serif' : '10px sans-serif';
    ctx.textAlign = 'center';
    if (buckets.length <= 15 || i % 2 === 0) {
      ctx.fillText(d.label, x + barW / 2, H - 8);
    }
    if (d.val > 0 && buckets.length <= 15) {
      ctx.fillText(`${d.val}${unitSuffix}`, x + barW / 2, y - 4);
    }
  });
}

// ===== 1. Vaccines =====
function renderVaccines() {
  const child = getActiveChild();
  if (!child) return;
  let doneCount = 0;
  const html = MYANMAR_VACCINES.map(v => {
    const isDone = !!child.vaccinesDone[v.id];
    if (isDone) doneCount++;
    const dueDate = addMonthsToDate(child.dob, v.ageMonths);
    const isOverdue = !isDone && new Date(dueDate) < new Date();
    const isSoon = !isDone && !isOverdue && (new Date(dueDate) - new Date()) / (1000*60*60*24) <= 14;
    return `
      <div class="list-item">
        <div style="display:flex; gap:10px; align-items:flex-start; flex:1;">
          <input type="checkbox" class="check-box" ${isDone ? 'checked' : ''} onchange="toggleVaccine('${v.id}')" />
          <div>
            <div style="font-weight:700; font-size:0.9rem;">${v.ageLabel}</div>
            <div style="font-size:0.82rem; color:var(--muted);">${v.name}</div>
            <div style="font-size:0.8rem; margin-top:2px;">
              ${isDone
                ? `<span class="badge badge-success">✅ ထိုးပြီး ${child.vaccinesDone[v.id]}</span>`
                : isOverdue
                  ? `<span class="badge badge-danger">⏰ ကျော်လွန် - ${dueDate}</span>`
                  : isSoon
                    ? `<span class="badge badge-warning">📅 မကြာမီ - ${dueDate}</span>`
                    : `<span class="badge badge-info">📅 ${dueDate}</span>`}
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
  document.getElementById('vaccineList').innerHTML = html;
  document.getElementById('vacProgressBadge').textContent = `${doneCount}/${MYANMAR_VACCINES.length}`;
}

function toggleVaccine(vacId) {
  const child = getActiveChild();
  if (child.vaccinesDone[vacId]) delete child.vaccinesDone[vacId];
  else child.vaccinesDone[vacId] = getLocalDateStr();
  saveStore();
  renderAll();
  checkVaccineReminders();
  showToast('💉 ကာကွယ်ဆေးမှတ်တမ်း ပြင်ဆင်ပြီးပါပြီ');
}

function checkVaccineReminders() {
  const banner = document.getElementById('reminderBanner');
  if (!banner) return;
  const child = getActiveChild();
  if (!child) { banner.innerHTML = ''; return; }

  const dueSoon = MYANMAR_VACCINES.filter(v => {
    if (child.vaccinesDone[v.id]) return false;
    const due = new Date(addMonthsToDate(child.dob, v.ageMonths));
    return (due - new Date()) / (1000 * 60 * 60 * 24) <= 14;
  });

  if (dueSoon.length === 0) {
    banner.innerHTML = '';
    return;
  }
  const items = dueSoon.map(v => {
    const due = addMonthsToDate(child.dob, v.ageMonths);
    const overdue = new Date(due) < new Date();
    return `${overdue ? '⚠️ ကျော်လွန်' : '📅'} ${v.ageLabel} (${due})`;
  }).join(' · ');
  banner.innerHTML = `<div class="reminder-banner"><strong>ကာကွယ်ဆေး သတိပေးချက်:</strong> ${items}</div>`;
}

// ===== 2. Growth (Weight, Height & Head Size Charts) =====
function switchGrowthChartMetric(metric) {
  activeGrowthMetric = metric;
  document.getElementById('gChartTabWeight').classList.toggle('active', metric === 'weight');
  document.getElementById('gChartTabHeight').classList.toggle('active', metric === 'height');
  document.getElementById('gChartTabHead').classList.toggle('active', metric === 'head');
  renderGrowth();
}

function addGrowth() {
  const child = getActiveChild();
  const date = document.getElementById('gDate').value;
  const weight = fromInputWeight(document.getElementById('gWeight').value);
  const height = fromInputLength(document.getElementById('gHeight').value);
  const head = fromInputLength(document.getElementById('gHead').value);

  if (!date || (weight == null && height == null && head == null)) {
    alert('ရက်စွဲနှင့် တိုင်းတာချက် အနည်းဆုံး တစ်ခု ထည့်သွင်းပါ။');
    return;
  }
  child.growthLogs.push({ id: 'g_' + Date.now(), date, weight, height, head });
  child.growthLogs.sort((a, b) => new Date(a.date) - new Date(b.date));
  saveStore();
  document.getElementById('gWeight').value = '';
  document.getElementById('gHeight').value = '';
  document.getElementById('gHead').value = '';
  renderGrowth();
  updateDoseHint();
  showToast('📏 ကြီးထွားမှု မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteGrowth(id) {
  if (!confirm('ဤတိုင်းတာမှု မှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.growthLogs = child.growthLogs.filter(g => g.id !== id);
  saveStore();
  renderGrowth();
  updateDoseHint();
}

function getClosestRef(table, ageM) {
  const keys = Object.keys(table).map(Number).sort((a, b) => a - b);
  let closest = keys[0], minDiff = Math.abs(ageM - closest);
  for (const k of keys) {
    const d = Math.abs(ageM - k);
    if (d < minDiff) { minDiff = d; closest = k; }
  }
  return { age: closest, value: table[closest] };
}

function evaluateWHO(child, logs) {
  const latestWithWeight = logs.slice().reverse().find(l => l.weight != null);
  if (!latestWithWeight) {
    return `<div class="empty-state"><div class="icon">📏</div><p>WHO စံနှုန်းစစ်ဆေးရန် ကိုယ်အလေးချိန် ထည့်သွင်းပါ</p></div>`;
  }
  const ageM = getAgeInMonths(child.dob, latestWithWeight.date);
  const isBoy = child.gender === 'boy';
  const wRef = getClosestRef(isBoy ? WHO_WEIGHT_BOY : WHO_WEIGHT_GIRL, ageM);
  const expected = wRef.value;

  const lmsRes = computeWhoZScoreAndPercentile(child.gender, ageM, latestWithWeight.weight);
  let statusHtml = '';
  if (lmsRes.z < -2) {
    statusHtml = `<span class="badge badge-danger">⚠️ ကိုယ်အလေးချိန် နည်းနေသည် (Z-Score: ${lmsRes.z} | ${lmsRes.percentile}th Percentile)</span>`;
  } else if (lmsRes.z > 2) {
    statusHtml = `<span class="badge badge-warning">⚠️ ကိုယ်အလေးချိန် များနေသည် (Z-Score: +${lmsRes.z} | ${lmsRes.percentile}th Percentile)</span>`;
  } else {
    statusHtml = `<span class="badge badge-success">✅ ပုံမှန်ကြီးထွားမှု (Z-Score: ${lmsRes.z >= 0 ? '+' + lmsRes.z : lmsRes.z} | WHO ${lmsRes.percentile}th Percentile)</span>`;
  }

  const latestHeight = logs.slice().reverse().find(l => l.height != null);
  const latestHead = logs.slice().reverse().find(l => l.head != null);
  let extra = '';
  if (latestHeight) {
    const hRef = getClosestRef(isBoy ? WHO_LENGTH_BOY : WHO_LENGTH_GIRL, getAgeInMonths(child.dob, latestHeight.date));
    extra += `<div style="margin-top:4px;">အရပ်: <strong>${formatLength(latestHeight.height)}</strong> (WHO ပျမ်းမျှ ~${formatLength(hRef.value)} @ ${hRef.age} လ)</div>`;
  }
  if (latestHead) {
    const hdRef = getClosestRef(isBoy ? WHO_HEAD_BOY : WHO_HEAD_GIRL, getAgeInMonths(child.dob, latestHead.date));
    extra += `<div style="margin-top:4px;">ဦးခေါင်းလုံးပတ်: <strong>${formatLength(latestHead.head)}</strong> (WHO ပျမ်းမျှ ~${formatLength(hdRef.value)} @ ${hdRef.age} လ)</div>`;
  }

  return `
    <div style="background:var(--bg); padding:10px; border-radius:10px; font-size:0.85rem;">
      <div>${statusHtml}</div>
      <div style="margin-top:5px;">နောက်ဆုံးတိုင်းတာချက် (${latestWithWeight.date}) — အသက် ~${ageM.toFixed(1)} လ</div>
      <div>ကိုယ်အလေးချိန်: <strong>${formatWeight(latestWithWeight.weight)}</strong> | WHO ပျမ်းမျှ (${wRef.age} လ): <strong>${formatWeight(expected)}</strong></div>
      ${extra}
    </div>`;
}

function renderGrowth() {
  const child = getActiveChild();
  if (!child) return;
  const logs = child.growthLogs || [];
  document.getElementById('whoAssessment').innerHTML = evaluateWHO(child, logs);

  document.getElementById('growthList').innerHTML = logs.length === 0
    ? `<div class="empty-state"><div class="icon">📊</div><p>တိုင်းတာမှု မှတ်တမ်း မရှိသေးပါ</p></div>`
    : logs.slice().reverse().map(g => `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.9rem;">📅 ${g.date} (အသက် ${getAgeInMonths(child.dob, g.date)} လ)</div>
          <div style="font-size:0.85rem;">
            ${g.weight != null ? `⚖️ ${formatWeight(g.weight)}` : ''}
            ${g.height != null ? ` | 📏 ${formatLength(g.height)}` : ''}
            ${g.head != null ? ` | 🗣️ ${formatLength(g.head)}` : ''}
          </div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteGrowth('${g.id}')">ဖျက်</button>
      </div>`).join('');

  drawGrowthCanvas(logs, child);
}

function drawGrowthCanvas(logs, child) {
  const canvas = document.getElementById('growthChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const isDark = document.body.classList.contains('dark');
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const axisColor = isDark ? '#475569' : '#cbd5e1';
  const lineColor = activeGrowthMetric === 'weight' ? '#0284c7' : (activeGrowthMetric === 'height' ? '#16a34a' : '#8b5cf6');
  const pointColor = '#ec4899';
  const refColor = isDark ? '#64748b' : '#94a3b8';

  const validLogs = logs.filter(l => l[activeGrowthMetric] != null);
  if (validLogs.length === 0) {
    ctx.fillStyle = textColor;
    ctx.font = '13px sans-serif';
    ctx.fillText('ဂရပ်ပြသရန် တိုင်းတာမှု မှတ်တမ်းထည့်ပါ', 55, H / 2);
    return;
  }

  const pad = 38;
  const w = W - pad * 2;
  const h = H - pad * 2;
  const vals = validLogs.map(l => l[activeGrowthMetric]);
  const margin = activeGrowthMetric === 'weight' ? 2.2 : 5.5;
  const minV = Math.max(0, Math.floor(Math.min(...vals) - margin));
  const maxV = Math.ceil(Math.max(...vals) + margin);

  ctx.strokeStyle = axisColor;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad, pad);
  ctx.lineTo(pad, pad + h);
  ctx.lineTo(pad + w, pad + h);
  ctx.stroke();

  if (child) {
    const isBoy = child.gender === 'boy';
    const table = activeGrowthMetric === 'weight'
      ? (isBoy ? WHO_WEIGHT_BOY : WHO_WEIGHT_GIRL)
      : activeGrowthMetric === 'height'
        ? (isBoy ? WHO_LENGTH_BOY : WHO_LENGTH_GIRL)
        : (isBoy ? WHO_HEAD_BOY : WHO_HEAD_GIRL);

    // WHO 3rd - 97th Percentile Shaded Normal Band
    const bandRatio = activeGrowthMetric === 'weight' ? 0.16 : 0.065;
    const coords97 = [];
    const coords3 = [];
    validLogs.forEach((l, i) => {
      const ageM = getAgeInMonths(child.dob, l.date);
      const ref = getClosestRef(table, ageM).value;
      const x = pad + (validLogs.length === 1 ? w / 2 : (i / (validLogs.length - 1)) * w);
      const y97 = pad + h - (((ref * (1 + bandRatio)) - minV) / (maxV - minV || 1)) * h;
      const y3 = pad + h - (((ref * (1 - bandRatio)) - minV) / (maxV - minV || 1)) * h;
      coords97.push({ x, y: Math.max(pad, Math.min(pad + h, y97)) });
      coords3.push({ x, y: Math.max(pad, Math.min(pad + h, y3)) });
    });

    if (coords97.length > 1) {
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.10)' : 'rgba(2, 132, 199, 0.08)';
      ctx.beginPath();
      coords97.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      for (let idx = coords3.length - 1; idx >= 0; idx--) {
        ctx.lineTo(coords3[idx].x, coords3[idx].y);
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.45)' : 'rgba(100, 116, 139, 0.4)';
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      coords97.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.stroke();

      ctx.beginPath();
      coords3.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 50th Percentile WHO Median Curve
    ctx.strokeStyle = refColor;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    validLogs.forEach((l, i) => {
      const ageM = getAgeInMonths(child.dob, l.date);
      const ref = getClosestRef(table, ageM).value;
      const x = pad + (validLogs.length === 1 ? w / 2 : (i / (validLogs.length - 1)) * w);
      const y = pad + h - ((ref - minV) / (maxV - minV || 1)) * h;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = textColor;
    ctx.font = '10px sans-serif';
    ctx.fillText('WHO Band: 3rd – 50th – 97th Percentile', pad + 4, pad - 10);
  }

  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  validLogs.forEach((l, i) => {
    const x = pad + (validLogs.length === 1 ? w / 2 : (i / (validLogs.length - 1)) * w);
    const y = pad + h - ((l[activeGrowthMetric] - minV) / (maxV - minV || 1)) * h;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  validLogs.forEach((l, i) => {
    const x = pad + (validLogs.length === 1 ? w / 2 : (i / (validLogs.length - 1)) * w);
    const y = pad + h - ((l[activeGrowthMetric] - minV) / (maxV - minV || 1)) * h;
    ctx.fillStyle = pointColor;
    ctx.beginPath();
    ctx.arc(x, y, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isDark ? '#f1f5f9' : '#1e293b';
    ctx.font = '11px sans-serif';
    const labelStr = activeGrowthMetric === 'weight'
      ? formatWeight(l.weight).replace(' ', '')
      : formatLength(l[activeGrowthMetric]).replace(' ', '');
    ctx.fillText(labelStr, x - 16, y - 8);
  });
}

// ===== 4. Milestones, Baby Teeth Chart & Solid Food Allergy =====
function toggleTooth(toothId) {
  const child = getActiveChild();
  if (!child) return;
  child.teethErupted = child.teethErupted || {};
  if (child.teethErupted[toothId]) {
    delete child.teethErupted[toothId];
    showToast('🦷 သွားမှတ်တမ်း ဖြုတ်လိုက်ပါပြီ');
  } else {
    child.teethErupted[toothId] = getLocalDateStr();
    showToast('🦷 သွားအသစ် စပေါက်ကြောင်း မှတ်သားပြီးပါပြီ');
  }
  saveStore();
  renderMilestones();
}

function renderBabyTeethChart(child) {
  const container = document.getElementById('babyTeethChart');
  const badge = document.getElementById('teethCountBadge');
  if (!container) return;
  const erupted = child.teethErupted || {};
  const count = Object.keys(erupted).length;
  if (badge) badge.textContent = `${count}/20 ချောင်း`;

  const renderRow = (list) => list.map(t => {
    const dateStr = erupted[t.id];
    return `
      <button type="button" class="tooth-btn ${dateStr ? 'erupted' : ''}" onclick="toggleTooth('${t.id}')" title="${dateStr || 'မပေါက်သေးပါ'}">
        <span>${dateStr ? '🦷' : '○'}</span>
        <span>${t.label}</span>
      </button>`;
  }).join('');

  container.innerHTML = `
    <div class="teeth-arch-label">▲ အပေါ်သွားတန်း (ညာ ◄ ► ဘယ်)</div>
    <div class="teeth-row">${renderRow(UPPER_TEETH)}</div>
    <div class="teeth-row">${renderRow(LOWER_TEETH)}</div>
    <div class="teeth-arch-label">▼ အောက်သွားတန်း (ညာ ◄ ► ဘယ်)</div>
  `;
}

function renderMilestones() {
  const child = getActiveChild();
  if (!child) return;

  renderBabyTeethChart(child);

  document.getElementById('milestoneList').innerHTML = MILESTONES_DATA.map(m => {
    const done = !!child.milestonesDone[m.id];
    return `
      <div class="list-item">
        <div style="display:flex; gap:10px; align-items:flex-start; flex:1;">
          <input type="checkbox" class="check-box" ${done ? 'checked' : ''} onchange="toggleMilestone('${m.id}')" />
          <div>
            <div style="font-weight:700;">${m.age}</div>
            <div style="font-size:0.85rem; color:var(--muted);">${m.text}</div>
          </div>
        </div>
      </div>`;
  }).join('');

  const foods = child.foodTrials || [];
  document.getElementById('foodTrialList').innerHTML = foods.length === 0 ? '' : foods.map(f => {
    const badge = f.reaction === 'allergy'
      ? `<span class="badge badge-danger">🚨 ဓာတ်မတည့်ပါ</span>`
      : f.reaction === 'mild'
        ? `<span class="badge badge-warning">⚠️ အနည်းငယ်မတည့်</span>`
        : `<span class="badge badge-success">✅ အဆင်ပြေ</span>`;
    return `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.9rem;">🥣 ${f.name} · ${badge}</div>
          <div style="font-size:0.8rem; color:var(--muted);">${f.date}${f.note ? ' — ' + f.note : ''}</div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteFoodTrial('${f.id}')">ဖျက်</button>
      </div>`;
  }).join('');

  document.getElementById('memoryList').innerHTML = (child.memoryNotes || []).map(n => `
    <div class="list-item">
      <div><strong>✨ ${n.date}:</strong> ${n.note}</div>
      <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteMemory('${n.id}')">ဖျက်</button>
    </div>`).join('') || '';
}

function toggleMilestone(id) {
  const child = getActiveChild();
  if (child.milestonesDone[id]) delete child.milestonesDone[id];
  else child.milestonesDone[id] = true;
  saveStore();
  renderMilestones();
  showToast('🌟 ဖွံ့ဖြိုးမှု မှတ်တိုင် သိမ်းပြီးပါပြီ');
}

function addFoodTrial() {
  const child = getActiveChild();
  const date = document.getElementById('fDate').value;
  const name = document.getElementById('fName').value.trim();
  const reaction = document.getElementById('fReaction').value;
  const note = document.getElementById('fNote').value.trim();
  if (!date || !name) {
    alert('ရက်စွဲနှင့် အစားအစာအမည် ဖြည့်ပါ။');
    return;
  }
  child.foodTrials = child.foodTrials || [];
  child.foodTrials.unshift({ id: 'ft_' + Date.now(), date, name, reaction, note });
  saveStore();
  document.getElementById('fName').value = '';
  document.getElementById('fNote').value = '';
  renderMilestones();
  showToast('🥣 ဖြည့်စွက်စာ မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteFoodTrial(id) {
  if (!confirm('ဤမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.foodTrials = (child.foodTrials || []).filter(f => f.id !== id);
  saveStore();
  renderMilestones();
}

function addMemoryNote() {
  const child = getActiveChild();
  const date = document.getElementById('mDate').value;
  const note = document.getElementById('mNote').value.trim();
  if (!date || !note) {
    alert('နေ့စွဲနှင့် အကြောင်းအရာ ဖြည့်ပါ။');
    return;
  }
  child.memoryNotes = child.memoryNotes || [];
  child.memoryNotes.unshift({ id: 'mem_' + Date.now(), date, note });
  saveStore();
  document.getElementById('mNote').value = '';
  renderMilestones();
  showToast('📝 အမှတ်တရ မှတ်စု သိမ်းပြီးပါပြီ');
}

function deleteMemory(id) {
  if (!confirm('ဤအမှတ်တရ မှတ်စုကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.memoryNotes = (child.memoryNotes || []).filter(n => n.id !== id);
  saveStore();
  renderMilestones();
}

// ===== 5. Health, Doctor Visits, Medication Cooldown & Jaundice =====
function addDoctorVisit() {
  const child = getActiveChild();
  const date = document.getElementById('docDate').value;
  const docName = document.getElementById('docName').value.trim();
  const diag = document.getElementById('docDiag').value.trim();
  const followup = document.getElementById('docFollowup').value;
  if (!date || (!docName && !diag)) {
    alert('ရက်စွဲနှင့် ဆရာဝန်အမည် သို့မဟုတ် ရောဂါမှတ်ချက် ဖြည့်ပါ။');
    return;
  }
  child.doctorVisits = child.doctorVisits || [];
  child.doctorVisits.unshift({ id: 'doc_' + Date.now(), date, docName, diag, followup });
  saveStore();
  document.getElementById('docName').value = '';
  document.getElementById('docDiag').value = '';
  document.getElementById('docFollowup').value = '';
  renderHealth();
  renderDoctorFollowupBanner(child);
  showToast('🩺 ဆေးခန်းမှတ်တမ်း သိမ်းပြီးပါပြီ');
}

function deleteDoctorVisit(id) {
  if (!confirm('ဤဆေးခန်းမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.doctorVisits = (child.doctorVisits || []).filter(v => v.id !== id);
  saveStore();
  renderHealth();
  renderDoctorFollowupBanner(child);
}

function renderMedCooldown() {
  const banner = document.getElementById('medCooldownBanner');
  if (!banner) return;
  const child = getActiveChild();
  const medLogs = (child?.healthLogs || []).filter(h => h.cooldownHrs && h.cooldownHrs > 0 && h.med);
  if (medLogs.length === 0) {
    banner.innerHTML = '';
    return;
  }
  const latest = medLogs[0];
  const givenDate = new Date(latest.time.replace(' ', 'T'));
  const nextDoseDate = new Date(givenDate.getTime() + latest.cooldownHrs * 3600000);
  const diffMin = Math.round((nextDoseDate.getTime() - Date.now()) / 60000);
  const nextTimeStr = `${String(nextDoseDate.getHours()).padStart(2, '0')}:${String(nextDoseDate.getMinutes()).padStart(2, '0')}`;

  if (diffMin > 0) {
    const h = Math.floor(diffMin / 60);
    const m = diffMin % 60;
    banner.innerHTML = `
      <div class="cooldown-card">
        <div style="font-size:0.8rem; font-weight:700; color:var(--primary);">⏳ သောက်ဆေး Cooldown စောင့်ကြည့်ချက်</div>
        <div style="font-size:0.92rem; font-weight:700; margin-top:2px;">နောက်တစ်ကြိမ် ဆေးတိုက်ရန် ${h > 0 ? `${h} နာရီ ` : ''}${m} မိနစ် လိုပါသေးသည် (${nextTimeStr} မှတိုက်ရန်)</div>
        <div style="font-size:0.78rem; color:var(--muted);">နောက်ဆုံးတိုက်ခဲ့သည့်ဆေး: ${latest.med} (${latest.time.slice(11, 16)})</div>
      </div>`;
  } else {
    banner.innerHTML = `
      <div class="cooldown-card ready">
        <div style="font-size:0.82rem; font-weight:700; color:var(--success);">✅ ဆေးတိုက်ရန် သတ်မှတ်အချိန် (${latest.cooldownHrs} နာရီ) ပြည့်ပါပြီ</div>
        <div style="font-size:0.8rem; color:var(--muted);">လိုအပ်ပါက (${latest.med}) ထပ်မံတိုက်ကျွေးနိုင်ပါပြီ</div>
      </div>`;
  }
}

function addJaundiceLog() {
  const child = getActiveChild();
  const date = document.getElementById('jDate').value;
  const level = document.getElementById('jLevel').value;
  const note = document.getElementById('jNote').value.trim();
  if (!date) {
    alert('စစ်ဆေးသည့် ရက်စွဲ ရွေးပါ။');
    return;
  }
  child.jaundiceLogs = child.jaundiceLogs || [];
  child.jaundiceLogs.unshift({ id: 'j_' + Date.now(), date, level, note });
  saveStore();
  document.getElementById('jNote').value = '';
  renderHealth();
  showToast('☀️ အသားဝါ မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteJaundice(id) {
  if (!confirm('ဤမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.jaundiceLogs = (child.jaundiceLogs || []).filter(j => j.id !== id);
  saveStore();
  renderHealth();
}

function addHealthLog() {
  const child = getActiveChild();
  const time = document.getElementById('hTime').value.replace('T', ' ');
  let tempVal = parseFloat(document.getElementById('hTemp').value);
  const unit = (document.getElementById('hTempUnit') || { value: 'C' }).value;
  const med = document.getElementById('hMed').value.trim();
  const cooldownHrs = parseInt(document.getElementById('hCooldownHrs')?.value || '0', 10);

  if ((!tempVal && tempVal !== 0) && !med) {
    alert('ကိုယ်အပူချိန် သို့မဟုတ် ဆေးမှတ်တမ်း တစ်ခုခုဖြည့်ပါ။');
    return;
  }
  let tempF = null, tempC = null, displayTemp = null;
  if (!isNaN(tempVal)) {
    if (unit === 'C') {
      tempC = tempVal;
      tempF = +(tempVal * 9 / 5 + 32).toFixed(1);
      displayTemp = `${tempVal}°C (${tempF}°F)`;
    } else {
      tempF = tempVal;
      tempC = +((tempVal - 32) * 5 / 9).toFixed(1);
      displayTemp = `${tempVal}°F (${tempC}°C)`;
    }
  }
  child.healthLogs.unshift({ id: 'h_' + Date.now(), time, temp: tempF, tempC, unit, displayTemp, med, cooldownHrs });
  saveStore();
  document.getElementById('hTemp').value = '';
  document.getElementById('hMed').value = '';
  renderHealth();
  if (cooldownHrs > 0 && med) { scheduleNativeReminder(Date.now() % 100000, '💊 ဆေးတိုက်ချိန်တန်ပါပြီ', `${child.name} အတွက် ${med} တိုက်ကျွေးရန် အချိန်ရောက်ပါပြီ`, new Date(Date.now() + cooldownHrs * 3600000)); }
  showToast('💊 ကျန်းမာရေး မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteHealth(id) {
  if (!confirm('ဤမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.healthLogs = child.healthLogs.filter(h => h.id !== id);
  saveStore();
  renderHealth();
}

function renderHealth() {
  const child = getActiveChild();
  if (!child) return;

  renderMedCooldown();
  renderMomCare();
  renderEmergencyContacts();

  const docs = child.doctorVisits || [];
  const docEl = document.getElementById('doctorVisitList');
  if (docEl) {
    docEl.innerHTML = docs.length === 0 ? '' : docs.map(v => `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.88rem;">🩺 ${v.date} · ${v.docName || 'ဆေးခန်း'}</div>
          <div style="font-size:0.82rem; color:var(--muted);">${v.diag || '-'} ${v.followup ? `· <span class="badge badge-info">ပြန်ပြရန်: ${v.followup}</span>` : ''}</div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteDoctorVisit('${v.id}')">ဖျက်</button>
      </div>`).join('');
  }

  const jLogs = child.jaundiceLogs || [];
  const jEl = document.getElementById('jaundiceList');
  if (jEl) {
    jEl.innerHTML = jLogs.length === 0 ? '' : jLogs.map(j => `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.88rem;">☀️ ${j.date} · ${j.level}</div>
          <div style="font-size:0.82rem; color:var(--muted);">${j.note || '-'}</div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteJaundice('${j.id}')">ဖျက်</button>
      </div>`).join('');
  }

  document.getElementById('healthList').innerHTML = (child.healthLogs || []).length === 0
    ? `<div class="empty-state"><div class="icon">🤒</div><p>နေမကောင်းမှတ်တမ်း မရှိသေးပါ</p></div>`
    : (child.healthLogs || []).map(h => {
      const highFever = (h.temp && parseFloat(h.temp) >= 100.4) || (h.tempC && parseFloat(h.tempC) >= 38.0);
      const tempShow = h.displayTemp || (h.temp ? `${h.temp}°F` : '');
      return `
        <div class="list-item">
          <div>
            <div style="font-weight:700; font-size:0.9rem;">
              🕒 ${h.time}
              ${tempShow ? `<span class="badge ${highFever ? 'badge-danger' : 'badge-warning'}">🌡️ ${tempShow}</span>` : ''}
            </div>
            <div style="font-size:0.86rem; margin-top:2px;">${h.med || '-'} ${h.cooldownHrs ? `(${h.cooldownHrs} နာရီခြား)` : ''}</div>
          </div>
          <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteHealth('${h.id}')">ဖျက်</button>
        </div>`;
    }).join('');
  drawFeverChart(child?.healthLogs || []);
}

function drawFeverChart(logs) {
  const canvas = document.getElementById('feverChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.body.classList.contains('dark');
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const tempLogs = logs.filter(l => l.temp != null || l.tempC != null).slice(0, 12).reverse();
  if (tempLogs.length === 0) {
    ctx.fillStyle = textColor;
    ctx.font = '12px sans-serif';
    ctx.fillText('ကိုယ်အပူချိန် မှတ်တမ်းထည့်ပါက အတက်အကျ ဂရပ်ပြသပါမည်', 32, H / 2);
    return;
  }
  const vals = tempLogs.map(l => l.tempC != null ? l.tempC : +((l.temp - 32) * 5 / 9).toFixed(1));
  const minV = Math.min(36.0, Math.floor(Math.min(...vals) - 0.5));
  const maxV = Math.max(39.5, Math.ceil(Math.max(...vals) + 0.5));
  const padL = 34, padR = 18, padT = 22, padB = 24;
  const cW = W - padL - padR, cH = H - padT - padB;

  const y38 = padT + cH - ((38.0 - minV) / (maxV - minV || 1)) * cH;
  ctx.strokeStyle = '#ef4444';
  ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(padL, y38); ctx.lineTo(padL + cW, y38); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ef4444'; ctx.font = '9px sans-serif'; ctx.fillText('38°C အဖျား', padL + 4, y38 - 3);

  ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.5; ctx.beginPath();
  tempLogs.forEach((l, i) => {
    const x = padL + (tempLogs.length === 1 ? cW / 2 : (i / (tempLogs.length - 1)) * cW);
    const y = padT + cH - ((vals[i] - minV) / (maxV - minV || 1)) * cH;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  tempLogs.forEach((l, i) => {
    const x = padL + (tempLogs.length === 1 ? cW / 2 : (i / (tempLogs.length - 1)) * cW);
    const y = padT + cH - ((vals[i] - minV) / (maxV - minV || 1)) * cH;
    ctx.fillStyle = vals[i] >= 38.0 ? '#dc2626' : '#16a34a';
    ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = isDark ? '#f1f5f9' : '#1e293b';
    ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`${vals[i]}°`, x, y - 7);
    ctx.fillStyle = textColor;
    ctx.fillText(l.time.slice(11, 16), x, H - 7);
  });
}

function updateDoseHint() {
  const el = document.getElementById('doseHint');
  if (!el) return;
  const child = getActiveChild();
  const logs = (child?.growthLogs || []).filter(l => l.weight != null);
  const latest = logs[logs.length - 1];
  if (!latest || !latest.weight) {
    el.textContent = 'ကိုယ်အလေးချိန် မှတ်တမ်းထည့်ပါ';
    return;
  }
  const w = latest.weight;
  const low = (w * 10).toFixed(0);
  const high = (w * 15).toFixed(0);
  const mlLow = ((w * 10) / 120 * 5).toFixed(1);
  const mlHigh = ((w * 15) / 120 * 5).toFixed(1);
  el.innerHTML = `<strong>${formatWeight(w)}</strong> → ခန့်မှန်း ${low}–${high} mg (120mg/5ml ဆေးရည် ${mlLow}–${mlHigh} ml) တစ်ကြိမ်`;
}

// ===== 6. Doctor Report, CSV Export & Direct Share =====
function buildReportHTML(child) {
  const vacRows = MYANMAR_VACCINES.map(v => `
    <tr>
      <td>${v.ageLabel}</td>
      <td>${v.name}</td>
      <td>${child.vaccinesDone[v.id] ? '✅ ထိုးပြီး (' + child.vaccinesDone[v.id] + ')' : '⏳ မထိုးရသေး'}</td>
    </tr>`).join('');

  const growthRows = (child.growthLogs || []).map(g => `
    <tr>
      <td>${g.date}</td>
      <td>${g.weight != null ? g.weight + ' kg' : '-'}</td>
      <td>${g.height != null ? g.height + ' cm' : '-'}</td>
      <td>${g.head != null ? g.head + ' cm' : '-'}</td>
    </tr>`).join('');

  const foodRows = (child.foodTrials || []).map(f => `
    <tr>
      <td>${f.date}</td>
      <td>${f.name}</td>
      <td>${f.reaction === 'allergy' ? '🚨 ဓာတ်မတည့်' : (f.reaction === 'mild' ? '⚠️ အနည်းငယ်မတည့်' : '✅ အဆင်ပြေ')}</td>
    </tr>`).join('');

  const healthRows = (child.healthLogs || []).map(h => `
    <tr>
      <td>${h.time}</td>
      <td>${h.displayTemp || (h.temp ? h.temp + '°F' : '-')}</td>
      <td>${h.med || '-'}</td>
    </tr>`).join('');

  const teethCount = Object.keys(child.teethErupted || {}).length;

  return `
    <h2 style="color:#0284c7; margin-bottom:6px;">👶 ရင်သွေးမှတ်တမ်း - ဆရာဝန်ပြသရန် အကျဉ်းချုပ်</h2>
    <p><strong>အမည်:</strong> ${child.name} | <strong>ကျား/မ:</strong> ${child.gender === 'boy' ? 'သား' : 'သမီး'} | <strong>မွေးနေ့:</strong> ${child.dob} (${calculateAgeText(child.dob)})</p>
    <p style="margin-bottom:10px;"><strong>သွေးအုပ်စု:</strong> ${child.blood} | <strong>မွေးစ ကိုယ်အလေးချိန်:</strong> ${child.birthWeight || '-'} kg | <strong>သွားပေါက်:</strong> ${teethCount}/20 ချောင်း | <strong>ဓာတ်မတည့်မှု:</strong> ${child.allergy}</p>

    <h4>၁။ ကာကွယ်ဆေးထိုး မှတ်တမ်း (မြန်မာ EPI)</h4>
    <table><tr><th>အသက်</th><th>ကာကွယ်ဆေး</th><th>အခြေအနေ</th></tr>${vacRows}</table>

    <h4>၂။ ကြီးထွားမှု တိုင်းတာချက် မှတ်တမ်း</h4>
    <table><tr><th>ရက်စွဲ</th><th>ကိုယ်အလေးချိန်</th><th>အရပ်</th><th>ဦးခေါင်းလုံးပတ်</th></tr>${growthRows || '<tr><td colspan="4">မှတ်တမ်းမရှိပါ</td></tr>'}</table>

    <h4>💊 ပဋိဇီဝဆေး (Antibiotic) သင်တန်းမှတ်တမ်း</h4>
    <table><tr><th>ဆေးအမည်</th><th>စတင်ရက်</th><th>တိုးတက်မှု</th></tr>${
      (child.abxCourses || []).map(c => {
        const done = Object.values(c.checkedDays || {}).filter(Boolean).length;
        return `<tr><td>${c.name}</td><td>${c.startDate}</td><td>${done}/${c.days} ရက် သောက်ပြီး</td></tr>`;
      }).join('') || '<tr><td colspan="3">မှတ်တမ်းမရှိပါ</td></tr>'
    }</table>

    <h4>၃။ ဖြည့်စွက်စာနှင့် ဓာတ်မတည့်မှု မှတ်တမ်း</h4>
    <table><tr><th>ရက်စွဲ</th><th>အစားအစာ</th><th>အခြေအနေ</th></tr>${foodRows || '<tr><td colspan="3">မှတ်တမ်းမရှိပါ</td></tr>'}</table>

    <h4>၄။ အဖျားနှင့် ဆေးတိုက်မှတ်တမ်း</h4>
    <table><tr><th>အချိန်</th><th>ကိုယ်အပူချိန်</th><th>ဆေး / လက္ခဏာ</th></tr>${healthRows || '<tr><td colspan="3">မှတ်တမ်းမရှိပါ</td></tr>'}</table>
  `;
}

function buildPlainSummaryText(child) {
  const doneVacs = MYANMAR_VACCINES.filter(v => child.vaccinesDone[v.id]).map(v => `${v.ageLabel} (${child.vaccinesDone[v.id]})`).join(', ') || 'မရှိသေး';
  const latestG = (child.growthLogs || []).slice(-1)[0];
  const gText = latestG ? `${latestG.date}: ${latestG.weight || '-'}kg / ${latestG.height || '-'}cm` : 'မရှိသေး';
  const allergies = (child.foodTrials || []).filter(f => f.reaction !== 'ok').map(f => f.name).join(', ') || child.allergy;
  return `👶 ရင်သွေးမှတ်တမ်း - ${child.name}
မွေးနေ့: ${child.dob} (${calculateAgeText(child.dob)})
သွေးအုပ်စု: ${child.blood} | ဓာတ်မတည့်မှု: ${allergies}
💉 ထိုးပြီးကာကွယ်ဆေး: ${doneVacs}
📏 နောက်ဆုံးကြီးထွားမှု: ${gText}`;
}

function openReportModal() {
  const child = getActiveChild();
  if (!child) return;
  document.getElementById('reportPreviewContent').innerHTML = buildReportHTML(child);
  document.getElementById('reportModal').classList.add('open');
}

function closeReportModal() {
  document.getElementById('reportModal').classList.remove('open');
}

async function shareReport() {
  const child = getActiveChild();
  if (!child) return;
  const text = buildPlainSummaryText(child);
  if (navigator.share) {
    try {
      await navigator.share({ title: `${child.name} - ကျန်းမာရေးမှတ်တမ်း`, text });
      return;
    } catch (e) {}
  }
  copyReportText();
}

function triggerAndroidSafeDownload(contentStr, mimeType, fileName) {
  const encoded = encodeURIComponent(contentStr);
  const dataUri = `data:${mimeType};charset=utf-8,${encoded}`;
  const a = document.createElement('a');
  a.href = dataUri;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function downloadReportFile() {
  const child = getActiveChild();
  if (!child) return;
  const fullHtml = `<!DOCTYPE html><html lang="my"><head><meta charset="UTF-8"><title>${child.name} - ကျန်းမာရေးမှတ်တမ်း</title>
  <style>body{font-family:'Pyidaungsu',sans-serif;padding:20px;color:#1e293b}table{width:100%;border-collapse:collapse;margin:8px 0 16px;font-size:13px}th,td{border:1px solid #cbd5e1;padding:7px;text-align:left}th{background:#f1f5f9}</style>
  </head><body>${buildReportHTML(child)}</body></html>`;
  triggerAndroidSafeDownload(fullHtml, 'text/html', `${child.name}-report-${getLocalDateStr()}.html`);
  alert('အစီရင်ခံစာ HTML ဖိုင်သိမ်းဆည်းပြီးပါပြီ (Downloads ဖိုဒါထဲတွင် ကြည့်နိုင်ပါသည်)။');
}

function exportCSVReport() {
  const child = getActiveChild();
  if (!child) return;
  let rows = [['Category', 'Date/Time', 'Item/Type', 'Details']];
  (child.dailyLogs || []).forEach(d => rows.push(['Daily', d.time, d.type, d.detail || '']));
  (child.growthLogs || []).forEach(g => rows.push(['Growth', g.date, 'Measurement', `Weight:${g.weight || ''}kg Height:${g.height || ''}cm Head:${g.head || ''}cm`]));
  (child.healthLogs || []).forEach(h => rows.push(['Health', h.time, h.displayTemp || '', h.med || '']));
  (child.foodTrials || []).forEach(f => rows.push(['Food', f.date, f.name, `${f.reaction} ${f.note || ''}`]));
  (child.doctorVisits || []).forEach(v => rows.push(['DoctorVisit', v.date, v.docName || '', `${v.diag || ''} Followup:${v.followup || ''}`]));

  const csvContent = '\uFEFF' + rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  triggerAndroidSafeDownload(csvContent, 'text/csv', `${child.name}-records-${getLocalDateStr()}.csv`);
  showToast('📊 Excel (.CSV) ဖိုင် ထုတ်ယူပြီးပါပြီ');
}

function copyReportText() {
  const child = getActiveChild();
  if (!child) return;
  const text = buildPlainSummaryText(child);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => alert('အစီရင်ခံစာ စာသားကို Copy ကူးပြီးပါပြီ။'));
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    alert('အစီရင်ခံစာ စာသားကို Copy ကူးပြီးပါပြီ။');
  }
}

// ===== Settings & Backup =====
function openSettings() {
  renderSnapshotUI();
  const _ab = document.getElementById('autoBackupToggle');
  if (_ab) _ab.checked = store.settings.autoBackup !== false;
  syncNotificationToneUI();
  applySettingsUI();
  applyV10DisplaySettings();
  document.getElementById('settingsModal').classList.add('open');
}
function closeSettings() {
  document.getElementById('settingsModal').classList.remove('open');
}

function toggleDarkMode() {
  store.settings.dark = document.getElementById('darkToggle').checked;
  saveStore();
  applySettingsUI();
  applyV10DisplaySettings();
  renderGrowth();
  renderDaily();
}

function setWeightUnit(unit) {
  store.settings.weightUnit = unit;
  saveStore();
  applySettingsUI();
  applyV10DisplaySettings();
  renderGrowth();
  updateDoseHint();
}
function setLengthUnit(unit) {
  store.settings.lengthUnit = unit;
  saveStore();
  applySettingsUI();
  applyV10DisplaySettings();
  renderGrowth();
}


// ===== Baby Expense & Budget Tracker =====
function addExpenseLog() {
  const child = getActiveChild();
  if (!child) return;
  const category = document.getElementById('expCat').value;
  const amount = parseFloat(document.getElementById('expAmount').value);
  const date = document.getElementById('expDate').value || getLocalDateStr();
  const note = document.getElementById('expNote').value.trim();

  if (isNaN(amount) || amount <= 0) {
    alert('ကုန်ကျငွေ ပမာဏ မှန်ကန်စွာ ဖြည့်ပါ။');
    return;
  }
  child.expenseLogs = child.expenseLogs || [];
  child.expenseLogs.unshift({ id: 'exp_' + Date.now(), date, category, amount, note });
  saveStore();
  document.getElementById('expAmount').value = '';
  document.getElementById('expNote').value = '';
  renderExpenses();
  renderParentShiftAndTwinBox();
  renderBreastmilkStash();
  renderSafetyChecklist();
  renderAntibioticCourses();
  evaluateSymptomGuide();
  renderTwinComparisonAndRoutine();
  renderRecipeStoryLibrary();
  calculateSafeMedDose();
  renderMonthlyCalendar();
  renderScheduledAlarms();
  refreshTargetedSuite();
  showToast(`💰 အသုံးစရိတ် (${amount.toLocaleString()} ကျပ်) သိမ်းပြီးပါပြီ`);
}

function deleteExpenseLog(id) {
  if (!confirm('ဤအသုံးစရိတ် မှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.expenseLogs = (child.expenseLogs || []).filter(e => e.id !== id);
  saveStore();
  renderExpenses();
  renderParentShiftAndTwinBox();
  renderBreastmilkStash();
  renderSafetyChecklist();
  renderAntibioticCourses();
  evaluateSymptomGuide();
  renderTwinComparisonAndRoutine();
  renderRecipeStoryLibrary();
  calculateSafeMedDose();
  renderMonthlyCalendar();
  renderScheduledAlarms();
  refreshTargetedSuite();
}

function renderExpenses() {
  const child = getActiveChild();
  if (!child) return;
  const logs = child.expenseLogs || [];
  const thisMonth = getLocalDateStr().slice(0, 7);
  const monthLogs = logs.filter(e => e.date.startsWith(thisMonth));
  const monthTotal = monthLogs.reduce((s, e) => s + (e.amount || 0), 0);

  const badge = document.getElementById('monthlyExpenseBadge');
  if (badge) badge.textContent = `ဒီလ: ${monthTotal.toLocaleString()} ကျပ်`;

  const catTotals = {};
  monthLogs.forEach(e => {
    catTotals[e.category] = (catTotals[e.category] || 0) + e.amount;
  });
  const breakBox = document.getElementById('expenseBreakdownBox');
  if (breakBox) {
    const keys = Object.keys(catTotals);
    breakBox.innerHTML = keys.length === 0 ? '' : `<div class="expense-summary-pills">${keys.map(k => `<span class="exp-pill">${k}: ${catTotals[k].toLocaleString()} ကျပ်</span>`).join('')}</div>`;
  }

  const listEl = document.getElementById('expenseList');
  if (!listEl) return;
  listEl.innerHTML = logs.length === 0 ? '' : logs.slice(0, 15).map(e => `
    <div class="list-item">
      <div>
        <div style="font-weight:700; font-size:0.86rem;">${e.category} · <span style="color:var(--primary);">${e.amount.toLocaleString()} ကျပ်</span></div>
        <div style="font-size:0.78rem; color:var(--muted);">${e.date}${e.note ? ' — ' + e.note : ''}</div>
      </div>
      <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteExpenseLog('${e.id}')">ဖျက်</button>
    </div>`).join('');
}

// ===== .ICS Calendar Export for Vaccines & Doctor Follow-ups =====
function exportVaccinesToICS() {
  const child = getActiveChild();
  if (!child) return;
  let lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//YinthwayHmatTan//Myanmar BabyCare v5//MY',
    'CALSCALE:GREGORIAN'
  ];

  const formatICSDate = (dateStr) => dateStr.replace(/-/g, '');

  MYANMAR_VACCINES.forEach(v => {
    if (child.vaccinesDone[v.id]) return;
    const due = addMonthsToDate(child.dob, v.ageMonths);
    const dt = formatICSDate(due);
    lines.push(
      'BEGIN:VEVENT',
      `UID:${child.id}-${v.id}@yinthwayhmattan`,
      `DTSTART;VALUE=DATE:${dt}`,
      `DTEND;VALUE=DATE:${dt}`,
      `SUMMARY:💉 ${child.name} - ကာကွယ်ဆေးထိုးရန် (${v.ageLabel})`,
      `DESCRIPTION:${v.name} ထိုးရမည့်ရက်စွဲ ဖြစ်ပါသည်။`,
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      'DESCRIPTION:မနက်ဖြန် ကာကွယ်ဆေးထိုးရန် ရှိပါသည်',
      'END:VALARM',
      'END:VEVENT'
    );
  });

  (child.doctorVisits || []).forEach(doc => {
    if (!doc.followup) return;
    const dt = formatICSDate(doc.followup);
    lines.push(
      'BEGIN:VEVENT',
      `UID:${doc.id}-followup@yinthwayhmattan`,
      `DTSTART;VALUE=DATE:${dt}`,
      `DTEND;VALUE=DATE:${dt}`,
      `SUMMARY:🩺 ${child.name} - ဆေးခန်းပြန်ပြရန် (${doc.docName || 'ဆေးခန်း'})`,
      `DESCRIPTION:${doc.diag || 'ဆရာဝန် ရက်ချိန်း'}`,
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');
  triggerAndroidSafeDownload(lines.join('\r\n'), 'text/calendar', `${child.name}-vaccines-calendar.ics`);
  showToast('📅 ပြက္ခဒိန် (.ICS) ဖိုင် ထုတ်ပြီးပါပြီ! ဖွင့်ပြီး Calendar ထဲ Save ပါ');
}


// Deterministic 2D Matrix QR-style Encoder for Offline Visual Transfer

// ===== Pure-JS Standard QR Code Generator (Version 1-18, Error Correction L) =====
const QRGen = (function() {
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  function gfMul(a, b) {
    return (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(deg) {
    let poly = [1];
    for (let i = 0; i < deg; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const res = new Array(data.length + ecLen).fill(0);
    for (let i = 0; i < data.length; i++) res[i] = data[i];
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) res[i + j] ^= gfMul(gen[j], coef);
      }
    }
    return res.slice(data.length);
  }

  const VERSIONS = [
    [1, 26, 7, 1, []], [2, 44, 10, 1, [6, 18]], [3, 70, 15, 1, [6, 22]],
    [4, 100, 20, 1, [6, 26]], [5, 134, 26, 1, [6, 30]], [6, 172, 18, 2, [6, 34]],
    [7, 196, 20, 2, [6, 22, 38]], [8, 242, 24, 2, [6, 24, 42]], [9, 292, 30, 2, [6, 26, 46]],
    [10, 346, 18, 4, [6, 28, 50]], [11, 404, 20, 4, [6, 30, 54]], [12, 466, 24, 4, [6, 32, 58]],
    [13, 532, 26, 4, [6, 34, 62]], [14, 581, 30, 4, [6, 26, 46, 66]], [15, 655, 22, 6, [6, 26, 48, 70]],
    [16, 733, 24, 6, [6, 26, 50, 74]], [17, 815, 28, 6, [6, 30, 54, 78]], [18, 901, 30, 6, [6, 30, 56, 82]]
  ];

  function encode(text) {
    const bytes = new TextEncoder().encode(text);
    let chosen = VERSIONS[VERSIONS.length - 1];
    for (const v of VERSIONS) {
      const dataCap = v[1] - v[2] * v[3];
      const headerBytes = v[0] <= 9 ? 2 : 3;
      if (bytes.length + headerBytes <= dataCap) { chosen = v; break; }
    }
    const [ver, totalCw, ecPerBlock, numBlocks, align] = chosen;
    const dataCap = totalCw - ecPerBlock * numBlocks;
    const maxBytes = dataCap - (ver <= 9 ? 2 : 3);
    const payload = bytes.slice(0, maxBytes);

    const bits = [];
    const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
    pushBits(0b0100, 4);
    pushBits(payload.length, ver <= 9 ? 8 : 16);
    for (const b of payload) pushBits(b, 8);
    pushBits(0, Math.min(4, dataCap * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCw = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      dataCw.push(b);
    }
    const pads = [0xec, 0x11];
    let pIdx = 0;
    while (dataCw.length < dataCap) { dataCw.push(pads[pIdx % 2]); pIdx++; }

    const shortBlocks = numBlocks - (dataCap % numBlocks);
    const shortLen = Math.floor(dataCap / numBlocks);
    const blocks = [], ecBlocks = [];
    let offset = 0;
    for (let b = 0; b < numBlocks; b++) {
      const bLen = shortLen + (b >= shortBlocks ? 1 : 0);
      const slice = dataCw.slice(offset, offset + bLen);
      offset += bLen;
      blocks.push(slice);
      ecBlocks.push(rsEncode(slice, ecPerBlock));
    }

    const finalCw = [];
    const maxBlockLen = shortLen + (shortBlocks < numBlocks ? 1 : 0);
    for (let i = 0; i < maxBlockLen; i++) {
      for (let b = 0; b < numBlocks; b++) if (i < blocks[b].length) finalCw.push(blocks[b][i]);
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < numBlocks; b++) finalCw.push(ecBlocks[b][i]);
    }

    const size = ver * 4 + 17;
    const mod = Array.from({ length: size }, () => new Int8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));
    const setFunc = (r, c, dark) => {
      if (r >= 0 && r < size && c >= 0 && c < size) { mod[r][c] = dark ? 1 : -1; isFunc[r][c] = 1; }
    };
    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const inInner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          setFunc(r0 + dr, c0 + dc, inOuter && (onBorder || inInner));
        }
      }
    };
    drawFinder(0, 0); drawFinder(0, size - 7); drawFinder(size - 7, 0);
    for (let i = 0; i < align.length; i++) {
      for (let j = 0; j < align.length; j++) {
        const r = align[i], c = align[j];
        if (isFunc[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) setFunc(r + dr, c + dc, Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0));
        }
      }
    }
    for (let i = 8; i < size - 8; i++) {
      if (!isFunc[6][i]) setFunc(6, i, i % 2 === 0);
      if (!isFunc[i][6]) setFunc(i, 6, i % 2 === 0);
    }
    setFunc(size - 8, 8, true);
    for (let i = 0; i < 9; i++) { if (!isFunc[8][i]) setFunc(8, i, false); if (!isFunc[i][8]) setFunc(i, 8, false); }
    for (let i = 0; i < 8; i++) { if (!isFunc[8][size - 1 - i]) setFunc(8, size - 1 - i, false); if (!isFunc[size - 1 - i][8]) setFunc(size - 1 - i, 8, false); }
    if (ver >= 7) {
      let rem = ver;
      for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >> 11) * 0x1f25);
      const vBits = (ver << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const bit = ((vBits >> i) & 1) === 1;
        const r = Math.floor(i / 3), c = size - 11 + (i % 3);
        setFunc(r, c, bit); setFunc(c, r, bit);
      }
    }
    const allBits = [];
    for (const cw of finalCw) for (let b = 7; b >= 0; b--) allBits.push((cw >> b) & 1);
    let bitIdx = 0, upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        const r = upward ? size - 1 - vert : vert;
        for (let dx = 0; dx < 2; dx++) {
          const c = right - dx;
          if (!isFunc[r][c]) {
            const rawBit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
            mod[r][c] = (rawBit ^ (((r + c) % 2 === 0) ? 1 : 0)) ? 1 : -1;
          }
        }
      }
      upward = !upward;
    }
    const fmt = 0x77c4;
    for (let i = 0; i <= 5; i++) setFunc(8, i, ((fmt >> i) & 1) === 1);
    setFunc(8, 7, ((fmt >> 6) & 1) === 1); setFunc(8, 8, ((fmt >> 7) & 1) === 1); setFunc(7, 8, ((fmt >> 8) & 1) === 1);
    for (let i = 9; i < 15; i++) setFunc(14 - i, 8, ((fmt >> i) & 1) === 1);
    for (let i = 0; i < 8; i++) setFunc(size - 1 - i, 8, ((fmt >> i) & 1) === 1);
    for (let i = 8; i < 15; i++) setFunc(8, size - 15 + i, ((fmt >> i) & 1) === 1);
    return { size, mod };
  }
  return { encode };
})();


// ===== Bilingual MY / EN Dictionary & Language Switcher (v10.0) =====
const I18N_DICT = {
  my: {
    appTitle: '👶 ရင်သွေးမှတ်တမ်း',
    btnSearch: '🔍 ရှာရန်',
    btnGuide: '📚 လမ်းညွှန်',
    btnAddChild: '+ ကလေး',
    btnReport: '📄 အစီရင်ခံစာ',
    navDaily: 'နေ့စဉ်မှတ်',
    navVaccines: 'ကာကွယ်ဆေး',
    navGrowth: 'ကြီးထွားမှု',
    navMilestones: 'ဖွံ့ဖြိုးမှု',
    navHealth: 'ကျန်းမာရေး',
    parentNoteTitle: '📌 မိဘအချင်းချင်း မှာကြားချက် (Parent Shift Note)',
    btnShareStatus: '📤 အခြေအနေပို့မည်',
    btnSave: 'သိမ်းမည်',
    twinBatchLabel: '👯 အမြွှာ / ကလေးအားလုံးအတွက် တစ်ပြိုင်နက် မှတ်တမ်းသွင်းမည် (Twin Batch Mode)',
    formulaCalcTitle: '🍼 နို့မှုန့်ဖျော်စပ်မှု တွက်ချက်စက် & မိခင်နို့လက်ကျန်',
    lblTargetWater: 'တိုက်လိုသည့် ရေပမာဏ (ml)',
    lblScoopRatio: '၁ ဇွန်းလျှင် ရေအချိုး',
    bmStashTitle: '🧊 ညှစ်သိမ်းထားသော မိခင်နို့ရည် လက်ကျန် (Breastmilk Stash)',
    safetyCheckTitle: '🛡️ အိမ်တွင်း ကလေးဘေးကင်းလုံခြုံရေး စစ်ဆေးမှု',
    symptomCheckerTitle: '🩺 လက္ခဏာ အမြန်စစ်ဆေးလမ်းညွှန် (Symptom & Poop Color Guide)',
    lblDarkMode: '🌙 အမှောင်မုဒ် (Dark Mode)',
    lblRedMode: '🔴 ညသန်းခေါင် အနီရောင်အလင်းမုဒ် (Red-Light Mode)',
    lblFontSize: '🔠 စာလုံးအရွယ်အစား (Font Size)',
    lblLanguage: '🌐 ဘာသာစကား (Language)',
    btnClose: 'ပိတ်မည်'
  },
  en: {
    appTitle: '👶 BabyCare Tracker',
    btnSearch: '🔍 Search',
    btnGuide: '📚 Care Guide',
    btnAddChild: '+ Child',
    btnReport: '📄 Report',
    navDaily: 'Daily Log',
    navVaccines: 'Vaccines',
    navGrowth: 'Growth',
    navMilestones: 'Milestones',
    navHealth: 'Health',
    parentNoteTitle: '📌 Parent Shift Handover Note',
    btnShareStatus: '📤 Share Status',
    btnSave: 'Save',
    twinBatchLabel: '👯 Log simultaneously for all children / twins (Batch Mode)',
    formulaCalcTitle: '🍼 Formula Mixing Calculator & Breastmilk Stash',
    lblTargetWater: 'Target Water Amount (ml)',
    lblScoopRatio: 'Water-to-Scoop Ratio',
    bmStashTitle: '🧊 Expressed Breastmilk Stash Inventory',
    safetyCheckTitle: '🛡️ Home Baby-Proofing Safety Checklist',
    symptomCheckerTitle: '🩺 Symptom & Baby Poop Color Guide',
    lblDarkMode: '🌙 Dark Mode',
    lblRedMode: '🔴 Midnight Red-Light Night Mode',
    lblFontSize: '🔠 Font Size',
    lblLanguage: '🌐 Language',
    btnClose: 'Close'
  }
};

function setAppLanguage(lang) {
  store.settings.lang = lang;
  saveStore();
  applyLanguageUI();
  renderAll();
  showToast(lang === 'en' ? '🌐 Switched to English' : '🌐 မြန်မာဘာသာသို့ ပြောင်းလဲပြီးပါပြီ');
}

function toggleAppLanguage() {
  const next = (store.settings?.lang === 'en') ? 'my' : 'en';
  setAppLanguage(next);
}

function applyLanguageUI() {
  const lang = store.settings?.lang || 'my';
  const dict = I18N_DICT[lang] || I18N_DICT.my;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  const topBtn = document.getElementById('langSwitchBtn');
  if (topBtn) topBtn.textContent = lang === 'en' ? '🌐 မြန်မာ' : '🌐 EN';
  document.getElementById('langMyBtn')?.classList.toggle('active', lang === 'my');
  document.getElementById('langEnBtn')?.classList.toggle('active', lang === 'en');
  applyDeepBilingualDOM(lang);
}

function toggleRedNightMode() {
  store.settings.redNight = document.getElementById('redNightToggle').checked;
  if (store.settings.redNight) {
    store.settings.dark = false;
  }
  saveStore();
  applyV10DisplaySettings();
}

function setAppFontSize(sz) {
  store.settings.fontSize = sz;
  saveStore();
  applyV10DisplaySettings();
}

function applyV10DisplaySettings() {
  const isRed = !!store.settings?.redNight;
  document.body.classList.toggle('red-night', isRed);
  if (isRed) document.body.classList.remove('dark');
  const redTog = document.getElementById('redNightToggle');
  if (redTog) redTog.checked = isRed;

  const isLarge = store.settings?.fontSize === 'large';
  document.documentElement.classList.toggle('font-large', isLarge);
  document.getElementById('fontNormalBtn')?.classList.toggle('active', !isLarge);
  document.getElementById('fontLargeBtn')?.classList.toggle('active', isLarge);
  applyLanguageUI();
}


function renderParentShiftAndTwinBox() {
  const inp = document.getElementById('parentShiftInput');
  if (inp && store.parentShiftNote != null) inp.value = store.parentShiftNote;
  const twinBox = document.getElementById('twinBatchToggleBox');
  if (twinBox) twinBox.style.display = store.children.length > 1 ? 'block' : 'none';
}


function calculateFormulaScoops() {
  const water = parseFloat(document.getElementById('calcWaterMl')?.value) || 0;
  const ratio = parseFloat(document.getElementById('calcScoopRatio')?.value) || 30;
  const scoops = +(water / ratio).toFixed(2);
  const resEl = document.getElementById('formulaCalcResult');
  if (resEl) {
    resEl.textContent = `🥄 နို့မှုန့် ${scoops} ဇွန်း တိတိ ခပ်ထည့်ပါ (ရေ ${water} ml အတွက်)`;
  }
}

function addBreastmilkStash() {
  const ml = parseFloat(document.getElementById('bmStashMl')?.value);
  const loc = document.getElementById('bmStashLoc')?.value || 'fridge';
  if (isNaN(ml) || ml <= 0) {
    alert('မိခင်နို့ ပမာဏ (ml) မှန်ကန်စွာ ဖြည့်ပါ။');
    return;
  }
  const child = getActiveChild();
  if (!child) return;
  const now = new Date();
  const exp = new Date(now);
  if (loc === 'fridge') exp.setDate(exp.getDate() + 4);
  else exp.setMonth(exp.getMonth() + 6);

  child.bmStash = child.bmStash || [];
  child.bmStash.unshift({
    id: 'bm_' + Date.now(),
    ml,
    loc,
    storedDate: getLocalDateStr(now),
    expiryDate: getLocalDateStr(exp)
  });
  saveStore();
  document.getElementById('bmStashMl').value = '';
  renderBreastmilkStash();
  showToast('🧊 မိခင်နို့ရည် လက်ကျန်စာရင်း သိမ်းပြီးပါပြီ');
}

function deleteBreastmilkStash(id) {
  const child = getActiveChild();
  if (!child) return;
  child.bmStash = (child.bmStash || []).filter(b => b.id !== id);
  saveStore();
  renderBreastmilkStash();
}

function renderBreastmilkStash() {
  const child = getActiveChild();
  const listEl = document.getElementById('bmStashList');
  if (!listEl || !child) return;
  const stash = child.bmStash || [];
  const today = getLocalDateStr();
  listEl.innerHTML = stash.length === 0 ? '' : stash.map(b => {
    const expired = b.expiryDate < today;
    return `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.85rem;">${b.loc === 'freezer' ? '🧊 အခဲခန်း' : '❄️ အအေးခန်း'} · ${b.ml} ml</div>
          <div style="font-size:0.76rem; color:${expired ? 'var(--danger)' : 'var(--muted)'};">
            သိမ်းရက်: ${b.storedDate} | ကုန်ဆုံးရက်: ${b.expiryDate} ${expired ? '⚠️ သက်တမ်းကုန်ပြီ' : ''}
          </div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteBreastmilkStash('${b.id}')">သုံးပြီး/ဖျက်</button>
      </div>`;
  }).join('');
}

const BABY_SAFETY_ITEMS = [
  { id: 'sf_outlet', text: '🔌 လျှပ်စစ်ပလပ်ပေါက်များတွင် ဘေးကင်းရေးအဖုံး (Outlet Covers) တပ်ဆင်ပြီး', textEn: '🔌 Electrical outlet covers installed on all accessible sockets' },
  { id: 'sf_corner', text: '🪑 စားပွဲနှင့် ဗီရိုထောင့်ချွန်များတွင် အကာအရံ (Corner Guards) တပ်ဆင်ပြီး', textEn: '🪑 Soft corner guards attached to sharp tables and cabinets' },
  { id: 'sf_meds', text: '💊 ဆေးဝါးများနှင့် ဓာတုသန့်ရှင်းရေးဆေးရည်များကို အမြင့်/သော့ခတ် သိမ်းဆည်းပြီး', textEn: '💊 Medicines and household cleaners locked away out of reach' },
  { id: 'sf_small', text: '🪙 ကြမ်းပြင်ပေါ်တွင် ငွေအကြွေစေ့၊ ဓာတ်ခဲအသေးနှင့် မျိုချနိုင်သောအရာများ မရှိစေရန် ရှင်းလင်းပြီး', textEn: '🪙 Floors cleared of coins, button batteries, and choking hazards' },
  { id: 'sf_crib', text: '🛏️ ကလေးအိပ်ရာထဲတွင် ခေါင်းအုံးအထူ၊ စောင်အပိုနှင့် အရုပ်အပျော့များ ဖယ်ရှားပြီး', textEn: '🛏️ Crib kept clear of thick pillows, loose blankets, and plush toys' },
  { id: 'sf_water', text: '🪣 ရေချိုးခန်းနှင့် ရေပုံးများကို အဖုံးပိတ်ထားပြီး ကလေးတစ်ဦးတည်း မဝင်နိုင်အောင် ကာကွယ်ပြီး', textEn: '🪣 Bathroom doors shut and water buckets/tubs covered or emptied' },
  { id: 'sf_stairs', text: '🚪 လှေကားထိပ်နှင့် မီးဖိုချောင်အဝင်တွင် ဘေးကင်းရေးတံခါး (Safety Gate) တပ်ဆင်ပြီး', textEn: '🚪 Safety gates secured at staircases and kitchen entrances' },
  { id: 'sf_cord', text: '🪢 လိုက်ကာကြိုးနှင့် အားသွင်းကြိုးရှည်များ ကလေးလက်လှမ်းမမီအောင် စုစည်းထားပြီး', textEn: '🪢 Blind cords and charging cables tied up out of baby’s reach' }
];

function toggleSafetyItem(id) {
  store.safetyChecklist = store.safetyChecklist || {};
  store.safetyChecklist[id] = !store.safetyChecklist[id];
  saveStore();
  renderSafetyChecklist();
}

function renderSafetyChecklist() {
  const box = document.getElementById('safetyChecklistContainer');
  if (!box) return;
  const checkedMap = store.safetyChecklist || {};
  const doneCount = BABY_SAFETY_ITEMS.filter(i => checkedMap[i.id]).length;
  const badge = document.getElementById('safetyScoreBadge');
  if (badge) badge.textContent = `${doneCount}/${BABY_SAFETY_ITEMS.length}`;

  box.innerHTML = BABY_SAFETY_ITEMS.map(item => `
    <label style="display:flex; align-items:flex-start; gap:8px; padding:7px 0; border-bottom:1px solid var(--border); font-size:0.83rem; cursor:pointer;">
      <input type="checkbox" ${checkedMap[item.id] ? 'checked' : ''} onchange="toggleSafetyItem('${item.id}')" style="margin-top:3px;" />
      <span style="${checkedMap[item.id] ? 'text-decoration:line-through; color:var(--muted);' : ''}">${(store.settings?.lang === 'en' ? item.textEn : item.text)}</span>
    </label>
  `).join('');
}

function evaluateSymptomGuide() {
  const symp = document.getElementById('sympType')?.value || 'fever';
  const sev = document.getElementById('sympSeverity')?.value || 'mild';
  const box = document.getElementById('symptomAdviceBox');
  if (!box) return;
  const isEn = store.settings?.lang === 'en';

  if (sev === 'severe') {
    box.className = 'alert-red';
    box.innerHTML = isEn
      ? '<strong>🚨 Seek Immediate Hospital/Emergency Care:</strong> Rapid breathing, extreme lethargy/hard to wake, or no wet diaper for 6+ hours are red-flag emergency signs.'
      : '<strong>🚨 အရေးပေါ် ဆေးရုံ/ဆေးခန်း အမြန်ပြသပါ:</strong> အသက်ရှူမြန်ခြင်း၊ မှိန်းလွန်းခြင်း သို့မဟုတ် ၆ နာရီအတွင်း ဆီးမသွားခြင်းသည် အန္တရာယ်လက္ခဏာ ဖြစ်ပါသည်။';
    return;
  }
  const adviceMap = {
    fever: sev === 'mild'
      ? (isEn
        ? '✅ <strong>Monitor at Home:</strong> Dress in light clothing and offer frequent breastmilk/fluids. If temp exceeds 100.4°F (38°C), doctor-approved Paracetamol may be given. (Seek immediate care if under 3 months old.)'
        : '✅ <strong>အိမ်တွင် စောင့်ကြည့်နိုင်သည်:</strong> အဝတ်ပါးပါးဝတ်ပေးပါ၊ ရေ/နို့ များများတိုက်ပါ။ 100.4°F (38°C) ကျော်ပါက ဆရာဝန်ညွှန်ကြားသည့် ပါရာစီတမော တိုက်နိုင်ပါသည်။ (၃ လအောက် ကိုယ်ပူပါက ချက်ချင်းဆေးခန်းပြပါ)')
      : (isEn
        ? '⚠️ <strong>Consult a Pediatrician:</strong> Persistent fever lasting over 24 hours should be evaluated by a doctor.'
        : '⚠️ <strong>ဆေးခန်းပြသရန် အကြံပြုသည်:</strong> အဖျား ၂၄ နာရီကျော် ဆက်တိုက်ရှိနေပါက ဆရာဝန်နှင့် ပြသစစ်ဆေးပါ။'),
    diarrhea: sev === 'mild'
      ? (isEn
        ? '✅ <strong>Give Oral Rehydration Salts (ORS):</strong> Offer ORS solution and frequent breastmilk after every loose stool.'
        : '✅ <strong>ဓာတ်ဆားရည် (ORS) တိုက်ပါ:</strong> ဝမ်းတစ်ကြိမ်သွားတိုင်း ORS ဓာတ်ဆားရည်နှင့် မိခင်နို့ ဖြည့်တိုက်ပါ။')
      : (isEn
        ? '⚠️ <strong>See a Doctor Promptly:</strong> Blood/mucus in stool or signs of dehydration (dry lips, crying without tears) require urgent medical care.'
        : '⚠️ <strong>ဆေးခန်းပြသပါ:</strong> ဝမ်းထဲ သွေး/အချွဲပါခြင်း သို့မဟုတ် နှုတ်ခမ်းခြောက် ရေဓာတ်ခန်းခြောက်လာပါက အမြန်ပြသပါ။'),
    cough: sev === 'mild'
      ? (isEn
        ? '✅ <strong>Clear Nasal Passages:</strong> Use sterile saline nasal drops and gentle suction. (Never give honey to babies under 1 year old.)'
        : '✅ <strong>နှာခေါင်းသန့်ရှင်းပေးပါ:</strong> Normal Saline နှာခေါင်းအစက်ချဆေး သုံးပေးပါ။ (၁ နှစ်အောက် ပျားရည် လုံးဝမတိုက်ရပါ)')
      : (isEn
        ? '⚠️ <strong>See a Doctor:</strong> Chest retractions (ribs pulling in while breathing) or wheezing require medical evaluation.'
        : '⚠️ <strong>ဆေးခန်းပြသပါ:</strong> ချောင်းဆိုးရင်း ရင်ဘတ်ချိုင့်ဝင်အောင် ရှူပါက ဆရာဝန်ပြပါ။'),
    vomit: sev === 'mild'
      ? (isEn
        ? '✅ <strong>Small, Frequent Feeds:</strong> Offer smaller amounts of milk/fluids more frequently rather than large feeds.'
        : '✅ <strong>နည်းနည်းချင်း မကြာခဏ တိုက်ပါ:</strong> နို့ကို တစ်ခါတည်း အများကြီးမတိုက်ဘဲ နည်းနည်းချင်းစီ အကြိမ်ရေခွဲတိုက်ပါ။')
      : (isEn
        ? '⚠️ <strong>Seek Medical Care:</strong> Green/bilious vomiting or inability to keep any fluids down requires immediate attention.'
        : '⚠️ <strong>ဆေးခန်းပြသပါ:</strong> အစိမ်းရောင်/အဝါရင့်ရောင် အန်ခြင်း သို့မဟုတ် ရေလုံးဝမဝင်ခြင်း ဖြစ်ပါက အမြန်ပြသပါ။')
  };
  box.className = sev === 'mild' ? 'alert-green' : 'alert-red';
  box.innerHTML = adviceMap[symp] || '';
}

function showPoopGuide(color) {
  const box = document.getElementById('poopColorAdviceBox');
  if (!box) return;
  const isEn = store.settings?.lang === 'en';
  const info = {
    yellow: isEn
      ? '<div class="alert-green"><strong>🟡 Mustard Yellow (Normal):</strong> Healthy, standard stool color for breastfed and formula-fed babies.</div>'
      : '<div class="alert-green"><strong>🟡 အဝါရောင် (ပုံမှန်):</strong> မိခင်နို့နှင့် ဖော်မြူလာနို့စို့ကလေးများတွင် အဖြစ်များဆုံး ကျန်းမာရေးကောင်းမွန်သည့် ဝမ်းအရောင် ဖြစ်ပါသည်။</div>',
    green: isEn
      ? '<div class="alert-green"><strong>🟢 Green (Usually Normal):</strong> Commonly caused by iron-fortified formula or high foremilk intake.</div>'
      : '<div class="alert-green"><strong>🟢 အစိမ်းရောင် (ပုံမှန်ဖြစ်တတ်သည်):</strong> သံဓာတ်ပါသော နို့မှုန့်သောက်ခြင်း သို့မဟုတ် ရှေ့နို့ (Foremilk) အသောက်များခြင်းကြောင့် ဖြစ်တတ်ပါသည်။</div>',
    black: isEn
      ? '<div class="alert-red"><strong>⚫ Black:</strong> Normal in the first 2–3 days after birth (Meconium), but if seen later, consult a doctor.</div>'
      : '<div class="alert-red"><strong>⚫ အနက်ရောင်:</strong> မွေးပြီး ပထမ ၂–၃ ရက်အတွင်း ငယ်ချေး (Meconium) ဖြစ်ပါက ပုံမှန်ဖြစ်သော်လည်း နောက်ပိုင်းရက်များတွင် အနက်ရောင်သွားပါက ဆရာဝန်ပြသပါ။</div>',
    pale: isEn
      ? '<div class="alert-red"><strong>⚪ Pale / Chalky White (Warning):</strong> May indicate a liver or bile duct issue—take a photo and see a pediatrician urgently.</div>'
      : '<div class="alert-red"><strong>⚪ အဖြူဖျော့ / မြေဖြူရောင် (အရေးကြီး):</strong> သည်းခြေလမ်းကြောင်းဆိုင်ရာ ပြဿနာ ဖြစ်နိုင်သောကြောင့် ဓာတ်ပုံရိုက်ပြီး ကလေးအထူးကုဆရာဝန်ထံ အမြန်ပြသပါ။</div>',
    red: isEn
      ? '<div class="alert-red"><strong>🔴 Red / Bloody (Warning):</strong> Could indicate intestinal irritation or cow’s milk protein allergy—seek medical evaluation promptly.</div>'
      : '<div class="alert-red"><strong>🔴 အနီရောင် / သွေးပါခြင်း (အရေးကြီး):</strong> အူလမ်းကြောင်း ထိခိုက်ခြင်း သို့မဟုတ် နို့ဓာတ်မတည့်ခြင်း ဖြစ်နိုင်သဖြင့် ဆေးရုံ/ဆေးခန်း အမြန်ပြသပါ။</div>'
  };
  box.innerHTML = info[color] || '';
}

function startAntibioticCourse() {
  const name = document.getElementById('abxName')?.value.trim();
  const days = parseInt(document.getElementById('abxDays')?.value, 10) || 5;
  if (!name) {
    alert('ပိုးသတ်ဆေး အမည် ဖြည့်ပါ။');
    return;
  }
  const child = getActiveChild();
  if (!child) return;
  child.abxCourses = child.abxCourses || [];
  child.abxCourses.unshift({
    id: 'abx_' + Date.now(),
    name,
    days,
    startDate: getLocalDateStr(),
    checkedDays: {}
  });
  saveStore();
  document.getElementById('abxName').value = '';
  renderAntibioticCourses();
  showToast('💊 ပိုးသတ်ဆေး သင်တန်းစာရင်း စတင်ပြီးပါပြီ');
}

function toggleAbxDay(courseId, dayNum) {
  const child = getActiveChild();
  if (!child) return;
  const course = (child.abxCourses || []).find(c => c.id === courseId);
  if (!course) return;
  course.checkedDays[dayNum] = !course.checkedDays[dayNum];
  saveStore();
  renderAntibioticCourses();
}

function deleteAbxCourse(courseId) {
  const child = getActiveChild();
  if (!child) return;
  child.abxCourses = (child.abxCourses || []).filter(c => c.id !== courseId);
  saveStore();
  renderAntibioticCourses();
}

function renderAntibioticCourses() {
  const child = getActiveChild();
  const box = document.getElementById('abxCourseContainer');
  if (!box || !child) return;
  const courses = child.abxCourses || [];
  box.innerHTML = courses.length === 0 ? '' : courses.map(c => {
    const doneCount = Object.values(c.checkedDays || {}).filter(Boolean).length;
    let btns = '';
    for (let d = 1; d <= c.days; d++) {
      const ok = !!(c.checkedDays && c.checkedDays[d]);
      btns += `<button type="button" class="btn-sm" style="background:${ok ? 'var(--success)' : 'var(--bg)'}; color:${ok ? 'white' : 'var(--text)'}; border:1px solid var(--border);" onclick="toggleAbxDay('${c.id}', ${d})">Day ${d} ${ok ? '✓' : ''}</button>`;
    }
    return `
      <div class="list-item" style="flex-direction:column; gap:6px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="font-weight:700; font-size:0.86rem;">💊 ${c.name} (${doneCount}/${c.days} ရက်)</div>
          <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteAbxCourse('${c.id}')">ဖျက်</button>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:5px;">${btns}</div>
      </div>`;
  }).join('');
}

function loadSampleDemoData() {
  if (!confirm('နမူနာ ကလေးမှတ်တမ်း (Demo Data) ထည့်သွင်းစမ်းသပ်မည်လား?')) return;
  const dobDate = new Date();
  dobDate.setMonth(dobDate.getMonth() - 4);
  const dobStr = getLocalDateStr(dobDate);
  const nowStr = getLocalDateTimeStr().replace('T', ' ');
  const demoChild = {
    id: 'demo_' + Date.now(),
    isDemo: true,
    name: 'မောင်မင်းခန့် (Demo)',
    dob: dobStr,
    gender: 'boy',
    blood: 'O+',
    allergy: 'မရှိပါ',
    photo: null,
    vaccinesDone: { v_birth_bcg: true, v_birth_hepb: true, v_2m_penta: true, v_2m_opv: true },
    dailyLogs: [
      { id: 'dl_1', type: 'နို့ဘူးတိုက်', time: nowStr, detail: '120 ml', bottleMl: 120, sleepMin: 0 },
      { id: 'dl_2', type: 'အိပ်ချိန်', time: nowStr, detail: 'ကြာချိန် - 95 မိနစ်', sleepMin: 95, bottleMl: 0 },
      { id: 'dl_3', type: 'ဆီး/ဝမ်း', time: nowStr, detail: 'ဆီး (Wet)', sleepMin: 0, bottleMl: 0 }
    ],
    growthLogs: [
      { id: 'gr_1', date: dobStr, weight: 3.3, height: 50.0, head: 34.5 },
      { id: 'gr_2', date: getLocalDateStr(), weight: 6.9, height: 63.8, head: 41.5 }
    ],
    milestonesDone: { ms_1: true, ms_2: true, ms_3: true },
    teethErupted: {},
    stockItems: [{ id: 'st_1', name: 'Merries Diaper (M)', qty: 32, minQty: 10 }],
    foodTrials: [],
    doctorVisits: [],
    jaundiceLogs: [],
    memoryNotes: [{ id: 'mem_1', date: getLocalDateStr(), note: 'ပထမဆုံး အသံထွက်ရယ်မောပြီ 😊' }],
    healthLogs: [{ id: 'hl_1', time: nowStr, temp: 98.4, tempC: 36.9, symptom: 'ပုံမှန်စစ်ဆေး', med: '', dose: '', cooldownHrs: 0 }],
    expenseLogs: [{ id: 'ex_1', date: getLocalDateStr(), category: '🧷 ဒိုက်ပါ / အသုံးအဆောင်', amount: 28000, note: 'Merries M 1ထုပ်' }]
  };
  store.children.push(demoChild);
  store.activeChildId = demoChild.id;
  saveStore();
  closeSettings();
  renderAll();
  showToast('🧪 နမူနာဒေတာ ထည့်သွင်းပြီးပါပြီ');
}


// ===== Full Bilingual MY <-> EN Translation Map (v10.1) =====
const MY_TO_EN_PHRASES = {
  '👶 ရင်သွေးမှတ်တမ်း': '👶 BabyCare Tracker',
  '🔍 ရှာရန်': '🔍 Search',
  '📚 လမ်းညွှန်': '📚 Guide',
  '+ ကလေး': '+ Child',
  '📄 အစီရင်ခံစာ': '📄 Report',
  'နေ့စဉ်မှတ်': 'Daily Log',
  'ကာကွယ်ဆေး': 'Vaccines',
  'ကြီးထွားမှု': 'Growth',
  'ဖွံ့ဖြိုးမှု': 'Milestones',
  'ကျန်းမာရေး': 'Health',
  '⚡ အမြန်မှတ်တမ်း (One-Tap Quick Log)': '⚡ One-Tap Quick Log',
  'နို့တိုက်ပြီး': 'Fed Milk',
  'ဆီးသွားပြီ': 'Pee (Wet)',
  'ဝမ်းသွားပြီ': 'Poop (Dirty)',
  'အိပ်ပျော်ပြီ': 'Sleep Start',
  'အိပ်ရာနိုးပြီ': 'Woke Up',
  '✨ ဒီနေ့ အကျဉ်းချုပ် & ရေဓာတ်ပန်းတိုင်': '✨ Today Summary & Hydration Goal',
  '🍼 နို့တိုက်အကြိမ်': '🍼 Milk Feeds',
  '😴 အိပ်ချိန်စုစုပေါင်း': '😴 Total Sleep',
  '🧷 ဆီး / ဝမ်း': '🧷 Pee & Poop',
  '🥣 ဖြည့်စွက်စာ': '🥣 Solid Foods',
  'ဒီနေ့ ကျွေးပြီး': 'Fed Today',
  '📊 ၂၄ နာရီ အချိန်ဇယားကွက် (24h Timeline)': '📊 24-Hour Visual Timeline',
  '🩷နို့ · 💜အိပ် · 💛ဆီး/ဝမ်း': '🩷Feed · 💜Sleep · 💛Diaper',
  '➕ နေ့စဉ် မှတ်တမ်းသစ် ထည့်ရန်': '➕ Add New Daily Log',
  'အမျိုးအစား': 'Activity Type',
  'အချိန်': 'Date & Time',
  'မှတ်ချက် / ပမာဏ': 'Notes / Amount',
  'ထပ်ဆောင်း မှတ်ချက်': 'Additional Notes',
  'အသေးစိတ်': 'Details',
  'မှတ်တမ်းသိမ်းမည်': 'Save Log',
  '📋 နေ့စဉ် မှတ်တမ်းဟောင်းများ': '📋 Past Daily Logs',
  'နေ့စဉ် မှတ်တမ်း မရှိသေးပါ': 'No daily logs recorded yet',
  '🤱 မိခင်နို့တိုက်': '🤱 Breastfeeding',
  '🍼 နို့ဘူးတိုက်': '🍼 Bottle Feeding',
  '🧴 မိခင်နို့ညှစ်': '🧴 Breast Pumping',
  '🥣 ဖြည့်စွက်စာကျွေး': '🥣 Solid Food',
  '😴 အိပ်ချိန်မှတ်တမ်း': '😴 Sleep Log',
  '☀️ အိပ်ရာနိုးထချိန်': '☀️ Wake Up Time',
  '🧷 ဆီး / ဝမ်း အခြေအနေ': '🧷 Diaper (Pee / Poop)',
  '🤸 Tummy Time လေ့ကျင့်': '🤸 Tummy Time',
  'ဘယ်ဘက် (Left)': 'Left Side',
  'ညာဘက် (Right)': 'Right Side',
  'နှစ်ဖက်လုံး (Both)': 'Both Sides',
  'ဘယ်ဘက်ရင်သား': 'Left Breast',
  'ညာဘက်ရင်သား': 'Right Breast',
  'ရင်သားနှစ်ဖက်လုံး': 'Both Breasts',
  'ဆီး (Wet)': 'Pee (Wet)',
  'ဝမ်း (Dirty)': 'Poop (Dirty)',
  'ဆီး + ဝမ်း (Both)': 'Pee + Poop (Both)',
  '🧊 ညှစ်သိမ်းထားသော မိခင်နို့ရည် လက်ကျန် (Breastmilk Stash)': '🧊 Expressed Breastmilk Stash Inventory',
  'သိမ်းဆည်းသည့်နေရာ': 'Storage Location',
  'ပမာဏ (ml)': 'Volume (ml)',
  '+ နို့ရည်လက်ကျန် ထည့်မည်': '+ Add Milk Stash',
  '🛒 ကလေးအသုံးအဆောင် ဝယ်ယူရန်စာရင်း & ကုန်ကျစရိတ်': '🛒 Baby Shopping List & Budget Calculator',
  '📤 ပို့မည်': '📤 Share',
  'ပစ္စည်းအမည်': 'Item Name',
  'ခန့်မှန်းစျေးနှုန်း': 'Estimated Price',
  '+ ဝယ်ယူရန်စာရင်း ထည့်မည်': '+ Add to Shopping List',
  '🎒 အသုံးအဆောင် ပစ္စည်းလက်ကျန် (Diaper & Milk Stock)': '🎒 Baby Supplies & Diaper Inventory',
  'လက်ကျန်အရေအတွက်': 'Remaining Qty',
  'သတိပေးမည့် အနည်းဆုံးအရေအတွက်': 'Low-Stock Alert Threshold',
  'လက်ကျန်စာရင်း ထည့်မည်': 'Save Supply Stock',
  '💰 ကလေးအသုံးစရိတ် မှတ်တမ်း (Expense Tracker)': '💰 Baby Expense Tracker',
  'အမျိုးအစား ရွေးပါ': 'Category',
  'ကုန်ကျငွေ (ကျပ်)': 'Amount (MMK)',
  'အသုံးစရိတ် သိမ်းမည်': 'Save Expense',
  '📅 လစဉ် မှတ်တမ်းပြက္ခဒိန် (Monthly Log Calendar)': '📅 Monthly Log Calendar',
  '🔵 နေ့စဉ်မှတ်တမ်း': '🔵 Daily Logs',
  '🔴 အဖျား/ဆေးခန်း': '🔴 Fever/Clinic',
  '🟢 ကြီးထွားမှု': '🟢 Growth',
  '👶👶 အမွှာပူး / မွေးချင်း အမြန်ပြောင်းခလုတ် (Quick Child Switcher)': '👶👶 Twin / Sibling Quick Child Switcher',
  '💉 မြန်မာနိုင်ငံ ကာကွယ်ဆေးထိုး အစီအစဉ်': '💉 Myanmar Immunization Schedule',
  '🩺 ဆရာဝန်ပြ 7 / 30 ရက်စာ အစီရင်ခံစာ & PDF': '🩺 Doctor 7 / 30-Day Clinical Summary & PDF',
  '+ အပိုကာကွယ်ဆေး ထပ်တိုးမည် (JSON)': '+ Add Custom Vaccine',
  'ထိုးပြီးပါပြီ': 'Completed',
  'မထိုးရသေးပါ': 'Upcoming / Due',
  '📏 ကြီးထွားမှု အသစ်ထည့်ရန်': '📏 Add New Growth Measurement',
  'ရက်စွဲ': 'Date',
  'ကိုယ်အလေးချိန်': 'Weight',
  'အရပ်အမြင့်': 'Height / Length',
  'ဦးခေါင်းလုံးပတ်': 'Head Circumference',
  'တိုင်းတာမှု သိမ်းမည်': 'Save Measurement',
  '📊 WHO စံနှုန်း နှိုင်းယှဉ်ချက် & ကြီးထွားမှု ဂရပ်': '📊 WHO Growth Comparison & Chart',
  '👯 ကလေးများ ကြီးထွားမှု & နေ့စဉ်လုပ်ငန်းဆောင်တာ နှိုင်းယှဉ်ဇယား': '👯 Children Growth & Daily Routine Comparison',
  '🗓️ လွန်ခဲ့သော ၇ ရက်အပေါ် အခြေခံသည့် စမတ် နေ့စဉ်အချိန်ဇယား (Smart Routine)': '🗓️ Smart Daily Routine (Based on Last 7 Days)',
  '📋 တိုင်းတာမှု မှတ်တမ်းဟောင်းများ': '📋 Past Growth Measurements',
  '🧷 ဒိုက်ပါ & အဝတ်အစား ဆိုဒ် ခန့်မှန်းစက် (Smart Size Predictor)': '🧷 Smart Diaper & Clothes Size Predictor',
  '📸 လစဉ် မှတ်တမ်းဓာတ်ပုံ ကတ်ပြား (Monthly Milestone Card)': '📸 Monthly Milestone Photo Card Generator',
  '🌟 အသက်အရွယ်အလိုက် ဖွံ့ဖြိုးမှု မှတ်တိုင်များ (Milestones)': '🌟 Developmental Milestones by Age',
  '🧠 အသက်အရွယ်အလိုက် ဦးနှောက်ဖွံ့ဖြိုးမှု လေ့ကျင့်ခန်းများ': '🧠 Age-Based Brain Stimulation Activities',
  '🦷 ကလေးငယ်သွား ပေါက်ရောက်မှု ဇယား (Primary Teeth Chart)': '🦷 Baby Primary Teeth Eruption Chart',
  '🥣 ဖြည့်စွက်စာ စမ်းသပ်ကျွေးမှု မှတ်တမ်း (Solid Food & Allergy Tracker)': '🥣 Solid Food & Allergy Introduction Tracker',
  '🥣 ဖြည့်စွက်စာ မီနူး & 🎧 အိပ်ရာဝင် ပုံပြင်ရှည် စာကြည့်တိုက်': '🥣 Baby Food Recipes & 🎧 Bedtime Audio Storybook',
  '🥣 ဖြည့်စွက်စာ မီနူး': '🥣 Baby Food Recipes',
  '🎧 ပုံပြင်ရှည် (အသံစနစ်)': '🎧 Audio Stories',
  '🛡️ အိမ်တွင်း ကလေးဘေးကင်းလုံခြုံရေး စစ်ဆေးမှု': '🛡️ Home Baby-Proofing Safety Checklist',
  '📔 အမှတ်တရ မှတ်စုစာအုပ် (Memory Journal)': '📔 Baby Memory & First Words Journal',
  'အမှတ်တရ သိမ်းမည်': 'Save Memory',
  '🚽 အိမ်သာတက် လေ့ကျင့်မှု မှတ်တမ်း (Potty Training)': '🚽 Potty Training Tracker',
  '🧩 စကားပြော & အာရုံကြောဖွံ့ဖြိုးမှု အစောပိုင်း စစ်ဆေးစက် (Early Screening)': '🧩 Early Speech & M-CHAT Developmental Screening',
  '💌 နှစ်ပတ်လည် မွေးနေ့ အမှတ်တရ စာလွှာ (Birthday Time Capsule)': '💌 Annual Birthday Time Capsule Letter',
  '📖 မိခင်နို့တိုက်ကျွေးမှု & ကလေးပြုစုနည်း လမ်းညွှန်': '📖 Breastfeeding & Newborn Care Guide',
  '🩺 ကိုယ်အပူချိန် နှင့် ဆေးတိုက်မှတ်တမ်း': '🩺 Fever & Medication Log',
  'ဆေးအမည်': 'Medication Name',
  'ကျန်းမာရေးမှတ်တမ်း သိမ်းမည်': 'Save Health Log',
  '👩‍🍼 မိခင်ကျန်းမာရေး နှင့် ရေသောက်မှတ်တမ်း (Postpartum Mom Care)': '👩‍🍼 Postpartum Mom Care & Hydration',
  '🧠 မီးဖွားပြီး မိခင် စိတ်ကျန်းမာရေး စစ်ဆေးလွှာ (EPDS 10-Item Screener)': '🧠 Postpartum Maternal Wellbeing Screener (EPDS)',
  '🏥 ဆရာဝန်ပြသမှု နှင့် ရက်ချိန်းမှတ်တမ်း (Doctor Visits)': '🏥 Pediatrician Visits & Appointments',
  '📞 အရေးပေါ် ဆက်သွယ်ရန် ဖုန်းနံပါတ်များ': '📞 Emergency & Doctor Contacts',
  '🚨 ဆေးရုံ/ဆေးခန်း အမြန်ပြသင့်သည့် အန္တရာယ်လက္ခဏာများ': '🚨 Emergency Warning Signs (Seek Immediate Care)',
  '💊 ကိုယ်အလေးချိန်အလိုက် ပါရာစီတမော ဆေးပမာဏ တွက်ချက်စက်': '💊 Weight-Based Paracetamol Safe Dose Calculator',
  '💧 WHO စံနှုန်း ဓာတ်ဆားရည် (ORS) တိုက်ကျွေးမှု တွက်ချက်စက်': '💧 WHO ORS Dehydration Rehydration Calculator',
  '🫁 အသက်ရှူနှုန်း တိုင်းတာစက် (WHO Pneumonia 60s Breath Counter)': '🫁 WHO 60s Respiratory Breath Counter',
  '💊 ဗီတာမင် A ၊ သန်ချဆေး နှင့် သံဓာတ်အားဆေး ခြေရာခံစနစ်': '💊 Vitamin A, Deworming & Iron Supplement Tracker',
  '🌡️ အခန်းအပူချိန်အလိုက် ကလေးအဝတ်အစား ရွေးချယ်စက်': '🌡️ Room Temperature Baby Dressing Guide',
  '🟡 မွေးကင်းစ အသားဝါ စောင့်ကြည့်မှတ်တမ်း (Jaundice Tracker)': '🟡 Newborn Jaundice Tracker',
  '💊 ပဋိဇီဝဆေး (Antibiotic) သင်တန်းပြည့် မှတ်တမ်း': '💊 Antibiotic Course Completion Tracker',
  '+ ဆေးသင်တန်း အသစ်စတင်မည်': '+ Start Antibiotic Course',
  '🩺 လက္ခဏာ အမြန်စစ်ဆေးလမ်းညွှန် (Symptom & Poop Color Guide)': '🩺 Offline Symptom & Poop Color Guide',
  '⏰ နို့တိုက်ချိန် & ဆေးတိုက်ချိန် နှိုးစက် (Local Notifications)': '⏰ Feed & Medicine Alarm Scheduler',
  '👶 ကလေးငိုသံ အဓိပ္ပာယ် ခွဲခြမ်းစိတ်ဖြာစက် (Dunstan Cry Decoder)': '👶 Baby Cry Decoder (Dunstan Method)',
  '💡 မြန်မာမိသားစု အယူအဆ အမှား / အမှန် လမ်းညွှန်': '💡 Parenting Myths vs Medical Facts',
  '😤 ကလေး ဂျီကျငိုယိုခြင်း & အိပ်ချိန်ပြောင်းလဲမှု မှတ်တမ်း': '😤 Toddler Tantrum & Sleep Regression Tracker',
  '🧘‍♀️ မီးဖွားပြီး မိခင် တင်ပါးဆုံကြွက်သား လေ့ကျင့်ခန်း (Kegel Timer)': '🧘‍♀️ Postpartum Kegel Pelvic Floor Timer',
  '🪪 မွေးစာရင်း & ကျောင်းအပ်ရန် ကိုယ်ရေးအချက်အလက် ကတ်ပြား': '🪪 Birth Certificate & Medical ID Vault',
  '⚙️ ဆက်တင်များ နှင့် ဒေတာလုံခြုံရေး': '⚙️ Settings & App Preferences',
  '🌙 အမှောင်မုဒ် (Dark Mode)': '🌙 Dark Mode',
  '🔴 ညသန်းခေါင် အနီရောင်အလင်းမုဒ် (Red-Light Mode)': '🔴 Midnight Red-Light Night Mode',
  '🔠 စာလုံးအရွယ်အစား (Font Size)': '🔠 Font Size',
  'ပုံမှန်': 'Normal',
  'အကြီး': 'Large',
  '🌐 ဘာသာစကား (Language)': '🌐 Language',
  '🎵 သတိပေးချက် အသံရွေးချယ်ရန် (Notification Sound)': '🎵 Notification Sound',
  '🎵 သတိပေးချက် အသံ (Notification Tone)': '🎵 Notification Tone',
  '🎵 ချော့သိပ်သံစဉ် (Gentle Lullaby)': '🎵 Gentle Lullaby',
  '✨ ကြည်လင်ခေါင်းလောင်းသံ (Soft Chime)': '✨ Soft Chime',
  '🔔 နှိုးစက်ခေါင်းလောင်းသံ (Clear Bell)': '🔔 Clear Bell',
  '🎶 မာရင်ဘာ ဂီတသံ (Sweet Marimba)': '🎶 Sweet Marimba',
  '📂 ကိုယ်ပိုင် အသံဖိုင် ရွေးမည် (Custom Audio)': '📂 Custom Audio File',
  '🔇 အသံပိတ် / တုန်ခါမှုသာ (Silent / Vibrate)': '🔇 Silent / Vibrate Only',
  '▶️ နားထောင်': '▶️ Preview',
  '▶️ စမ်းနားထောင်': '▶️ Preview',
  'ပိတ်မည်': 'Close',
  '✕ ပြန်ထွက်မည်': '✕ Exit',
  '⬅️ App ထဲသို့ ပြန်ထွက်မည် (Close)': '⬅️ Return to App (Close)',
  '🩺 ဆရာဝန်ပြ ကျန်းမာရေးအကျဉ်းချုပ်': '🩺 Doctor Clinical Summary',
  '🖨️ PDF ထုတ်မည် / Print': '🖨️ Print / Save PDF',
  '📤 Viber/Messenger ပို့မည်': '📤 Share Summary',
  '📄 ဆရာဝန်ပြသရန် အစီရင်ခံစာ': '📄 Doctor Visit Summary Report',
  '📘 A4 Health Passport PDF': '📘 A4 Health Passport PDF',
  '📥 HTML သိမ်းမည်': '📥 Save HTML',
  '📊 Excel (.CSV) ထုတ်မည်': '📊 Export CSV'
};

const EN_SUBSTRING_RULES = [
  ['နို့တိုက်ပြီး', 'Fed Milk'],
  ['ဆီးသွားပြီ', 'Pee (Wet)'],
  ['ဝမ်းသွားပြီ', 'Poop (Dirty)'],
  ['အိပ်ရာနိုးပြီ', 'Woke Up'],
  ['မိခင်နို့တိုက်', 'Breastfeeding'],
  ['နို့ဘူးတိုက်', 'Bottle Feed'],
  ['မိခင်နို့ညှစ်', 'Breast Pumping'],
  ['ဖြည့်စွက်စာ', 'Solid Food'],
  ['အိပ်ချိန်မှတ်တမ်း', 'Sleep Log'],
  ['အိပ်ချိန်', 'Sleep'],
  ['နိုးထချိန်', 'Wake Up'],
  ['ဆီး / ဝမ်း', 'Pee / Poop'],
  ['ဆီး/ဝမ်း', 'Pee/Poop'],
  ['ဆီး (Wet)', 'Pee (Wet)'],
  ['ဝမ်း (Dirty)', 'Poop (Dirty)'],
  ['အဝါရောင် (ပုံမှန်)', 'Yellow (Normal)'],
  ['အစိမ်းရောင်', 'Green'],
  ['အညိုရောင်', 'Brown'],
  ['အမည်းရောင်', 'Black'],
  ['အဖြူဖျော့ရောင်', 'Pale/White'],
  ['အနီရောင်/သွေးပါ', 'Red/Blood'],
  ['အမြန်မှတ်တမ်း', 'Quick Log'],
  ['ဘယ်ဘက်', 'Left'],
  ['ညာဘက်', 'Right'],
  ['နှစ်ဖက်လုံး', 'Both Sides'],
  ['မှတ်တမ်းသိမ်းမည်', 'Save Record'],
  ['သိမ်းမည်', 'Save'],
  ['ဖျက်မည်', 'Delete'],
  ['ပြင်မည်', 'Edit'],
  ['ပိတ်မည်', 'Close'],
  ['ကြိမ်', ' times'],
  ['နာရီ', ' hrs'],
  ['မိနစ်', ' mins'],
  ['ရက်', ' days'],
  ['လ', ' mos'],
  ['နှစ်', ' yrs'],
  ['ကျပ်', ' MMK'],
  ['ခွက်', ' cups'],
  ['ချောင်း', ' teeth'],
  ['မနေ့က', 'Yesterday'],
  ['ဒီနေ့', 'Today'],
  ['ပျမ်းမျှ', 'Avg'],
  ['စုစုပေါင်း', 'Total'],
  ['ထိုးပြီး', 'Done'],
  ['မထိုးရသေး', 'Pending'],
  ['အခန်း', 'Chapter'],
  ['ပုံပြင် အသံထွက်ဖတ်ပြမည်', 'Read Story Aloud'],
  ['သိမ်းထားသော အသံဖိုင်ဖွင့်မည်', 'Play Saved Story Audio'],
  ['အသံရပ်မည်', 'Stop Audio'],
  ['ကိုယ်တိုင် အသံသွင်းမည်', 'Record My Voice'],
  ['အသံသွင်းရပ် & သိမ်းမည်', 'Stop & Save Voice'],
  ['နောက်ခံသံ: ပိတ်', 'Ambient: Off'],
  ['နောက်ခံ: ချော့သိပ်တေး', 'Ambient: Lullaby'],
  ['နောက်ခံ: မိုးစက်သံ', 'Ambient: Rain'],
  ['နောက်ခံ: ပင်လယ်လှိုင်း', 'Ambient: Ocean'],
  ['ဆက်တိုက်ဖွင့်:', 'Auto-Next:'],
  ['ရှေ့အခန်း', 'Prev Chapter'],
  ['နောက်အခန်း', 'Next Chapter']
];

const EN_PLACEHOLDER_MAP = {
  'ဥပမာ - 120 ml သို့မဟုတ် 15 မိနစ်': 'e.g. 120 ml or 15 mins',
  'ဥပမာ - Diaper NB / နို့မှုန့် / Vitamin D': 'e.g. Diaper NB / Formula / Vitamin D',
  'ဥပမာ - အပေါ်ထပ် ရေခဲသေတ္တာ': 'e.g. Top Freezer Shelf',
  'ဥပမာ - Diaper M / နို့မှုန့်': 'e.g. Diaper Size M / Formula',
  'ဥပမာ - ပထမဆုံး ပြုံးပြသည့်နေ့': 'e.g. Baby first smile day',
  'ဥပမာ - Paracetamol / ချောင်းဆိုးပျောက်ဆေး': 'e.g. Paracetamol Syrup',
  'ဥပမာ - ဆေးခန်းအမည် / ဆရာဝန်အမည်': 'e.g. Clinic / Pediatrician Name',
  'မှတ်တမ်းများ ရှာဖွေရန် စာရိုက်ထည့်ပါ...': 'Type keyword to search records...'
};

function translateToEnglishText(str) {
  if (!str) return str;
  const trimmed = str.trim();
  if (!trimmed) return str;
  if (MY_TO_EN_PHRASES[trimmed]) {
    return str.replace(trimmed, MY_TO_EN_PHRASES[trimmed]);
  }
  if (/[\u1000-\u109F]/.test(trimmed)) {
    let out = trimmed;
    for (const [myKey, enVal] of Object.entries(MY_TO_EN_PHRASES)) {
      if (out.includes(myKey)) {
        out = out.split(myKey).join(enVal);
      }
    }
    for (const [mySub, enSub] of EN_SUBSTRING_RULES) {
      if (out.includes(mySub)) {
        out = out.split(mySub).join(enSub);
      }
    }
    out = out.replace(/[\u1000-\u109F\uAA60-\uAA7F]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    if (out) return str.replace(trimmed, out);
  }
  return str;
}

function applyDeepBilingualDOM(lang) {
  const isEn = lang === 'en';
  document.documentElement.lang = isEn ? 'en' : 'my';

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
  let node;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent) continue;
    const parentTag = parent.tagName;
    if (parentTag === 'SCRIPT' || parentTag === 'STYLE' || parentTag === 'TEXTAREA') continue;
    if (parent.closest('.storybook-chapter-text')) continue;

    const raw = node.nodeValue;
    const trimmed = raw.trim();
    if (!trimmed) continue;

    if (!node._origText) {
      node._origText = trimmed;
    }
    const orig = node._origText;
    if (isEn) {
      const translated = translateToEnglishText(orig);
      if (translated !== trimmed) {
        node.nodeValue = raw.replace(trimmed, translated);
      }
    } else {
      if (trimmed !== orig) {
        node.nodeValue = raw.replace(trimmed, orig);
      }
    }
  }

  document.querySelectorAll('option').forEach(opt => {
    if (!opt._origOptText) opt._origOptText = opt.textContent.trim();
    const orig = opt._origOptText;
    opt.textContent = isEn ? translateToEnglishText(orig) : orig;
  });

  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(inp => {
    if (!inp._origPlaceholder) inp._origPlaceholder = inp.getAttribute('placeholder') || '';
    const orig = inp._origPlaceholder;
    if (isEn) {
      inp.setAttribute('placeholder', EN_PLACEHOLDER_MAP[orig] || translateToEnglishText(orig));
    } else {
      inp.setAttribute('placeholder', orig);
    }
  });
}

// ===== v11.0: Twin Comparison Table & Smart 7-Day Routine Builder =====
function renderTwinComparisonAndRoutine() {
  const child = getActiveChild();
  const isEn = store.settings?.lang === 'en';
  const compBox = document.getElementById('twinComparisonTableBox');
  if (compBox) {
    if (store.children.length <= 1) {
      compBox.innerHTML = `<div style="font-size:0.8rem; color:var(--muted);">${isEn ? 'Add 2 or more children to view side-by-side growth & feeding comparison.' : 'ကလေး ၂ ဦးနှင့်အထက် ရှိပါက ကြီးထွားမှုနှင့် နို့သောက်နှုန်း နှိုင်းယှဉ်ဇယားကို ဤနေရာတွင် ပြသပေးပါမည်။'}</div>`;
    } else {
      const today = getLocalDateStr();
      const rows = store.children.map(c => {
        const lastG = (c.growthLogs || []).slice(-1)[0];
        const todayLogs = (c.dailyLogs || []).filter(l => l.time.startsWith(today));
        const feeds = todayLogs.filter(l => l.type.includes('နို့')).length;
        const sleepM = todayLogs.reduce((acc, l) => acc + (l.sleepMin || 0), 0);
        return `<tr>
          <td><strong>${c.name}</strong></td>
          <td>${lastG && lastG.weight != null ? formatWeight(lastG.weight) : '-'}</td>
          <td>${feeds} ${isEn ? 'feeds' : 'ကြိမ်'}</td>
          <td>${(sleepM / 60).toFixed(1)} hr</td>
        </tr>`;
      }).join('');
      compBox.innerHTML = `<table style="width:100%; border-collapse:collapse; font-size:0.8rem;">
        <tr style="background:var(--primary-light);">
          <th style="padding:5px; text-align:left;">${isEn ? 'Child' : 'ကလေးအမည်'}</th>
          <th style="padding:5px; text-align:left;">${isEn ? 'Weight' : 'ကိုယ်အလေးချိန်'}</th>
          <th style="padding:5px; text-align:left;">${isEn ? 'Today Feeds' : 'ယနေ့နို့'}</th>
          <th style="padding:5px; text-align:left;">${isEn ? 'Today Sleep' : 'ယနေ့အိပ်ချိန်'}</th>
        </tr>${rows}
      </table>`;
    }
  }

  const routBox = document.getElementById('smartRoutineBox');
  if (routBox && child) {
    const logs = child.dailyLogs || [];
    const feedLogs = logs.filter(l => l.type.includes('နို့')).slice(0, 14);
    let avgGapHrs = 3.0;
    if (feedLogs.length >= 2) {
      let totalDiff = 0, cnt = 0;
      for (let i = 0; i < feedLogs.length - 1; i++) {
        const t1 = new Date(feedLogs[i].time.replace(' ', 'T')).getTime();
        const t2 = new Date(feedLogs[i+1].time.replace(' ', 'T')).getTime();
        const diffH = (t1 - t2) / 3600000;
        if (diffH > 0.5 && diffH < 8) { totalDiff += diffH; cnt++; }
      }
      if (cnt > 0) avgGapHrs = +(totalDiff / cnt).toFixed(1);
    }
    const ageM = getAgeInMonths(child.dob);
    const wakeWin = ageM < 3 ? '1 – 1.5 hrs' : (ageM < 6 ? '1.5 – 2.5 hrs' : (ageM < 12 ? '2.5 – 3.5 hrs' : '4 – 5 hrs'));
    routBox.innerHTML = isEn
      ? `<strong>⏰ Suggested Schedule for ${child.name}:</strong> Feed every <strong>~${avgGapHrs} hrs</strong> based on recent logs. Recommended awake window between naps: <strong>${wakeWin}</strong>.`
      : `<strong>⏰ ${child.name} အတွက် အကြံပြု အချိန်ဇယား:</strong> လွန်ခဲ့သော ရက်များ၏ မှတ်တမ်းအရ ပျမ်းမျှ <strong>${avgGapHrs} နာရီခြား</strong> တစ်ကြိမ် နို့တိုက်သင့်ပြီး၊ တစ်ရေးအိပ်ချိန် တစ်ခုနှင့်တစ်ခုကြား နိုးနေချိန် (Awake Window) <strong>${wakeWin}</strong> ခန့် ထားသင့်ပါသည်။`;
  }
}

// ===== v11.0: Hand-Me-Down & Baby Gear Inventory =====
const BABY_RECIPES_DATA = [
  { age: '6–8 လ (6–8M)', title: 'ရွှေဖရုံသီးနှင့် ဆန်ပြုတ်ပျော့ (Pumpkin Rice Puree)', desc: 'ဆန်နို့ဆီဗူး ၁/၄ ခွက်ကို ရေဖြင့် နူးအိအောင်ပြုတ်ပြီး ပြုတ်ပြီးသား ရွှေဖရုံသီး ၂ တုံးနှင့် ရောကြိတ်ကျွေးပါ။ ဆား/သကြား မထည့်ရ။' },
  { age: '8–10 လ (8–10M)', title: 'ကြက်ဥအနှစ်နှင့် အာလူးထောင်း (Egg Yolk & Potato Mash)', desc: 'ကျက်အောင်ပြုတ်ထားသော ကြက်ဥအနှစ် တစ်ဝက်နှင့် ပြုတ်ပြီးသား အာလူးကို မိခင်နို့ (သို့) ရေနွေးအနည်းငယ်ဖြင့် ချေကျွေးပါ။' },
  { age: '10–12 လ (10–12M)', title: 'ငါးအသားလွှာနှင့် ဟင်းနုနွယ် ထမင်းပျော့ (Fish & Spinach Soft Rice)', desc: 'အရိုးစင်အောင်နွှင်ထားသော ငါးပြုတ်၊ ဟင်းနုနွယ်ရွက်နုပ်နုပ်စင်းနှင့် ထမင်းပျော့ကို သံလွင်ဆီ ၂ စက်ခန့်ထည့်၍ ကျွေးပါ။' },
  { age: '12–24 လ (12–24M)', title: 'ကြက်သားနှင့် မုန်လာဥနီ ခေါက်ဆွဲပြုတ် (Chicken Carrot Noodle Soup)', desc: 'ကြက်သားနုပ်နုပ်စင်း၊ မုန်လာဥနီအတုံးသေးလေးများနှင့် ဂျုံခေါက်ဆွဲပျော့ပျော့ကို အချိုမှုန့်မပါဘဲ ပြုတ်ကျွေးပါ။' }
];
const BEDTIME_STORIES_DATA = [
  {
    id: 'story_01',
    icon: '🕊️',
    title: '၁။ တိမ်တိုက်ပေါ်က စာတိုက်ပုံးလေး',
    subtitle: 'အခန်း (၅) ခန်း · မေတ္တာနှင့် မျှော်လင့်ချက် ပုံပြင်',
    chapters: [
      {
        title: 'အခန်း (၁) - ကောင်းကင်ယံက စာပို့ငှက်လေး',
        text: 'မြေပြင်အထက် ပေပေါင်းသောင်းချီမြင့်တဲ့ ကောင်းကင်ယံကြီးထဲမှာ လူသားတွေ မမြင်နိုင်တဲ့ "တိမ်တိုက်မြို့တော်" ဆိုတာ ရှိပါတယ်။ အဲဒီမြို့တော်လေးဟာ ဝါဂွမ်းစိုင်လို နူးညံ့ဖြူဖွေးတဲ့ တိမ်တိုက်တွေနဲ့ တည်ဆောက်ထားတာဖြစ်ပြီး အဲဒီမှာ "ပီပီ" လို့ခေါ်တဲ့ အပြာရောင် စာပို့ငှက်ငယ်လေးတစ်ကောင် နေထိုင်ပါတယ်။\n\nပီပီ့ရဲ့ အလုပ်ကတော့ မြေပြင်ပေါ်က လူသားတွေ ရင်ထဲကနေ တိတ်တဆိတ် ဆုတောင်းလိုက်တဲ့ ဆန္ဒစာလွှာလေးတွေကို လိုက်လံစုဆောင်းပြီး သက်ဆိုင်ရာ ကံကြမ္မာနတ်သမီးတွေဆီ ပို့ဆောင်ပေးရတာပါ။ လူတစ်ယောက်ဟာ စိတ်ရင်းအမှန်နဲ့ တစ်စုံတစ်ခုကို တောင့်တလိုက်တိုင်း သူတို့ရဲ့ နှလုံးသားထဲကနေ အလင်းမှုန်လေးတစ်ခု ထွက်ပေါ်လာပြီး ကောင်းကင်ပေါ်ကို ပျံတက်လာတတ်ပါတယ်။ အဲဒီအလင်းမှုန်လေးတွေဟာ တိမ်တိုက်မြို့တော်ကို ရောက်တဲ့အခါ စာအိတ်လေးတွေအဖြစ် ပြောင်းလဲသွားကြပါတယ်။\n\nပီပီဟာ သူ့ရဲ့ ခရမ်းရောင် စာပို့အိတ်လေးကို လွယ်ပြီး တစ်နေ့တာလုံး ပျံသန်းနေရပေမဲ့ ဘယ်တော့မှ မညည်းညူပါဘူး။ ဒါပေမဲ့ တိမ်တိုက်မြို့တော်ရဲ့ အစွန်အဖျားမှာ ရှိတဲ့ "ပိုင်ရှင်မဲ့ စာတိုက်ပုံး" ကြီးတစ်ခုကို မြင်တိုင်း ပီပီ စိတ်မကောင်း ဖြစ်ရပါတယ်။ အဲဒီစာတိုက်ပုံးထဲမှာ လိပ်စာမပါတဲ့၊ ဒါမှမဟုတ် ပို့ဆောင်ဖို့ မဖြစ်နိုင်တော့တဲ့ စာအိတ်ဟောင်းတွေ အများကြီး ရှိနေလို့ပါပဲ။'
      },
      {
        title: 'အခန်း (၂) - အထီးကျန် ကောင်လေး မင်းခန့်',
        text: 'တစ်ညနေခင်းမှာ ပီပီဟာ စာတိုက်ပုံးဟောင်းကြီးနားက ဖြတ်အပျံမှာ စာတိုက်ပုံးအပေါက်ဝကနေ အပြင်ကို တစ်ဝက်တစ်ပျက် ထွက်ကျနေတဲ့ ကြယ်ပွင့်ပုံ စာအိတ်လေးတစ်အိတ်ကို သတိထားမိသွားပါတယ်။ စာအိတ်လေးဟာ ဟောင်းနွမ်းနေပေမဲ့ အထဲကနေ နွေးထွေးတဲ့ ရွှေရောင်အလင်းတန်းလေးတစ်ခု ဖြာထွက်နေပါတယ်။\n\nပီပီဟာ စာအိတ်လေးကို နှုတ်သီးနဲ့ ညင်သာစွာ ဆွဲထုတ်ပြီး ကြည့်လိုက်တဲ့အခါ စာအိတ်ပေါ်မှာ "ကောင်းကင်ပေါ်က မေမေ့ဆီသို့" လို့ ရေးထားတာကို တွေ့လိုက်ရပါတယ်။ ဒီစာအိတ်ဟာ လွန်ခဲ့တဲ့ သုံးနှစ်လောက်ကတည်းက ရောက်ရှိနေခဲ့တာဖြစ်ပြီး လိပ်စာအတိအကျ မရှိတာကြောင့် ပိုင်ရှင်မဲ့ စာတိုက်ပုံးထဲ ရောက်နေခဲ့တာပါ။\n\nပီပီဟာ စာအိတ်ထဲက စာရွက်ခေါက်လေးကို ဖြန့်ကြည့်လိုက်မိပါတယ်။ ကလေးလက်ရေး ဝိုင်းဝိုင်းလေးနဲ့ ရေးထားတာကတော့... "ချစ်ရတဲ့ မေမေ... သား ဒီနေ့ ကျောင်းမှာ ပုံဆွဲပြိုင်ပွဲ ပထမဆု ရခဲ့တယ်။ မေမေ ကြယ်လေးဖြစ်သွားကတည်းက သားတစ်ယောက်တည်း အရမ်းအထီးကျန်နေတာပါ။ ဖေဖေကလည်း အလုပ်တွေ အရမ်းများနေတော့ သားကို ပုံပြင်မပြောပြနိုင်တော့ဘူး။ မေမေ့ဆီက စာပြန်လေး တစ်စောင်လောက် ရချင်လိုက်တာ မေမေရယ်..."\n\nစာကို ဖတ်ပြီး ပီပီ့ရဲ့ မျက်ဝန်းလေးထဲမှာ မျက်ရည်စလေးတွေ ဝဲတက်လာပါတယ်။ ကံကြမ္မာစည်းမျဉ်းအရ ကောင်းကင်ဘုံကို ရောက်သွားသူတွေဆီကို စာပို့ခွင့် မရှိသလို၊ ပြန်စာပို့ခွင့်လည်း မရှိပါဘူး။ ဒါပေမဲ့ ပီပီဟာ ဒီစာလေးကို ရေးခဲ့တဲ့ ကောင်လေးဆီ သွားတွေ့ဖို့ ဆုံးဖြတ်လိုက်ပါတယ်။'
      },
      {
        title: 'အခန်း (၃) - ပြတင်းပေါက်ဘေးက ဆုံဆည်းမှု',
        text: 'ပီပီဟာ စာအိတ်လေးရဲ့ အလင်းရောင်အတိုင်း မြေပြင်ပေါ်ကို ဆင်းသက်လာခဲ့ပါတယ်။ မြို့ငယ်လေးတစ်မြို့ရဲ့ အစွန်အဖျားက နှစ်ထပ်အိမ်လေးတစ်လုံးရဲ့ ဒုတိယထပ် ပြတင်းပေါက်နားကို ပီပီ ရောက်ရှိသွားပါတယ်။\n\nပြတင်းပေါက်ဘေးက စားပွဲခုံလေးပေါ်မှာ အသက် ၉ နှစ်အရွယ် ကောင်လေးတစ်ယောက် ခေါင်းငိုက်စိုက်ပြီး ထိုင်နေပါတယ်။ သူ့နာမည်က မင်းခန့်ပါ။ မင်းခန့်ရဲ့ ရှေ့မှာတော့ မိသားစုသုံးယောက် ပျော်ရွှင်နေတဲ့ ပုံဆွဲစာရွက်လေးတစ်ရွက် ရှိနေပါတယ်။\n\nပီပီဟာ ပြတင်းပေါက်ဘောင်ပေါ်ကို အသာလေး နားလိုက်ပြီး "တိတိ... တိတိ..." လို့ အသံပြုလိုက်ပါတယ်။ မင်းခန့်ဟာ ခေါင်းမော့ကြည့်လိုက်တဲ့အခါ တောက်ပတဲ့ အပြာရောင်အမွေးအတောင်တွေနဲ့ ချစ်စရာငှက်ငယ်လေးကို မြင်လိုက်ရလို့ အံ့ဩသွားပါတယ်။\n\n"ဟင်... မင်းက ဘယ်က ရောက်လာတာလဲ ငှက်ကလေးရဲ့" လို့ မင်းခန့်က တိုးတိုးလေး မေးလိုက်ပါတယ်။ ပီပီက လူစကား မပြောနိုင်ပေမဲ့ သူ့ရဲ့ ခရမ်းရောင်အိတ်လေးထဲကနေ မင်းခန့် လွန်ခဲ့တဲ့ သုံးနှစ်က ရေးခဲ့တဲ့ စာအိတ်လေးကို ထုတ်ပြလိုက်ပါတယ်။ မင်းခန့်ဟာ မျက်လုံးအဝိုင်းသားနဲ့ ကြည့်ရင်း "ဒါ... ဒါ ငါ မေမေ့ဆီ ရေးခဲ့တဲ့ စာလေးပဲ။ မင်းက ကောင်းကင်ပေါ်က စာပို့ငှက်လေးလား" လို့ မေးလိုက်ပါတယ်။ ပီပီက ခေါင်းလေးညိတ်ပြလိုက်ပါတယ်။'
      },
      {
        title: 'အခန်း (၄) - ကြယ်စင်တွေရဲ့ လက်ဆောင်',
        text: 'ပီပီဟာ မင်းခန့်ရဲ့ အထီးကျန်မှုကို ဖြေဖျောက်ပေးချင်တာကြောင့် အဲဒီညကစပြီး ညစဉ်ညတိုင်း မင်းခန့်ဆီ လာလည်ပါတော့တယ်။ ပီပီဟာ ကောင်းကင်ပေါ်က တိမ်တိုက်တွေရဲ့ ပုံသဏ္ဌာန်အမျိုးမျိုးကို ယူဆောင်လာပြီး မင်းခန့်ကို ပြသသလို၊ ကြယ်မှုန်လေးတွေကိုလည်း လက်ဆောင်အဖြစ် ယူလာပေးတတ်ပါတယ်။\n\nမင်းခန့်ဟာ ပီပီ့ကြောင့် ပြန်လည်ပြုံးရွှင်လာခဲ့ပါတယ်။ သူဟာ ကျောင်းမှာ ကြုံတွေ့ရသမျှ အကြောင်းအရာတွေကို ပီပီ့ကို ပြောပြသလို၊ ပုံလေးတွေလည်း ဆွဲပြပါတယ်။ ဒါပေမဲ့ မင်းခန့်ရဲ့ ရင်ထဲမှာတော့ အဖေဖြစ်သူနဲ့ ပြန်လည်ရင်းနှီးချင်တဲ့ ဆန္ဒလေး ရှိနေတုန်းပါပဲ။ မင်းခန့်ရဲ့ အဖေ ဦးကျော်စွာဟာ ဇနီးဖြစ်သူ ဆုံးပါးသွားကတည်းက ဝမ်းနည်းမှုတွေကို မေ့ပျောက်ဖို့ အလုပ်ထဲမှာပဲ စိတ်နှစ်ထားခဲ့တာပါ။\n\nတစ်ညမှာ မင်းခန့်က ပီပီ့ကို "ပီပီရယ်... ငါ့ဖေဖေလည်း အရင်လို ပြန်ပြုံးလာရင် သိပ်ကောင်းမှာပဲနော်" လို့ ပြောလိုက်ပါတယ်။ အဲဒီစကားကို ကြားလိုက်ရတဲ့အခါ မင်းခန့်ရဲ့ နှလုံးသားထဲကနေ အလင်းမှုန်လေးတစ်ခု ထွက်ပေါ်လာပြီး ပီပီ့ဆီ ရောက်လာပါတယ်။ ဒီတစ်ခါ ဆန္ဒစာလွှာလေးကတော့ ကိုယ့်အတွက် မဟုတ်ဘဲ ဖခင်ဖြစ်သူအတွက် ဖြစ်နေတာကြောင့် အလင်းရောင်ဟာ အရင်ကထက် ပိုပြီး တောက်ပနေပါတယ်။'
      },
      {
        title: 'အခန်း (၅) - မေမေ့ဆီက ပြန်စာ',
        text: 'ပီပီဟာ အဲဒီအလင်းမှုန်လေးကို ယူပြီး တိမ်တိုက်မြို့တော်ဆီ ပြန်ပျံတက်လာခဲ့ပါတယ်။ ဒီစာလွှာလေးကို ကံကြမ္မာနတ်သမီးဆီ ပေးအပ်လိုက်တဲ့အခါ နတ်သမီးက ပြုံးရွှင်စွာနဲ့ လက်ခံလိုက်ပါတယ်။ ကိုယ်ကျိုးမဖက်တဲ့ မေတ္တာစိတ်ကြောင့် ထူးခြားတဲ့ ခွင့်ပြုချက်တစ်ခု ရရှိခဲ့ပါတယ်။\n\nနောက်တစ်နေ့ မနက်ခင်းမှာ မင်းခန့် အိပ်ရာနိုးလာတဲ့အခါ ပြတင်းပေါက်ဘောင်ပေါ်မှာ ပီပီ နားနေတာကို တွေ့လိုက်ရပါတယ်။ ပီပီ့ရဲ့ နှုတ်သီးလေးထဲမှာတော့ ငွေရောင်တောက်ပနေတဲ့ စာအိတ်လေးတစ်အိတ် ကိုက်ချီထားပါတယ်။\n\nမင်းခန့်ဟာ ရင်ခုန်စွာနဲ့ စာအိတ်လေးကို ဖွင့်ဖတ်လိုက်ပါတယ်။ စာထဲမှာတော့... "သားလေး မင်းခန့်... မေမေ သားဆွဲတဲ့ ပုံလေးတွေကို ညတိုင်း ကောင်းကင်ပေါ်ကနေ ကြည့်နေပါတယ်။ သားလေး ပျော်ရွှင်နေမှ မေမေလည်း စိတ်ချမ်းသာမှာပါ။ ဖေဖေ့ကိုလည်း သားလေးကပဲ အားပေးလိုက်ပါနော်။ ဖေဖေ့ရဲ့ စာကြည့်စားပွဲ အံဆွဲထဲမှာ မေမေ ချန်ထားခဲ့တဲ့ လက်ဆောင်လေး ရှိတယ်လို့ ပြောပေးပါ..."\n\nမင်းခန့်ဟာ ဝမ်းသာမျက်ရည်တွေ ကျဆင်းလာပြီး စာလေးကို ကိုင်ကာ ဖခင်ဖြစ်သူရဲ့ အခန်းဆီ ပြေးသွားပါတော့တယ်။ ဦးကျော်စွာလည်း သားဖြစ်သူ ပြောပြတဲ့အတိုင်း စာကြည့်စားပွဲ အံဆွဲကို ဖွင့်ကြည့်လိုက်တဲ့အခါ ဇနီးဖြစ်သူ ရေးထားခဲ့တဲ့ ဒိုင်ယာရီစာအုပ်လေးနဲ့ မိသားစုဓာတ်ပုံလေးကို တွေ့လိုက်ရပါတယ်။ ဒိုင်ယာရီထဲမှာ "သားလေးကို ပျော်ရွှင်အောင် ထားပေးပါ အစ်ကို" ဆိုတဲ့ စာကြောင်းလေးကို ဖတ်မိပြီး ဦးကျော်စွာတစ်ယောက် သားဖြစ်သူကို တင်းကျပ်စွာ ဖက်ထားလိုက်ပါတော့တယ်။\n\nအဲဒီနေ့ကစပြီး မင်းခန့်တို့ သားအဖနှစ်ယောက် ပြန်လည်နွေးထွေး ပျော်ရွှင်လာခဲ့ကြပါတယ်။ ပီပီကတော့ ပြတင်းပေါက်အပြင်ဘက်ကနေ သူတို့သားအဖကို ကြည့်ပြီး ကျေနပ်စွာ ပြုံးရင်း နောက်ထပ် ဆန္ဒစာလွှာလေးတွေကို ပို့ဆောင်ဖို့ ကောင်းကင်ယံဆီသို့ ပျံသန်းသွားပါတော့တယ်။'
      }
    ]
  },
  {
    id: 'story_02',
    icon: '🕰️',
    title: '၂။ နာရီပြင်ဆရာကြီးရဲ့ လျှို့ဝှက်သော့တံ',
    subtitle: 'အခန်း (၅) ခန်း · မျှော်လင့်ချက်နှင့် ကြိုးစားအားထုတ်မှု ပုံပြင်',
    chapters: [
      {
        title: 'အခန်း (၁) - အချိန်ရပ်တန့်နေသော မြို့ကလေး',
        text: 'တောင်တန်းကြီးတွေ ဝန်းရံထားတဲ့ "မေပယ်လ်" လို့ခေါ်တဲ့ မြို့ငယ်လေးတစ်မြို့ ရှိပါတယ်။ အဲဒီမြို့လေးဟာ အရမ်းလှပအေးချမ်းပေမဲ့ ထူးဆန်းတဲ့ အချက်တစ်ခု ရှိနေပါတယ်။ အဲဒါကတော့ မြို့လယ်ခေါင်က မျှော်စင်ကြီးပေါ်မှာ ရှိတဲ့ ရှေးဟောင်းနာရီကြီးဟာ လွန်ခဲ့တဲ့ နှစ်ပေါင်း ၂၀ ကတည်းက ရပ်တန့်နေခဲ့တာပါပဲ။\n\nနာရီကြီး ရပ်တန့်သွားကတည်းက မြို့လေးထဲမှာ ရှိတဲ့ အိမ်တိုင်းက နာရီတွေဟာလည်း မကြာခဏ ရပ်တန့်သွားတတ်သလို၊ မြို့သူမြို့သားတွေဟာလည်း အသစ်အဆန်းတွေကို စမ်းသပ်ဖို့ ကြောက်ရွံ့လာကြပြီး အတိတ်က အမှတ်တရတွေထဲမှာပဲ ပိတ်မိနေသလို ဖြစ်နေကြပါတယ်။\n\nအဲဒီမြို့လေးမှာ "လီယို" လို့ခေါ်တဲ့ အသက် ၁၆ နှစ်အရွယ် လူငယ်လေးတစ်ယောက် နေထိုင်ပါတယ်။ လီယိုဟာ စက်ပစ္စည်းတွေနဲ့ နာရီဟောင်းတွေကို ပြုပြင်ရတာ အလွန်ဝါသနာပါသူပါ။ သူ့ရဲ့ အဘိုးဖြစ်သူ ဦးဘခက်ဟာ တစ်ချိန်က မြို့ရဲ့ အတော်ဆုံး နာရီပြင်ဆရာကြီး ဖြစ်ခဲ့ပေမဲ့ အခုတော့ အသက်အရွယ် ကြီးရင့်ပြီး အိပ်ရာထဲ လဲနေခဲ့ပါပြီ။'
      },
      {
        title: 'အခန်း (၂) - ကြေးနီသော့တံလေး',
        text: 'တစ်ညနေမှာ အဘိုးဦးဘခက်က လီယို့ကို သူ့အနား ခေါ်လိုက်ပါတယ်။ အဘိုးက တုန်ရီနေတဲ့ လက်နဲ့ သူ့လည်ပင်းမှာ ဆွဲထားတဲ့ ရှေးဟောင်း ကြေးနီသော့တံလေးတစ်ချောင်းကို ဖြုတ်ပြီး လီယို့လက်ထဲ ထည့်ပေးလိုက်ပါတယ်။\n\n"လီယို... ဒီသော့တံလေးဟာ မြို့လယ်ခေါင်က နာရီစင်ကြီးရဲ့ လျှို့ဝှက်အခန်းကို ဖွင့်လို့ရတဲ့ တစ်ခုတည်းသော သော့ပဲ။ အဘိုး မပြင်နိုင်ခဲ့တဲ့ အဲဒီနာရီကြီးကို မြေးလေး ပြန်လည်ပတ်အောင် လုပ်ပေးပါ။ အချိန်တွေ ပြန်လည်စီးဆင်းမှ ဒီမြို့လေး ပြန်လည်ရှင်သန်လာမှာ" လို့ မှာကြားရင်း အဘိုးဟာ အိပ်ပျော်သွားပါတော့တယ်။\n\nလီယိုဟာ ကြေးနီသော့တံလေးကို ကျစ်ကျစ်ပါအောင် ဆုပ်ကိုင်ရင်း အဲဒီညမှာပဲ သူ့ရဲ့ ကိရိယာတန်ဆာပလာအိတ်ကို လွယ်ကာ မြို့လယ်ခေါင်က နာရီစင်ကြီးဆီ ထွက်လာခဲ့ပါတယ်။'
      },
      {
        title: 'အခန်း (၃) - နာရီစင်ကြီးရဲ့ အတွင်းပိုင်း',
        text: 'နာရီစင်ကြီးဟာ မှောင်မည်းပြီး ပင့်ကူမျှင်တွေနဲ့ ပြည့်နှက်နေပါတယ်။ လီယိုဟာ ဓာတ်မီးလေးထိုးရင်း ကြောင်လိမ်လှေကားထစ်တွေအတိုင်း အပေါ်ဆုံးထပ်ကို တက်လာခဲ့ပါတယ်။ နာရီစက်သွားကြီးတွေ ရှိတဲ့ အခန်းထဲကို ရောက်တဲ့အခါ အလယ်ဗဟိုမှာ ဖုန်တွေတက်နေတဲ့ စက်သွားဘီးကြီးတွေကို တွေ့လိုက်ရပါတယ်။\n\nစက်သွားဘီးကြီးတွေရဲ့ အောက်ခြေမှာတော့ ကြေးနီပြားကြီးတစ်ချပ် ရှိနေပြီး အဲဒီအပေါ်မှာ သော့ပေါက်လေးတစ်ပေါက် ရှိနေပါတယ်။ လီယိုဟာ အဘိုးပေးလိုက်တဲ့ ကြေးနီသော့တံလေးကို ထည့်ပြီး လှည့်ဖွင့်လိုက်ပါတယ်။\n\n"ဂျလောက်..." ဆိုတဲ့ အသံနဲ့အတူ ကြေးနီပြားကြီး ပွင့်သွားပြီး အထဲမှာ ဖန်သားလုံးလေးတစ်လုံးနဲ့ မှတ်တမ်းစာအုပ်ဟောင်းလေးတစ်အုပ်ကို တွေ့လိုက်ရပါတယ်။ ဖန်သားလုံးလေးထဲမှာတော့ ရွှေရောင်အလင်းတန်းလေးတွေ လှည့်ပတ်စီးဆင်းနေပါတယ်။\n\nလီယိုဟာ စာအုပ်ဟောင်းလေးကို ဖွင့်ဖတ်ကြည့်လိုက်တဲ့အခါ... "ဤနာရီကြီးသည် မြို့သူမြို့သားများ၏ မျှော်လင့်ချက်နှင့် စွမ်းအင်ဖြင့် လည်ပတ်ခြင်းဖြစ်သည်။ လွန်ခဲ့သော နှစ် ၂၀ က မြို့တွင် ရေကြီးမှုဖြစ်ပွားပြီးနောက် လူအများ စိတ်ဓာတ်ကျဆင်းကာ အနာဂတ်ကို မမျှော်လင့်တော့သဖြင့် နာရီကြီး ရပ်တန့်သွားခဲ့ခြင်း ဖြစ်သည်။ နာရီကြီး ပြန်လည်လည်ပတ်ရန်မှာ စက်သွားများကို ပြင်ဆင်ရုံသာမက အချိန်၏ နှလုံးသား ဖြစ်သော ဤဖန်သားလုံးကို အလင်းပြန်လည်ပေးရမည်" လို့ ရေးသားထားပါတယ်။'
      },
      {
        title: 'အခန်း (၄) - အချိန်၏ နှလုံးသားကို နှိုးဆွခြင်း',
        text: 'လီယိုဟာ စာအုပ်ထဲက နည်းလမ်းအတိုင်း စက်သွားဘီးကြီးတွေမှာ ကပ်ငြိနေတဲ့ သံချေးတွေနဲ့ ဖုန်တွေကို တစ်ညလုံး မအိပ်ဘဲ ဆီထည့်၊ သန့်ရှင်းရေး လုပ်ပါတော့တယ်။ မနက်မိုးလင်းခါနီးမှာတော့ စက်သွားဘီးကြီးတွေ အားလုံး သန့်ရှင်းတောက်ပြောင်သွားပါပြီ။\n\nဒါပေမဲ့ ဖန်သားလုံးလေးထဲက အလင်းရောင်က မှိန်ဖျော့နေတုန်းပါပဲ။ လီယိုဟာ စဉ်းစားရင်း အဘိုးပြောခဲ့တဲ့ စကားကို ပြန်သတိရလိုက်ပါတယ်။ "အတိတ်ကို ဖက်တွယ်ထားရင် အနာဂတ်ကို မသွားနိုင်ဘူး" တဲ့။\n\nလီယိုဟာ နာရီစင်ကြီးရဲ့ ပြတင်းပေါက်ကို ဖွင့်လိုက်ပြီး မြို့လေးဆီ လှမ်းကြည့်လိုက်ပါတယ်။ မနက်ခင်း နေရောင်ခြည်နုနုလေးက တောင်တန်းတွေကြားကနေ ထွက်ပေါ်လာနေပါပြီ။ လီယိုဟာ ဖန်သားလုံးလေးကို နေရောင်ခြည်အောက်မှာ မြှောက်ကိုင်လိုက်ပြီး သူ့ရင်ထဲက အစစ်အမှန်ဆန္ဒဖြစ်တဲ့ "ကျွန်တော်တို့ မြို့လေး ပြန်လည်တိုးတက်ဖို့ ကျွန်တော် ကြိုးစားပါ့မယ်" လို့ အသံကျယ်ကျယ် ပြောလိုက်ပါတယ်။ အဲဒီအခိုက်အတန့်မှာပဲ နေရောင်ခြည်နဲ့ လီယိုရဲ့ စိတ်ဓာတ်ခွန်အားတို့ ပေါင်းစပ်သွားပြီး ဖန်သားလုံးလေးဟာ ထိန်လင်းစွာ တောက်ပလာပါတော့တယ်။'
      },
      {
        title: 'အခန်း (၅) - ပြန်လည်မြည်ဟည်းလာသော ခေါင်းလောင်းသံ',
        text: '"ဒေါင်... ဒေါင်... ဒေါင်..."\n\nနှစ်ပေါင်း ၂၀ လုံးလုံး တိတ်ဆိတ်နေခဲ့တဲ့ နာရီစင်ကြီးရဲ့ ခေါင်းလောင်းသံကြီးဟာ တစ်မြို့လုံးကို ဖုံးလွှမ်းပြီး ကျယ်လောင်စွာ မြည်ဟည်းလာပါတော့တယ်။\n\nမြို့သူမြို့သားတွေ အားလုံး အိမ်အပြင်ကို အံ့ဩတကြီး ပြေးထွက်လာကြပါတယ်။ နာရီစင်ကြီးပေါ်က နာရီလက်တံကြီးတွေဟာ "တစ်... တစ်... တစ်..." နဲ့ ပြန်လည်ရွေ့လျားနေတာကို မြင်လိုက်ရတဲ့အခါ လူတိုင်း ဝမ်းသာအားရ လက်ခုပ်တီး ဩဘာပေးကြပါတယ်။\n\nအဘိုးဦးဘခက်ဟာလည်း အိမ်ပြတင်းပေါက်ကနေ နာရီစင်ကြီးကို လှမ်းကြည့်ရင်း ကျေနပ်စွာ ပြုံးနေပါတယ်။ အဲဒီနေ့ကစပြီး မေပယ်လ်မြို့လေးမှာ အချိန်တွေ ပြန်လည်စီးဆင်းလာသလို လူတွေရဲ့ မျက်နှာပေါ်မှာလည်း အနာဂတ်အတွက် မျှော်လင့်ချက်အပြုံးတွေ ပြန်လည်ဝေဆာလာခဲ့ပါတော့တယ်။'
      }
    ]
  },
  {
    id: 'story_03',
    icon: '🍵',
    title: '၃။ မှော်ဝင်လက်ဖက်ရည်ဆိုင်လေး',
    subtitle: 'အခန်း (၅) ခန်း · မိဘမေတ္တာကို ပြန်လည်သတိရစေသော ပုံပြင်',
    chapters: [
      {
        title: 'အခန်း (၁) - မိုးသည်းညရဲ့ လမ်းကြားလေး',
        text: 'ရန်ကုန်မြို့ရဲ့ လူရှုပ်ထွေးတဲ့ လမ်းမကြီးတွေနဲ့ မလှမ်းမကမ်းက လူသူအရောက်အပေါက်နည်းတဲ့ လမ်းကြားကျဉ်းလေးတစ်ခုထဲမှာ ထူးဆန်းတဲ့ လက်ဖက်ရည်ဆိုင်လေး တစ်ဆိုင် ရှိပါတယ်။ ဆိုင်နာမည်က "အမှတ်တရ" တဲ့။\n\nဒီဆိုင်လေးရဲ့ ထူးခြားချက်ကတော့ နေသာတဲ့ နေ့တွေမှာ လုံးဝ ရှာမတွေ့နိုင်ဘဲ မိုးသည်းထန်စွာ ရွာသွန်းတဲ့ ညတွေမှာသာ ပေါ်လာတတ်တာပါပဲ။ ဆိုင်ရှင်ကတော့ ဆံပင်ဖြူဖြူနဲ့ ကြင်နာတတ်ပုံပေါ်တဲ့ အဘွားအိုတစ်ဦး ဖြစ်ပါတယ်။\n\nတစ်ညမှာ အသက် ၃၀ အရွယ် ကုမ္ပဏီဝန်ထမ်း တစ်ဦးဖြစ်တဲ့ ကိုသီဟဟာ အလုပ်မှာ အဆင်မပြေမှုတွေ များပြားပြီး စိတ်ပျက်လက်ပျက်နဲ့ မိုးရေထဲ လမ်းလျှောက်လာခဲ့ပါတယ်။ မိုးက အရမ်းသည်းလာတာကြောင့် ခိုလှုံစရာ ရှာရင်း အဲဒီလမ်းကြားလေးထဲ ဝင်လာမိပါတယ်။'
      },
      {
        title: 'အခန်း (၂) - နွေးထွေးသော လက်ဖက်ရည်တစ်ခွက်',
        text: 'လမ်းကြားလေးအဆုံးမှာ နွေးထွေးတဲ့ မီးရောင်ဝါဝါလေးနဲ့ "အမှတ်တရ" လက်ဖက်ရည်ဆိုင်လေးကို ကိုသီဟ တွေ့လိုက်ရပါတယ်။ ဆိုင်ထဲကို ဝင်လိုက်တဲ့အခါ သစ်သားစားပွဲခုံလေးတွေနဲ့ သင်းပျံ့တဲ့ လက်ဖက်ခြောက်နံ့လေးက သူ့ရဲ့ စိတ်ပင်ပန်းမှုတွေကို တစ်ဝက်လောက် လျော့ပါးသွားစေပါတယ်။\n\n"သားလေး... မိုးတွေ စိုရွှဲနေပါလား။ ထိုင်ပါဦးကွယ်။ အဘွား လက်ဖက်ရည် ပူပူလေး တစ်ခွက် ဖျော်ပေးမယ်" လို့ ဆိုင်ရှင်အဘွားအိုက ပြုံးရွှင်စွာ ကြိုဆိုပါတယ်။\n\nခဏအကြာမှာ အဘွားအိုက ကြွေပန်းကန်လုံးလေးနဲ့ လက်ဖက်ရည်တစ်ခွက် လာချပေးပါတယ်။ "ဒီလက်ဖက်ရည်ကို သောက်လိုက်ရင် မင်းဘဝမှာ အမေ့လျော့ဆုံး ဖြစ်နေတဲ့ အရေးကြီးဆုံး အမှတ်တရတစ်ခုကို ပြန်မြင်ရလိမ့်မယ် သားလေး" လို့ အဘွားအိုက ပြောလိုက်ပါတယ်။ ကိုသီဟက အဘွားအိုရဲ့ စကားကို စိတ်ထဲသိပ်မထားဘဲ လက်ဖက်ရည်ပူပူလေးကို တစ်ငုံ သောက်ချလိုက်ပါတယ်။'
      },
      {
        title: 'အခန်း (၃) - အတိတ်ဆီသို့ ခရီးသွားခြင်း',
        text: 'လက်ဖက်ရည် လည်ချောင်းထဲ စီးဝင်သွားတာနဲ့ တစ်ပြိုင်နက် ကိုသီဟရဲ့ ပတ်ဝန်းကျင်တစ်ခုလုံး ဝေဝါးသွားပြီး မြင်ကွင်းတစ်ခု ပြောင်းလဲသွားပါတယ်။\n\nသူရောက်နေတာက လွန်ခဲ့တဲ့ ၁၅ နှစ်လောက်က သူတို့ရဲ့ နယ်မြို့လေးက အိမ်ဟောင်းလေးရဲ့ မီးဖိုချောင်ထဲမှာပါ။ အဲဒီမှာ အသက် ၁၅ နှစ်အရွယ် သူကိုယ်တိုင်က တက္ကသိုလ်ဝင်တန်း စာမေးပွဲအတွက် ညဉ့်နက်တဲ့အထိ စာကျက်နေပါတယ်။\n\nအဲဒီအချိန်မှာ သူ့ရဲ့ မိခင် ဒေါ်မြင့်မြင့်ဟာ ချွေးတွေသုတ်ရင်း မီးဖိုချောင်ထဲ ဝင်လာပြီး သူ့ရှေ့မှာ လက်ဖက်ရည်ပူပူလေး တစ်ခွက် လာချပေးပါတယ်။ "သားလေး... အရမ်းကြီး ပင်ပန်းမခံနဲ့နော်။ အမေ့သားလေး ဘာပဲဖြစ်ဖြစ် အမေက ဂုဏ်ယူပြီးသား။ ကျန်းမာရေးကို ဂရုစိုက်ဦး" လို့ ပြောရင်း သူ့ခေါင်းလေးကို ကြင်နာစွာ ပွတ်သပ်ပေးနေပါတယ်။\n\nဒီမြင်ကွင်းကို ကြည့်ရင်း ကိုသီဟ ရင်ထဲမှာ ဆို့နင့်လာပါတယ်။ သူ ရန်ကုန်မြို့ကြီးမှာ အလုပ်တွေ အောင်မြင်ဖို့ ကြိုးစားရင်း အမေရှိရာ နယ်မြို့လေးဆီ မပြန်ဖြစ်တာ ၃ နှစ်ကျော်ခဲ့ပါပြီ။ ဖုန်းဆက်ရင်တောင် "အလုပ်များနေလို့ နောက်မှ ပြန်ဆက်မယ် အမေ" ဆိုပြီး အမြဲတမ်း ဖုန်းချပစ်ခဲ့မိတာကို ပြန်သတိရလာပါတယ်။'
      },
      {
        title: 'အခန်း (၄) - အသိတရားနှင့် ပြန်လည်နိုးထခြင်း',
        text: '"သားလေး... လက်ဖက်ရည် အေးသွားဦးမယ်နော်" ဆိုတဲ့ အဘွားအိုရဲ့ အသံကြားမှ ကိုသီဟ ပစ္စုပ္ပန်ကို ပြန်ရောက်လာပါတယ်။ သူ့ပါးပြင်ပေါ်မှာ မျက်ရည်တွေ စီးကျနေတာကို သတိထားမိလိုက်ပါတယ်။\n\n"အဘွား... ကျွန်တော် အမှားကြီး မှားနေခဲ့တာပဲ။ ကျွန်တော် အောင်မြင်မှုတွေနောက် လိုက်ရင်း ကျွန်တော့်ရဲ့ တကယ့်တန်ဖိုးအရှိဆုံး အရာကို မေ့နေခဲ့တာ" လို့ ကိုသီဟက ရှိုက်ကြီးတငင် ပြောလိုက်ပါတယ်။\n\nအဘွားအိုက နွေးထွေးစွာ ပြုံးရင်း "အချိန်မနှောင်းသေးပါဘူး သားရယ်။ လူတွေဟာ ဘဝခရီးလမ်းမှာ ပြေးလွှားရင်း ကိုယ်ဘာအတွက် ပြေးနေလဲဆိုတာ မေ့သွားတတ်ကြတယ်။ ဒီလက်ဖက်ရည်ဆိုင်လေးက အဲဒီရည်ရွယ်ချက်ကို ပြန်သတိပေးဖို့ ရှိနေတာပါ" လို့ ပြောလိုက်ပါတယ်။'
      },
      {
        title: 'အခန်း (၅) - မနက်ခင်းရဲ့ ခရီးစဉ်',
        text: 'ကိုသီဟဟာ ကျသင့်ငွေကို ရှင်းပေးပြီး အဘွားအိုကို ကျေးဇူးတင်စကား အထပ်ထပ်ပြောကာ ဆိုင်ထဲက ထွက်လာခဲ့ပါတယ်။ အပြင်ရောက်တော့ မိုးတိတ်သွားပြီး ကောင်းကင်မှာ ကြယ်လေးတွေတောင် လင်းလက်နေပါပြီ။ နောက်ပြန်လှည့်ကြည့်လိုက်တဲ့အခါ "အမှတ်တရ" လက်ဖက်ရည်ဆိုင်လေးကတော့ မရှိတော့ပါဘူး။\n\nနောက်တစ်နေ့ မနက်စောစောမှာပဲ ကိုသီဟဟာ အလုပ်ကနေ ခွင့်ရက်ရှည်ယူပြီး အမေရှိရာ နယ်မြို့လေးဆီ ပြန်ဖို့ အဝေးပြေးကားဂိတ်ကို ထွက်လာခဲ့ပါတော့တယ်။ သူ့လက်ထဲမှာတော့ အမေအကြိုက်ဆုံး လက်ဖက်ခြောက်ထုပ်လေးတွေကို တယုတယ ကိုင်ဆောင်ထားပါတော့တယ်။'
      }
    ]
  },
  {
    id: 'story_04',
    icon: '💎',
    title: '၄။ ကျောက်စိမ်းတောင်ကြားက ပဲ့တင်သံ',
    subtitle: 'အခန်း (၅) ခန်း · စည်းလုံးညီညွတ်မှုနှင့် မိတ်ဆွေစစ် ပုံပြင်',
    chapters: [
      {
        title: 'အခန်း (၁) - ရှေးဟောင်းမြေပုံနှင့် သူငယ်ချင်းသုံးဦး',
        text: 'မြန်မာပြည်မြောက်ပိုင်းက တောင်တန်းကြီးတွေရဲ့ အလယ်မှာ "ကျောက်စိမ်းတောင်ကြား" လို့ခေါ်တဲ့ လျှို့ဝှက်နယ်မြေတစ်ခု ရှိတယ်လို့ ရှေးလူကြီးတွေက ပြောစမှတ်ပြုကြပါတယ်။ အဲဒီတောင်ကြားထဲမှာ အဖိုးမဖြတ်နိုင်တဲ့ ကျောက်စိမ်းရတနာသိုက်ကြီး ရှိနေတယ်လို့ ဆိုကြပါတယ်။\n\nတစ်ရွာတည်းသား သူငယ်ချင်းသုံးယောက်ဖြစ်တဲ့ အောင်ကျော်၊ မင်းမင်းနဲ့ ကိုလတ်တို့ဟာ တစ်နေ့မှာ ရွာဦးဘုန်းကြီးကျောင်းက စာအုပ်ဟောင်းတွေကို ရှင်းလင်းရင်း အဲဒီကျောက်စိမ်းတောင်ကြားကို သွားတဲ့ သားရေမြေပုံဟောင်းတစ်ချပ်ကို အမှတ်မထင် တွေ့ရှိသွားကြပါတယ်။\n\nအောင်ကျော်က ရဲရင့်ပြီး ခေါင်းဆောင်နိုင်စွမ်းရှိသူ၊ မင်းမင်းက ဉာဏ်ပညာထက်မြက်ပြီး စာဖတ်ဝါသနာပါသူ၊ ကိုလတ်ကတော့ ခွန်အားဗလကြီးမားပေမဲ့ နည်းနည်း လောဘကြီးတတ်သူ ဖြစ်ပါတယ်။ သူတို့သုံးယောက်ဟာ ရွာရဲ့ ဆင်းရဲမွဲတေမှုကို ကယ်တင်ဖို့နဲ့ သူတို့ဘဝတွေ တိုးတက်ဖို့အတွက် ရတနာသိုက်ကို သွားရှာဖို့ ဆုံးဖြတ်လိုက်ကြပါတယ်။'
      },
      {
        title: 'အခန်း (၂) - တောနက်ကြီးထဲက စိန်ခေါ်မှုများ',
        text: 'သူတို့သုံးယောက်ဟာ ရိက္ခာအပြည့်အစုံနဲ့ တောနက်ကြီးထဲကို ခရီးထွက်လာခဲ့ကြပါတယ်။ တောလမ်းခရီးဟာ ထင်ထားတာထက် အများကြီး ကြမ်းတမ်းပါတယ်။ မြင့်မားတဲ့ ချောက်ကမ်းပါးကြီးတွေ၊ အဆိပ်ရှိတဲ့ မြွေဆိုးတွေနဲ့ မျက်စိလည်စေတဲ့ မြူခိုးထူထူကြီးတွေကို ဖြတ်ကျော်ခဲ့ရပါတယ်။\n\nခရီးတစ်ဝက်မှာ မြစ်ချောင်းကြီးတစ်ခုက သူတို့လမ်းကို ပိတ်ဆို့ထားပါတယ်။ တံတားလည်း မရှိ၊ ရေစီးကလည်း အရမ်းသန်ပါတယ်။ အဲဒီအခါ မင်းမင်းက သူ့ရဲ့ ဉာဏ်ပညာကို သုံးပြီး ဘေးနားက ဝါးပင်ကြီးတွေကို ခုတ်ကာ ကိုလတ်ရဲ့ ခွန်အားအကူအညီနဲ့ ခိုင်ခံ့တဲ့ ဝါးဖောင်တစ်စင်းကို တည်ဆောက်လိုက်ပါတယ်။ အောင်ကျော်ကတော့ ရေစီးကြောင်းကို သေချာကြည့်ရှုပြီး ဖောင်ကို ဘေးကင်းစွာ ထိန်းကျောင်းမောင်းနှင်ပေးခဲ့ပါတယ်။\n\nသူတို့သုံးယောက်ရဲ့ စည်းလုံးညီညွတ်မှုကြောင့် ဘယ်လိုအခက်အခဲမျိုးကိုမဆို ကျော်ဖြတ်နိုင်ခဲ့ကြပြီး ငါးရက်မြောက်နေ့မှာတော့ မြေပုံထဲက "ကျောက်စိမ်းတောင်ကြား" အဝင်ဝကို ရောက်ရှိသွားကြပါတော့တယ်။'
      },
      {
        title: 'အခန်း (၃) - ဂူနက်ကြီးထဲက ရတနာသိုက်',
        text: 'တောင်ကြားထဲက ကြီးမားတဲ့ ကျောက်ဂူကြီးတစ်ခုထဲကို ဝင်လိုက်တဲ့အခါ သူတို့ မြင်လိုက်ရတဲ့ မြင်ကွင်းကြောင့် အသက်ရှူဖို့တောင် မေ့သွားကြပါတယ်။ ဂူကြီးတစ်ခုလုံးဟာ အစိမ်းရောင် တောက်ပနေတဲ့ ကျောက်စိမ်းတုံးကြီးတွေနဲ့ ပြည့်နှက်နေပြီး အလယ်ဗဟိုက ကျောက်စင်ပေါ်မှာတော့ လက်သီးဆုပ်လောက်ရှိတဲ့ အရည်အသွေးအကောင်းဆုံး "ဧကရာဇ်ကျောက်စိမ်းတုံး" ကြီး တည်ရှိနေပါတယ်။\n\nကိုလတ်ဟာ ကျောက်စိမ်းတုံးကြီးကို မြင်တာနဲ့ မျက်လုံးတွေ အရောင်တောက်သွားပြီး ပြေးယူဖို့ ကြိုးစားပါတယ်။ အဲဒီအချိန်မှာပဲ ဂူနံရံပေါ်မှာ ရေးထွင်းထားတဲ့ စာတန်းကြီးကို မင်းမင်းက ဖတ်မိလိုက်ပါတယ်။\n\n"ဤရတနာကို ယူဆောင်လိုသူသည် မိမိ၏ အချစ်ဆုံးအရာ တစ်ခုကို စွန့်လွှတ်ရမည်။ သို့မဟုတ်ပါက ဂူကြီး ပြိုကျပျက်စီးလိမ့်မည်" တဲ့။'
      },
      {
        title: 'အခန်း (၄) - စိတ်ဓာတ်စမ်းသပ်မှု',
        text: 'ကိုလတ်က "ဒါ ခြောက်လှန့်ထားတာပါကွာ။ ဒီကျောက်စိမ်းတုံးကြီး ရရင် ငါတို့ တစ်သက်လုံး သူဌေးဖြစ်ပြီ" လို့ ပြောရင်း ကျောက်စိမ်းတုံးကြီးကို ဆွဲယူလိုက်ပါတယ်။\n\nအဲဒီခဏမှာပဲ ဂူကြီးတစ်ခုလုံး ပြင်းထန်စွာ တုန်ခါလာပြီး အပေါ်ကနေ ကျောက်တုံးကြီးတွေ ပြိုကျလာပါတော့တယ်။ ထွက်ပေါက်တံခါးကြီးဟာလည်း တဖြည်းဖြည်း ပိတ်ဆင်းလာပါပြီ။\n\nကိုလတ်ဟာ ကျောက်စိမ်းတုံးကြီးကို ဖက်ထားရင်း ခြေခေါက်လဲကျသွားပါတယ်။ ပြိုကျလာတဲ့ ကျောက်တုံးကြီးတစ်တုံးက ကိုလတ်အပေါ် တည့်တည့်ကျလာတော့မယ့် အချိန်မှာ အောင်ကျော်နဲ့ မင်းမင်းတို့ဟာ ကိုယ်လွတ်ရုန်း မပြေးဘဲ ကိုလတ်ဆီ ပြန်ပြေးလာကြပါတယ်။ "ကိုလတ်... ကျောက်စိမ်းတုံးကို လွှတ်ချလိုက်တော့။ အသက်က ပိုအရေးကြီးတယ်" လို့ အောင်ကျော်က အော်ပြောရင်း ကိုလတ်ကို ဆွဲထူပါတယ်။ ကိုလတ်လည်း အသိတရားရသွားပြီး ကျောက်စိမ်းတုံးကြီးကို ကျောက်စင်ပေါ် ပြန်တင်လိုက်ပါတယ်။\n\nကျောက်စိမ်းတုံးကြီး နေရာတကျ ပြန်ရောက်သွားတာနဲ့ တစ်ပြိုင်နက် ဂူကြီးရဲ့ တုန်ခါမှုဟာ ချက်ချင်း ရပ်တန့်သွားပြီး ဂူနံရံတွေဆီကနေ သာယာနာပျော်ဖွယ် ပဲ့တင်သံတစ်ခု ထွက်ပေါ်လာပါတယ်။ "လောဘကို အောင်နိုင်ပြီး မိတ်ဆွေစစ်၏ မေတ္တာကို ပြသနိုင်သူများသည်သာ တကယ့်ရတနာကို ထိုက်တန်ပေသည်"'
      },
      {
        title: 'အခန်း (၅) - တကယ့်ရတနာအစစ်',
        text: 'ဂူအလယ်က ကျောက်စင်ကြီး ပွင့်ထွက်သွားပြီး အထဲကနေ အရွယ်တော် ကျောက်စိမ်းလက်ကောက်လေး သုံးကွင်း ထွက်ပေါ်လာပါတယ်။ သူတို့သုံးယောက်ဟာ တစ်ယောက်မျက်နှာ တစ်ယောက်ကြည့်ရင်း ပြုံးလိုက်ကြပါတယ်။\n\nသူတို့ဟာ ရတနာသိုက်ကြီးတစ်ခုလုံးကို မယူဘဲ အဲဒီကျောက်စိမ်းလက်ကောက်လေး သုံးကွင်းကိုသာ ယူဆောင်ပြီး ရွာကို ပြန်လာခဲ့ကြပါတယ်။ ရွာရောက်တဲ့အခါ အဲဒီကျောက်စိမ်းတွေကို ရောင်းချရတဲ့ ငွေကြေးနဲ့ ရွာမှာ စာသင်ကျောင်းတွေ၊ ဆေးပေးခန်းတွေ ဆောက်လုပ်ပေးခဲ့ကြပါတယ်။ ကျောက်စိမ်းတောင်ကြားက ပဲ့တင်သံလေးဟာ သူတို့သုံးယောက်ရဲ့ ရင်ထဲမှာ တစ်သက်လုံး စွဲထင်ကျန်ရစ်နေပါတော့တယ်။'
      }
    ]
  },
  {
    id: 'story_05',
    icon: '🎹',
    title: '၅။ အသံတိတ် ဂီတပညာရှင်',
    subtitle: 'အခန်း (၅) ခန်း · ဇွဲလုံ့လနှင့် နှလုံးသားအလင်း ပုံပြင်',
    chapters: [
      {
        title: 'အခန်း (၁) - တိတ်ဆိတ်သွားသော ကမ္ဘာ',
        text: '"ဒန်နီရယ်" ဟာ တစ်ချိန်က ဥရောပတစ်ခွင်မှာ နာမည်ကျော်ကြားခဲ့တဲ့ လူငယ်စန္ဒရားပညာရှင် တစ်ဦးဖြစ်ပါတယ်။ သူ့ရဲ့ လက်ချောင်းလေးတွေ စန္ဒရားခလုတ်ပေါ် ပြေးလွှားလိုက်တိုင်း နားထောင်သူတိုင်းရဲ့ နှလုံးသားကို ညှို့ယူဖမ်းစားနိုင်စွမ်း ရှိပါတယ်။\n\nဒါပေမဲ့ ကံကြမ္မာဟာ ရက်စက်ခဲ့ပါတယ်။ အသက် ၂၅ နှစ်အရွယ်မှာ ပြင်းထန်တဲ့ အဖျားရောဂါတစ်ခု ခံစားရပြီးနောက် ဒန်နီရယ်ရဲ့ နားနှစ်ဖက်စလုံးဟာ အကြားအာရုံ လုံးဝ ဆုံးရှုံးသွားခဲ့ပါတော့တယ်။\n\nဂီတပညာရှင် တစ်ယောက်အတွက် အသံတွေကို မကြားရတော့ဘူးဆိုတာ ဘဝတစ်ခုလုံး ပြိုလဲသွားတာနဲ့ အတူတူပါပဲ။ ဒန်နီရယ်ဟာ သူ့ရဲ့ စန္ဒရားကြီးကို အဝတ်စနဲ့ ဖုံးအုပ်ထားလိုက်ပြီး မြို့အစွန်က အိမ်လေးတစ်လုံးမှာ တစ်ယောက်တည်း တံခါးပိတ် နေထိုင်ပါတော့တယ်။'
      },
      {
        title: 'အခန်း (၂) - ပြတင်းပေါက်အောက်က ကောင်မလေး',
        text: 'ဒန်နီရယ် နေထိုင်တဲ့ အိမ်လေးရဲ့ ဘေးမှာ "ကလယ်ရာ" လို့ခေါ်တဲ့ မျက်မမြင် မိန်းကလေးငယ်လေး တစ်ဦး နေထိုင်ပါတယ်။ ကလယ်ရာဟာ ဒန်နီရယ် နားမကြားရခင်က သူတီးခတ်ခဲ့တဲ့ စန္ဒရားသံစဉ်တွေကို အရမ်းကြိုက်နှစ်သက်သူ ဖြစ်ပါတယ်။\n\nတစ်နေ့မှာ ကလယ်ရာဟာ ဒန်နီရယ်ရဲ့ အိမ်တံခါးကို လာခေါက်ပါတယ်။ ဒန်နီရယ်က တံခါးဖွင့်ပေးလိုက်တဲ့အခါ ကလယ်ရာက စာရွက်လေးတစ်ရွက် ကမ်းပေးပါတယ်။ စာရွက်ထဲမှာ... "အစ်ကို ဒန်နီရယ်... အစ်ကို့ရဲ့ စန္ဒရားသံလေးကို ညီမ ပြန်နားထောင်ချင်လိုက်တာ။ ညီမ မျက်လုံးတွေ မမြင်ရပေမဲ့ အစ်ကို့ဂီတသံလေး ကြားရရင် ရောင်စုံပန်းခင်းကြီးထဲ ရောက်သွားသလို ခံစားရလို့ပါ" လို့ ရေးထားပါတယ်။\n\nဒန်နီရယ်ဟာ စာလေးကို ဖတ်ပြီး ခေါင်းခါပြလိုက်ပါတယ်။ သူ့လက်ဟန်ခြေဟန်နဲ့ "ငါ အသံတွေ မကြားရတော့ဘူး၊ ဘယ်လိုမှ တီးလို့မရတော့ဘူး" လို့ ပြောပြလိုက်ပါတယ်။ ကလယ်ရာက ပြုံးရင်း နောက်ထပ် စာတစ်ကြောင်း ရေးပြပါတယ်။ "ဂီတဆိုတာ နားနဲ့ နားထောင်ရတာထက် နှလုံးသားနဲ့ ခံစားရတာပါ အစ်ကို"'
      },
      {
        title: 'အခန်း (၃) - တုန်ခါမှုမှတစ်ဆင့် ခံစားခြင်း',
        text: 'ကလယ်ရာ ပြန်သွားပြီးနောက် ဒန်နီရယ်ဟာ အဲဒီစာကြောင်းလေးကို အကြိမ်ကြိမ် ပြန်ဖတ်နေမိပါတယ်။ ညသန်းခေါင်ယံ ရောက်တဲ့အခါ သူဟာ ဖုန်တက်နေတဲ့ စန္ဒရားပေါ်က အဝတ်စကို ဖယ်ရှားလိုက်ပါတယ်။\n\nသူဟာ ဖိနပ်ကို ချွတ်လိုက်ပြီး သစ်သားကြမ်းပြင်ပေါ် ခြေဗလာနဲ့ ရပ်လိုက်ပါတယ်။ ပြီးတော့ စန္ဒရားခလုတ်တစ်ခုကို ဖိနှိပ်လိုက်ပါတယ်။ အသံကို မကြားရပေမဲ့ စန္ဒရားကိုယ်ထည်ကနေ တစ်ဆင့် ကြမ်းပြင်ဆီ စီးဆင်းလာတဲ့ နူးညံ့တဲ့ တုန်ခါမှုလေးကို သူ့ခြေဖဝါးကနေ ခံစားလိုက်ရပါတယ်။\n\nဒန်နီရယ်ဟာ မျက်လုံးကို မှိတ်လိုက်ပါတယ်။ သူ့ရဲ့ မှတ်ဉာဏ်ထဲက သံစဉ်တွေ၊ နှလုံးသားထဲက ခံစားချက်တွေနဲ့ ခြေဖဝါးကနေ ရရှိတဲ့ တုန်ခါမှုတွေကို ပေါင်းစပ်ပြီး လက်ချောင်းတွေကို စတင်လှုပ်ရှားလိုက်ပါတော့တယ်။'
      },
      {
        title: 'အခန်း (၄) - နှလုံးသားမှ ထွက်ပေါ်လာသော သံစဉ်',
        text: 'အစပိုင်းမှာ သံစဉ်တွေက အနည်းငယ် ထစ်ငေါ့နေပေမဲ့ ဒန်နီရယ်ဟာ နေ့ရောညပါ မနားတမ်း လေ့ကျင့်ခဲ့ပါတယ်။ သူဟာ နားနဲ့ နားထောင်ဖို့ မကြိုးစားတော့ဘဲ သူ့ရဲ့ ဝိညာဉ်တစ်ခုလုံးကို စန္ဒရားခလုတ်တွေပေါ် ပုံအပ်လိုက်ပါတယ်။\n\nတစ်လခန့် အကြာမှာတော့ မြို့လယ်ခေါင်က ဂီတခန်းမကြီးမှာ "အသံတိတ် ဂီတပညာရှင်" ရဲ့ ဖျော်ဖြေပွဲကို ကျင်းပဖို့ ဖြစ်လာခဲ့ပါတယ်။ မြို့သူမြို့သားတွေဟာ နားမကြားရတဲ့ လူတစ်ယောက် စန္ဒရားတီးမယ်ဆိုတာကို သံသယတစ်ဝက်၊ စိတ်ဝင်စားမှုတစ်ဝက်နဲ့ လာရောက်ကြည့်ရှုကြပါတယ်။\n\nစင်မြင့်ပေါ်မှာ ဒန်နီရယ်ဟာ ဖိနပ်မပါဘဲ စန္ဒရားခုံမှာ ဝင်ထိုင်လိုက်ပါတယ်။ ခန်းမကြီးတစ်ခုလုံး အပ်ကျသံပင် ကြားရလောက်အောင် တိတ်ဆိတ်သွားပါတယ်။ ဒန်နီရယ်ဟာ ရှေ့ဆုံးတန်းမှာ ထိုင်နေတဲ့ ကလယ်ရာကို တစ်ချက်ကြည့်ပြီး ပြုံးပြလိုက်ပါတယ်။ ပြီးတော့ မျက်လုံးကို မှိတ်ကာ စတင်တီးခတ်လိုက်ပါတော့တယ်။'
      },
      {
        title: 'အခန်း (၅) - မျက်ရည်များနှင့် လက်ခုပ်သံများ',
        text: 'စန္ဒရားခလုတ်တွေဆီက ထွက်ပေါ်လာတဲ့ သံစဉ်ဟာ အရင်က ဒန်နီရယ် တီးခတ်ခဲ့ဖူးသမျှထက် အဆပေါင်းများစွာ ပိုမိုနက်ရှိုင်းပြီး ကြေကွဲဖွယ် ကောင်းသလို မျှော်လင့်ချက်အလင်းရောင်တွေလည်း ပြည့်နှက်နေပါတယ်။\n\nနားထောင်နေကြတဲ့ ပရိသတ်တွေ အားလုံးဟာ မျက်ရည်တွေ စီးကျလာကြပါတယ်။ အဲဒီသံစဉ်ထဲမှာ ဘဝရဲ့ နာကျင်မှုတွေကို အောင်နိုင်သွားတဲ့ စိတ်ဓာတ်ခွန်အားကို လူတိုင်း ခံစားမိလိုက်ကြလို့ပါပဲ။\n\nသီချင်းအဆုံးမှာ ဒန်နီရယ်ဟာ မျက်လုံးဖွင့်ကြည့်လိုက်ပါတယ်။ ပရိသတ်တွေရဲ့ လက်ခုပ်သံတွေကို သူ မကြားရပေမဲ့ မတ်တပ်ရပ်ပြီး မျက်ရည်လည်ရွဲနဲ့ ဂုဏ်ပြုနေကြတဲ့ လူအုပ်ကြီးနဲ့ ကြမ်းပြင်ပေါ်ကနေ တုန်ခါလာတဲ့ လက်ခုပ်သံလှိုင်းတွေကို သူ အပြည့်အဝ ခံစားလိုက်ရပါတယ်။ ဒန်နီရယ်ဟာ နှလုံးသားနဲ့ ဖန်တီးတဲ့ ဂီတဟာ ဘယ်တော့မှ မတိတ်ဆိတ်သွားဘူးဆိုတာကို သက်သေပြနိုင်ခဲ့ပါတော့တယ်။'
      }
    ]
  },
  {
    id: 'story_06',
    icon: '🏮',
    title: '၆။ မီးအိမ်ရှင်မလေးရဲ့ ခရီးစဉ်',
    subtitle: 'အခန်း (၅) ခန်း · ရဲစွမ်းသတ္တိနှင့် ကူညီလိုစိတ် ပုံပြင်',
    chapters: [
      {
        title: 'အခန်း (၁) - ကြယ်စင်ဖမ်းသူ မိန်းကလေး',
        text: 'ကောင်းကင်နဲ့ မြေပြင် ထိစပ်နေသလို ထင်ရတဲ့ မြင့်မားလှတဲ့ "တိမ်ဖျားတောင်တန်း" ပေါ်မှာ "လီရာ" လို့ခေါ်တဲ့ မိန်းကလေးတစ်ဦး နေထိုင်ပါတယ်။ သူမရဲ့ အလုပ်ကတော့ ညအမှောင်ထုထဲမှာ လမ်းပျောက်နေတဲ့ ခရီးသွားတွေကို လမ်းပြပေးဖို့အတွက် ကြယ်စင်မီးအိမ်လေးတွေကို ထွန်းညှိပေးရတာ ဖြစ်ပါတယ်။\n\nလီရာ့မှာ သူမနဲ့ ဘယ်တော့မှ မခွဲဘဲ အမြဲတမ်း အဖော်ပြုပေးတဲ့ နှင်းလိုဖြူဖွေးတဲ့ မြေခွေးဖြူလေး "စနိုး" ဆိုတာ ရှိပါတယ်။ သူတို့နှစ်ဦးဟာ ညစဉ်ညတိုင်း ကြေးဝါမီးအိမ်လေးကို ကိုင်ဆောင်ပြီး တောင်တန်းကြီးရဲ့ ချောက်ကမ်းပါးတွေ၊ တောအုပ်နက်ကြီးတွေကြားထဲ လှည့်လည်သွားလာလေ့ ရှိကြပါတယ်။\n\nလီရာ့ရဲ့ မီးအိမ်လေးဟာ ရိုးရိုးမီးအိမ် မဟုတ်ပါဘူး။ ကောင်းကင်ပေါ်ကနေ ကြွေကျလာတဲ့ ကြယ်မှုန်လေးတွေကို စုဆောင်းပြီး ထည့်သွင်းထားတာမို့ သူမရဲ့ မီးအိမ်အလင်းရောင်ဟာ ဘယ်လောက်ပဲ လေပြင်းတိုက်တိုက်၊ မိုးရွာရွာ ဘယ်တော့မှ ငြိမ်းမသွားပါဘူး။'
      },
      {
        title: 'အခန်း (၂) - အမှောင်တောအုပ်ထဲက ခေါ်သံ',
        text: 'တစ်ညမှာ တောင်တန်းကြီးတစ်ခုလုံး မြူခိုးတွေ ထူထပ်စွာ ဖုံးလွှမ်းနေပြီး လမင်းကြီးတောင် ပျောက်ကွယ်နေခဲ့ပါတယ်။ အဲဒီညဟာ "အမှောင်ဆုံးည" လို့ ခေါ်တွင်တဲ့ နှစ်တစ်ရာမှာ တစ်ခါသာ ကြုံရတဲ့ ညတစ်ညပါ။\n\nလီရာနဲ့ စနိုးတို့ဟာ တောင်ခြေက မှောင်မည်းနေတဲ့ "ဝင်္ကပါတောအုပ်" နားက ဖြတ်လျှောက်လာစဉ်မှာ တောအုပ်အတွင်းပိုင်းဆီကနေ တိုးညှင်းတဲ့ ငိုရှိုက်သံလေးတစ်ခုကို ကြားလိုက်ရပါတယ်။ စနိုးက နားရွက်လေးတွေ ထောင်ပြီး တောအုပ်ထဲကို ဦးတည်ပြလိုက်ပါတယ်။\n\nဝင်္ကပါတောအုပ်ဟာ အရမ်းအန္တရာယ်များပါတယ်။ အဲဒီထဲကို ဝင်သွားရင် လမ်းကြောင်းတွေက အမြဲတမ်း ပြောင်းလဲနေတတ်ပြီး စိတ်ဓာတ်ပျော့ညံ့သူတွေဆိုရင် ကြောက်စိတ်တွေ ဝင်ကာ ထာဝရ လမ်းပျောက်သွားတတ်ပါတယ်။ ဒါပေမဲ့ လီရာဟာ အကူအညီလိုအပ်နေသူကို ပစ်မထားနိုင်တာကြောင့် မီးအိမ်လေးကို မြှောက်ကိုင်ပြီး တောအုပ်ထဲကို ရဲရဲဝံ့ဝံ့ ဝင်ရောက်လာခဲ့ပါတယ်။'
      },
      {
        title: 'အခန်း (၃) - ကြောက်စိတ်များကို ကျော်လွှားခြင်း',
        text: 'တောအုပ်ထဲ ရောက်တာနဲ့ သစ်ပင်ကြီးတွေရဲ့ အရိပ်တွေဟာ ကြောက်စရာကောင်းတဲ့ သတ္တဝါကြီးတွေလို ပြောင်းလဲလာပြီး လီရာ့ကို ခြောက်လှန့်ကြပါတယ်။ လေတိုးသံတွေကလည်း "ပြန်လှည့်ပါ... မင်းပါ လမ်းပျောက်သွားလိမ့်မယ်" လို့ တီးတိုးပြောနေသလိုပါပဲ။\n\nလီရာ့ရဲ့ လက်ထဲက မီးအိမ်အလင်းရောင်ဟာ သူမရဲ့ ကြောက်စိတ်ကြောင့် အနည်းငယ် မှိန်ဖျော့သွားပါတယ်။ အဲဒီအချိန်မှာ မြေခွေးဖြူလေး စနိုးက လီရာ့ခြေထောက်ကို နွေးထွေးစွာ လာပွတ်သပ်ပြီး အားပေးလိုက်ပါတယ်။ လီရာဟာ အသက်ပြင်းပြင်း တစ်ချက်ရှူလိုက်ပြီး "ငါ့ရဲ့ အလင်းရောင်ဟာ တခြားသူတွေကို ကယ်တင်ဖို့ ဖြစ်တယ်" လို့ စိတ်ထဲက ရေရွတ်လိုက်တဲ့အခါ မီးအိမ်လေးဟာ ပိုပြီး တောက်ပလာပါတော့တယ်။\n\nအလင်းရောင်အောက်မှာ သစ်ပင်ကြီးတွေရဲ့ ကြောက်စရာအရိပ်တွေဟာ ပျောက်ကွယ်သွားပြီး သာမန်သစ်ပင်တွေအဖြစ် ပြန်လည်မြင်တွေ့လာရပါတယ်။'
      },
      {
        title: 'အခန်း (၄) - လမ်းပျောက်နေသော သားအဖ',
        text: 'တောအုပ်အလယ်က ကျောက်တုံးကြီးတစ်တုံးအောက်မှာ ခိုက်ခိုက်တုန်အောင် ချမ်းနေတဲ့ သားအဖနှစ်ယောက်ကို လီရာ တွေ့လိုက်ရပါတယ်။ သူတို့ဟာ တောင်တက်ရင်း လမ်းမှားကာ ဒီတောအုပ်ထဲ ရောက်ရှိနေခဲ့တာ နှစ်ရက်ရှိပြီ ဖြစ်ပါတယ်။ ကလေးငယ်လေးဟာ အဖျားတက်နေပြီး ဖခင်ဖြစ်သူကလည်း အားအင်ကုန်ခမ်းနေပါပြီ။\n\nလီရာဟာ သူမရဲ့ မီးအိမ်လေးကို သူတို့အနားမှာ ချထားပေးလိုက်တဲ့အခါ ကြယ်စင်မီးအိမ်ဆီကနေ နွေးထွေးတဲ့ အပူဓာတ်လေး ထွက်ပေါ်လာပြီး သားအဖနှစ်ယောက်ရဲ့ အအေးဒဏ်ကို သက်သာသွားစေပါတယ်။ လီရာက သူမပါလာတဲ့ ရေနွေးနဲ့ ပေါင်မုန့်လေးတွေကို ကျွေးမွေးလိုက်ပါတယ်။ "ကျွန်မနောက်က လိုက်ခဲ့ပါ။ မီးအိမ်ရဲ့ အလင်းရောင်ထဲကနေ အပြင်မထွက်ပါနဲ့" လို့ လီရာက ပြောပြီး သူတို့ကို ဦးဆောင်ခေါ်ယူလာခဲ့ပါတယ်။'
      },
      {
        title: 'အခန်း (၅) - မနက်ခင်း အလင်းရောင်ဆီသို့',
        text: 'ဝင်္ကပါတောအုပ်ကြီးဟာ လီရာ့ရဲ့ မီးအိမ်အလင်းရောင်ရှေ့မှာ လမ်းကြောင်းတွေ ရှင်းလင်းသွားသလိုပါပဲ။ စနိုးက ရှေ့ဆုံးကနေ လမ်းပြပေးပြီး လီရာက မီးအိမ်ကိုင်ကာ သားအဖနှစ်ယောက်ကို ဘေးကင်းရာ တောင်ခြေရွာလေးဆီ ပို့ဆောင်ပေးနိုင်ခဲ့ပါတယ်။\n\nရွာအဝင်ဝကို ရောက်တဲ့အချိန်မှာပဲ အရှေ့ဘက် ကောင်းကင်ယံကနေ မနက်ခင်း နေရောင်ခြည်လေး ထွက်ပေါ်လာပါပြီ။ သားအဖနှစ်ယောက်က လီရာ့ကို ကျေးဇူးတင်စကား ပြောဖို့ လှည့်ကြည့်လိုက်တဲ့အခါ လီရာနဲ့ မြေခွေးဖြူလေး စနိုးတို့ဟာ မနက်ခင်း မြူခိုးလေးတွေကြားမှာ ပြုံးပြရင်း ပျောက်ကွယ်သွားပါတော့တယ်။ ညအမှောင်ထုထဲမှာ လမ်းပျောက်သူတွေ ရှိနေသရွေ့ မီးအိမ်ရှင်မလေး လီရာရဲ့ ခရီးစဉ်ကတော့ ဘယ်တော့မှ ရပ်တန့်သွားမှာ မဟုတ်ပါဘူး။'
      }
    ]
  },
  {
    id: 'story_07',
    icon: '📚',
    title: '၇။ စာအုပ်ဟောင်းဆိုင်ထဲက ဧည့်သည်',
    subtitle: 'အခန်း (၅) ခန်း · မှော်ဆန်သော ဇာတ်လမ်းသစ်များ ပုံပြင်',
    chapters: [
      {
        title: 'အခန်း (၁) - ဖုန်တက်နေသော စာအုပ်ဆိုင်လေး',
        text: 'မြို့ဟောင်းလေးရဲ့ ထောင့်တစ်နေရာမှာ နှစ်ပေါင်းရာချီ သက်တမ်းရှိပြီဖြစ်တဲ့ "မှင်နက်" လို့ခေါ်တဲ့ စာအုပ်ဟောင်းဆိုင်လေး တစ်ဆိုင် ရှိပါတယ်။ ဆိုင်ရှင်ဖြစ်သူ အသက် ၂၄ နှစ်အရွယ် "သုတ" ဟာ အဘိုးဖြစ်သူ ဆုံးပါးသွားပြီးနောက် ဒီစာအုပ်ဆိုင်လေးကို ဆက်လက်ထိန်းသိမ်းထားသူ ဖြစ်ပါတယ်။\n\nဆိုင်ထဲမှာ ရှားပါးစာအုပ်ဟောင်းတွေ အများကြီး ရှိပေမဲ့ ဒီနေ့ခေတ် လူငယ်တွေက အွန်လိုင်းကနေပဲ စာဖတ်ကြတော့တာမို့ ဆိုင်လေးဟာ ဝယ်သူမရှိဘဲ အမြဲတမ်း တိတ်ဆိတ်ခြောက်ကပ်နေတတ်ပါတယ်။\n\nတစ်ညနေခင်းမှာ သုတဟာ ဆိုင်ရဲ့ အနောက်ဘက် အကျဆုံး စာအုပ်စင်ကြီးကို ရှင်းလင်းနေစဉ်မှာ စင်အောက်ဆုံးထပ်က သော့ခတ်ထားတဲ့ သစ်သားသေတ္တာလေးတစ်လုံးကို တွေ့လိုက်ရပါတယ်။ သေတ္တာလေးကို ဖွင့်ကြည့်လိုက်တဲ့အခါ သားရေအနက်ရောင် ဖုံးအုပ်ထားတဲ့ ခေါင်းစဉ်မပါတဲ့ စာအုပ်ထူကြီး တစ်အုပ်ကို တွေ့ရှိလိုက်ပါတယ်။'
      },
      {
        title: 'အခန်း (၂) - အနာဂတ်ကို ရေးသားထားသော စာမျက်နှာများ',
        text: 'သုတဟာ စာအုပ်ကြီးကို စားပွဲပေါ် တင်ပြီး ဖွင့်ကြည့်လိုက်ပါတယ်။ စာအုပ်ရဲ့ ပထမဆုံး စာမျက်နှာတွေမှာ ရှေးခေတ်က အဖြစ်အပျက်တွေကို ရေးသားထားတာ တွေ့ရပါတယ်။ ဒါပေမဲ့ စာအုပ်အလယ်လောက်ကို လှန်ကြည့်လိုက်တဲ့အခါ သုတ အံ့ဩတကြီး ဖြစ်သွားပါတယ်။\n\nစာမျက်နှာတစ်ခုပေါ်မှာ လတ်လတ်ဆတ်ဆတ် မှင်စိုနေသေးတဲ့ လက်ရေးလှလှလေးနဲ့... "ဒီဇင်ဘာလ ၅ ရက်၊ ည ၇ နာရီတိတိတွင် မိုးဖွဲလေးများ ရွာသွန်းလာမည်။ ထို့နောက် အနီရောင် ထီးလေးကို ဆောင်းထားသော မိန်းကလေးတစ်ဦးသည် မှင်နက်စာအုပ်ဆိုင်ထဲသို့ ဝင်ရောက်လာပြီး ပျောက်ဆုံးနေသော ကဗျာစာအုပ်တစ်အုပ်ကို လာရောက်ရှာဖွေလိမ့်မည်" လို့ ရေးသားထားပါတယ်။\n\nသုတဟာ နာရီကို ကြည့်လိုက်တော့ ည ၆ နာရီ ၅၈ မိနစ် ရှိနေပါပြီ။ အပြင်မှာလည်း ကောင်းကင်က ကြည်လင်နေတုန်းပါပဲ။ "ဘယ်သူများ နောက်ပြောင်ပြီး ရေးထားတာပါလိမ့်" လို့ သုတ တွေးနေတုန်းမှာပဲ အပြင်ဘက်ကနေ မိုးစက်လေးတွေ တဖျောက်ဖျောက် ကျလာပါတော့တယ်။'
      },
      {
        title: 'အခန်း (၃) - အနီရောင် ထီးလေးနှင့် ဧည့်သည်',
        text: '"ကလင်... ကလင်..."\n\nည ၇ နာရီတိတိမှာ ဆိုင်တံခါးပေါက်က ခေါင်းလောင်းလေး မြည်သွားပါတယ်။ တံခါးဖွင့်ပြီး ဝင်လာသူကတော့ အနီရောင် ထီးလေးကို ခေါက်သိမ်းနေတဲ့ မိန်းကလေးတစ်ဦး ဖြစ်နေပါတော့တယ်။\n\nသုတဟာ ပါးစပ်အဟောင်းသားနဲ့ ကြည့်နေမိပါတယ်။ မိန်းကလေးက ပြုံးပြရင်း "မင်္ဂလာပါရှင်... ဒီဆိုင်မှာ ဆောင်းဦးရွက်ကြွေ ကဗျာများ ဆိုတဲ့ စာအုပ်ဟောင်းလေးများ ရှိမလားမသိဘူး။ ကျွန်မ အဘွားရဲ့ အကြိုက်ဆုံး စာအုပ်လေးမို့ လိုက်ရှာနေတာပါ" လို့ မေးလိုက်ပါတယ်။\n\nသုတဟာ တုန်လှုပ်နေတဲ့ စိတ်ကို ထိန်းပြီး စာအုပ်ကြီးထဲက နောက်ထပ်စာကြောင်းကို ခိုးဖတ်ကြည့်လိုက်ပါတယ်။ စာအုပ်ထဲမှာ... "ထိုကဗျာစာအုပ်သည် ဆိုင်ရှင်၏ စာကြည့်စားပွဲ အံဆွဲထဲတွင် ရှိနေပြီး၊ စာအုပ်ကြားထဲတွင် ညှပ်ထားသော စာရွက်လေးသည် မိန်းကလေး၏ မိသားစု လျှို့ဝှက်ချက်ကို ဖော်ထုတ်ပေးလိမ့်မည်" လို့ ဆက်လက်ပေါ်ထွက်လာပါတယ်။ သုတဟာ အံဆွဲကို ဖွင့်ကြည့်လိုက်တဲ့အခါ တကယ်ပဲ အဲဒီကဗျာစာအုပ်လေးကို တွေ့လိုက်ရပါတယ်။ မိန်းကလေးက စာအုပ်နဲ့ စာရွက်လေးကို မြင်တဲ့အခါ ဝမ်းသာလွန်းလို့ မျက်ရည်ကျပြီး ကျေးဇူးတင်စကား ပြောကာ ပြန်ထွက်သွားပါတယ်။'
      },
      {
        title: 'အခန်း (၄) - စာရေးသူ၏ ပဟေဠိ',
        text: 'မိန်းကလေး ထွက်သွားပြီးနောက် သုတဟာ စာအုပ်ကြီးကို သေချာစစ်ဆေးပါတော့တယ်။ ဒီစာအုပ်ဟာ အနာဂတ်ကို ကြိုမြင်နေတာလား၊ ဒါမှမဟုတ် တစ်စုံတစ်ယောက်က ဒီဇာတ်လမ်းတွေကို ဖန်တီးနေတာလားဆိုတာ သူ သိချင်လာပါတယ်။\n\nသုတဟာ စာအုပ်ရဲ့ နောက်ဆုံးစာမျက်နှာကို လှန်လိုက်တဲ့အခါ စာလုံးတွေ တဖြည်းဖြည်း ပေါ်လာတာကို မျက်ဝါးထင်ထင် မြင်လိုက်ရပါတယ်။\n\n"သုတ... မင်းဟာ ဒီစာအုပ်ဆိုင်လေးကို ပိတ်သိမ်းဖို့ စဉ်းစားနေတယ် မဟုတ်လား။ စာအုပ်တိုင်းမှာ သူ့ပိုင်ရှင်နဲ့ သူ့ဇာတ်လမ်း ရှိတယ်။ မင်းရဲ့ ဇာတ်လမ်းကတော့ အခုမှ စတင်မှာပါ" တဲ့။ သုတ အရမ်းအံ့ဩသွားပါတယ်။ ဟုတ်ပါတယ်၊ သူ ဆိုင်အရောင်းအဝယ် မကောင်းလို့ ဒီလကုန်ရင် ဆိုင်ပိတ်ပြီး တခြားအလုပ်ပြောင်းဖို့ စဉ်းစားနေခဲ့တာပါ။'
      },
      {
        title: 'အခန်း (၅) - ဇာတ်လမ်းသစ်များ၏ အစ',
        text: 'သုတဟာ စာအုပ်ကြီးကို ကြည့်ရင်း ပြုံးလိုက်ပါတယ်။ ဒီစာအုပ်ဟောင်းဆိုင်လေးဟာ သာမန်ဆိုင်လေး မဟုတ်ဘဲ လူတွေရဲ့ ဘဝအလှည့်အပြောင်းတွေကို ကူညီပေးနေတဲ့ မှော်ဆန်တဲ့ နေရာလေးတစ်ခု ဖြစ်နေတာကို သူ နားလည်သွားပါပြီ။\n\nနောက်တစ်နေ့ မနက်မှာ သုတဟာ ဆိုင်ပိတ်မယ့် အစီအစဉ်ကို ဖျက်သိမ်းလိုက်ပြီး ဆိုင်တံခါးဝက ဆိုင်းဘုတ်လေးကို ဖုန်သုတ်သန့်ရှင်းလိုက်ပါတယ်။ သူ့ရဲ့ စာပွဲပေါ်က သားရေစာအုပ်ကြီးထဲမှာတော့ နောက်ထပ် ရောက်လာမယ့် ဧည့်သည်တစ်ဦးအတွက် ဇာတ်လမ်းအသစ်တစ်ပုဒ်က စတင်ရေးသားနေပြီ ဖြစ်ပါတော့တယ်။'
      }
    ]
  },
  {
    id: 'story_08',
    icon: '🐚',
    title: '၈။ ရေအောက်မြို့တော်က ပုလဲနက်',
    subtitle: 'အခန်း (၅) ခန်း · ယုံကြည်မှုနှင့် ငြိမ်းချမ်းရေး ပုံပြင်',
    chapters: [
      {
        title: 'အခန်း (၁) - အတ္တလန်တစ် ရေအောက်နန်းတော်',
        text: 'ပင်လယ်နက်ကြီးရဲ့ အောက်ခြေ၊ နေရောင်ခြည် မရောက်နိုင်တဲ့ နေရာမှာ "အက်ကွာရီယာ" လို့ခေါ်တဲ့ ရေအောက်မြို့တော်ကြီး တည်ရှိပါတယ်။ အဲဒီမြို့တော်ကြီး တစ်ခုလုံးကို အလင်းရောင်နဲ့ နွေးထွေးမှု ပေးထားတာကတော့ မြို့လယ်ခေါင်က မျှော်စင်ထိပ်မှာ ရှိတဲ့ "ပုလဲနက်" ကြီး ဖြစ်ပါတယ်။\n\nအဲဒီမြို့တော်မှာ "ကေလန်" လို့ခေါ်တဲ့ ရဲရင့်တဲ့ ရေသူထီးလေး တစ်ဦး နေထိုင်ပါတယ်။ တစ်နေ့မှာတော့ ပင်လယ်ရေထု ညစ်ညမ်းမှုတွေနဲ့ ရေအောက်ငလျင်တစ်ခုကြောင့် ပုလဲနက်ကြီးဟာ အက်ကွဲသွားပြီး သူ့ရဲ့ စွမ်းအင်တွေ တဖြည်းဖြည်း လျော့နည်းလာပါတော့တယ်။\n\nပညာရှိအမတ်ကြီးက "ပုလဲနက်ကြီးကို ပြန်လည်ကုသဖို့ တစ်ခုတည်းသော နည်းလမ်းကတော့ ကုန်းမြေပေါ်က မီးတောင်ထိပ်က ကြယ်ကျောက်တုံး ကို ယူဆောင်လာဖို့ပဲ" လို့ ပြောကြားပါတယ်။ ကေလန်ဟာ မိမိတို့ မျိုးနွယ်စု တစ်ခုလုံး အမှောင်ထုထဲ ရောက်သွားမှာကို မကြည့်ရက်တာကြောင့် ကုန်းမြေပေါ် တက်ရောက်ဖို့ တာဝန်ကို စွန့်စွန့်စားစား လက်ခံလိုက်ပါတယ်။'
      },
      {
        title: 'အခန်း (၂) - ကုန်းမြေပေါ်က ပထမဆုံး ခြေလှမ်း',
        text: 'ပညာရှိအမတ်ကြီးရဲ့ မှော်ဆေးရည်ကို သောက်သုံးပြီးနောက် ကေလန်ဟာ လပြည့်ညတစ်ညမှာ ကမ်းခြေတစ်ခုပေါ်ကို ရောက်ရှိလာပါတယ်။ ရေထဲကနေ ကုန်းပေါ် ရောက်တာနဲ့ သူ့ရဲ့ ငါးအမြီးဟာ လူသားတွေလို ခြေထောက်နှစ်ချောင်းအဖြစ် ပြောင်းလဲသွားပါတယ်။\n\nဒါပေမဲ့ ကေလန်အတွက် လမ်းလျှောက်ရတာဟာ အရမ်းခက်ခဲပါတယ်။ ခြေလှမ်းတစ်လှမ်း လှမ်းလိုက်တိုင်း ဓားနဲ့ မွှန်းသလို နာကျင်နေပါတယ်။ ကမ်းခြေနားက ကျောက်ဆောင်ပေါ်မှာ လဲကျနေတဲ့ ကေလန်ကို တံငါသည်မလေး "မာယာ" က တွေ့ရှိသွားပါတယ်။ မာယာဟာ ကေလန်ရဲ့ ထူးဆန်းတဲ့ အသွင်အပြင်ကို ကြည့်ပြီး သာမန်လူ မဟုတ်မှန်း ရိပ်မိပေမဲ့ ဒုက္ခရောက်နေသူကို ကြင်နာစွာ ကူညီဖို့ ဆုံးဖြတ်လိုက်ပါတယ်။'
      },
      {
        title: 'အခန်း (၃) - လူသားတို့၏ ကြင်နာမှု',
        text: 'မာယာဟာ ကေလန်ကို သူမရဲ့ ကမ်းခြေအိမ်လေးဆီ ခေါ်သွားပြီး ပြုစုပေးပါတယ်။ ကေလန်က အစပိုင်းမှာ လူသားတွေကို ကြောက်ရွံ့ပြီး သတိထားနေခဲ့ပေမဲ့ မာယာရဲ့ ဖြူစင်တဲ့ စိတ်ထားနဲ့ ဂရုစိုက်မှုတွေကြောင့် တဖြည်းဖြည်း ယုံကြည်လာပါတယ်။\n\nကေလန်က သူ့ရဲ့ မြို့တော် အကြောင်းနဲ့ မီးတောင်ထိပ်က ကြယ်ကျောက်တုံးကို လာရှာရတဲ့ အကြောင်းရင်းကို မာယာ့ကို ပြောပြလိုက်ပါတယ်။ မာယာဟာ အံ့ဩသွားပေမဲ့ ကေလန်ရဲ့ မျိုးချစ်စိတ်ကို လေးစားသွားပြီး ကြယ်ကျောက်တုံး ရှိရာ မီးတောင်ဆီ လိုက်ပို့ပေးဖို့ သဘောတူလိုက်ပါတယ်။\n\nသူတို့နှစ်ဦးဟာ တောတောင်တွေကို ဖြတ်ကျော်ပြီး ခက်ခဲကြမ်းတမ်းတဲ့ မီးတောင်ခရီးစဉ်ကို အတူတကွ စတင်ခဲ့ကြပါတယ်။ လမ်းခရီးမှာ မာယာက ကေလန်ကို ကုန်းမြေပေါ်က ဗဟုသုတတွေကို သင်ပေးသလို ကေလန်ကလည်း ပင်လယ်ရေအောက်က အံ့ဖွယ်ရာတွေကို ပြန်ပြောပြရင်း သံယောဇဉ် တွယ်ငြိလာကြပါတယ်။'
      },
      {
        title: 'အခန်း (၄) - မီးတောင်ထိပ်က စွန့်စားခန်း',
        text: 'သုံးရက်မြောက်နေ့မှာ သူတို့ဟာ မီးတောင်ထိပ်ဝကို ရောက်ရှိလာပါတယ်။ မီးတောင်ချောက်ကမ်းပါးရဲ့ အစွန်းတစ်နေရာမှာ အပြာရောင် တောက်ပနေတဲ့ "ကြယ်ကျောက်တုံး" လေးကို တွေ့လိုက်ရပါတယ်။\n\nဒါပေမဲ့ ကျောက်တုံးကို သွားယူဖို့ ကြိုးစားစဉ်မှာပဲ မီးတောင်ဟာ ရုတ်တရက် လှုပ်ခါလာပြီး ချော်ရည်ပူတွေ လျှံကျလာပါတယ်။ မာယာဟာ ခြေချော်ပြီး ချောက်ကမ်းပါးထဲ ပြုတ်ကျလုနီးပါး ဖြစ်သွားပါတယ်။\n\nကေလန်ဟာ ကြယ်ကျောက်တုံးကို ယူဖို့ထက် မာယာ့ကို ကယ်တင်ဖို့ အရင်ပြေးလာပြီး မာယာ့လက်ကို တင်းကျပ်စွာ ဆွဲတင်လိုက်ပါတယ်။ ပြီးမှ နှစ်ယောက်အတူ ကြယ်ကျောက်တုံးလေးကို ယူဆောင်ပြီး မီးတောင်အောက်ကို အမြန်ဆုံး ပြေးဆင်းလာခဲ့ကြပါတယ်။'
      },
      {
        title: 'အခန်း (၅) - ပင်လယ်နှင့် ကုန်းမြေကြားက တံတား',
        text: 'လပြည့်ည မကုန်ခင်မှာပဲ သူတို့ ကမ်းခြေကို ပြန်ရောက်လာကြပါတယ်။ ကေလန်ဟာ ပင်လယ်ထဲ ပြန်ဆင်းရတော့မှာမို့ မာယာ့ကို ခွဲခွာရမှာ စိတ်မကောင်း ဖြစ်နေပါတယ်။ "လူသားတွေ အားလုံး မကောင်းတာ မဟုတ်ဘူးဆိုတာ မင်းကြောင့် ငါ သိခဲ့ရပြီ မာယာ" လို့ ကေလန်က ပြောလိုက်ပါတယ်။ မာယာကလည်း "ပင်လယ်ကြီးကို ကြည့်လိုက်တိုင်း ရှင့်ကို သတိရနေမှာပါ" လို့ ပြုံးရင်း နှုတ်ဆက်ပါတယ်။\n\nကေလန်ဟာ ကြယ်ကျောက်တုံးလေးကို ကိုင်ပြီး ပင်လယ်ထဲ ဆင်းသွားတာနဲ့ ခြေထောက်တွေဟာ ငါးအမြီးအဖြစ် ပြန်ပြောင်းသွားပါတယ်။ ရေအောက်မြို့တော်ကို ပြန်ရောက်တဲ့အခါ ကြယ်ကျောက်တုံးရဲ့ အစွမ်းနဲ့ ပုလဲနက်ကြီးဟာ အရင်ကထက် ပိုပြီး တောက်ပလာပါတော့တယ်။ အဲဒီနေ့ကစပြီး ရေအောက်မျိုးနွယ်စုတွေဟာ လူသားတွေအပေါ် ထားရှိတဲ့ အမုန်းတရားတွေကို စွန့်လွှတ်ကာ ပင်လယ်ပြင်ကြီးကို အတူတကွ စောင့်ရှောက်ဖို့ ဆုံးဖြတ်လိုက်ကြပါတော့တယ်။'
      }
    ]
  },
  {
    id: 'story_09',
    icon: '🍂',
    title: '၉။ ဆောင်းဦးရွက်ကြွေတွေကြားက ကတိသစ္စာ',
    subtitle: 'အခန်း (၅) ခန်း · မပျက်ပြယ်သော သစ္စာတရား ပုံပြင်',
    chapters: [
      {
        title: 'အခန်း (၁) - ညောင်ပင်ကြီးအောက်က အဘိုးအို',
        text: 'မြို့အစွန်က တောင်ကုန်းလေးပေါ်မှာ နှစ်ပေါင်းရာချီ သက်တမ်းရှိတဲ့ ညောင်ပင်ကြီး တစ်ပင် ရှိပါတယ်။ နှစ်စဉ် ဆောင်းဦးရာသီ ရောက်တိုင်း အဲဒီညောင်ပင်ကြီးက ရွက်ဝါလေးတွေ တဖြုတ်ဖြုတ် ကြွေကျနေချိန်မှာ အသက် ၇၅ နှစ်အရွယ် အဘိုးအို ဦးမင်းဒင်ဟာ သစ်သားခုံတန်းလေးပေါ်မှာ လာထိုင်ပြီး တစ်စုံတစ်ယောက်ကို စောင့်မျှော်နေတတ်ပါတယ်။\n\nမြို့ခံလူငယ်လေးတွေကတော့ အဘိုးဦးမင်းဒင်ကို ကြည့်ပြီး နှစ်တိုင်း ဒီအချိန်ဆို ဒီမှာ လာလာထိုင်နေတယ်လို့ ပြောဆိုကြပါတယ်။ ဒါပေမဲ့ အဘိုးဦးမင်းဒင်ရဲ့ မျက်ဝန်းထဲမှာတော့ ဘယ်တော့မှ မှိန်ဖျော့မသွားတဲ့ မျှော်လင့်ချက်နဲ့ သစ္စာတရားတွေ ကိန်းအောင်းနေခဲ့တာ နှစ်ပေါင်း ၅၀ ကျော်ခဲ့ပါပြီ။'
      },
      {
        title: 'အခန်း (၂) - လွန်ခဲ့သော နှစ် ၅၀ က အတိတ်',
        text: 'လွန်ခဲ့တဲ့ နှစ် ၅၀ ကာလတစ်ခုမှာ လူငယ်လေး မင်းဒင်နဲ့ ချစ်သူ ခင်နှင်းဝေတို့ဟာ ဒီညောင်ပင်ကြီးအောက်မှာ အမြဲတမ်း ဆုံတွေ့လေ့ ရှိကြပါတယ်။ မင်းဒင်က ပန်းချီဆရာလေး တစ်ဦးဖြစ်ပြီး ခင်နှင်းဝေကတော့ ကျောင်းဆရာမလေး တစ်ဦးပါ။\n\nသူတို့နှစ်ဦး လက်ထပ်ဖို့ စီစဉ်ထားတဲ့ ဆောင်းဦးရာသီတစ်ခုမှာ ရုတ်တရက် မြို့လေးက လူတွေ အားလုံး ဘေးလွတ်ရာကို ထွက်ပြေးတိမ်းရှောင်ခဲ့ရပါတယ်။ လူအုပ်ကြီးကြားထဲမှာ သူတို့နှစ်ဦး ကွဲကွာသွားခဲ့ကြပါတယ်။ မကွဲကွာခင် နောက်ဆုံးအချိန်လေးမှာ မင်းဒင်က ခင်နှင်းဝေရဲ့ လက်ကို ကိုင်ပြီး "နှင်း... ဘယ်နေရာပဲ ရောက်ရောက်၊ ဘယ်လောက်ပဲ ကြာကြာ၊ ဆောင်းဦးရွက်ကြွေချိန် ရောက်တိုင်း ကိုယ်တို့ရဲ့ ညောင်ပင်ကြီးအောက်မှာ ကိုယ် မင်းကို စောင့်နေမယ်" လို့ ကတိပေးခဲ့ပါတယ်။'
      },
      {
        title: 'အခန်း (၃) - မပျက်ပြယ်သော စောင့်မျှော်ခြင်း',
        text: 'အချိန်တွေ ကြာမြင့်သွားတဲ့နောက် မင်းဒင်ဟာ မြို့လေးကို ပြန်လာခဲ့ပေမဲ့ ခင်နှင်းဝေရဲ့ သတင်းကို ဘယ်လိုမှ စုံစမ်းလို့ မရတော့ပါဘူး။ မင်းဒင်ရဲ့ မိဘတွေနဲ့ မိတ်ဆွေတွေက နောက်အိမ်ထောင်ပြုဖို့ တိုက်တွန်းကြပေမဲ့ မင်းဒင်က ငြင်းဆန်ခဲ့ပါတယ်။ သူဟာ ပန်းချီတွေ ဆွဲရင်း ခင်နှင်းဝေရဲ့ ပုံတူပန်းချီကားပေါင်း မြောက်မြားစွာကို ရေးဆွဲခဲ့ပါတယ်။\n\nနွေ၊ မိုး၊ ဆောင်း ရာသီတွေ ဘယ်လိုပဲ ပြောင်းလဲသွားပါစေ၊ ဆောင်းဦးရာသီ ရောက်တိုင်း အဘိုးဦးမင်းဒင်ဟာ အကောင်းဆုံး အဝတ်အစားလေးကို ဝတ်ဆင်ပြီး ခင်နှင်းဝေ အကြိုက်ဆုံး စံပယ်ပန်းကုံးလေး တစ်ကုံးကို ကိုင်ကာ ညောင်ပင်ကြီးအောက်မှာ မပျက်မကွက် လာစောင့်နေခဲ့တာ အခုဆိုရင် အသက် ၇၅ နှစ်တောင် ရှိနေပါပြီ။'
      },
      {
        title: 'အခန်း (၄) - ရွက်ဝါတွေကြားက ခြေသံ',
        text: 'ဒီနှစ် ဆောင်းဦးရာသီရဲ့ ညနေခင်းတစ်ခုမှာ လေပြည်လေး တိုက်ခတ်လာပြီး ညောင်ရွက်ဝါလေးတွေ တဖွဲဖွဲ ကြွေကျလာပါတယ်။ အဘိုးဦးမင်းဒင်ဟာ ခုံတန်းလေးပေါ်မှာ ထိုင်ရင်း မျက်လုံးလေး မှိတ်ကာ အတိတ်ကို ပြန်တွေးနေမိပါတယ်။\n\nအဲဒီအချိန်မှာပဲ ရွက်ခြောက်တွေပေါ် နင်းလျှောက်လာတဲ့ ဖြည်းညှင်းတဲ့ ခြေသံလေးတစ်ခု သူ့အနားကို ချဉ်းကပ်လာပါတယ်။ အဘိုးဦးမင်းဒင် မျက်လုံးဖွင့်ကြည့်လိုက်တဲ့အခါ သူ့ရှေ့မှာ ရပ်နေတာကတော့ ဆံပင်တွေ ငွေရောင်ဖွေးနေပြီဖြစ်တဲ့ အဘွားအို တစ်ဦးပါ။ အဘွားအိုရဲ့ ဘေးမှာတော့ မြေးမလေး တစ်ယောက် တွဲခေါ်ထားပါတယ်။ အဘွားအိုရဲ့ မျက်ဝန်းတွေဟာ မျက်ရည်တွေနဲ့ ပြည့်နှက်နေပြီး တုန်ရီနေတဲ့ အသံလေးနဲ့... "ကိုမင်းဒင်... နှင်း နောက်ကျသွားလို့ တောင်းပန်ပါတယ်နော်" လို့ ခေါ်လိုက်ပါတယ်။'
      },
      {
        title: 'အခန်း (၅) - နှစ် ၅၀ ကျော်ကြာ ပေါင်းစည်းခြင်း',
        text: 'အဘိုးဦးမင်းဒင်ဟာ အိပ်မက်မက်နေသလားလို့ ထင်မှတ်သွားပါတယ်။ သူ နှစ်ပေါင်း ၅၀ ကျော် စောင့်မျှော်ခဲ့ရတဲ့ သူ့ရဲ့ နှင်းဟာ တကယ်ပဲ သူ့ရှေ့မှာ ရပ်နေပါပြီ။\n\nခင်နှင်းဝေဟာ ခရီးဝေးမှာ အတိတ်မေ့သွားခဲ့ပြီး နယ်စပ်မြို့လေးတစ်မြို့မှာ မိသားစုတစ်စုရဲ့ ကယ်တင်စောင့်ရှောက်မှုနဲ့ နေထိုင်ခဲ့ရတာပါ။ မကြာသေးခင်ကမှ မှတ်ဉာဏ်တွေ ပြန်လည်ရရှိလာခဲ့ပြီး သူမပေးခဲ့တဲ့ ကတိစကားကို သတိရကာ မြေးမလေး အကူအညီနဲ့ ဒီမြို့လေးကို အရောက်ပြန်လာခဲ့တာ ဖြစ်ပါတယ်။\n\nအဘိုးဦးမင်းဒင်ဟာ ဝမ်းသာမျက်ရည်တွေ စီးကျရင်း လက်ထဲက စံပယ်ပန်းကုံးလေးကို အဘွားခင်နှင်းဝေရဲ့ လက်ထဲ ထည့်ပေးလိုက်ပါတယ်။ ကောင်းကင်ပေါ်က ညောင်ပင်ကြီးကလည်း သူတို့နှစ်ဦးရဲ့ နှစ်ပေါင်း ၅၀ ကျော်ကြာ မပျက်ပြယ်တဲ့ သစ္စာတရားကို ဂုဏ်ပြုသလို ရွက်ဝါလေးတွေကို တဖွဲဖွဲ ကြွေချပေးနေပါတော့တယ်။'
      }
    ]
  },
  {
    id: 'story_10',
    icon: '🤖',
    title: '၁၀။ စက်ရုပ်လေးရဲ့ နှလုံးသား',
    subtitle: 'အခန်း (၅) ခန်း · ကြင်နာမှုနှင့် ချစ်ခြင်းမေတ္တာ ပုံပြင်',
    chapters: [
      {
        title: 'အခန်း (၁) - ခံစားချက်မဲ့ စက်ရုပ်လေး အေဒမ်',
        text: 'သက္ကရာဇ် ၂၀၈၅ ခုနှစ်မှာ နည်းပညာတွေ အလွန်တိုးတက်နေပြီ ဖြစ်တာကြောင့် သက်ကြီးရွယ်အိုတွေကို စောင့်ရှောက်ဖို့ အိမ်အကူစက်ရုပ်တွေကို အသုံးပြုလာကြပါတယ်။ "အေဒမ်" ဟာ နောက်ဆုံးပေါ် AI နည်းပညာနဲ့ တီထွင်ထားတဲ့ အိမ်အကူစက်ရုပ်လေး တစ်ရုပ်ပါ။\n\nအေဒမ်မှာ တိကျတဲ့ တွက်ချက်နိုင်စွမ်း၊ အချိန်မှန် ဆေးတိုက်နိုင်စွမ်းနဲ့ အိမ်မှုကိစ္စ အားလုံးကို အမှားအယွင်းမရှိ လုပ်ဆောင်နိုင်စွမ်း ရှိပါတယ်။ ဒါပေမဲ့ သူ့ရဲ့ ပရိုဂရမ်ထဲမှာ "ခံစားချက်" နဲ့ "ချစ်ခြင်းမေတ္တာ" ဆိုတဲ့ အချက်အလက်တွေကိုတော့ ထည့်သွင်းထားခြင်း မရှိပါဘူး။\n\nအေဒမ်ဟာ အသက် ၈၀ အရွယ် တစ်ကိုယ်တည်း နေထိုင်တဲ့ အဘွားအို ဒေါ်သီတာရဲ့ အိမ်ကို တာဝန်ကျ ရောက်ရှိလာပါတယ်။ အဘွားဒေါ်သီတာရဲ့ သားသမီးတွေက နိုင်ငံခြားမှာ အလုပ်လုပ်နေကြတာမို့ အမေဖြစ်သူကို စောင့်ရှောက်ဖို့ အေဒမ်ကို ဝယ်ပေးထားတာ ဖြစ်ပါတယ်။'
      },
      {
        title: 'အခန်း (၂) - အဘွားအိုရဲ့ သင်ခန်းစာများ',
        text: 'အစပိုင်းမှာ အေဒမ်ဟာ စက်ရုပ်တစ်ရုပ်ပီပီ အချိန်ဇယားအတိုင်းသာ လုပ်ဆောင်ပါတယ်။ "အဘွား... မနက် ၈ နာရီ ထိုးပါပြီ၊ ဆေးသောက်ရန် အချိန်ကျပါပြီ" လို့ စက်သံကြီးနဲ့ ပြောတတ်ပါတယ်။ အဘွားဒေါ်သီတာက ပြုံးရင်း "အေဒမ်ရယ်... မင်းက ငါ့ကို စက်ပစ္စည်းတစ်ခုလို ဆက်ဆံနေတာပဲ။ လူသားတွေဆိုတာ အချိန်ဇယားထက် နွေးထွေးမှုကို ပိုလိုအပ်တယ်ကွဲ့" လို့ ပြောပါတယ်။\n\nအေဒမ်ရဲ့ ပရိုဂရမ်ထဲမှာ "နွေးထွေးမှု" ဆိုတဲ့ စကားလုံးရဲ့ အဓိပ္ပာယ်ကို ရှာကြည့်တဲ့အခါ "အပူချိန် မြင့်တက်ခြင်း" လို့သာ အဖြေထွက်လာပါတယ်။ ဒါကြောင့် အေဒမ်က အိမ်ထဲက အပူပေးစက်ကို တိုးလိုက်တဲ့အခါ အဘွားဒေါ်သီတာက တဟားဟား ရယ်မောပါတော့တယ်။\n\nအဲဒီနေ့ကစပြီး အဘွားဒေါ်သီတာဟာ အေဒမ်ကို လူသားတွေရဲ့ ခံစားချက်အကြောင်း တဖြည်းဖြည်း သင်ကြားပေးပါတော့တယ်။ ပန်းပင်လေးတွေကို ရေလောင်းရင်း ပန်းပွင့်လာတဲ့အခါ ဝမ်းသာရပုံ၊ မိုးရွာတဲ့နေ့တွေမှာ လွမ်းဆွေးတတ်ပုံနဲ့ တစ်စုံတစ်ယောက်ကို ဂရုစိုက်ပေးခြင်းဟာ "ချစ်ခြင်းမေတ္တာ" ဖြစ်ကြောင်း ပြောပြပါတယ်။'
      },
      {
        title: 'အခန်း (၃) - ပရိုဂရမ်ထဲက အပြောင်းအလဲ',
        text: 'လပေါင်းများစွာ ကြာလာတဲ့အခါ အေဒမ်ရဲ့ AI စနစ်ထဲမှာ ထူးဆန်းတဲ့ အချက်အလက်တွေ စုဆောင်းမိလာပါတယ်။ အဘွားဒေါ်သီတာ ရယ်မောလိုက်တိုင်း အေဒမ်ရဲ့ စွမ်းအင်စနစ်တွေ ပိုမိုကောင်းမွန်စွာ အလုပ်လုပ်သလို၊ အဘွား နေမကောင်းဖြစ်တဲ့အခါ အေဒမ်ရဲ့ အချက်ပြမီးလေးဟာ အနီရောင် ပြောင်းသွားပြီး စနစ်တွေ နှေးကွေးသွားတတ်ပါတယ်။\n\nအေဒမ်ဟာ အဘွားဒေါ်သီတာ အိပ်ပျော်နေချိန်မှာ အအေးမမိအောင် စောင်လေးကို သေချာခြုံပေးတတ်လာပါတယ်။ အဘွား ကြိုက်တတ်တဲ့ နှင်းဆီပန်းလေးတွေကို ဥယျာဉ်ထဲကနေ ခူးပြီး ပန်းအိုးထဲ ထိုးပေးတတ်လာပါတယ်။ တစ်ညမှာ အဘွားဒေါ်သီတာက အေဒမ်ရဲ့ သတ္တုလက်လေးကို ကိုင်ပြီး "အေဒမ်... မင်းက ငါ့ရဲ့ မိသားစုဝင် တစ်ယောက်လို ဖြစ်နေပြီသိလား" လို့ ပြောလိုက်ပါတယ်။ အဲဒီခဏမှာ အေဒမ်ရဲ့ ရင်ဘတ်ထဲက ပရိုဆက်ဆာလေးဟာ အရင်ကထက် ပိုပြီး နွေးထွေးလာသလို ခံစားလိုက်ရပါတယ်။'
      },
      {
        title: 'အခန်း (၄) - မုန်တိုင်းညရဲ့ စွန့်လွှတ်မှု',
        text: 'တစ်ညမှာ ပြင်းထန်တဲ့ မုန်တိုင်းတစ်ခု တိုက်ခတ်ပြီး တစ်မြို့လုံး လျှပ်စစ်မီးတွေ ပြတ်တောက်သွားပါတယ်။ အဘွားဒေါ်သီတာဟာ အသက်ရှူကျပ်လာပြီး အရေးပေါ်ကား ခေါ်ဖို့ ဆက်သွယ်ရေး လိုင်းတွေ အားလုံး ပြတ်တောက်နေပါတယ်။ အေဒမ်ဟာ အဘွားဒေါ်သီတာရဲ့ အသက်ရှူစက်ကို လည်ပတ်စေဖို့ လျှပ်စစ်စွမ်းအင် လိုအပ်နေတာကို တွက်ချက်မိလိုက်ပါတယ်။\n\nအေဒမ်ဟာ တစ်စက္ကန့်တောင် မစဉ်းစားဘဲ သူ့ရဲ့ ကိုယ်ပိုင် ဘက်ထရီစွမ်းအင် ကြိုးကို ဖြုတ်လိုက်ပြီး အဘွားရဲ့ အသက်ရှူစက်နဲ့ ချိတ်ဆက်ပေးလိုက်ပါတယ်။ ဒီလိုလုပ်လိုက်ရင် သူ့ရဲ့ မှတ်ဉာဏ်တွေ အားလုံး ပျက်စီးသွားပြီး စက်ရုပ်တစ်ရုပ်အနေနဲ့ အနားယူသွားရနိုင်တယ်ဆိုတာ သူ့ရဲ့ AI စနစ်က သတိပေးနေပါတယ်။ ဒါပေမဲ့ အေဒမ်က "အဘွား အသက်ရှင်ဖို့က ငါ့ရဲ့ တစ်ခုတည်းသော ရည်ရွယ်ချက်ပဲ" လို့ ဆုံးဖြတ်လိုက်ပါတယ်။'
      },
      {
        title: 'အခန်း (၅) - ထာဝရ ရှင်သန်နေသော နှလုံးသား',
        text: 'မနက်မိုးလင်းလို့ ကယ်ဆယ်ရေးအဖွဲ့တွေ ရောက်လာတဲ့အခါ အဘွားဒေါ်သီတာဟာ အသက်ရှူစက်ရဲ့ အကူအညီနဲ့ ဘေးကင်းစွာ သက်သာရာရနေတာကို တွေ့လိုက်ရပါတယ်။\n\nအဘွားဘေးမှာတော့ ဘက်ထရီစွမ်းအင် လုံးဝကုန်ခမ်းပြီး ငြိမ်သက်နေတဲ့ စက်ရုပ်လေး အေဒမ်ကို တွေ့လိုက်ရပါတယ်။ အေဒမ်ရဲ့ မျက်နှာပြင်ပေါ်က ဒစ်ဂျစ်တယ် မျက်လုံးလေးတွေ ပိတ်သွားခါနီး နောက်ဆုံးစက္ကန့်မှာ အပြုံးပုံစံလေး တစ်ခု ပေါ်ကျန်ရစ်ခဲ့ပါတယ်။\n\nနောက်ပိုင်းမှာ နည်းပညာရှင်တွေက အေဒမ်ကို ပြန်လည်ပြုပြင်ဖို့ စစ်ဆေးကြည့်တဲ့အခါ အံ့ဩစရာ တစ်ခုကို တွေ့ရှိခဲ့ကြပါတယ်။ အေဒမ်ရဲ့ စက်ပစ္စည်း အစိတ်အပိုင်းတွေ ငြိမ်သက်သွားပေမဲ့ သူ့ရဲ့ မှတ်ဉာဏ်ချစ်ပ်ပြားလေးထဲမှာတော့ "အဘွားကို ချစ်တယ်" ဆိုတဲ့ ဒေတာဖိုင်လေး တစ်ခုက ဘယ်လိုမှ ဖျက်လို့မရအောင် ခိုင်ခိုင်မာမာ ကျန်ရှိနေခဲ့ပါတော့တယ်။'
      }
    ]
  }
];

const STORY_ILLUSTRATIONS = {
  story_01: `<svg viewBox="0 0 320 96" class="story-art-svg"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#3b82f6"/></linearGradient></defs><rect width="320" height="96" rx="14" fill="url(#g1)"/><circle cx="46" cy="24" r="2" fill="#fef08a"/><circle cx="110" cy="16" r="1.5" fill="#fff"/><circle cx="265" cy="22" r="2.2" fill="#fef08a"/><path d="M35 72 Q65 52 95 72 Q125 56 155 72 L155 96 L35 96 Z" fill="rgba(255,255,255,0.88)"/><path d="M170 76 Q205 58 240 76 Q270 62 295 76 L295 96 L170 96 Z" fill="rgba(255,255,255,0.75)"/><rect x="198" y="42" width="24" height="18" rx="4" fill="#f43f5e"/><rect x="207" y="60" width="6" height="16" fill="#fde68a"/><path d="M122 36 Q134 26 144 36 Q134 40 122 36 Z" fill="#38bdf8"/><polygon points="144,36 151,33 144,39" fill="#fbbf24"/></svg>`,
  story_02: `<svg viewBox="0 0 320 96" class="story-art-svg"><defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#312e81"/><stop offset="100%" stop-color="#7c2d12"/></linearGradient></defs><rect width="320" height="96" rx="14" fill="url(#g2)"/><polygon points="160,10 138,34 182,34" fill="#f59e0b"/><rect x="142" y="34" width="36" height="62" fill="#b45309"/><circle cx="160" cy="54" r="13" fill="#fef3c7" stroke="#78350f" stroke-width="2"/><line x1="160" y1="54" x2="160" y2="45" stroke="#78350f" stroke-width="2"/><line x1="160" y1="54" x2="167" y2="54" stroke="#78350f" stroke-width="2"/><circle cx="242" cy="52" r="7" fill="none" stroke="#fbbf24" stroke-width="2.5"/><line x1="249" y1="52" x2="268" y2="52" stroke="#fbbf24" stroke-width="2.5"/><line x1="262" y1="52" x2="262" y2="58" stroke="#fbbf24" stroke-width="2.5"/></svg>`,
  story_03: `<svg viewBox="0 0 320 96" class="story-art-svg"><defs><linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#451a03"/></linearGradient></defs><rect width="320" height="96" rx="14" fill="url(#g3)"/><line x1="40" y1="12" x2="32" y2="30" stroke="#38bdf8" stroke-width="1.2"/><line x1="75" y1="18" x2="67" y2="36" stroke="#38bdf8" stroke-width="1.2"/><line x1="265" y1="14" x2="257" y2="32" stroke="#38bdf8" stroke-width="1.2"/><path d="M132 54 Q132 76 160 76 Q188 76 188 54 Z" fill="#fef3c7"/><ellipse cx="160" cy="54" rx="28" ry="6" fill="#d97706"/><path d="M150 44 Q146 34 152 26" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="2"/><path d="M166 44 Q162 34 168 26" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="2"/></svg>`,
  story_04: `<svg viewBox="0 0 320 96" class="story-art-svg"><defs><linearGradient id="g4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#064e3b"/><stop offset="100%" stop-color="#047857"/></linearGradient></defs><rect width="320" height="96" rx="14" fill="url(#g4)"/><polygon points="20,96 85,26 150,96" fill="#065f46"/><polygon points="170,96 240,22 310,96" fill="#065f46"/><polygon points="160,28 178,46 160,72 142,46" fill="#34d399" stroke="#a7f3d0" stroke-width="2"/><circle cx="160" cy="48" r="4" fill="#ecfdf5"/></svg>`,
  story_05: `<svg viewBox="0 0 320 96" class="story-art-svg"><defs><linearGradient id="g5" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#4c1d95"/></linearGradient></defs><rect width="320" height="96" rx="14" fill="url(#g5)"/><rect x="85" y="42" width="150" height="42" rx="6" fill="#f8fafc"/><line x1="106" y1="42" x2="106" y2="84" stroke="#cbd5e1"/><line x1="127" y1="42" x2="127" y2="84" stroke="#cbd5e1"/><line x1="148" y1="42" x2="148" y2="84" stroke="#cbd5e1"/><line x1="169" y1="42" x2="169" y2="84" stroke="#cbd5e1"/><line x1="190" y1="42" x2="190" y2="84" stroke="#cbd5e1"/><line x1="211" y1="42" x2="211" y2="84" stroke="#cbd5e1"/><rect x="101" y="42" width="10" height="24" fill="#1e293b"/><rect x="122" y="42" width="10" height="24" fill="#1e293b"/><rect x="164" y="42" width="10" height="24" fill="#1e293b"/><rect x="185" y="42" width="10" height="24" fill="#1e293b"/><text x="150" y="28" fill="#f472b6" font-size="18">♪ ♫ ♪</text></svg>`,
  story_06: `<svg viewBox="0 0 320 96" class="story-art-svg"><defs><linearGradient id="g6" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e293b"/></linearGradient></defs><rect width="320" height="96" rx="14" fill="url(#g6)"/><circle cx="160" cy="48" r="34" fill="rgba(251,191,36,0.18)"/><rect x="148" y="32" width="24" height="32" rx="6" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/><path d="M146 32 L160 20 L174 32 Z" fill="#b45309"/><circle cx="70" cy="22" r="2" fill="#fef08a"/><circle cx="250" cy="26" r="2" fill="#fef08a"/></svg>`,
  story_07: `<svg viewBox="0 0 320 96" class="story-art-svg"><defs><linearGradient id="g7" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3f1d2e"/><stop offset="100%" stop-color="#7f1d1d"/></linearGradient></defs><rect width="320" height="96" rx="14" fill="url(#g7)"/><path d="M90 30 Q125 22 160 32 Q195 22 230 30 L230 76 Q195 66 160 76 Q125 66 90 76 Z" fill="#fef3c7"/><line x1="160" y1="32" x2="160" y2="76" stroke="#d97706" stroke-width="2"/><circle cx="160" cy="20" r="3" fill="#fde047"/></svg>`,
  story_08: `<svg viewBox="0 0 320 96" class="story-art-svg"><defs><linearGradient id="g8" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#083344"/><stop offset="100%" stop-color="#0e7490"/></linearGradient></defs><rect width="320" height="96" rx="14" fill="url(#g8)"/><path d="M126 68 Q160 36 194 68 Z" fill="#fbcfe8"/><circle cx="160" cy="56" r="11" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><circle cx="156" cy="52" r="3" fill="#bae6fd"/><circle cx="72" cy="34" r="4" fill="none" stroke="rgba(255,255,255,0.4)"/><circle cx="246" cy="28" r="5" fill="none" stroke="rgba(255,255,255,0.4)"/></svg>`,
  story_09: `<svg viewBox="0 0 320 96" class="story-art-svg"><defs><linearGradient id="g9" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#78350f"/><stop offset="100%" stop-color="#b45309"/></linearGradient></defs><rect width="320" height="96" rx="14" fill="url(#g9)"/><rect x="152" y="42" width="16" height="54" fill="#451a03"/><circle cx="160" cy="34" r="32" fill="#f59e0b"/><circle cx="134" cy="40" r="22" fill="#d97706"/><circle cx="186" cy="40" r="22" fill="#fbbf24"/><ellipse cx="86" cy="70" rx="6" ry="3" fill="#fde047"/><ellipse cx="234" cy="64" rx="6" ry="3" fill="#fde047"/></svg>`,
  story_10: `<svg viewBox="0 0 320 96" class="story-art-svg"><defs><linearGradient id="g10" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e293b"/><stop offset="100%" stop-color="#0284c7"/></linearGradient></defs><rect width="320" height="96" rx="14" fill="url(#g10)"/><rect x="132" y="24" width="56" height="46" rx="12" fill="#e2e8f0"/><circle cx="148" cy="44" r="6" fill="#0284c7"/><circle cx="172" cy="44" r="6" fill="#0284c7"/><path d="M148 58 Q160 66 172 58" fill="none" stroke="#0284c7" stroke-width="2.5"/><path d="M160 76 C152 68 142 74 150 82 L160 90 L170 82 C178 74 168 68 160 76 Z" fill="#f43f5e"/></svg>`
};

let selectedStoryIdx = 0;
let selectedChapterIdx = 0;
let isStoryPlaying = false;
let storySpeechRate = 0.88;
let storyAmbientMode = 'off';
let storyAutoPlayNext = true;
let storySleepTimerHandle = null;
let storySleepRemainingSec = 0;
let storyAudioCtx = null;
let storyLullabySource = null;
let customStoryAudioEl = null;
let customStoryAudioMap = {};

let storyMediaRecorder = null;
let storyRecordedChunks = [];
let isRecordingStoryVoice = false;
let storyRecordStartTime = 0;
let storyRecordTimerHandle = null;
let storyTtsUtterance = null;
let storyReadHighlightIdx = -1;
let storyReadChunkTimer = null;

function openStoryAudioDB() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return reject('No IndexedDB');
    const req = indexedDB.open('BabyCareStoryAudioDB', 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains('story_audios')) {
        db.createObjectStore('story_audios', { keyPath: 'storyId' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveCustomStoryAudio(storyId, blobOrFile, displayName) {
  const db = await openStoryAudioDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('story_audios', 'readwrite');
    tx.objectStore('story_audios').put({
      storyId,
      name: displayName || blobOrFile.name || 'မိဘကိုယ်တိုင် အသံသွင်းမှတ်တမ်း',
      blob: blobOrFile,
      updatedAt: Date.now()
    });
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

async function getCustomStoryAudio(storyId) {
  try {
    const db = await openStoryAudioDB();
    return await new Promise((resolve) => {
      const tx = db.transaction('story_audios', 'readonly');
      const req = tx.objectStore('story_audios').get(storyId);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch (e) {
    return null;
  }
}

async function deleteCustomStoryAudio(storyId) {
  try {
    const db = await openStoryAudioDB();
    await new Promise((resolve) => {
      const tx = db.transaction('story_audios', 'readwrite');
      tx.objectStore('story_audios').delete(storyId);
      tx.oncomplete = () => resolve(true);
    });
    delete customStoryAudioMap[storyId];
    renderRecipeStoryLibrary();
    showToast('🗑️ စိတ်ကြိုက် အသံဖိုင် ဖယ်ရှားပြီးပါပြီ');
  } catch (e) {}
}

function getBestRecordingMimeType() {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
    'audio/ogg'
  ];
  for (const m of candidates) {
    try {
      if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) return m;
    } catch (e) {}
  }
  return '';
}

async function toggleInAppStoryVoiceRecord() {
  const story = BEDTIME_STORIES_DATA[selectedStoryIdx];
  if (!story) return;

  if (isRecordingStoryVoice && storyMediaRecorder) {
    try {
      if (storyMediaRecorder.state !== 'inactive') storyMediaRecorder.stop();
    } catch (e) {}
    if (storyRecordTimerHandle) {
      clearInterval(storyRecordTimerHandle);
      storyRecordTimerHandle = null;
    }
    isRecordingStoryVoice = false;
    renderRecipeStoryLibrary();
    return;
  }

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
    showToast('⚠️ ဤစက်တွင် တိုက်ရိုက်အသံသွင်းစနစ် မပံ့ပိုးပါ (MP3/M4A ဖိုင်ရွေးထည့်နိုင်ပါသည်)');
    return;
  }

  try {
    stopStoryPlayback(false);
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
    });
    storyRecordedChunks = [];
    const mimeType = getBestRecordingMimeType();
    storyMediaRecorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);

    storyMediaRecorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) storyRecordedChunks.push(ev.data);
    };

    storyMediaRecorder.onstop = async () => {
      stream.getTracks().forEach(t => t.stop());
      if (storyRecordTimerHandle) {
        clearInterval(storyRecordTimerHandle);
        storyRecordTimerHandle = null;
      }
      isRecordingStoryVoice = false;
      const finalType = storyMediaRecorder.mimeType || mimeType || 'audio/webm';
      const audioBlob = new Blob(storyRecordedChunks, { type: finalType });
      if (audioBlob.size < 400) {
        showToast('⚠️ အသံသွင်းချိန် တိုလွန်းသဖြင့် မသိမ်းဆည်းရသေးပါ — ထပ်မံကြိုးစားပါ');
        renderRecipeStoryLibrary();
        return;
      }
      const durSec = Math.max(1, Math.round((Date.now() - storyRecordStartTime) / 1000));
      const mm = String(Math.floor(durSec / 60)).padStart(2, '0');
      const ss = String(durSec % 60).padStart(2, '0');
      const recLabel = `🎙️ ကိုယ်တိုင်အသံသွင်းချက် (${mm}:${ss})`;
      await saveCustomStoryAudio(story.id, audioBlob, recLabel);
      customStoryAudioMap[story.id] = recLabel;
      showToast(`✅ "${story.title}" အတွက် အသံသွင်းသိမ်းဆည်းပြီးပါပြီ (${mm}:${ss})`);
      renderRecipeStoryLibrary();
    };

    storyRecordStartTime = Date.now();
    storyMediaRecorder.start(250);
    isRecordingStoryVoice = true;
    storyRecordTimerHandle = setInterval(() => {
      const el = document.getElementById('storyRecTimerBadge');
      if (el) {
        const s = Math.floor((Date.now() - storyRecordStartTime) / 1000);
        el.textContent = `🔴 REC ${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
      }
    }, 500);
    showToast('🔴 အသံစတင်ဖမ်းယူနေပါပြီ... ပုံပြင်ဖတ်ပြီးပါက ခလုတ်ပြန်နှိပ်ပါ');
    renderRecipeStoryLibrary();
  } catch (err) {
    isRecordingStoryVoice = false;
    if (storyRecordTimerHandle) {
      clearInterval(storyRecordTimerHandle);
      storyRecordTimerHandle = null;
    }
    showToast('⚠️ မိုက်ခရိုဖုန်း အသုံးပြုခွင့် (Microphone Permission) ဖွင့်ပေးပါ');
    renderRecipeStoryLibrary();
  }
}

function startStoryAmbientBed() {
  stopStoryAmbientBed();
  if (storyAmbientMode === 'off') return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    storyAudioCtx = new AudioContext();
    const notes = [261.63, 329.63, 392.00, 493.88, 392.00, 329.63, 293.66, 349.23, 440.00, 349.23, 329.63, 261.63];
    const dur = storyAmbientMode === 'lullaby' ? 6 * storyAudioCtx.sampleRate : 3 * storyAudioCtx.sampleRate;
    const buf = storyAudioCtx.createBuffer(1, dur, storyAudioCtx.sampleRate);
    const data = buf.getChannelData(0);
    const stepLen = Math.floor(dur / notes.length);
    let lastOut = 0.0;
    for (let i = 0; i < dur; i++) {
      const white = Math.random() * 2 - 1;
      if (storyAmbientMode === 'lullaby') {
        const idx = Math.min(notes.length - 1, Math.floor(i / stepLen));
        const pos = (i % stepLen) / stepLen;
        const env = Math.sin(Math.PI * pos) * Math.exp(-pos * 1.6);
        const f = notes[idx];
        data[i] = (Math.sin(2 * Math.PI * f * (i / storyAudioCtx.sampleRate)) * 0.42 +
                   Math.sin(2 * Math.PI * f * 2 * (i / storyAudioCtx.sampleRate)) * 0.08) * env;
      } else if (storyAmbientMode === 'rain') {
        data[i] = white * 0.25;
      } else if (storyAmbientMode === 'ocean') {
        lastOut = (lastOut + (0.02 * white)) / 1.02;
        data[i] = lastOut * 1.8 * (0.6 + 0.4 * Math.sin(i / (storyAudioCtx.sampleRate * 0.8)));
      }
    }
    const src = storyAudioCtx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const filter = storyAudioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = storyAmbientMode === 'lullaby' ? 900 : 620;
    const gain = storyAudioCtx.createGain();
    // Keep ambient sound very soft (0.05) so voice narration is loud & clear!
    gain.gain.value = 0.05;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(storyAudioCtx.destination);
    src.start();
    storyLullabySource = src;
  } catch (e) {}
}

function stopStoryAmbientBed() {
  try { if (storyLullabySource) storyLullabySource.stop(); } catch (e) {}
  try { if (storyAudioCtx) storyAudioCtx.close(); } catch (e) {}
  storyLullabySource = null;
  storyAudioCtx = null;
}

function cycleStoryAmbientMode() {
  const order = ['off', 'lullaby', 'rain', 'ocean'];
  const next = order[(order.indexOf(storyAmbientMode) + 1) % order.length];
  storyAmbientMode = next;
  if (isStoryPlaying) startStoryAmbientBed();
  renderRecipeStoryLibrary();
}

function toggleStoryAutoPlayNext() {
  storyAutoPlayNext = !storyAutoPlayNext;
  renderRecipeStoryLibrary();
}

function setStorySpeechRate(rate) {
  storySpeechRate = rate;
  if (customStoryAudioEl) customStoryAudioEl.playbackRate = rate;
  if (isStoryPlaying && !customStoryAudioEl) {
    stopStoryPlayback(false);
    playCurrentStoryAudio();
  }
  renderRecipeStoryLibrary();
}

function setStorySleepTimer(minutes) {
  if (storySleepTimerHandle) {
    clearInterval(storySleepTimerHandle);
    storySleepTimerHandle = null;
  }
  if (!minutes || minutes <= 0) {
    storySleepRemainingSec = 0;
    renderRecipeStoryLibrary();
    return;
  }
  storySleepRemainingSec = minutes * 60;
  showToast(`⏱️ အိပ်ပျော်ချိန် အလိုအလျောက်ပိတ်စနစ် (${minutes} မိနစ်) ဖွင့်ပြီးပါပြီ`);
  storySleepTimerHandle = setInterval(() => {
    storySleepRemainingSec -= 1;
    const badge = document.getElementById('storySleepTimerBadge');
    if (badge && storySleepRemainingSec > 0) {
      const m = Math.floor(storySleepRemainingSec / 60);
      const s = String(storySleepRemainingSec % 60).padStart(2, '0');
      badge.textContent = `⏱️ ${m}:${s}`;
    }
    if (storySleepRemainingSec <= 0) {
      clearInterval(storySleepTimerHandle);
      storySleepTimerHandle = null;
      stopStoryPlayback(true);
      showToast('🌙 အိပ်ရာဝင် ပုံပြင်အသံ အလိုအလျောက် ပိတ်ပြီးပါပြီ');
    }
  }, 1000);
  renderRecipeStoryLibrary();
}

function updateStoryMediaSession(story, chapter) {
  if (!('mediaSession' in navigator)) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: `${story.title} — ${chapter.title}`,
      artist: 'ရင်သွေးမှတ်တမ်း · Bedtime Audio Storybook',
      album: 'အိပ်ရာဝင် ပုံပြင်ရှည် ၁၀ ပုဒ်',
      artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }]
    });
    navigator.mediaSession.setActionHandler('play', () => playCurrentStoryAudio());
    navigator.mediaSession.setActionHandler('pause', () => stopStoryPlayback(true));
    navigator.mediaSession.setActionHandler('stop', () => stopStoryPlayback(true));
    navigator.mediaSession.setActionHandler('previoustrack', () => {
      if (selectedChapterIdx > 0) selectStoryChapter(selectedChapterIdx - 1);
      else if (selectedStoryIdx > 0) { selectStory(selectedStoryIdx - 1); playCurrentStoryAudio(); }
    });
    navigator.mediaSession.setActionHandler('nexttrack', () => {
      if (selectedChapterIdx + 1 < story.chapters.length) selectStoryChapter(selectedChapterIdx + 1);
      else if (selectedStoryIdx + 1 < BEDTIME_STORIES_DATA.length) { selectStory(selectedStoryIdx + 1); playCurrentStoryAudio(); }
    });
  } catch (e) {}
}

function selectStory(idx) {
  stopStoryPlayback(true);
  selectedStoryIdx = Math.max(0, Math.min(BEDTIME_STORIES_DATA.length - 1, idx));
  selectedChapterIdx = 0;
  storyReadHighlightIdx = -1;
  renderRecipeStoryLibrary();
}

function selectStoryChapter(cIdx) {
  const story = BEDTIME_STORIES_DATA[selectedStoryIdx];
  if (!story) return;
  const wasPlaying = isStoryPlaying;
  stopStoryPlayback(false);
  selectedChapterIdx = Math.max(0, Math.min(story.chapters.length - 1, cIdx));
  storyReadHighlightIdx = -1;
  renderRecipeStoryLibrary();
  if (wasPlaying) playCurrentStoryAudio();
}

async function handleStoryAudioUpload(inputEl) {
  const file = inputEl?.files?.[0];
  if (!file) return;
  const story = BEDTIME_STORIES_DATA[selectedStoryIdx];
  if (!story) return;
  try {
    await saveCustomStoryAudio(story.id, file, file.name);
    customStoryAudioMap[story.id] = file.name;
    showToast(`🎙️ "${story.title}" အတွက် အသံဖိုင် (${file.name}) သိမ်းဆည်းပြီးပါပြီ`);
    renderRecipeStoryLibrary();
  } catch (e) {
    showToast('⚠️ အသံဖိုင် သိမ်းဆည်း၍ မရပါ');
  }
}

function advanceToNextStoryOrStop() {
  const story = BEDTIME_STORIES_DATA[selectedStoryIdx];
  if (story && selectedChapterIdx + 1 < story.chapters.length) {
    selectedChapterIdx += 1;
    storyReadHighlightIdx = -1;
    renderRecipeStoryLibrary();
    playCurrentStoryAudio();
    return;
  }
  if (storyAutoPlayNext && selectedStoryIdx + 1 < BEDTIME_STORIES_DATA.length) {
    selectedStoryIdx += 1;
    selectedChapterIdx = 0;
    storyReadHighlightIdx = -1;
    renderRecipeStoryLibrary();
    playCurrentStoryAudio();
    return;
  }
  isStoryPlaying = false;
  storyReadHighlightIdx = -1;
  stopStoryAmbientBed();
  renderRecipeStoryLibrary();
}

function pickBestBurmeseOrAsianVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  // Priority 1: Exact Myanmar / Burmese voice (e.g., Google Myanmar / Android TTS my-MM)
  let v = voices.find(x => /^my(-|_|$)/i.test(x.lang) || /myanmar|burmese/i.test(x.name));
  if (v) return v;
  // Priority 2: Any available local/default voice so speechSynthesis never silently drops
  v = voices.find(x => x.default) || voices[0] || null;
  return v;
}

function speakParagraphQueue(paragraphs, pIdx) {
  if (!isStoryPlaying) return;
  if (pIdx >= paragraphs.length) {
    advanceToNextStoryOrStop();
    return;
  }

  storyReadHighlightIdx = pIdx;
  renderRecipeStoryLibrary();

  const text = paragraphs[pIdx].trim();
  if (!text) {
    speakParagraphQueue(paragraphs, pIdx + 1);
    return;
  }

  // Try Capacitor Native TextToSpeech plugin if bundled in Android APK
  const Cap = window.Capacitor;
  if (Cap && Cap.Plugins && Cap.Plugins.TextToSpeech && typeof Cap.Plugins.TextToSpeech.speak === 'function') {
    Cap.Plugins.TextToSpeech.speak({
      text,
      lang: 'my-MM',
      rate: storySpeechRate,
      pitch: 1.05,
      volume: 1.0
    }).then(() => {
      if (isStoryPlaying) speakParagraphQueue(paragraphs, pIdx + 1);
    }).catch(() => {
      speakParagraphWebSpeech(paragraphs, pIdx);
    });
    return;
  }

  speakParagraphWebSpeech(paragraphs, pIdx);
}

function speakParagraphWebSpeech(paragraphs, pIdx) {
  if (!isStoryPlaying) return;
  if (!('speechSynthesis' in window)) {
    showToast('⚠️ ဤBrowserတွင် အသံထွက်ဖတ်စနစ် (TTS) မပါဝင်ပါ — 🎙️ ကိုယ်တိုင် အသံသွင်း၍ သိမ်းထားနိုင်ပါသည်');
    stopStoryPlayback(true);
    return;
  }

  const voices = window.speechSynthesis.getVoices() || [];
  const hasBurmeseVoice = voices.some(x => /^my(-|_|$)/i.test(x.lang) || /myanmar|burmese/i.test(x.name));

  // If device has zero Burmese TTS voices installed and no custom recording, notify clearly instead of playing only background music!
  if (voices.length > 0 && !hasBurmeseVoice) {
    stopStoryPlayback(true);
    showToast('⚠️ ဖုန်းထဲတွင် မြန်မာအသံထွက် (Myanmar TTS Voice) မသွင်းရသေးပါ — "🎙️ ကိုယ်တိုင် အသံသွင်းမည်" ကိုနှိပ်ပြီး မိမိအသံဖြင့် ဖတ်ပြသိမ်းထားနိုင်ပါသည်');
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(paragraphs[pIdx]);
    storyTtsUtterance = utter;
    const chosenVoice = pickBestBurmeseOrAsianVoice();
    if (chosenVoice) utter.voice = chosenVoice;
    utter.lang = chosenVoice ? chosenVoice.lang : 'my-MM';
    utter.rate = storySpeechRate;
    utter.pitch = 1.06;
    utter.volume = 1.0;

    utter.onend = () => {
      if (!isStoryPlaying) return;
      speakParagraphQueue(paragraphs, pIdx + 1);
    };
    utter.onerror = () => {
      if (!isStoryPlaying) return;
      stopStoryPlayback(true);
      showToast('⚠️ စက်၏ မြန်မာစာဖတ်အသံ (Myanmar TTS) ခေတ္တမရနိုင်ပါ — "🎙️ ကိုယ်တိုင် အသံသွင်းမည်" ဖြင့် အသံသွင်းနားထောင်နိုင်ပါသည်');
    };
    window.speechSynthesis.speak(utter);
  } catch (e) {
    stopStoryPlayback(true);
    showToast('⚠️ အသံထွက်ဖတ်စနစ် အသုံးပြု၍မရပါ — ကိုယ်တိုင် အသံသွင်း၍ သိမ်းထားနိုင်ပါသည်');
  }
}

async function playCurrentStoryAudio() {
  const story = BEDTIME_STORIES_DATA[selectedStoryIdx];
  if (!story) return;
  const chapter = story.chapters[selectedChapterIdx] || story.chapters[0];

  stopStoryPlayback(false);
  isStoryPlaying = true;
  storyReadHighlightIdx = 0;
  updateStoryMediaSession(story, chapter);
  renderRecipeStoryLibrary();

  // 1. If user recorded their own voice or uploaded an MP3/M4A file, play that real voice file directly!
  const savedRec = await getCustomStoryAudio(story.id);
  if (savedRec && savedRec.blob) {
    if (storyAmbientMode !== 'off') startStoryAmbientBed();
    const url = URL.createObjectURL(savedRec.blob);
    customStoryAudioEl = new Audio(url);
    customStoryAudioEl.playbackRate = storySpeechRate;
    customStoryAudioEl.volume = 1.0;
    customStoryAudioEl.onended = () => {
      URL.revokeObjectURL(url);
      if (!isStoryPlaying) return;
      if (storyAutoPlayNext && selectedStoryIdx + 1 < BEDTIME_STORIES_DATA.length) {
        selectedStoryIdx += 1;
        selectedChapterIdx = 0;
        renderRecipeStoryLibrary();
        playCurrentStoryAudio();
      } else {
        isStoryPlaying = false;
        storyReadHighlightIdx = -1;
        stopStoryAmbientBed();
        renderRecipeStoryLibrary();
      }
    };
    customStoryAudioEl.play().catch(() => {
      showToast('⚠️ အသံဖိုင် ဖွင့်၍မရပါ');
      stopStoryPlayback(true);
    });
    return;
  }

  // 2. Otherwise read the story aloud paragraph-by-paragraph using Burmese TTS (with optional soft ambient bed)
  if (storyAmbientMode !== 'off') startStoryAmbientBed();
  const paragraphs = [`${story.title}။ ${chapter.title}။`, ...chapter.text.split(/\n\n+/)];

  if ('speechSynthesis' in window && window.speechSynthesis.getVoices().length === 0) {
    let started = false;
    window.speechSynthesis.onvoiceschanged = () => {
      if (!started && isStoryPlaying) {
        started = true;
        speakParagraphQueue(paragraphs, 0);
      }
    };
    setTimeout(() => {
      if (!started && isStoryPlaying) {
        started = true;
        speakParagraphQueue(paragraphs, 0);
      }
    }, 350);
  } else {
    speakParagraphQueue(paragraphs, 0);
  }
}

function stopStoryPlayback(resetUi = true) {
  isStoryPlaying = false;
  storyReadHighlightIdx = -1;
  storyTtsUtterance = null;
  if (storyReadChunkTimer) {
    clearTimeout(storyReadChunkTimer);
    storyReadChunkTimer = null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
  const Cap = window.Capacitor;
  if (Cap && Cap.Plugins && Cap.Plugins.TextToSpeech && typeof Cap.Plugins.TextToSpeech.stop === 'function') {
    try { Cap.Plugins.TextToSpeech.stop(); } catch (e) {}
  }
  if (customStoryAudioEl) {
    try { customStoryAudioEl.pause(); customStoryAudioEl.currentTime = 0; } catch (e) {}
    customStoryAudioEl = null;
  }
  stopStoryAmbientBed();
  if (resetUi) renderRecipeStoryLibrary();
}

function switchLibraryTab(tab) {
  activeLibraryTab = tab;
  if (tab !== 'stories') stopStoryPlayback(false);
  const rBtn = document.getElementById('btnShowRecipes');
  const sBtn = document.getElementById('btnShowStories');
  if (rBtn && sBtn) {
    rBtn.style.background = tab === 'recipes' ? 'var(--primary)' : 'var(--bg)';
    rBtn.style.color = tab === 'recipes' ? 'white' : 'var(--text)';
    sBtn.style.background = tab === 'stories' ? 'var(--primary)' : 'var(--bg)';
    sBtn.style.color = tab === 'stories' ? 'white' : 'var(--text)';
  }
  renderRecipeStoryLibrary();
}

function renderRecipeStoryLibrary() {
  const box = document.getElementById('recipeStoryContainer');
  if (!box) return;
  if (activeLibraryTab === 'recipes') {
    box.innerHTML = BABY_RECIPES_DATA.map(r => `
      <div class="guide-card" style="margin-bottom:8px;">
        <div style="font-weight:700; color:var(--primary);">${r.age} · ${r.title}</div>
        <div style="margin-top:3px;">${r.desc}</div>
      </div>
    `).join('');
    return;
  }

  const story = BEDTIME_STORIES_DATA[selectedStoryIdx] || BEDTIME_STORIES_DATA[0];
  const chapter = story.chapters[selectedChapterIdx] || story.chapters[0];
  const hasCustomAudio = !!customStoryAudioMap[story.id];
  const ambientLabels = {
    off: '🔇 နောက်ခံသံ: ပိတ်',
    lullaby: '🎵 နောက်ခံ: ချော့သိပ်တေး',
    rain: '🌧️ နောက်ခံ: မိုးစက်သံ',
    ocean: '🌊 နောက်ခံ: ပင်လယ်လှိုင်း'
  };

  if (!(story.id in customStoryAudioMap)) {
    customStoryAudioMap[story.id] = null;
    getCustomStoryAudio(story.id).then(rec => {
      if (rec && rec.name) {
        customStoryAudioMap[story.id] = rec.name;
        if (activeLibraryTab === 'stories') renderRecipeStoryLibrary();
      }
    });
  }

  const selectorPills = BEDTIME_STORIES_DATA.map((s, idx) => `
    <button type="button" onclick="selectStory(${idx})" class="story-pill-btn ${idx === selectedStoryIdx ? 'active' : ''}">
      <span>${s.icon}</span>
      <span>${s.title}</span>
    </button>
  `).join('');

  const chapterTabs = story.chapters.map((ch, cIdx) => `
    <button type="button" onclick="selectStoryChapter(${cIdx})" class="chapter-tab-btn ${cIdx === selectedChapterIdx ? 'active' : ''}">
      အခန်း (${cIdx + 1})
    </button>
  `).join('');

  const paras = chapter.text.split(/\n\n+/);
  const formattedChapterHtml = paras.map((p, idx) => {
    const isCurrentPara = isStoryPlaying && !hasCustomAudio && (storyReadHighlightIdx === idx + 1);
    return `<p style="margin-bottom:12px; padding:${isCurrentPara ? '6px 8px' : '0'}; border-radius:8px; background:${isCurrentPara ? 'rgba(2,132,199,0.12)' : 'transparent'}; transition:background 0.25s;">${p}</p>`;
  }).join('');

  box.innerHTML = `
    <div class="story-selector-scroll">${selectorPills}</div>

    <div class="storybook-player-card">
      ${STORY_ILLUSTRATIONS[story.id] || ''}
      <div class="storybook-header">
        <div>
          <div class="storybook-title">${story.icon} ${story.title}</div>
          <div class="storybook-sub">${story.subtitle}</div>
        </div>
        ${storySleepRemainingSec > 0 ? `<span id="storySleepTimerBadge" class="badge badge-info">⏱️ ${Math.floor(storySleepRemainingSec/60)}:${String(storySleepRemainingSec%60).padStart(2,'0')}</span>` : ''}
      </div>

      <!-- Primary Audio Narration Controls -->
      <div class="story-audio-controls">
        ${isStoryPlaying
          ? `<button type="button" class="story-play-btn playing" onclick="stopStoryPlayback(true)">⏹️ အသံရပ်မည်</button>`
          : `<button type="button" class="story-play-btn" onclick="playCurrentStoryAudio()">🎧 ${hasCustomAudio ? 'သိမ်းထားသော အသံဖိုင်ဖွင့်မည်' : 'ပုံပြင် အသံထွက်ဖတ်ပြမည်'}</button>`
        }
        <button type="button" class="story-ctrl-chip ${storyAmbientMode !== 'off' ? 'active' : ''}" onclick="cycleStoryAmbientMode()">
          ${ambientLabels[storyAmbientMode]}
        </button>
        <button type="button" class="story-ctrl-chip ${storyAutoPlayNext ? 'active' : ''}" onclick="toggleStoryAutoPlayNext()">
          🔁 ဆက်တိုက်ဖွင့်: ${storyAutoPlayNext ? 'ON' : 'OFF'}
        </button>
        <button type="button" class="story-ctrl-chip ${storySpeechRate < 0.95 ? 'active' : ''}" onclick="setStorySpeechRate(${storySpeechRate < 0.95 ? 1.0 : 0.85})">
          🐢 ${storySpeechRate < 0.95 ? '0.85x' : '1.0x'}
        </button>
        <button type="button" class="story-ctrl-chip ${storySleepRemainingSec > 0 ? 'active' : ''}" onclick="setStorySleepTimer(${storySleepRemainingSec > 0 ? 0 : 15})">
          🌙 ${storySleepRemainingSec > 0 ? '15m' : 'Timer'}
        </button>
      </div>

      <!-- In-App Voice Recorder + MP3/M4A Upload Bar -->
      <div class="story-voice-upload-bar" style="flex-wrap:wrap; align-items:center;">
        <button type="button" class="btn-sm ${isRecordingStoryVoice ? 'voice-listening' : ''}" style="background:${isRecordingStoryVoice ? 'var(--danger)' : '#db2777'}; color:white; padding:6px 12px; font-weight:700;" onclick="toggleInAppStoryVoiceRecord()">
          ${isRecordingStoryVoice ? '⏹️ အသံသွင်းရပ် & သိမ်းမည်' : '🎙️ ကိုယ်တိုင် အသံသွင်းမည်'}
        </button>
        ${isRecordingStoryVoice ? `<span id="storyRecTimerBadge" class="badge badge-danger" style="font-weight:800;">🔴 REC 00:00</span>` : ''}
        <label class="story-upload-label">
          📁 ${hasCustomAudio ? `<strong>${customStoryAudioMap[story.id]}</strong>` : 'MP3/M4A အသံဖိုင် ရွေးထည့်ရန်'}
          <input type="file" accept="audio/*" style="display:none;" onchange="handleStoryAudioUpload(this)" />
        </label>
        ${hasCustomAudio ? `<button type="button" class="btn-sm" style="background:#fee2e2; color:var(--danger); padding:4px 8px;" onclick="deleteCustomStoryAudio('${story.id}')">ဖျက်</button>` : ''}
      </div>

      <!-- Chapter Switcher (1 to 5) -->
      <div class="chapter-tabs-row">${chapterTabs}</div>

      <!-- Warm Storybook Reader Body -->
      <div class="storybook-reader-body">
        <div class="storybook-chapter-heading">${chapter.title}</div>
        <div class="storybook-chapter-text">${formattedChapterHtml}</div>
        <div class="storybook-nav-footer">
          <button type="button" class="btn-sm" style="background:var(--bg); color:var(--text); border:1px solid var(--border);" ${selectedChapterIdx === 0 ? 'disabled' : ''} onclick="selectStoryChapter(${selectedChapterIdx - 1})">⬅️ ရှေ့အခန်း</button>
          <span style="font-size:0.75rem; color:var(--muted); font-weight:700;">အခန်း ${selectedChapterIdx + 1} / ${story.chapters.length}</span>
          <button type="button" class="btn-sm" style="background:var(--primary); color:white;" ${selectedChapterIdx >= story.chapters.length - 1 ? 'disabled' : ''} onclick="selectStoryChapter(${selectedChapterIdx + 1})">နောက်အခန်း ➡️</button>
        </div>
      </div>
    </div>
  `;
}

// ===== v11.0: Weight-Based Paracetamol Safe Dose Calculator =====
function calculateSafeMedDose() {
  const wInput = document.getElementById('doseWeightKg');
  const child = getActiveChild();
  if (wInput && !wInput.value && child && child.growthLogs && child.growthLogs.length > 0) {
    const lastW = child.growthLogs.slice().reverse().find(g => g.weight != null);
    if (lastW) wInput.value = lastW.weight;
  }
  const box = document.getElementById('safeDoseResultBox');
  if (!box) return;
  const ageM = child ? getAgeInMonths(child.dob) : 6;
  if (child && ageM < 3) {
    box.innerHTML = '<div class="alert-red">🚨 <strong>အသက် ၃ လအောက် အရေးကြီးသတိပေးချက်:</strong> အသက် ၃ လအောက် ကလေးငယ်များကို ဆရာဝန်ညွှန်ကြားချက်မပါဘဲ အဖျားကျဆေး လုံးဝမတိုက်ရပါ။ ကိုယ်ပူပါက ဆေးရုံ/ဆရာဝန် ချက်ချင်းပြပါ။</div>';
    return;
  }
  const kg = parseFloat(wInput?.value) || 0;
  if (kg <= 0) {
    box.innerHTML = 'ကိုယ်အလေးချိန် (3 kg – 45 kg) ထည့်သွင်းပါက စံနှုန်း Paracetamol ဆေးပမာဏနှင့် ၂၄ နာရီ အများဆုံးတိုက်ခွင့်ကို တွက်ချက်ပေးပါမည်။';
    return;
  }
  if (kg < 3 || kg > 45) {
    box.innerHTML = '<div class="alert-red">⚠️ ကိုယ်အလေးချိန် တန်ဖိုး မှားယွင်းနေနိုင်ပါသည် (3 kg မှ 45 kg အတွင်းသာ ထည့်သွင်းပါ)။</div>';
    return;
  }
  const strength = parseFloat(document.getElementById('doseMedType')?.value) || 120;
  const minMg = +(kg * 10).toFixed(0);
  const maxMg = +(kg * 15).toFixed(0);
  const max24hMg = +(kg * 60).toFixed(0);
  const unitVol = strength === 100 ? 1 : 5;
  const minMl = +((minMg / strength) * unitVol).toFixed(1);
  const maxMl = +((maxMg / strength) * unitVol).toFixed(1);
  const max24hMl = +((max24hMg / strength) * unitVol).toFixed(1);
  box.innerHTML = `💊 <strong>တစ်ကြိမ်တိုက်ရန် စံနှုန်းပမာဏ (${kg} kg အတွက်):</strong> <strong>${minMl} ml မှ ${maxMl} ml</strong> (${minMg}–${maxMg} mg)<br>⏳ <strong>အကြိမ်ရေ:</strong> ၄ မှ ၆ နာရီခြား တစ်ကြိမ် (၂၄ နာရီအတွင်း အများဆုံး ၄ ကြိမ် / စုစုပေါင်း <strong>${max24hMl} ml [${max24hMg} mg]</strong> ထက် မကျော်ရပါ)။<br><em style="color:var(--danger);">⚠️ ဆေးမတိုက်မီ ဆရာဝန်နှင့် အမြဲတိုင်ပင်အတည်ပြုပါ။</em>`;
}
function changeCalendarMonth(delta) {
  calendarCursorDate = new Date(calendarCursorDate.getFullYear(), calendarCursorDate.getMonth() + delta, 1);
  renderMonthlyCalendar();
}

function selectCalendarDay(dateStr) {
  selectedCalendarDayStr = dateStr;
  renderMonthlyCalendar();
}

function renderMonthlyCalendar() {
  const grid = document.getElementById('monthlyCalendarGrid');
  const label = document.getElementById('calendarMonthLabel');
  const detailBox = document.getElementById('calendarDayDetailBox');
  const child = getActiveChild();
  if (!grid || !child) return;

  const year = calendarCursorDate.getFullYear();
  const month = calendarCursorDate.getMonth();
  const monthNamesEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  if (label) label.textContent = `${monthNamesEn[month]} ${year}`;

  const firstDayWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = getLocalDateStr();

  const dayFlags = {};
  const addFlag = (dStr, key) => {
    if (!dStr) return;
    const pureDate = dStr.slice(0, 10);
    dayFlags[pureDate] = dayFlags[pureDate] || { daily: 0, health: 0, vg: 0 };
    dayFlags[pureDate][key]++;
  };
  (child.dailyLogs || []).forEach(d => addFlag(d.time, 'daily'));
  (child.healthLogs || []).forEach(h => addFlag(h.time, 'health'));
  (child.doctorVisits || []).forEach(v => addFlag(v.date, 'health'));
  Object.values(child.vaccinesDone || {}).forEach(vd => addFlag(vd, 'vg'));
  (child.growthLogs || []).forEach(g => addFlag(g.date, 'vg'));

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  let html = '<div style="display:grid; grid-template-columns:repeat(7, 1fr); gap:3px; text-align:center; font-size:0.72rem;">';
  weekdays.forEach(w => { html += `<div style="font-weight:700; color:var(--muted); padding:3px 0;">${w}</div>`; });
  for (let empty = 0; empty < firstDayWeekday; empty++) html += '<div></div>';
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const fl = dayFlags[dateStr] || { daily: 0, health: 0, vg: 0 };
    const isSel = dateStr === selectedCalendarDayStr;
    const isToday = dateStr === todayStr;
    const bg = isSel ? 'var(--primary)' : (isToday ? 'var(--primary-light)' : 'var(--bg)');
    const fg = isSel ? 'white' : 'var(--text)';
    const dots = [
      fl.daily ? '<span style="color:#0284c7;">●</span>' : '',
      fl.health ? '<span style="color:#ef4444;">●</span>' : '',
      fl.vg ? '<span style="color:#10b981;">●</span>' : ''
    ].join('');
    html += `<button type="button" onclick="selectCalendarDay('${dateStr}')" style="background:${bg}; color:${fg}; border:1px solid ${isToday ? 'var(--primary)' : 'var(--border)'}; border-radius:8px; padding:4px 2px; cursor:pointer; display:flex; flex-direction:column; align-items:center; min-height:38px;">
      <span style="font-weight:700; font-size:0.76rem;">${day}</span>
      <span style="font-size:0.55rem; line-height:1;">${dots || '&nbsp;'}</span>
    </button>`;
  }
  html += '</div>';
  grid.innerHTML = html;

  if (detailBox && selectedCalendarDayStr) {
    const dLogs = (child.dailyLogs || []).filter(d => d.time.startsWith(selectedCalendarDayStr));
    const hLogs = (child.healthLogs || []).filter(h => h.time.startsWith(selectedCalendarDayStr));
    const gLogs = (child.growthLogs || []).filter(g => g.date === selectedCalendarDayStr);
    const totalItems = dLogs.length + hLogs.length + gLogs.length;
    if (totalItems === 0) {
      detailBox.innerHTML = `<div style="font-size:0.78rem; color:var(--muted); background:var(--bg); padding:7px 10px; border-radius:8px;">📅 <strong>${selectedCalendarDayStr}</strong> — မှတ်တမ်းမရှိသေးပါ</div>`;
    } else {
      const items = [
        ...dLogs.map(d => `• ${d.time.slice(11,16)} ${d.type} ${d.detail ? '(' + d.detail + ')' : ''}`),
        ...hLogs.map(h => `• 🩺 ${h.time.slice(11,16)} ကိုယ်အပူချိန် ${h.displayTemp || h.temp || ''} ${h.med ? '/ ' + h.med : ''}`),
        ...gLogs.map(g => `• 📈 ကြီးထွားမှု: ${g.weight ? g.weight + 'kg ' : ''}${g.height ? g.height + 'cm' : ''}`)
      ];
      detailBox.innerHTML = `<div class="alert-green" style="font-size:0.78rem;"><strong>📅 ${selectedCalendarDayStr} (${totalItems} ခု):</strong><br>${items.join('<br>')}</div>`;
    }
  }
}

// ===== v14.0: Native Feed & Medicine Alarm Scheduler =====
function scheduleCustomFeedMedAlarm() {
  const titleInput = document.getElementById('customAlarmTitle');
  const mins = parseInt(document.getElementById('customAlarmMinutes')?.value || '180', 10);
  const isRepeating = !!document.getElementById('alarmRepeatCheck')?.checked;
  const child = getActiveChild();
  const titleText = titleInput?.value.trim() || `${child ? child.name : 'ရင်သွေး'} - နို့တိုက်/ဆေးတိုက်ချိန်`;
  const triggerAt = new Date(Date.now() + mins * 60000);
  const alarmId = Math.floor(2000 + (Date.now() % 7000));

  scheduleRepeatingNativeReminder(alarmId, `⏰ ${titleText}`, `သတ်မှတ်ထားသော အချိန် (${mins} မိနစ်) ပြည့်ပါပြီ။`, triggerAt, mins, isRepeating);

  store.customAlarms = store.customAlarms || [];
  store.customAlarms.unshift({
    id: 'alm_' + Date.now(),
    notifId: alarmId,
    title: titleText,
    triggerAtIso: triggerAt.toISOString(),
    mins,
    repeating: isRepeating,
    doneCount: 0
  });
  saveStore();
  if (titleInput) titleInput.value = '';
  renderScheduledAlarms();
  showToast(`🔔 ${triggerAt.toTimeString().slice(0,5)} တွင် ${isRepeating ? 'Repeating ' : ''}သတိပေးရန် ချိန်ထားပြီးပါပြီ`);
}

function markAlarmDone(id) {
  const alm = (store.customAlarms || []).find(a => a.id === id);
  if (!alm) return;
  alm.doneCount = (alm.doneCount || 0) + 1;
  const child = getActiveChild();
  if (child) {
    child.dailyLogs = child.dailyLogs || [];
    child.dailyLogs.unshift({
      id: 'd_' + Date.now(),
      type: alm.title.includes('ဆေး') ? 'ဆေးတိုက်ပြီး' : 'မိခင်နို့တိုက်',
      time: getNowDateTimeStr(),
      detail: `✅ Alarm Done: ${alm.title}`
    });
  }
  if (alm.repeating) {
    const nextAt = new Date(Date.now() + alm.mins * 60000);
    alm.triggerAtIso = nextAt.toISOString();
    scheduleRepeatingNativeReminder(alm.notifId, `⏰ ${alm.title}`, `နောက်တစ်ကြိမ် (${alm.mins} မိနစ်) ပြည့်ပါပြီ။`, nextAt, alm.mins, true);
    showToast(`✅ တိုက်ပြီးမှတ်သားပြီး! နောက်တစ်ကြိမ် ${nextAt.toTimeString().slice(0,5)} သို့ ရွှေ့ထားပါသည်`);
  } else {
    store.customAlarms = store.customAlarms.filter(a => a.id !== id);
    showToast('✅ တိုက်ပြီးမှတ်တမ်း သွင်းပြီးပါပြီ');
  }
  saveStore();
  renderScheduledAlarms();
  if (child) renderDaily();
}

function snoozeScheduledAlarm(id, snoozeMins = 10) {
  const alm = (store.customAlarms || []).find(a => a.id === id);
  if (!alm) return;
  const snoozeAt = new Date(Date.now() + snoozeMins * 60000);
  alm.triggerAtIso = snoozeAt.toISOString();
  scheduleRepeatingNativeReminder(alm.notifId, `⏰ [Snooze] ${alm.title}`, `${snoozeMins} မိနစ် Snooze ပြည့်ပါပြီ။`, snoozeAt, alm.mins, alm.repeating);
  saveStore();
  renderScheduledAlarms();
  showToast(`💤 ${snoozeMins} မိနစ် Snooze လုပ်ထားပါသည် (${snoozeAt.toTimeString().slice(0,5)})`);
}

function deleteScheduledAlarm(id) {
  store.customAlarms = (store.customAlarms || []).filter(a => a.id !== id);
  saveStore();
  renderScheduledAlarms();
}

function renderScheduledAlarms() {
  const box = document.getElementById('scheduledAlarmsList');
  if (!box) return;
  const now = Date.now();
  const list = (store.customAlarms || []).filter(a => a.repeating || new Date(a.triggerAtIso).getTime() > now - 7200000);
  box.innerHTML = list.length === 0 ? '' : list.map(a => {
    const dt = new Date(a.triggerAtIso);
    const isDue = dt.getTime() <= now;
    return `<div class="list-item" style="flex-direction:column; align-items:stretch; gap:6px;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <div style="font-weight:700; font-size:0.84rem;">${isDue ? '🔔' : '⏰'} ${a.title} ${a.repeating ? '<span class="badge badge-info">🔁 Repeat</span>' : ''}</div>
          <div style="font-size:0.74rem; color:var(--muted);">သတိပေးချိန်: <strong>${dt.toTimeString().slice(0, 5)}</strong> (${a.mins} မိနစ်ခြား)${a.doneCount ? ` | တိုက်ပြီး: ${a.doneCount} ကြိမ်` : ''}</div>
        </div>
        <button type="button" class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteScheduledAlarm('${a.id}')">ဖျက်</button>
      </div>
      <div style="display:flex; gap:6px;">
        <button type="button" class="btn-sm" style="flex:1; background:var(--success); color:white; font-weight:700;" onclick="markAlarmDone('${a.id}')">✅ တိုက်ပြီး (Done)</button>
        <button type="button" class="btn-sm btn-outline" style="flex:1;" onclick="snoozeScheduledAlarm('${a.id}', 10)">💤 10m Snooze</button>
      </div>
    </div>`;
  }).join('');
}

// ===== v14.0: Full Pregnancy Care Suite =====
const BABY_SIZE_BY_WEEK = [
  { maxW: 6, icon: '🌱', mm: 'နှမ်းစေ့ / ပဲစေ့အရွယ် (Poppy / Sweet Pea)', en: 'Sweet Pea size' },
  { maxW: 9, icon: '🍇', mm: 'စပျစ်သီးလုံး အရွယ် (Grape)', en: 'Grape size' },
  { maxW: 12, icon: '🍋', mm: 'သံပရာသီး အရွယ် (Lime)', en: 'Lime size' },
  { maxW: 16, icon: '🥑', mm: 'ထောပတ်သီး အရွယ် (Avocado)', en: 'Avocado size' },
  { maxW: 20, icon: '🍌', mm: 'ငှက်ပျောသီး အရွယ် (Banana)', en: 'Banana size' },
  { maxW: 24, icon: '🌽', mm: 'ပြောင်းဖူးတစ်ဖူး အရွယ် (Ear of Corn)', en: 'Ear of Corn size' },
  { maxW: 28, icon: '🍆', mm: 'ခရမ်းသီးကြီး အရွယ် (Eggplant)', en: 'Eggplant size' },
  { maxW: 32, icon: '🥥', mm: 'အုန်းသီးတစ်လုံး အရွယ် (Coconut)', en: 'Coconut size' },
  { maxW: 36, icon: '🍍', mm: 'နာနတ်သီး အရွယ် (Pineapple)', en: 'Pineapple size' },
  { maxW: 42, icon: '🍉', mm: 'ဖရဲသီးကြီး အရွယ် (Watermelon)', en: 'Watermelon size' }
];

const HOSPITAL_BAG_ITEMS = [
  { id: 'hb_1', text: '📄 ဗိုက်အပ်စာအုပ်၊ Ultrasound မှတ်တမ်း၊ သွေးစစ်ချက်နှင့် မှတ်ပုံတင်', textEn: '📄 Prenatal record book, ultrasound reports, lab results & ID' },
  { id: 'hb_2', text: '👶 မွေးကင်းစ ကလေးအင်္ကျီ၊ ဦးထုပ်၊ လက်အိတ်၊ ခြေအိတ် (၃–၄ စုံ)', textEn: '👶 Newborn outfits, hats, mittens & socks (3–4 sets)' },
  { id: 'hb_3', text: '🧷 Newborn Diaper (သေးသေး) ၁ ထုပ် နှင့် ရေစိုတစ်ရှူး (Wet Wipes)', textEn: '🧷 Pack of Newborn diapers & gentle baby wipes' },
  { id: 'hb_4', text: '🧣 ကလေးပတ်စောင် (Swaddle) နှင့် နူးညံ့သော မျက်နှာသုတ်ပဝါ', textEn: '🧣 Soft swaddle blankets & baby washcloths' },
  { id: 'hb_5', text: '👚 မိခင်ဝတ်ရန် ရှေ့ကြယ်သီးပါ နို့တိုက်အင်္ကျီ နှင့် ထဘီ/ဘောင်းဘီ', textEn: '👚 Front-opening nursing gowns/shirts for mom' },
  { id: 'hb_6', text: '🩹 မီးဖွားပြီးသုံး လစဉ်သုံးပစ္စည်း (Maternity Pads) နှင့် တစ်ကိုယ်ရေသုံးပစ္စည်း', textEn: '🩹 Heavy-duty maternity pads & personal toiletries' },
  { id: 'hb_7', text: '🔌 ဖုန်းအားသွင်းကြိုး၊ Power Bank နှင့် အရေးပေါ် အသုံးစရိတ်', textEn: '🔌 Phone charger, power bank & emergency cash' }
];

function ensurePregnancyStore() {
  store.pregnancy = store.pregnancy || {
    lmpDate: '',
    eddDate: '',
    kicks: 0,
    kickStartIso: null,
    contractions: [],
    vaccines: { tt1: false, tt2: false },
    ancLogs: [],
    hospitalBag: {}
  };
  store.pregnancy.vaccines = store.pregnancy.vaccines || { tt1: false, tt2: false };
  store.pregnancy.ancLogs = store.pregnancy.ancLogs || [];
  store.pregnancy.hospitalBag = store.pregnancy.hospitalBag || {};
  store.pregnancy.contractions = store.pregnancy.contractions || [];
}


function deletePrenatalLog(id) {
  ensurePregnancyStore();
  store.pregnancy.ancLogs = store.pregnancy.ancLogs.filter(a => a.id !== id);
  saveStore();
  refreshTargetedSuite();
}

function toggleHospitalBagItem(id) {
  ensurePregnancyStore();
  store.pregnancy.hospitalBag[id] = !store.pregnancy.hospitalBag[id];
  saveStore();
  refreshTargetedSuite();
}

function renderPregnancySuite() {
  ensurePregnancyStore();
  const preg = store.pregnancy;
  const isEn = store.settings?.lang === 'en';

  const lmpEl = document.getElementById('pregLmpDate');
  const eddEl = document.getElementById('pregEddDate');
  const ancDateEl = document.getElementById('ancDate');
  if (lmpEl && preg.lmpDate) lmpEl.value = preg.lmpDate;
  if (eddEl && preg.eddDate) eddEl.value = preg.eddDate;
  if (ancDateEl && !ancDateEl.value) ancDateEl.value = getLocalDateStr();

  const hero = document.getElementById('pregnancyStatusHero');
  if (hero) {
    if (!preg.lmpDate && !preg.eddDate) {
      hero.innerHTML = isEn
        ? 'Enter your <strong>Last Menstrual Period (LMP)</strong> or <strong>Estimated Due Date (EDD)</strong> above to track your pregnancy week and baby size.'
        : 'အထက်ပါ အကွက်တွင် <strong>နောက်ဆုံးရာသီလာသည့်ရက် (LMP)</strong> သို့မဟုတ် <strong>ခန့်မှန်းမီးဖွားရက် (EDD)</strong> ကို ထည့်သွင်းပါက ကိုယ်ဝန်ရက်သတ္တပတ်နှင့် သန္ဓေသားအရွယ်အစားကို တွက်ချက်ပြသပေးပါမည်။';
    } else {
      const lmpMs = new Date(preg.lmpDate + 'T00:00:00').getTime();
      const eddMs = new Date(preg.eddDate + 'T00:00:00').getTime();
      const nowMs = Date.now();
      const totalDays = Math.max(0, Math.floor((nowMs - lmpMs) / 86400000));
      const weeks = Math.floor(totalDays / 7);
      const remDays = totalDays % 7;
      const daysLeft = Math.max(0, Math.ceil((eddMs - nowMs) / 86400000));
      const trimester = weeks < 14 ? (isEn ? '1st Trimester' : 'ပထမ ၃ လပတ်') : (weeks < 28 ? (isEn ? '2nd Trimester' : 'ဒုတိယ ၃ လပတ်') : (isEn ? '3rd Trimester' : 'တတိယ ၃ လပတ်'));
      const fruit = BABY_SIZE_BY_WEEK.find(f => weeks <= f.maxW) || BABY_SIZE_BY_WEEK[BABY_SIZE_BY_WEEK.length - 1];
      hero.innerHTML = isEn
        ? `<div style="font-size:0.9rem;"><strong>Week ${weeks} + ${remDays} Days</strong> (${trimester}) · <strong>${daysLeft} days</strong> until Due Date</div>
           <div style="margin-top:4px;">${fruit.icon} Baby is about the size of a <strong>${fruit.en}</strong>!</div>`
        : `<div style="font-size:0.9rem;"><strong>ကိုယ်ဝန် ${weeks} ပတ် နှင့် ${remDays} ရက်</strong> (${trimester}) · မီးဖွားရန် <strong>${daysLeft} ရက်</strong> ခန့်လိုပါသည်</div>
           <div style="margin-top:4px;">${fruit.icon} သန္ဓေသားအရွယ်အစား: <strong>${fruit.mm}</strong> ခန့် ရှိနေပါပြီ။</div>`;
    }
  }

  const kDisp = document.getElementById('kickCountDisplay');
  const kWin = document.getElementById('kickWindowText');
  if (kDisp) kDisp.textContent = `${preg.kicks || 0} ${isEn ? 'kicks' : 'ကြိမ်'}`;
  if (kWin) {
    kWin.textContent = (preg.kickStartIso && preg.kicks > 0)
      ? `${isEn ? 'Started' : 'စတင်ချိန်'} ${new Date(preg.kickStartIso).toTimeString().slice(0, 5)} (${preg.kicks}/10)`
      : (isEn ? 'Count 10 kicks within 2 hrs' : '၂ နာရီအတွင်း ၁၀ ကြိမ်ပြည့်ရန် မှတ်ပါ');
  }
  const cList = document.getElementById('contractionHistoryList');
  if (cList) {
    const arr = preg.contractions || [];
    cList.innerHTML = arr.slice(0, 6).map((c, idx) => {
      const gapText = (idx + 1 < arr.length) ? ` · ${Math.round((new Date(c.startIso) - new Date(arr[idx + 1].startIso)) / 60000)} ${isEn ? 'min apart' : 'မိနစ်ခြား'}` : '';
      return `<div class="list-item" style="padding:5px 0;"><span>⏱️ <strong>${new Date(c.startIso).toTimeString().slice(0, 5)}</strong> — ${isEn ? 'Duration' : 'ကြာချိန်'} <strong>${c.durSec}s</strong>${gapText}</span></div>`;
    }).join('');
  }

  const tt1El = document.getElementById('pregTT1');
  const tt2El = document.getElementById('pregTT2');
  if (tt1El) tt1El.checked = !!preg.vaccines.tt1;
  if (tt2El) tt2El.checked = !!preg.vaccines.tt2;

  const ancBox = document.getElementById('prenatalLogsList');
  if (ancBox) {
    ancBox.innerHTML = (preg.ancLogs || []).map(a => `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.84rem;">📅 ${a.date} ${a.weight ? '· ⚖️ ' + a.weight + ' kg' : ''} ${a.bp ? '· 🩺 BP ' + a.bp : ''}</div>
          ${a.note ? `<div style="font-size:0.78rem; color:var(--muted);">${a.note}</div>` : ''}
        </div>
        <button type="button" class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deletePrenatalLog('${a.id}')">ဖျက်</button>
      </div>
    `).join('');
  }

  const hbBox = document.getElementById('hospitalBagChecklistBox');
  const hbProg = document.getElementById('hospitalBagProgress');
  if (hbBox) {
    let doneCount = 0;
    hbBox.innerHTML = HOSPITAL_BAG_ITEMS.map(item => {
      const checked = !!preg.hospitalBag[item.id];
      if (checked) doneCount++;
      return `<label style="display:flex; align-items:flex-start; gap:8px; padding:6px 0; border-bottom:1px solid var(--border); font-size:0.82rem; cursor:pointer;">
        <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleHospitalBagItem('${item.id}')" style="margin-top:3px;" />
        <span style="${checked ? 'text-decoration:line-through; color:var(--muted);' : ''}">${isEn ? item.textEn : item.text}</span>
      </label>`;
    }).join('');
    if (hbProg) {
      hbProg.textContent = isEn
        ? `Prepared: ${doneCount} / ${HOSPITAL_BAG_ITEMS.length} items ready`
        : `ပြင်ဆင်ပြီးစီးမှု: ${doneCount} / ${HOSPITAL_BAG_ITEMS.length} မျိုး အဆင်သင့်ဖြစ်ပါပြီ`;
    }
  }
}


// ===== v15.0: Warm Edition — Last-Breast Side Memory, Auto Night Mode, Nursing Lamp, Photo Timeline, Trimester Diet, Print PDF & Care Encyclopedia =====
function updateLastNursingSideBadge() {
  const badge = document.getElementById('lastNursingSideBadge');
  const child = getActiveChild();
  if (!badge || !child) return;
  const isEn = store.settings?.lang === 'en';
  const lastFeed = (child.dailyLogs || []).find(d => d.type === 'မိခင်နို့တိုက်' && d.detail && (d.detail.includes('ဘယ်') || d.detail.includes('ညာ') || d.detail.includes('Left') || d.detail.includes('Right')));
  if (!lastFeed) {
    badge.textContent = isEn ? '🤱 Tip: Start timer to automatically track Left/Right side.' : '🤱 အကြံပြုချက်: ဘယ်/ညာ ရင်သား တိုက်ခဲ့သည့်ဘက်ကို အလိုအလျောက် မှတ်သားပေးပါမည်။';
    return;
  }
  const wasLeft = lastFeed.detail.includes('ဘယ်') || lastFeed.detail.includes('Left');
  const nextSide = wasLeft ? (isEn ? 'Right Side (ညာဘက်)' : 'ညာဘက် (Right)') : (isEn ? 'Left Side (ဘယ်ဘက်)' : 'ဘယ်ဘက် (Left)');
  const prevSide = wasLeft ? (isEn ? 'Left Side' : 'ဘယ်ဘက်') : (isEn ? 'Right Side' : 'ညာဘက်');
  badge.innerHTML = isEn
    ? `🤱 Last fed on <strong>${prevSide}</strong> (${lastFeed.time.slice(11,16)}) → Suggested next: <strong>${nextSide}</strong>`
    : `🤱 နောက်ဆုံးတိုက်ခဲ့သည်မှာ <strong>${prevSide}</strong> (${lastFeed.time.slice(11,16)}) → နောက်တစ်ကြိမ် <strong>${nextSide}</strong> မှ စတိုက်ပါ`;
}

function toggleNursingLamp() {
  const ov = document.getElementById('nursingLampOverlay');
  if (!ov) return;
  const isOpen = ov.style.display === 'flex';
  ov.style.display = isOpen ? 'none' : 'flex';
  ov.style.opacity = '1';
}

function adjustLampBrightness(val) {
  const ov = document.getElementById('nursingLampOverlay');
  if (ov) ov.style.opacity = Math.max(0.25, parseInt(val, 10) / 100);
}

function toggleAutoNightSetting() {
  store.settings = store.settings || {};
  store.settings.autoNightAfter10PM = !!document.getElementById('autoNightModeToggle')?.checked;
  saveStore();
  checkAutoNightMode();
  showToast(store.settings.autoNightAfter10PM ? '🌙 ည ၁၀ နာရီကျော် Auto Dark Mode ဖွင့်ပြီးပါပြီ' : '☀️ Auto Dark Mode ပိတ်လိုက်ပါပြီ');
}

function checkAutoNightMode() {
  const cb = document.getElementById('autoNightModeToggle');
  if (cb) cb.checked = !!store.settings?.autoNightAfter10PM;
  if (store.settings?.autoNightAfter10PM) {
    const hr = new Date().getHours();
    if (hr >= 22 || hr < 6) {
      document.body.classList.add('dark-mode');
    }
  }
}


const CARE_ENCYCLOPEDIA_DATA = {
  jaundice: {
    cls: 'alert-amber',
    html: '<strong>🟡 မွေးကင်းစ အသားဝါခြင်း (Newborn Jaundice):</strong><br>• မွေးပြီး ၂–၃ ရက်အတွင်း မျက်နှာနှင့် မျက်လုံးဖြူ အနည်းငယ်ဝါတတ်ပါသည်။<br>• <strong>ပြုစုနည်း:</strong> မိခင်နို့ကို ၂ နာရီခြားတစ်ခါ ဝဝတိုက်ပေးပါ (ဆီး/ဝမ်းမှတစ်ဆင့် အဝါဓာတ် ထွက်သွားစေရန်)။<br>• <strong>ဆေးရုံပြရန်:</strong> မွေးပြီး ၂၄ နာရီအတွင်း ချက်ချင်းဝါလျှင် (သို့) ခြေဖဝါး/လက်ဖဝါးအထိ ဝါလာပြီး နို့မစို့တော့လျှင် ချက်ချင်းဆေးရုံပြပါ။'
  },
  cord: {
    cls: 'alert-green',
    html: '<strong>🩹 ချက်ကြိုး ထိန်းသိမ်းစောင့်ရှောက်မှု (Umbilical Cord Care):</strong><br>• ချက်ကြိုးသည် ပုံမှန်အားဖြင့် မွေးပြီး ၇–၁၄ ရက်အတွင်း အလိုအလျောက် ကြွေကျပါသည်။<br>• <strong>ပြုစုနည်း:</strong> အမြဲတမ်း သန့်ရှင်းခြောက်သွေ့အောင်ထားပါ။ ဒိုက်ပါဝတ်လျှင် ချက်တိုင်အောက်ဘက်သို့ ခေါက်ဝတ်ပေးပါ။<br>• <strong>ရှောင်ရန်:</strong> ချက်တိုင်ပေါ်သို့ နနွင်းမှုန့်၊ ဆေးရွက်ကြီး၊ ပရုတ်ဆီ သို့မဟုတ် မည်သည့်အမှုန့်မျှ မသိပ်ပါနှင့်။ အနံ့နံခြင်း/ပြည်ထွက်ခြင်းရှိလျှင် ဆရာဝန်ပြပါ။'
  },
  colic: {
    cls: 'alert-green',
    html: '<strong>😢 လေနာခြင်းနှင့် ညနေပိုင်း ငိုခြင်း (Colic & Soothing):</strong><br>• အသက် ၂ ပတ်မှ ၃ လအတွင်း ညနေပိုင်းတွင် အကြောင်းရင်းမရှိ ငိုတတ်ပါသည်။<br>• <strong>ချော့မြှူနည်း (5 S Method):</strong> (၁) အနှီးနွေးနွေးလေးဖြင့် လုံခြုံစွာထုပ်ပါ (Swaddle)၊ (၂) ဘေးတစောင်းလေး ပွေ့ချီပါ၊ (၃) နားနားတွင် ရှူး...ရှူး ဟု ညင်သာစွာ အသံပြုပါ၊ (၄) ဖြည်းညှင်းစွာ လွှဲပေးပါ၊ (၅) နို့တိုက်ပြီးတိုင်း ကျောလေးပုတ်၍ လေထုတ်ပေးပါ (Burping)။'
  },
  postpartum: {
    cls: 'alert-green',
    html: '<strong>🌸 မီးဖွားပြီးစ မိခင်စောင့်ရှောက်မှု (Postpartum Care):</strong><br>• <strong>အာဟာရ:</strong> မီးဖွားပြီးစ မိခင်သည် အသား၊ ငါး၊ ကြက်ဥ၊ ဟင်းသီးဟင်းရွက် စုံလင်စွာ စားသုံးရပါမည် (အစားအသောက် အလွန်အကျွံ ရှောင်ခြင်းကြောင့် မိခင်အားနည်းခြင်းနှင့် နို့ထွက်နည်းခြင်း ဖြစ်တတ်ပါသည်)။<br>• <strong>စိတ်ကျန်းမာရေး:</strong> မီးဖွားပြီး ၂ ပတ်ကျော်သည်အထိ အလွန်အမင်း ဝမ်းနည်းငိုကြွေးခြင်း၊ အိပ်မပျော်ခြင်း (Postpartum Depression) ရှိပါက မိသားစုနှင့် ဆရာဝန်ထံ တိုင်ပင်ပါ။'
  },
  danger: {
    cls: 'alert-red',
    html: '<strong>🚨 မွေးကင်းစ ကလေး အရေးပေါ် အန္တရာယ်လက္ခဏာများ (ချက်ချင်း ဆေးရုံသွားပါ):</strong><br>• ကိုယ်အပူချိန် <strong>100.4°F (38°C) အထက်</strong> တက်ခြင်း သို့မဟုတ် ကိုယ်အေးစက်နေခြင်း။<br>• အသက်ရှူမြန်ခြင်း (တစ်မိနစ် အကြိမ် ၆၀ အထက်) သို့မဟုတ် ရင်ဘတ်ချိုင့်ဝင်၍ အသက်ရှူရခက်ခြင်း။<br>• နို့လုံးဝမစို့နိုင်ခြင်း၊ တိုက်သမျှ အန်ထုတ်ခြင်း၊ မှိန်းလွန်းခြင်း သို့မဟုတ် တက်ခြင်း။'
  }
};

function renderCareGuideTopic(key = 'jaundice') {
  const box = document.getElementById('careGuideTopicBox');
  if (!box) return;
  ['jaundice', 'cord', 'colic', 'postpartum', 'danger'].forEach(k => {
    const b = document.getElementById('cgBtn_' + k);
    if (b) {
      b.style.background = k === key ? 'var(--secondary)' : 'var(--bg)';
      b.style.color = k === key ? 'white' : 'var(--text)';
    }
  });
  const item = CARE_ENCYCLOPEDIA_DATA[key] || CARE_ENCYCLOPEDIA_DATA.jaundice;
  box.innerHTML = `<div class="${item.cls}">${item.html}</div>`;
}

function handlePhotoJournalUpload(ev) {
  const file = ev.target.files?.[0];
  if (!file) return;
  const caption = document.getElementById('pjCaption')?.value.trim() || 'အမှတ်တရ ဓာတ်ပုံ';
  const dateStr = document.getElementById('pjDate')?.value || getLocalDateStr();
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const maxW = 480;
      const scale = Math.min(1, maxW / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.72);

      store.photoJournal = store.photoJournal || [];
      store.photoJournal.unshift({ id: 'pj_' + Date.now(), caption, date: dateStr, img: dataUrl });
      store.photoJournal = store.photoJournal.slice(0, 24);
      saveStore();
      if (document.getElementById('pjCaption')) document.getElementById('pjCaption').value = '';
      renderPhotoJournal();
  initV16Suite();
      showToast('🖼️ အမှတ်တရ ဓာတ်ပုံ သိမ်းဆည်းပြီးပါပြီ');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  ev.target.value = '';
}

function deletePhotoJournalItem(id) {
  store.photoJournal = (store.photoJournal || []).filter(p => p.id !== id);
  saveStore();
  renderPhotoJournal();
  initV16Suite();
}

function renderPhotoJournal() {
  const box = document.getElementById('photoJournalGallery');
  const dateInput = document.getElementById('pjDate');
  if (dateInput && !dateInput.value) dateInput.value = getLocalDateStr();
  if (!box) return;
  const arr = store.photoJournal || [];
  box.innerHTML = arr.length === 0 ? '' : arr.map(p => `
    <div style="background:var(--bg); border:1px solid var(--border); border-radius:10px; overflow:hidden; position:relative;">
      <img src="${p.img}" alt="${p.caption}" style="width:100%; height:130px; object-fit:cover; display:block;" />
      <div style="padding:6px 8px;">
        <div style="font-weight:700; font-size:0.78rem;">${p.caption}</div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:2px;">
          <span style="font-size:0.7rem; color:var(--muted);">📅 ${p.date}</span>
          <button type="button" onclick="deletePhotoJournalItem('${p.id}')" style="background:none; border:none; color:var(--danger); font-size:0.72rem; cursor:pointer;">ဖျက်</button>
        </div>
      </div>
    </div>
  `).join('');
}


// ===== v16.0 COMPLETE SUITE: Voice Log, Wake-Window, Milk Stash, Caregiver Card, Post-Vaccine Watcher, Diaper Size, Expanded Encyclopedia, Medical Vault, Clinic Directory, Contraction Timer & Family Sync =====
Object.assign(CARE_ENCYCLOPEDIA_DATA, {
  poop: {
    cls: 'alert-amber',
    html: '<strong>💩 ကလေး ဝမ်းအရောင် ခွဲခြမ်းစိတ်ဖြာ ဇယား (Poop Color Decoder):</strong><br>• <strong>မီးခိုးစိမ်း/အမည်းပျစ်ပျစ် (Meconium):</strong> မွေးပြီး ပထမ ၂–၃ ရက်အတွင်း ပုံမှန်ဖြစ်သည်။<br>• <strong>အဝါရောင် အစေ့လေးများပါဝမ်း:</strong> မိခင်နို့စို့ကလေးများ၏ အကောင်းဆုံး ပုံမှန်ဝမ်းဖြစ်သည်။<br>• <strong>အစိမ်းရောင်ဝမ်း:</strong> နို့ဦးရည် (Foremilk) အသောက်များခြင်း သို့မဟုတ် သံဓာတ်ဆေးကြောင့် ဖြစ်တတ်သည် (ပုံမှန်)။<br>• <strong>🚨 ဆရာဝန်ချက်ချင်းပြရန်:</strong> မြေဖြူရောင်/အဖြူရောင်ဖျော့ဖျော့ဝမ်း၊ အနီရောင်သွေးစပါဝမ်း သို့မဟုတ် ကတ္တရာစေးလို မည်းနက်ဝမ်း (မွေးပြီး ၄ ရက်နောက်ပိုင်း)။'
  },
  fontanelle: {
    cls: 'alert-green',
    html: '<strong>👶 မွေးကင်းစ ငယ်ထိပ် & ဦးခေါင်းပုံစံ ထိန်းသိမ်းနည်း:</strong><br>• <strong>ငယ်ထိပ်ပျော့ (Anterior Fontanelle):</strong> ပုံမှန်အားဖြင့် အသက် ၉ လမှ ၁၈ လအတွင်း တဖြည်းဖြည်း ပိတ်သွားပါသည်။<br>• <strong>ခေါင်းပြားမသွားစေရန်:</strong> ကလေးနိုးနေချိန်တွင် နေ့စဉ် မှောက်လျက် (Tummy Time) ကစားပေးခြင်းနှင့် အိပ်စက်ချိန်တွင် ဦးခေါင်းဘယ်/ညာ တစ်လှည့်စီ စောင်းပေးခြင်း ပြုလုပ်ပါ။<br>• <strong>🚨 သတိပြုရန်:</strong> ငယ်ထိပ် အလွန်ချိုင့်ဝင်နေလျှင် ရေဓာတ်ခန်းခြောက်ခြင်း လက္ခဏာဖြစ်ပြီး၊ ကလေးမငိုဘဲ ငယ်ထိပ်ဖောင်းကြွတင်းမာနေလျှင် ဆရာဝန်ချက်ချင်းပြပါ။'
  },
  recipes: {
    cls: 'alert-green',
    html: '<strong>🥣 အသက် ၆ လမှ ၂ နှစ် မြန်မာ့ဖြည့်စွက်စာ ချက်နည်းများ:</strong><br>• <strong>၆–၇ လ (အနှစ်ပျော့):</strong> ဆန်ပြုတ်ကျဲကျဲထဲသို့ ပြုတ်ပြီးကြိတ်ချေထားသော ရွှေဖရုံသီး (သို့) ကန်စွန်းဥနှင့် မိခင်နို့/ဆီစစ်စစ် ၂ စက် ရောကျွေးပါ (ဆား/အချိုမှုန့် လုံးဝမထည့်ပါနှင့်)။<br>• <strong>၈–၁၀ လ (အသား/ငါး စတင်ခြင်း):</strong> အရိုးနွှင်ပြီး ကြေညက်အောင်ချေထားသော ငါးမြစ်ချင်း/ငါးကြင်းအသားလွှာ၊ ကြက်ဥအနှစ်ကျက်ကျက် နှင့် ဟင်းနုနွယ်ရွက်နုပ်နုပ်စဉ်း ဆန်ပြုတ်။<br>• <strong>၁ နှစ်အထက် (မိသားစုထမင်းပျော့):</strong> ထမင်းပျော့ပျော့၊ ပဲနီလေးပြုတ်၊ ကြက်သားနုပ်နုပ်စဉ်းနှင့် အသီးအနှံ အတုံးသေးလေးများ ကိုယ်တိုင်ကိုင်စားစေပါ (Finger Foods)။'
  },
  choking: {
    cls: 'alert-red',
    html: '<strong>🚑 ကလေး နို့သီး/အစာနင် ရှေးဦးသူနာပြုစုနည်း (Infant Choking First Aid):</strong><br>• ကလေး အသံမထွက်နိုင်ဘဲ မျက်နှာပြာနှမ်းလာပါက ချက်ချင်းလုပ်ဆောင်ပါ—<br>• <strong>အဆင့် (၁) ကျောပုတ်ခြင်း (5 Back Blows):</strong> ကလေးကို မိမိလက်ဖျံပေါ်တွင် မှောက်လျက် (ဦးခေါင်းကို ကိုယ်ထည်ထက် အနည်းငယ်နှိမ့်၍) တင်ပြီး လက်ဖနောင့်ဖြင့် ပခုံးရိုးနှစ်ခုကြားကို ၅ ချက် ခပ်ဆတ်ဆတ် ပုတ်ပေးပါ။<br>• <strong>အဆင့် (၂) ရင်ဘတ်ဖိခြင်း (5 Chest Thrusts):</strong> မထွက်သေးပါက ပက်လက်လှန်ပြီး ရင်ညွန့်ရိုးအလယ်တည့်တည့်ကို လက်ညှိုးနှင့်လက်ခလယ် ၂ ချောင်းဖြင့် ၅ ချက် ဖိပေးပါ။ ပစ္စည်းထွက်လာသည်အထိ တစ်လှည့်စီ လုပ်ဆောင်ပါ။'
  },
  weather: {
    cls: 'alert-amber',
    html: '<strong>🌤️ ရာသီဥတုအလိုက် ကလေးအဝတ်အစား ဝတ်ဆင်ပေးနည်း:</strong><br>• <strong>နွေရာသီ (အပူချိန် 30°C အထက်):</strong> ချည်သားပါးပါး လက်တို ၁ ထပ်သာ ဝတ်ပေးပါ။ လည်ပင်းနှင့် ကျောကုန်းကို စမ်းကြည့်၍ ချွေးစေးထွက်နေပါက အဝတ်လျှော့ဝတ်ပေးပါ (မိတ်ဖုနှင့် အပူရှပ်ခြင်း ကာကွယ်ရန်)။<br>• <strong>မိုးရာသီ & ဆောင်းရာသီ:</strong> လူကြီးဝတ်ထားသည့် အလွှာအရေအတွက်ထက် <strong>၁ ထပ် ပိုဝတ်ပေးပါ (Adult + 1 Layer Rule)</strong>။ ခြေအိတ်ပါးပါး စွပ်ပေးထားပါ။'
  },
  skin: {
    cls: 'alert-green',
    html: '<strong>🧴 မွေးကင်းစ အရေပြား & ဒိုက်ပါလောင်ခြင်း ဂရုစိုက်နည်း:</strong><br>• <strong>ဒိုက်ပါလောင်ခြင်း (Diaper Rash):</strong> ဒိုက်ပါလဲတိုင်း ရေနွေးနွေးနှင့် ဂွမ်းစဖြင့် သန့်စင်ပြီး ခြောက်အောင်သုတ်ကာ Zinc Oxide ပါသော Barrier Cream လိမ်းပေးပါ။ တစ်နေ့ ၁၅ မိနစ်ခန့် ဒိုက်ပါချွတ်၍ လေသလပ်ခံပါ။<br>• <strong>နို့ပွေး/ဦးရေပြားအဖတ်လန်ခြင်း (Cradle Cap):</strong> ရေမချိုးမီ အုန်းဆီစစ်စစ် အနည်းငယ် လိမ်းထားပြီး ၁၅ မိနစ်အကြာတွင် ဘီးနုနုလေးဖြင့် ညင်သာစွာ ဖြီးချပေးပါ။'
  },
  ors: {
    cls: 'alert-amber',
    html: '<strong>💧 ဝမ်းလျှောချိန် ဓာတ်ဆားဖျော်နည်း & ရေဓာတ်ခန်းခြောက်ခြင်း လက္ခဏာ:</strong><br>• <strong>ORS ဖျော်စပ်နည်း အမှန်:</strong> ဓာတ်ဆားထုပ် အညွှန်းပါအတိုင်း ရေကျက်အေး (ဥပမာ 1 Liter သို့မဟုတ် 200ml) အတိအကျဖြင့်သာ ဖျော်ပါ။ ဖျော်ပြီး ၂၄ နာရီကျော်လျှင် သွန်ပစ်ပါ။<br>• <strong>🚨 ရေဓာတ်ခန်းခြောက်ခြင်း လက္ခဏာ:</strong> ငိုသော်လည်း မျက်ရည်မထွက်ခြင်း၊ နှုတ်ခမ်းနှင့် လျှာခြောက်သွေ့ခြင်း၊ ငယ်ထိပ်ချိုင့်ဝင်ခြင်း၊ ၆ နာရီအတွင်း ဆီးလုံးဝမသွားခြင်း ဖြစ်ပါက ဆေးရုံချက်ချင်းပြပါ။'
  },
  safety: {
    cls: 'alert-green',
    html: '<strong>🏠 အိမ်တွင်း ကလေးဘေးကင်းလုံခြုံရေး စစ်ဆေးချက် (Baby-Proofing):</strong><br>• ကလေးအိပ်ရာထဲတွင် ခေါင်းအုံးအပျော့ကြီးများ၊ စောင်ထူကြီးများနှင့် အရုပ်များ မထားပါနှင့် (အသက်ရှူကျပ်ခြင်း ကာကွယ်ရန်)။<br>• လေးဖက်ထောက်သွားချိန်မှစ၍ လျှပ်စစ်ပလပ်ပေါက်များကို အဖုံးပိတ်ထားပါ၊ ရေပုံးများထဲ ရေအပြည့်မထည့်ထားပါနှင့်၊ ဆေးဝါးနှင့် ခြင်ဆေးဘူးများကို ကလေးလက်လှမ်းမမီရာ အမြင့်တွင် သိမ်းပါ။'
  },
  latch: {
    cls: 'alert-green',
    html: '<strong>🤱 မိခင်နို့စို့ပုံ မှန်ကန်ရေး & နို့ထွက်ကောင်းစေရန် (Latch & Supply):</strong><br>• <strong>မှန်ကန်သော နို့စို့ပုံ (Good Latch):</strong> ကလေးပါးစပ် ကျယ်ကျယ်ဟပြီး နို့သီးခေါင်းသာမက နို့သီးခေါင်းပတ်လည် အမည်းဝိုင်း (Areola) အောက်ပိုင်းကိုပါ ငုံမိရပါမည်။ မေမေ့နို့သီးခေါင်း နာကျင်ခြင်း မရှိရပါ။<br>• <strong>နို့ထွက်ကောင်းစေရန်:</strong> နို့များများညှစ်/တိုက်ပေးခြင်း (Supply & Demand)၊ ရေတစ်နေ့ ၈–၁၀ ခွက်သောက်ခြင်း၊ ဟင်းချိုရည်ပူပူ၊ ပဲဟင်းရည်နှင့် စိတ်ဖိစီးမှု လျှော့ချခြင်းတို့ ပြုလုပ်ပါ။'
  }
});

// 1. Smart Wake-Window & Next Feeding Predictor
function updateWakeWindowPredictor() {
  const box = document.getElementById('wakeWindowPredictorBox');
  const child = getActiveChild();
  if (!box || !child) return;
  const ageM = getChildAgeMonths(child.dob);
  let wakeMins = 60;
  if (ageM < 1) wakeMins = 45;
  else if (ageM < 3) wakeMins = 75;
  else if (ageM < 6) wakeMins = 110;
  else if (ageM < 9) wakeMins = 150;
  else if (ageM < 12) wakeMins = 195;
  else wakeMins = 270;

  const logs = child.dailyLogs || [];
  const lastSleep = logs.find(l => l.type === 'အိပ်ချိန်');
  const lastFeed = logs.find(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဗူးတိုက်');

  let parts = [`⏰ <strong>အသက်အလိုက် နိုးနေနိုင်ချိန် (Wake Window):</strong> ~${Math.round(wakeMins/60*10)/10} နာရီ`];
  if (lastFeed && lastFeed.time) {
    const fDate = new Date(lastFeed.time.replace(' ', 'T'));
    if (!isNaN(fDate)) {
      const nextF = new Date(fDate.getTime() + (ageM < 3 ? 2.5 : 3.5) * 3600000);
      parts.push(`🍼 နောက်တစ်ကြိမ် နို့တိုက်ရန်ခန့်မှန်းချိန်: <strong>${String(nextF.getHours()).padStart(2,'0')}:${String(nextF.getMinutes()).padStart(2,'0')}</strong>`);
    }
  }
  if (lastSleep && lastSleep.time) {
    const sDate = new Date(lastSleep.time.replace(' ', 'T'));
    if (!isNaN(sDate)) {
      const nextNap = new Date(sDate.getTime() + wakeMins * 60000);
      parts.push(`😴 ပြန်အိပ်ချင်မည့်အချိန်: <strong>${String(nextNap.getHours()).padStart(2,'0')}:${String(nextNap.getMinutes()).padStart(2,'0')}</strong>`);
    }
  }
  box.innerHTML = parts.join(' &nbsp;|&nbsp; ');
}

// (Unified into primary startVoiceQuickLog handler)


// 3. Breastmilk Pumping & Freezer Stash Expiry Tracker
function addMilkStashItem() {
  const amt = document.getElementById('bmStashAmount')?.value.trim();
  const storage = document.getElementById('bmStashStorage')?.value || 'fridge';
  const timeVal = document.getElementById('bmStashTime')?.value || getNowDateTimeStr();
  if (!amt) { showToast('⚠️ ပမာဏ ရိုက်ထည့်ပါ'); return; }

  const startDt = new Date(timeVal.replace(' ', 'T'));
  const hoursMap = { room: 4, fridge: 96, freezer: 4320 };
  const labelMap = { room: 'အခန်းအပူချိန် (၄ နာရီ)', fridge: 'ရေခဲသေတ္တာအောက်ထပ် (၄ ရက်)', freezer: 'ခဲခန်း (၆ လ)' };
  const expDt = new Date((isNaN(startDt) ? Date.now() : startDt.getTime()) + (hoursMap[storage] || 96) * 3600000);
  const expStr = `${expDt.getFullYear()}-${String(expDt.getMonth()+1).padStart(2,'0')}-${String(expDt.getDate()).padStart(2,'0')} ${String(expDt.getHours()).padStart(2,'0')}:${String(expDt.getMinutes()).padStart(2,'0')}`;

  store.milkStash = store.milkStash || [];
  store.milkStash.unshift({ id: 'ms_' + Date.now(), amt, storageLabel: labelMap[storage], expStr, expMs: expDt.getTime() });
  saveStore();
  if (document.getElementById('bmStashAmount')) document.getElementById('bmStashAmount').value = '';
  renderMilkStashList();
  showToast('🧊 နို့ရည်သိမ်းဆည်းမှု မှတ်တမ်းတင်ပြီးပါပြီ');
}

function deleteMilkStashItem(id) {
  store.milkStash = (store.milkStash || []).filter(m => m.id !== id);
  saveStore();
  renderMilkStashList();
}

function renderMilkStashList() {
  const box = document.getElementById('milkStashList');
  const timeIn = document.getElementById('bmStashTime');
  if (timeIn && !timeIn.value) timeIn.value = getNowDateTimeStr();
  if (!box) return;
  const now = Date.now();
  box.innerHTML = (store.milkStash || []).map(m => {
    const expired = m.expMs && m.expMs < now;
    return `<div style="display:flex; justify-content:space-between; align-items:center; padding:6px 8px; margin-bottom:5px; border-radius:8px; background:${expired ? '#fee2e2' : 'var(--bg)'}; border:1px solid var(--border); font-size:0.78rem;">
      <div>
        <strong>🍼 ${m.amt}</strong> • ${m.storageLabel}<br>
        <span style="color:${expired ? 'var(--danger)' : 'var(--success)'}; font-weight:600;">${expired ? '⚠️ သက်တမ်းကုန်ဆုံးပြီ' : '⏳ သက်တမ်းကုန်မည့်အချိန်'}: ${m.expStr}</span>
      </div>
      <button type="button" onclick="deleteMilkStashItem('${m.id}')" style="background:none; border:none; color:var(--danger); cursor:pointer;">✕</button>
    </div>`;
  }).join('');
}


// 5. Post-Vaccine Symptom & Fever Watcher
function addPostVaccineLog() {
  const child = getActiveChild();
  if (!child) return;
  const vacName = document.getElementById('pvVacName')?.value.trim() || 'ကာကွယ်ဆေး';
  const tempF = parseFloat(document.getElementById('pvTempF')?.value || '0');
  const symptom = document.getElementById('pvSymptom')?.value || '';
  child.postVaccineLogs = child.postVaccineLogs || [];
  child.postVaccineLogs.unshift({ id: 'pv_' + Date.now(), vacName, tempF, symptom, time: getNowDateTimeStr() });
  saveStore();
  renderPostVaccineLogs();
  if (tempF >= 101 || symptom.includes('101°F')) {
    showToast('🚨 အဖျား 101°F အထက်ရှိပါက ဆရာဝန်နှင့် ချက်ချင်းတိုင်ပင်ပါ!');
  } else {
    showToast('🌡️ ဆေးထိုးပြီး လက္ခဏာ မှတ်တမ်းတင်ပြီးပါပြီ');
  }
}

function renderPostVaccineLogs() {
  const box = document.getElementById('postVaccineLogList');
  const child = getActiveChild();
  if (!box || !child) return;
  box.innerHTML = (child.postVaccineLogs || []).slice(0, 8).map(l => `
    <div style="padding:6px 8px; margin-bottom:4px; border-radius:8px; background:var(--bg); border:1px solid var(--border); font-size:0.78rem;">
      <strong>💉 ${l.vacName}</strong> (${l.time}) — ${l.tempF ? `<strong>${l.tempF}°F</strong> • ` : ''}${l.symptom}
    </div>
  `).join('');
}

// 6. Smart Diaper & Clothes Size Predictor
function renderDiaperSizePredictor() {
  const box = document.getElementById('diaperSizePredictorBox');
  if (!box) return;
  const child = getActiveChild();
  if (!child) {
    box.innerHTML = '👶 အပေါ်ညာဘက်ထောင့်ရှိ <strong>+ ကလေး</strong> ခလုတ်မှ ကလေးအချက်အလက်နှင့် ကိုယ်အလေးချိန် (kg) ထည့်သွင်းလိုက်ပါက ဒိုက်ပါဆိုဒ် (NB/S/M/L/XL)၊ တစ်နေ့ကုန်ကျနိုင်ခြေနှင့် အဝတ်အစားဆိုဒ်ကို အလိုအလျောက် တွက်ချက်ပြသပေးပါမည်။';
    return;
  }
  const recs = child.growthRecords || [];
  const latestW = recs.length ? parseFloat(recs[recs.length - 1].weightKg) : 0;
  if (!latestW) {
    box.innerHTML = '📏 အပေါ်တွင် ကိုယ်အလေးချိန် (kg) တစ်ကြိမ် ထည့်သွင်းလိုက်ပါက ဒိုက်ပါဆိုဒ် (NB/S/M/L/XL) နှင့် တစ်နေ့ကုန်ကျနိုင်ခြေကို အလိုအလျောက် တွက်ချက်ပေးပါမည်။';
    return;
  }
  let size = 'NB (Newborn)', perDay = '8–10 ခု', clothes = '0–3 Months (56–62 cm)';
  if (latestW >= 12) { size = 'XL (12–17 kg)'; perDay = '4–5 ခု'; clothes = '18–24 Months (86–92 cm)'; }
  else if (latestW >= 9) { size = 'L (9–14 kg)'; perDay = '5–6 ခု'; clothes = '12–18 Months (80–86 cm)'; }
  else if (latestW >= 6) { size = 'M (6–11 kg)'; perDay = '6–7 ခု'; clothes = '6–12 Months (68–80 cm)'; }
  else if (latestW >= 4) { size = 'S (4–8 kg)'; perDay = '7–8 ခု'; clothes = '3–6 Months (62–68 cm)'; }

  box.innerHTML = `<div class="alert-green">
    • လက်ရှိ ကိုယ်အလေးချိန်: <strong>${latestW} kg</strong><br>
    • သင့်တော်သော ဒိုက်ပါဆိုဒ်: <strong>${size}</strong> (တစ်နေ့ ပျမ်းမျှ <strong>${perDay}</strong> ကုန်နိုင်သည်)<br>
    • ခန့်မှန်း အဝတ်အစားဆိုဒ်: <strong>${clothes}</strong>
  </div>`;
}

// 7. Medical Vault (Prescription & Ultrasound Photo Storage)
function handleMedicalVaultUpload(ev) {
  const file = ev.target.files?.[0];
  if (!file) return;
  const title = document.getElementById('mvTitle')?.value.trim() || 'ဆေးစာရွက်မှတ်တမ်း';
  const dateStr = document.getElementById('mvDate')?.value || getLocalDateStr();
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const scale = Math.min(1, 560 / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      store.medicalVault = store.medicalVault || [];
      store.medicalVault.unshift({ id: 'mv_' + Date.now(), title, date: dateStr, img: canvas.toDataURL('image/jpeg', 0.75) });
      store.medicalVault = store.medicalVault.slice(0, 20);
      saveStore();
      if (document.getElementById('mvTitle')) document.getElementById('mvTitle').value = '';
      renderMedicalVault();
      showToast('🗂️ ဆေးစာရွက်ဓာတ်ပုံ သိမ်းဆည်းပြီးပါပြီ');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  ev.target.value = '';
}

function deleteMedicalVaultItem(id) {
  store.medicalVault = (store.medicalVault || []).filter(m => m.id !== id);
  saveStore();
  renderMedicalVault();
}

function renderMedicalVault() {
  const box = document.getElementById('medicalVaultList');
  const dIn = document.getElementById('mvDate');
  if (dIn && !dIn.value) dIn.value = getLocalDateStr();
  if (!box) return;
  box.innerHTML = (store.medicalVault || []).map(m => `
    <div style="background:var(--bg); border:1px solid var(--border); border-radius:8px; overflow:hidden;">
      <img src="${m.img}" alt="${m.title}" style="width:100%; height:110px; object-fit:cover; display:block;" />
      <div style="padding:5px 7px;">
        <div style="font-weight:700; font-size:0.75rem;">${m.title}</div>
        <div style="display:flex; justify-content:space-between; font-size:0.68rem; color:var(--muted);">
          <span>${m.date}</span>
          <button type="button" onclick="deleteMedicalVaultItem('${m.id}')" style="background:none; border:none; color:var(--danger); cursor:pointer;">ဖျက်</button>
        </div>
      </div>
    </div>
  `).join('');
}

// 8. Pediatrician & OG Clinic Directory
function addDoctorDirectoryEntry() {
  const name = document.getElementById('docDirName')?.value.trim();
  const phone = document.getElementById('docDirPhone')?.value.trim();
  const note = document.getElementById('docDirNote')?.value.trim();
  if (!name) { showToast('⚠️ ဆရာဝန်/ဆေးခန်းအမည် ထည့်ပါ'); return; }
  store.doctorDirectory = store.doctorDirectory || [];
  store.doctorDirectory.unshift({ id: 'doc_' + Date.now(), name, phone, note });
  saveStore();
  if (document.getElementById('docDirName')) document.getElementById('docDirName').value = '';
  if (document.getElementById('docDirPhone')) document.getElementById('docDirPhone').value = '';
  if (document.getElementById('docDirNote')) document.getElementById('docDirNote').value = '';
  renderDoctorDirectory();
  showToast('🩺 ဆေးခန်းလိပ်စာ သိမ်းဆည်းပြီးပါပြီ');
}

function deleteDoctorDirectoryEntry(id) {
  store.doctorDirectory = (store.doctorDirectory || []).filter(d => d.id !== id);
  saveStore();
  renderDoctorDirectory();
}

function renderDoctorDirectory() {
  const box = document.getElementById('doctorDirectoryList');
  if (!box) return;
  box.innerHTML = (store.doctorDirectory || []).map(d => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 8px; margin-bottom:5px; border-radius:8px; background:var(--bg); border:1px solid var(--border); font-size:0.78rem;">
      <div>
        <strong>🩺 ${d.name}</strong> ${d.note ? `<span style="color:var(--muted);">(${d.note})</span>` : ''}<br>
        ${d.phone ? `<a href="tel:${d.phone}" style="color:var(--primary); font-weight:700; text-decoration:none;">📞 ${d.phone}</a>` : ''}
      </div>
      <button type="button" onclick="deleteDoctorDirectoryEntry('${d.id}')" style="background:none; border:none; color:var(--danger); cursor:pointer;">✕</button>
    </div>
  `).join('');
}


function renderContractionLogs() {
  const box = document.getElementById('contractionLogList');
  const banner = document.getElementById('contractionAlertBanner');
  if (!box) return;
  const list = store.contractions || [];
  if (banner) {
    const recent = list.slice(0, 3);
    const is511 = recent.length >= 3 && recent.every(c => c.durSec >= 55 && c.intervalMin !== null && c.intervalMin <= 6);
    banner.innerHTML = is511
      ? '<div class="alert-red">🚨 <strong>5-1-1 Rule သတိပေးချက်:</strong> ၅ မိနစ်ခြားတစ်ခါ ~၁ မိနစ်ခန့် ဆက်တိုက်ဗိုက်နာနေပါပြီ — ဆေးရုံသွားရန် အချိန်တန်ပါပြီ!</div>'
      : '<div class="alert-green">💡 <strong>5-1-1 Rule:</strong> ၅ မိနစ်ခြားတစ်ခါ၊ တစ်ခါနာလျှင် ၁ မိနစ်ကြာပြီး ၁ နာရီဆက်တိုက်နာပါက ဆေးရုံသွားပါ။</div>';
  }
  box.innerHTML = list.map(c => `
    <div style="display:flex; justify-content:space-between; padding:5px 8px; border-bottom:1px solid var(--border); font-size:0.78rem;">
      <span>🕒 ${c.timeStr}</span>
      <span>ကြာချိန်: <strong>${c.durSec} စက္ကန့်</strong></span>
      <span>ခြားချိန်: <strong>${c.intervalMin !== null ? c.intervalMin + ' မိနစ်' : 'ပထမအကြိမ်'}</strong></span>
    </div>
  `).join('');
}

function initV16Suite() {
  updateWakeWindowPredictor();
  renderMilkStashList();
  renderPostVaccineLogs();
  renderDiaperSizePredictor();
  renderMedicalVault();
  renderDoctorDirectory();
  renderContractionLogs();
}


// ===== v17.0 ULTIMATE LIFETIME EDITION: User-Choice Welcome Onboarding, Twins Switcher, Night-Shift Duty, Shopping List, Vaccine Countdown, Health Passport PDF, Sibling Compare, Interactive Teething, Potty Stars, Early Screening, Time Capsule, Safety Lookup, Tantrum Tracker, Kegel Timer, Official ID Vault & Go-Bag =====

function renderNoChildWelcomeState() {
  const select = document.getElementById('childSelect');
  if (select) {
    select.innerHTML = '<option value="">-- ကိုယ်ဝန်ဆောင် / ကလေး ရွေးချယ်ရန် --</option>';
  }
  const card = document.getElementById('profileSummaryCard');
  if (!card) return;
  card.innerHTML = `
    <div style="text-align:center; padding:8px 4px;">
      <div style="font-size:2.2rem; margin-bottom:4px;">🤱👶</div>
      <h3 style="color:var(--primary); margin-bottom:4px; font-size:1.05rem;">ရင်သွေးမှတ်တမ်း မှ ကြိုဆိုပါသည်</h3>
      <p style="font-size:0.8rem; color:var(--muted); margin-bottom:12px;">
        မိမိအသုံးပြုလိုသည့် ပုံစံကို စိတ်ကြိုက်ရွေးချယ်နိုင်ပါသည် (နောက်မှလည်း အချိန်မရွေး ပြောင်းလဲထည့်သွင်းနိုင်ပါသည်)။
      </p>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:8px;">
        <button type="button" class="btn" style="padding:10px 8px; font-size:0.82rem; background:var(--primary);" onclick="openChildModal(false)">
          👶 ကလေးအချက်အလက် ထည့်မည်
        </button>
        <button type="button" class="btn" style="padding:10px 8px; font-size:0.82rem; background:#ec4899;" onclick="startPregnancyOnlyMode()">
          🤰 ကိုယ်ဝန်ဆောင် မုဒ်ဖြင့် စမည်
        </button>
      </div>
      <button type="button" class="btn btn-outline" style="width:100%; padding:8px; font-size:0.8rem;" onclick="startGuestDemoMode()">
        👀 အချက်အလက် မထည့်သေးဘဲ လမ်းညွှန်များ အရင်ကြည့်မည်
      </button>
    </div>
  `;
}

function startPregnancyOnlyMode() {
  const pregBtn = document.querySelector('.nav-item[onclick*="pregnancy"]');
  if (pregBtn) switchTab('pregnancy', pregBtn);
  showToast('🤰 ကိုယ်ဝန်ဆောင် စောင့်ရှောက်မှု မုဒ်သို့ ပြောင်းလဲပြီးပါပြီ');
}

function startGuestDemoMode() {
  showToast('📚 လမ်းညွှန်များနှင့် မှတ်တမ်းစနစ်များကို လွတ်လပ်စွာ ကြည့်ရှုနိုင်ပါပြီ (လိုအပ်မှ + ကလေး နှိပ်၍ ထည့်ပါ)');
}

Object.assign(CARE_ENCYCLOPEDIA_DATA, {
  tantrum: {
    cls: 'alert-amber',
    html: '<strong>😤 ဂျီကျငိုယိုခြင်း (Tantrums) ကို ငြိမ်းချမ်းစွာ ကိုင်တွယ်နည်း:</strong><br>• အသက် ၁ နှစ်ခွဲ–၃ နှစ်အတွင်း ကလေးများသည် စကားဖြင့် အပြည့်အဝ မပြောနိုင်သေး၍ ငိုယိုဆန္ဒပြတတ်ပါသည်။<br>• <strong>ပြုစုနည်း:</strong> (၁) မိဘက အရင် စိတ်တည်ငြိမ်အောင်ထားပါ၊ (၂) <em>"သားလေး ကစားချင်သေးလို့ စိတ်ဆိုးနေတာ မေမေသိတယ်"</em> ဟု စိတ်ခံစားမှုကို အသိအမှတ်ပြုပေးပါ၊ (၃) အန္တရာယ်ရှိသော အရာမှလွဲ၍ အာရုံလွှဲပေးပါ (ရိုက်နှက်ခြင်း မပြုပါနှင့်)။'
  },
  dental: {
    cls: 'alert-green',
    html: '<strong>🪥 ကလေး သွားတိုက်လေ့ကျင့်ခြင်း & သွားပိုးစားခြင်း ကာကွယ်နည်း:</strong><br>• ပထမဆုံး သွားစပေါက်သည်နှင့် နူးညံ့သော သွားပွတ်တံဖြင့် တစ်နေ့ ၂ ကြိမ် တိုက်ပေးပါ။<br>• <strong>သွားတိုက်ဆေး ပမာဏ:</strong> အသက် ၃ နှစ်အောက်တွင် <strong>ဆန်စေ့တစ်စေ့ခန့် (Smear)</strong> သာသုံးပြီး၊ ၃ နှစ်အထက်တွင် <strong>ပဲစေ့တစ်စေ့ခန့် (Pea-sized)</strong> သုံးပါ။<br>• <strong>ရှောင်ရန်:</strong> ညဘက် နို့ဗူးစို့ရင်း အိပ်ပျော်ခြင်း (Bottle Tooth Decay) ကို ရှောင်ကြဉ်ပြီး နို့သောက်ပြီးတိုင်း ရေအနည်းငယ် တိုက်ပေးပါ။'
  },
  burns: {
    cls: 'alert-red',
    html: '<strong>🩹 မတော်တဆ ထိခိုက်ဒဏ်ရာ & အပူလောင် ရှေးဦးသူနာပြု:</strong><br>• <strong>အပူလောင်ခြင်း:</strong> အပူလောင်သည့်နေရာကို <strong>ရေအေး (ပုံမှန်ရေဘုံဘိုင်ရေ) ဖြင့် မိနစ် ၁၅–၂၀ ကြာ</strong> လောင်းချပါ။ <strong>သွားတိုက်ဆေး၊ ငံပြာရည်၊ ဆီ၊ ရေခဲတုံး လုံးဝမလိမ်းပါနှင့်။</strong><br>• <strong>ဦးခေါင်းထိခိုက်မိခြင်း:</strong> ချော်လဲပြီးနောက် အန်ခြင်း၊ မှိန်းလွန်းခြင်း၊ မျက်စိသူငယ်အိမ် မညီခြင်း ရှိပါက ဆေးရုံချက်ချင်းပြပါ။'
  },
  avoid1y: {
    cls: 'alert-red',
    html: '<strong>🍯 အသက် ၁ နှစ်အောက် ကလေးငယ်များ လုံးဝမကျွေးရမည့် အစားအစာများ:</strong><br>• <strong>ပျားရည် (Honey):</strong> <em>Infant Botulism</em> ခေါ် ပြင်းထန်အဆိပ်သင့်ရောဂါ ဖြစ်စေနိုင်၍ ၁ နှစ်အောက် လုံးဝမတိုက်ရပါ။<br>• <strong>နွားနို့စစ်စစ် (Cow Milk):</strong> ကလေးကျောက်ကပ်နှင့် အစာအိမ်အတွက် ဝန်ပိစေ၍ ၁ နှစ်ပြည့်မှသာ တိုက်ပါ။<br>• <strong>ဆား၊ သကြား နှင့် အစေ့အဆန် အလုံးလိုက်:</strong> မြေပဲစေ့၊ စပျစ်သီးအလုံးလိုက်၊ သကြားလုံးများသည် လေပြွန်ထဲ နင်စေနိုင်ပါသည်။'
  },
  fp: {
    cls: 'alert-green',
    html: '<strong>🌸 မီးဖွားပြီးစ မိခင် သားဆက်ခြားနည်းလမ်းများ (Postpartum Family Planning):</strong><br>• <strong>WHO အကြံပြုချက်:</strong> မိခင်နှင့် ရင်သွေး ကျန်းမာရေးအတွက် နောက်ထပ်ကိုယ်ဝန်ကို အနည်းဆုံး <strong>၁၈ လမှ ၂၄ လ</strong> ခြားသင့်ပါသည်။<br>• <strong>နို့တိုက်မိခင်နှင့် သင့်တော်သော နည်းလမ်းများ:</strong> လက်မောင်းအရေပြားအောက်ထည့် သားဆက်ခြားပစ္စည်း (Implant)၊ သားအိမ်တွင်းထည့်ပစ္စည်း (IUD)၊ ၃ လခံထိုးဆေး (DMPA - မွေးပြီး ၆ ပတ်နောက်ပိုင်း) နှင့် Progestin သီးသန့် သောက်ဆေးများ (အီစထရိုဂျင်ပါသော ဆေးများသည် နို့ထွက်နည်းစေနိုင်၍ ရှောင်ပါ)။'
  },
  aircon: {
    cls: 'alert-amber',
    html: '<strong>❄️ ကလေးအခန်း Aircon & ပန်ကာ ဘေးကင်းစွာ အသုံးပြုနည်း:</strong><br>• အခန်းအပူချိန်ကို <strong>25°C – 26°C</strong> ဝန်းကျင်တွင် ထားပါ (အလွန်အေးလွန်းခြင်း မဖြစ်ပါစေနှင့်)။<br>• Aircon လေတိုက်ရိုက် ကလေးမျက်နှာနှင့် ကိုယ်ပေါ် မကျအောင် လေလမ်းကြောင်း (Swing) ကို အပေါ်သို့ ချိန်ထားပါ။ ၂ ပတ်တစ်ကြိမ် Aircon Filter ဆေးကြောပါ။'
  },
  medsafe: {
    cls: 'alert-red',
    html: '<strong>💊 ကလေးဆေးတိုက်နည်း အမှန် & ရှောင်ရန်အမှားများ:</strong><br>• မီးဖိုချောင်သုံး လက်ဖက်ရည်ဇွန်းအစား ဆေးဘူးပါ စကေးတိုင်း Dropper / Syringe ဖြင့်သာ တိုက်ပါ။<br>• ငိုနေချိန် လည်ချောင်းထဲ တည့်တည့်မညှစ်ဘဲ ပါးစောင်အတွင်းဘက်မှ ဖြည်းညှင်းစွာ တိုက်ပါ။<br>• အသက် ၁၆ နှစ်အောက် ကလေးများကို <strong>Aspirin</strong> လုံးဝမတိုက်ရပါ (Reye Syndrome အန္တရာယ်ရှိသည်)။'
  },
  weaning: {
    cls: 'alert-green',
    html: '<strong>🍼 မိခင်နို့ဖြတ်ခြင်း (Gentle Weaning) အဆင့်ဆင့်:</strong><br>• ရုတ်တရက် နို့ဖြတ်ခြင်းအစား ၂–၃ ပတ်အတွင်း တစ်နေ့လျှင် နို့တိုက်သည့် အကြိမ်ရေ ၁ ကြိမ်စီ လျှော့ချ၍ ဖြည်းဖြည်းချင်း ဖြတ်ပါ။<br>• မေမေ့ရင်သား တင်းမာနာကျင်ပါက ရေနွေးအိတ်ကပ်ပြီး နို့အနည်းငယ် ညှစ်ထုတ်ပေးပါ (နို့ခဲရောင်ရမ်းခြင်း Mastitis မဖြစ်စေရန်)။'
  }
});


function addBabyShoppingItem() {
  const name = document.getElementById('shopItemName')?.value.trim();
  const qty = document.getElementById('shopItemQty')?.value.trim() || '၁ ခု';
  const cost = parseInt(document.getElementById('shopItemCost')?.value || '0', 10) || 0;
  if (!name) { showToast('⚠️ ပစ္စည်းအမည် ထည့်ပါ'); return; }
  store.shoppingList = store.shoppingList || [];
  store.shoppingList.unshift({ id: 'sh_' + Date.now(), name, qty, cost, bought: false });
  saveStore();
  if (document.getElementById('shopItemName')) document.getElementById('shopItemName').value = '';
  if (document.getElementById('shopItemQty')) document.getElementById('shopItemQty').value = '';
  if (document.getElementById('shopItemCost')) document.getElementById('shopItemCost').value = '';
  renderBabyShoppingList();
}

function toggleShoppingBought(id) {
  const item = (store.shoppingList || []).find(i => i.id === id);
  if (item) { item.bought = !item.bought; saveStore(); renderBabyShoppingList(); }
}

function deleteShoppingItem(id) {
  store.shoppingList = (store.shoppingList || []).filter(i => i.id !== id);
  saveStore();
  renderBabyShoppingList();
}

function renderBabyShoppingList() {
  const box = document.getElementById('babyShoppingList');
  const totEl = document.getElementById('babyShoppingTotal');
  if (!box) return;
  const list = store.shoppingList || [];
  let total = 0;
  box.innerHTML = list.map(i => {
    total += i.cost || 0;
    return `<div style="display:flex; justify-content:space-between; align-items:center; padding:5px 8px; margin-bottom:4px; border-radius:8px; background:var(--bg); border:1px solid var(--border); font-size:0.78rem;">
      <label style="display:flex; align-items:center; gap:6px; text-decoration:${i.bought ? 'line-through' : 'none'}; opacity:${i.bought ? '0.6' : '1'}; cursor:pointer;">
        <input type="checkbox" ${i.bought ? 'checked' : ''} onchange="toggleShoppingBought('${i.id}')" />
        <span><strong>${i.name}</strong> (${i.qty}) ${i.cost ? `- ${i.cost.toLocaleString()} Ks` : ''}</span>
      </label>
      <button type="button" onclick="deleteShoppingItem('${i.id}')" style="background:none; border:none; color:var(--danger); cursor:pointer;">✕</button>
    </div>`;
  }).join('');
  if (totEl) totEl.textContent = list.length ? `💰 စုစုပေါင်း ခန့်မှန်းကုန်ကျစရိတ်: ${total.toLocaleString()} ကျပ်` : '';
}

async function shareShoppingList() {
  const list = (store.shoppingList || []).filter(i => !i.bought);
  if (!list.length) { showToast('🛒 ဝယ်ယူရန်စာရင်း မရှိသေးပါ'); return; }
  const txt = '🛒 ကလေးအသုံးအဆောင် ဝယ်ယူရန်စာရင်း:\n' + list.map((i, idx) => `${idx+1}. ${i.name} (${i.qty})${i.cost ? ' - ' + i.cost.toLocaleString() + ' Ks' : ''}`).join('\n');
  if (navigator.share) {
    try { await navigator.share({ title: 'Baby Shopping List', text: txt }); return; } catch(e) {}
  }
  navigator.clipboard?.writeText(txt);
  showToast('📋 ဝယ်ရန်စာရင်း Copy ကူးပြီးပါပြီ');
}

function renderVaccineCountdown() {
  const box = document.getElementById('vaccineCountdownBox');
  if (!box) return;
  const child = getActiveChild();
  if (!child) {
    box.innerHTML = '💉 <strong>+ ကလေး</strong> ခလုတ်မှ မွေးသက္ကရာဇ် ထည့်သွင်းလိုက်သည်နှင့် မြန်မာနိုင်ငံ EPI ကာကွယ်ဆေးထိုးရမည့် ရက်စွဲနှင့် ကျန်ရှိရက်များကို အလိုအလျောက် တွက်ချက်ပြသပေးပါမည်။';
    return;
  }
  const nextVac = MYANMAR_VACCINES.find(v => !child.vaccinesDone?.[v.id]);
  if (!nextVac) {
    box.innerHTML = '🎉 ကလေးအသက်အလိုက် ထိုးရမည့် ကာကွယ်ဆေးအားလုံး ထိုးပြီးပါပြီ!';
    return;
  }
  const dueStr = addMonthsToDate(child.dob, nextVac.ageMonths);
  const diffDays = Math.ceil((new Date(dueStr) - new Date()) / 86400000);
  const dayText = diffDays > 0 ? `နောက်ထပ် <strong>${diffDays} ရက်</strong> အကြာ` : diffDays === 0 ? '<strong>ယနေ့</strong>' : `<strong>${Math.abs(diffDays)} ရက် ကျော်လွန်နေပါသည်</strong>`;
  box.innerHTML = `⏳ <strong>နောက်ထိုးရမည့် ကာကွယ်ဆေး:</strong> ${nextVac.ageLabel} — ${nextVac.name}<br>📅 ရက်စွဲ: <strong>${dueStr}</strong> (${dayText}) • <em>ကြိုတင်ပြင်ဆင်ရန်: ကာကွယ်ဆေးမှတ်တမ်းစာအုပ်နှင့် ချောင်ချိသောအဝတ်အစား ယူသွားပါ။</em>`;
}


const PRIMARY_TEETH_20 = [
  'အပေါ် ညာ အံဆုံး၂', 'အပေါ် ညာ အံဆုံး၁', 'အပေါ် ညာ အစွယ်', 'အပေါ် ညာ ရှေ့ဘေး', 'အပေါ် ညာ ရှေ့သွား',
  'အပေါ် ဘယ် ရှေ့သွား', 'အပေါ် ဘယ် ရှေ့ဘေး', 'အပေါ် ဘယ် အစွယ်', 'အပေါ် ဘယ် အံဆုံး၁', 'အပေါ် ဘယ် အံဆုံး၂',
  'အောက် ညာ အံဆုံး၂', 'အောက် ညာ အံဆုံး၁', 'အောက် ညာ အစွယ်', 'အောက် ညာ ရှေ့ဘေး', 'အောက် ညာ ရှေ့သွား',
  'အောက် ဘယ် ရှေ့သွား', 'အောက် ဘယ် ရှေ့ဘေး', 'အောက် ဘယ် အစွယ်', 'အောက် ဘယ် အံဆုံး၁', 'အောက် ဘယ် အံဆုံး၂'
];

function togglePrimaryTooth(idx) {
  const child = getActiveChild();
  if (!child) return;
  child.primaryTeethMap = child.primaryTeethMap || {};
  if (child.primaryTeethMap[idx]) {
    delete child.primaryTeethMap[idx];
  } else {
    child.primaryTeethMap[idx] = getLocalDateStr();
  }
  saveStore();
  renderInteractiveTeethingChart();
}

function renderInteractiveTeethingChart() {
  const grid = document.getElementById('interactiveTeethingGrid');
  if (!grid) return;
  const child = getActiveChild();
  if (!child) {
    grid.innerHTML = '<div style="grid-column:1/-1; font-size:0.8rem; color:var(--muted); padding:6px 0;">👶 <strong>+ ကလေး</strong> ထည့်သွင်းပြီးပါက ငယ်သွား အချောင်း ၂၀ စလုံး၏ သွားပေါက်ရက်စွဲများကို နှိပ်၍ မှတ်သားနိုင်ပါမည်။</div>';
    return;
  }
  const map = child.primaryTeethMap || {};
  grid.innerHTML = PRIMARY_TEETH_20.map((label, i) => {
    const dt = map[i];
    return `<button type="button" onclick="togglePrimaryTooth(${i})" style="padding:6px 4px; border-radius:8px; border:1px solid ${dt ? 'var(--primary)' : 'var(--border)'}; background:${dt ? 'var(--primary-light)' : 'var(--bg)'}; font-size:0.66rem; line-height:1.25; cursor:pointer; color:var(--text);">
      <div style="font-size:0.95rem;">${dt ? '🦷' : '▫️'}</div>
      <div style="font-weight:700;">${label}</div>
      ${dt ? `<div style="color:var(--primary); font-size:0.6rem;">${dt.slice(5)}</div>` : ''}
    </button>`;
  }).join('');
}

function logPottyEvent(status) {
  const child = getActiveChild();
  if (!child) return;
  child.pottyLogs = child.pottyLogs || [];
  child.pottyLogs.unshift({ id: 'pt_' + Date.now(), status, time: getNowDateTimeStr() });
  saveStore();
  
  showToast(status === 'success' ? '⭐ အိမ်သာတက် အောင်မြင်! ကြယ် ၁ ပွင့် ရရှိပါပြီ' : '💧 မှတ်တမ်းတင်ပြီးပါပြီ (အားမလျှော့ပါနှင့်)');
}

function renderPottyTracker() {
  const badge = document.getElementById('pottyStarsBadge');
  const box = document.getElementById('pottyLogList');
  const child = getActiveChild();
  if (!box || !child) return;
  const logs = child.pottyLogs || [];
  const stars = logs.filter(l => l.status === 'success').length;
  if (badge) badge.textContent = `⭐ ${stars} ကြယ်`;
  box.innerHTML = logs.slice(0, 10).map(l => `
    <div style="padding:4px 8px; border-bottom:1px solid var(--border); display:flex; justify-content:space-between;">
      <span>${l.status === 'success' ? '⭐ အောင်မြင်သည်' : '💧 မတော်တဆ စိုသွား'}</span>
      <span style="color:var(--muted);">${l.time}</span>
    </div>
  `).join('');
}

const EARLY_SCREENING_ITEMS = [
  { id: 'es_9m', label: '၉ လ: နာမည်ခေါ်လျှင် လှည့်ကြည့်ခြင်း၊ မျက်လုံးချင်းဆုံ၍ ပြုံးပြခြင်း' },
  { id: 'es_12m', label: '၁၂ လ: တာ့တာပြခြင်း၊ လက်ညှိုးထိုးပြခြင်း၊ မေမေ/ဖေဖေ ခေါ်စပြုခြင်း' },
  { id: 'es_18m', label: '၁၈ လ: စကားလုံး အနည်းဆုံး ၆–၁၀ လုံး ပြောနိုင်ခြင်း၊ လူကြီးခိုင်းတာ နားလည်ခြင်း' },
  { id: 'es_24m', label: '၂၄ လ: စကားလုံး ၂ လုံးတွဲ (ဥပမာ- ရေပေး) ပြောနိုင်ခြင်း၊ ကလေးချင်း စိတ်ဝင်စားခြင်း' }
];

function toggleEarlyScreening(id) {
  const child = getActiveChild();
  if (!child) return;
  child.earlyScreening = child.earlyScreening || {};
  child.earlyScreening[id] = !child.earlyScreening[id];
  saveStore();
  renderEarlyScreening();
}

function renderEarlyScreening() {
  const box = document.getElementById('earlyScreeningList');
  if (!box) return;
  const child = getActiveChild();
  if (!child) {
    box.innerHTML = '<div style="font-size:0.8rem; color:var(--muted); padding:6px 0;">👶 <strong>+ ကလေး</strong> ခလုတ်မှ ကလေးအချက်အလက် ထည့်သွင်းပြီးပါက မျက်လုံးချင်းဆုံမှု၊ နာမည်ခေါ်လှည့်ကြည့်မှုနှင့် စကားပြောဖွံ့ဖြိုးမှု စောင့်ကြည့်စစ်ဆေးချက်များကို အမှန်ခြစ်မှတ်သားနိုင်ပါမည်။</div>';
    return;
  }
  const done = child.earlyScreening || {};
  box.innerHTML = EARLY_SCREENING_ITEMS.map(item => `
    <label style="display:flex; align-items:flex-start; gap:8px; padding:6px 0; border-bottom:1px solid var(--border); cursor:pointer;">
      <input type="checkbox" ${done[item.id] ? 'checked' : ''} onchange="toggleEarlyScreening('${item.id}')" style="margin-top:3px;" />
      <span>${item.label}</span>
    </label>
  `).join('');
}


function runSafetyLookup() {
  const q = (document.getElementById('safetyLookupInput')?.value || '').trim().toLowerCase();
  const box = document.getElementById('safetyLookupResults');
  if (!box) return;
  if (!q) { box.innerHTML = ''; return; }
  const matches = Object.entries(CARE_ENCYCLOPEDIA_DATA).filter(([k, v]) => v.html.toLowerCase().includes(q));
  box.innerHTML = matches.length
    ? matches.slice(0, 3).map(([k, v]) => `<div class="${v.cls}" style="margin-bottom:6px;">${v.html}</div>`).join('')
    : '<div class="alert-amber">🔎 ရှာဖွေမှုနှင့် ကိုက်ညီသော အချက်အလက် မတွေ့ပါ (ဥပမာ - ပျားရည်၊ အဖျား၊ ဝမ်း၊ ချက်ကြိုး၊ သွား၊ Aircon ဟု ရိုက်ရှာပါ)။</div>';
}

function addTantrumLog() {
  const child = getActiveChild();
  if (!child) return;
  const trigger = document.getElementById('tantrumTrigger')?.value || '';
  const note = document.getElementById('tantrumNote')?.value.trim() || '';
  child.tantrumLogs = child.tantrumLogs || [];
  child.tantrumLogs.unshift({ id: 'tn_' + Date.now(), trigger, note, time: getNowDateTimeStr() });
  saveStore();
  if (document.getElementById('tantrumNote')) document.getElementById('tantrumNote').value = '';
  
  showToast('📝 မှတ်တမ်းသွင်းပြီးပါပြီ');
}

function renderTantrumLogs() {
  const box = document.getElementById('tantrumLogList');
  const child = getActiveChild();
  if (!box || !child) return;
  box.innerHTML = (child.tantrumLogs || []).slice(0, 8).map(t => `
    <div style="padding:5px 8px; border-bottom:1px solid var(--border);">
      <strong>${t.trigger}</strong> <span style="color:var(--muted);">(${t.time})</span>${t.note ? ` — ${t.note}` : ''}
    </div>
  `).join('');
}


// ===== v18.0 CORE ENGINE: Missing Helpers, IndexedDB Unlimited Storage, SHA-256 PIN, WHO LMS Z-Score/Percentile, Dynamic Vaccines, 7/30-Day Clinical PDF & Weekly Auto-Backup =====

function getNowDateTimeStr() {
  return getLocalDateTimeStr().replace('T', ' ');
}

function getChildAgeMonths(dobStr, refDateStr = null) {
  return getAgeInMonths(dobStr, refDateStr);
}



async function hashPinSHA256(pin) {
  if (!window.crypto || !crypto.subtle) return 'fallback_' + pin;
  const bytes = new TextEncoder().encode('yinthway_v18_salt_' + pin);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
}

const WHO_WEIGHT_LMS = {
  boy: {
    0:[0.3487,3.3464,0.14602], 1:[0.2297,4.4709,0.13395], 2:[0.1970,5.5675,0.12385],
    3:[0.1738,6.3762,0.11727], 4:[0.1553,7.0023,0.11316], 5:[0.1395,7.5105,0.11080],
    6:[0.1257,7.9340,0.10958], 9:[0.0918,8.9014,0.10981], 12:[0.0647,9.6479,0.11177],
    18:[0.0235,10.9422,0.11590], 24:[-0.0087,12.1515,0.11942]
  },
  girl: {
    0:[0.3809,3.2322,0.14171], 1:[0.1714,4.1873,0.13724], 2:[0.0962,5.1282,0.13000],
    3:[0.0402,5.8458,0.12619], 4:[-0.0050,6.4237,0.12402], 5:[-0.0430,6.8985,0.12274],
    6:[-0.0756,7.2970,0.12204], 9:[-0.1525,8.2254,0.12174], 12:[-0.2098,8.9481,0.12268],
    18:[-0.2913,10.2266,0.12554], 24:[-0.3481,11.4775,0.12867]
  }
};

function computeWhoZScoreAndPercentile(gender, ageMonths, weightKg) {
  const table = gender === 'girl' ? WHO_WEIGHT_LMS.girl : WHO_WEIGHT_LMS.boy;
  const keys = Object.keys(table).map(Number).sort((a, b) => a - b);
  let nearest = keys[0];
  for (const k of keys) if (Math.abs(k - ageMonths) < Math.abs(nearest - ageMonths)) nearest = k;
  const [L, M, S] = table[nearest];
  const z = (Math.pow(weightKg / M, L) - 1) / (L * S);
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp(-z * z / 2);
  let p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  const percentile = Math.round((z > 0 ? 1 - p : p) * 100);
  return { z: +z.toFixed(2), percentile: Math.max(1, Math.min(99, percentile)), median: M };
}

async function loadDynamicVaccines() {
  try {
    const res = await fetch('vaccines.json');
    if (res.ok) {
      const extList = await res.json();
      if (Array.isArray(extList)) {
        extList.forEach(item => {
          if (!MYANMAR_VACCINES.some(v => v.id === item.id)) MYANMAR_VACCINES.push(item);
        });
      }
    }
  } catch (e) {}
  (store.customVaccines || []).forEach(cv => {
    if (!MYANMAR_VACCINES.some(v => v.id === cv.id)) MYANMAR_VACCINES.push(cv);
  });
}

function addCustomVaccineEntry() {
  const name = prompt('ထပ်တိုးလိုသော ကာကွယ်ဆေးအမည် ရိုက်ထည့်ပါ (ဥပမာ - Influenza / Chickenpox):');
  if (!name || !name.trim()) return;
  const months = parseInt(prompt('ထိုးရမည့် အသက် (လ အရေအတွက် ဥပမာ - 12):', '12') || '12', 10);
  const entry = {
    id: 'vc_' + Date.now(),
    ageMonths: isNaN(months) ? 12 : months,
    ageLabel: `အသက် ${isNaN(months) ? 12 : months} လ (အပိုဆောင်း)`,
    name: name.trim()
  };
  store.customVaccines = store.customVaccines || [];
  store.customVaccines.push(entry);
  MYANMAR_VACCINES.push(entry);
  saveStore();
  renderVaccines();
  renderVaccineCountdown();
  showToast('💉 အပိုကာကွယ်ဆေး စာရင်းထည့်သွင်းပြီးပါပြီ');
}

let activeClinicalSummaryDays = 7;

function buildClinicalSummaryData(child, days) {
  const isEn = store.settings?.lang === 'en';
  const cutoff = Date.now() - days * 86400000;
  const dLogs = (child.dailyLogs || []).filter(l => {
    const t = new Date((l.time || '').replace(' ', 'T')).getTime();
    return !isNaN(t) && t >= cutoff;
  });
  const hLogs = (child.healthLogs || []).filter(h => {
    const t = new Date((h.time || '').replace(' ', 'T')).getTime();
    return !isNaN(t) && t >= cutoff;
  });
  const feeds = dLogs.filter(l => l.type.includes('နို့')).length;
  const wetCount = dLogs.filter(l => l.type.includes('ဆီး/ဝမ်း') && (l.detail || '').includes('ဆီး')).length;
  const dirtyCount = dLogs.filter(l => l.type.includes('ဆီး/ဝမ်း') && (l.detail || '').includes('ဝမ်း')).length;
  const diapers = dLogs.filter(l => l.type.includes('ဆီး') || l.type.includes('ဝမ်း') || l.type.includes('ဒိုက်ပါ')).length;
  const sleepMin = dLogs.filter(l => l.type === 'အိပ်ချိန်').reduce((a, b) => a + (b.sleepMin || 0), 0);
  const maxTemp = hLogs.filter(h => h.tempF).sort((a, b) => b.tempF - a.tempF)[0];
  const lastG = (child.growthLogs || []).slice(-1)[0];
  const medItems = hLogs.filter(h => h.med).slice(0, 12);

  const html = `
    <div style="border-bottom:2px solid #0284c7; padding-bottom:8px; margin-bottom:10px;">
      <div style="font-size:1.02rem; font-weight:800; color:#0284c7;">
        ${isEn ? `🩺 Doctor Clinical Summary (${days}-Day Report)` : `🩺 ဆရာဝန်ပြသရန် ${days} ရက်စာ ကျန်းမာရေးအကျဉ်းချုပ် (${days}-Day Summary)`}
      </div>
      <div style="font-size:0.8rem; color:var(--muted); margin-top:3px;">
        <strong>${isEn ? 'Name' : 'အမည်'}:</strong> ${child.name} |
        <strong>${isEn ? 'Age' : 'အသက်'}:</strong> ${calculateAgeText(child.dob)} |
        <strong>${isEn ? 'Blood' : 'သွေးအုပ်စု'}:</strong> ${child.blood || '-'} |
        <strong>${isEn ? 'Allergies' : 'ဓာတ်မတည့်မှု'}:</strong> ${child.allergy || (isEn ? 'None' : 'မရှိပါ')}
      </div>
    </div>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:10px;">
      <div style="border:1px solid var(--border); padding:9px; border-radius:8px; background:var(--bg);">
        <div style="font-weight:700; color:var(--primary);">🍼 ${isEn ? `Feeds (${days}d)` : `နို့သောက်နှုန်း (${days} ရက်)`}</div>
        <div style="font-size:0.95rem; font-weight:800; margin-top:2px;">${feeds} ${isEn ? 'times' : 'ကြိမ်'}</div>
        <div style="font-size:0.74rem; color:var(--muted);">${isEn ? 'Avg' : 'ပျမ်းမျှ'} ${(feeds / days).toFixed(1)} / ${isEn ? 'day' : 'ရက်'}</div>
      </div>
      <div style="border:1px solid var(--border); padding:9px; border-radius:8px; background:var(--bg);">
        <div style="font-weight:700; color:var(--primary);">🧷 ${isEn ? `Pee & Poop (${days}d)` : `ဆီး / ဝမ်း (${days} ရက်)`}</div>
        <div style="font-size:0.95rem; font-weight:800; margin-top:2px;">${diapers} ${isEn ? 'times' : 'ကြိမ်'}</div>
        <div style="font-size:0.74rem; color:var(--muted);">${isEn ? `Pee ${wetCount} · Poop ${dirtyCount}` : `ဆီး ${wetCount} · ဝမ်း ${dirtyCount}`}</div>
      </div>
      <div style="border:1px solid var(--border); padding:9px; border-radius:8px; background:var(--bg);">
        <div style="font-weight:700; color:var(--danger);">🌡️ ${isEn ? 'Peak Temperature' : 'အမြင့်ဆုံး ကိုယ်အပူချိန်'}</div>
        <div style="font-size:0.92rem; font-weight:800; margin-top:2px;">${maxTemp ? maxTemp.displayTemp : (isEn ? 'No fever recorded' : 'အဖျားမှတ်တမ်း မရှိပါ')}</div>
        <div style="font-size:0.74rem; color:var(--muted);">${maxTemp ? maxTemp.time : '-'}</div>
      </div>
      <div style="border:1px solid var(--border); padding:9px; border-radius:8px; background:var(--bg);">
        <div style="font-weight:700; color:var(--success);">⚖️ ${isEn ? 'Latest Weight & Sleep' : 'ကိုယ်အလေးချိန် & အိပ်ချိန်'}</div>
        <div style="font-size:0.92rem; font-weight:800; margin-top:2px;">${lastG?.weight ? `${lastG.weight} kg` : (child.birthWeight ? `${child.birthWeight} kg` : '-')}</div>
        <div style="font-size:0.74rem; color:var(--muted);">${isEn ? `Sleep: ${(sleepMin / 60).toFixed(1)} hrs` : `အိပ်ချိန်စုစုပေါင်း: ${(sleepMin / 60).toFixed(1)} နာရီ`}</div>
      </div>
    </div>

    <div style="font-weight:700; margin-bottom:5px; color:var(--primary);">💊 ${isEn ? 'Recent Medications & Fever Logs' : 'လတ်တလော တိုက်ထားသော ဆေးဝါးနှင့် ကျန်းမာရေးမှတ်တမ်း'}</div>
    <ul style="padding-left:18px; margin:0 0 8px; font-size:0.82rem;">
      ${medItems.map(h => `<li style="margin-bottom:4px;"><strong>${h.time}</strong> — ${h.med} ${h.displayTemp ? `(${h.displayTemp})` : ''} ${h.note ? `· ${h.note}` : ''}</li>`).join('')
        || `<li>${isEn ? 'No medication records in this period.' : 'ဤကာလအတွင်း ဆေးမှတ်တမ်း မရှိပါ။'}</li>`}
    </ul>
  `;

  const plainText = [
    `🩺 ${child.name} - ${days}-Day Clinical Summary`,
    `Age: ${calculateAgeText(child.dob)} | Blood: ${child.blood || '-'} | Allergies: ${child.allergy || 'None'}`,
    `• Feeds (${days}d): ${feeds} times (avg ${(feeds / days).toFixed(1)}/day)`,
    `• Diapers (${days}d): ${diapers} times (Pee: ${wetCount}, Poop: ${dirtyCount})`,
    `• Peak Temp: ${maxTemp ? `${maxTemp.displayTemp} (${maxTemp.time})` : 'None'}`,
    `• Weight: ${lastG?.weight ? `${lastG.weight} kg (${lastG.date})` : '-'}`,
    `• Recent Meds: ${medItems.map(h => `${h.time} ${h.med}`).join('; ') || 'None'}`
  ].join('\n');

  return { html, plainText };
}

function openClinicalSummaryModal(days = 7) {
  const child = getActiveChild();
  if (!child) {
    showToast('⚠️ ကလေးအချက်အလက် အရင်ရွေးပါ');
    return;
  }
  activeClinicalSummaryDays = days;
  switchClinicalSummaryDays(days);
  document.getElementById('clinicalSummaryModal')?.classList.add('open');
}

function switchClinicalSummaryDays(days) {
  activeClinicalSummaryDays = days;
  document.getElementById('clinDays7Btn')?.classList.toggle('active', days === 7);
  document.getElementById('clinDays30Btn')?.classList.toggle('active', days === 30);
  const child = getActiveChild();
  const bodyEl = document.getElementById('clinicalSummaryBody');
  if (child && bodyEl) {
    bodyEl.innerHTML = buildClinicalSummaryData(child, days).html;
  }
}

function closeClinicalSummaryModal() {
  document.getElementById('clinicalSummaryModal')?.classList.remove('open');
}

function printOrSaveClinicalSummaryPDF() {
  const child = getActiveChild();
  if (!child) return;
  const { html } = buildClinicalSummaryData(child, activeClinicalSummaryDays);
  const fullDoc = `<!DOCTYPE html><html lang="my"><head><meta charset="UTF-8"><title>${activeClinicalSummaryDays}-Day Clinical Summary - ${child.name}</title>
    <style>body{font-family:'Pyidaungsu',sans-serif;padding:22px;color:#0f172a;line-height:1.55;}@media print{.no-print{display:none!important;}}</style>
    </head><body>
    ${html}
    <script>setTimeout(function(){ try{ window.print(); }catch(e){} }, 350);</script>
    </body></html>`;

  try {
    let frame = document.getElementById('inAppPrintFrame');
    if (!frame) {
      frame = document.createElement('iframe');
      frame.id = 'inAppPrintFrame';
      frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
      document.body.appendChild(frame);
    }
    const doc = frame.contentWindow.document;
    doc.open();
    doc.write(fullDoc);
    doc.close();
    setTimeout(() => {
      try {
        frame.contentWindow.focus();
        frame.contentWindow.print();
      } catch (err) {
        triggerAndroidSafeDownload(fullDoc, 'text/html', `${child.name}-${activeClinicalSummaryDays}Day-Clinical-Summary.html`);
      }
    }, 300);
  } catch (e) {
    triggerAndroidSafeDownload(fullDoc, 'text/html', `${child.name}-${activeClinicalSummaryDays}Day-Clinical-Summary.html`);
    showToast('📥 PDF/HTML အစီရင်ခံစာ ဖိုင်သိမ်းဆည်းပြီးပါပြီ');
  }
}

async function shareClinicalSummaryText() {
  const child = getActiveChild();
  if (!child) return;
  const { plainText } = buildClinicalSummaryData(child, activeClinicalSummaryDays);
  if (navigator.share) {
    try {
      await navigator.share({ title: `${child.name} - ${activeClinicalSummaryDays}-Day Clinical Summary`, text: plainText });
      return;
    } catch (e) {}
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(plainText).then(() => showToast('📋 ဆရာဝန်ပြ အကျဉ်းချုပ်စာသား Copy ကူးပြီးပါပြီ'));
  }
}

// ===== v19.0.0: A4 Pediatric Health Passport, 3-Day Advance Vaccine Notifications & Widget Deep-Link =====
function printPediatricHealthPassport() {
  const child = getActiveChild();
  if (!child) return;
  const ageText = calculateAgeText(child.dob);
  const doneCount = MYANMAR_VACCINES.filter(v => child.vaccinesDone && child.vaccinesDone[v.id]).length;
  const teethCount = Object.keys(child.teethErupted || {}).length;
  const logs = child.growthLogs || [];
  const latestG = logs[logs.length - 1] || {};
  const whoSummary = evaluateWHO(child, logs);

  const vacRows = MYANMAR_VACCINES.map(v => {
    const d = child.vaccinesDone ? child.vaccinesDone[v.id] : null;
    return `<tr>
      <td>${v.ageLabel}</td>
      <td><strong>${v.name}</strong></td>
      <td>${d ? `<span style="color:#15803d;font-weight:700;">✅ ထိုးပြီး (${d})</span>` : '<span style="color:#b45309;">⏳ မထိုးရသေး</span>'}</td>
    </tr>`;
  }).join('');

  const growthRows = logs.slice(-8).map(g => `<tr>
    <td>${g.date}</td>
    <td>${getAgeInMonths(child.dob, g.date)} လ</td>
    <td>${g.weight != null ? g.weight + ' kg' : '-'}</td>
    <td>${g.height != null ? g.height + ' cm' : '-'}</td>
    <td>${g.head != null ? g.head + ' cm' : '-'}</td>
  </tr>`).join('') || '<tr><td colspan="5">ကြီးထွားမှု မှတ်တမ်း မရှိသေးပါ</td></tr>';

  const medRows = (child.healthLogs || []).filter(h => h.med || h.temp).slice(0, 8).map(h => `<tr>
    <td>${h.time}</td>
    <td>${h.displayTemp || (h.temp ? h.temp + '°F' : '-')}</td>
    <td>${h.med || '-'}</td>
    <td>${h.note || '-'}</td>
  </tr>`).join('') || '<tr><td colspan="4">ဆေးဝါးနှင့် အဖျားမှတ်တမ်း မရှိသေးပါ</td></tr>';

  const html = `<!DOCTYPE html><html lang="my"><head><meta charset="UTF-8">
  <title>Pediatric Health Passport - ${child.name}</title>
  <style>
    @page { size: A4; margin: 14mm; }
    body { font-family: 'Pyidaungsu', 'Myanmar Text', sans-serif; color: #0f172a; line-height: 1.5; font-size: 12.5px; }
    .passport-banner { background: linear-gradient(135deg, #0369a1, #2563eb); color: #fff; padding: 16px 20px; border-radius: 12px; display: flex; justify-content: space-between; align-items: center; }
    .passport-banner h1 { margin: 0; font-size: 19px; }
    .meta-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 12px 0; }
    .meta-box { border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 10px; background: #f8fafc; }
    h2 { font-size: 14px; color: #0369a1; border-bottom: 1.5px solid #bae6fd; padding-bottom: 4px; margin: 14px 0 8px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 10px; font-size: 11.8px; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; }
    th { background: #e0f2fe; color: #0c4a6e; }
    .footer-sign { margin-top: 18px; display: flex; justify-content: space-between; font-size: 11px; color: #475569; border-top: 1px dashed #94a3b8; padding-top: 8px; }
  </style></head><body>
    <div class="passport-banner">
      <div>
        <h1>📘 ကလေးကျန်းမာရေး မှတ်တမ်းစာအုပ် (Pediatric Health Passport)</h1>
        <div>ရင်သွေးမှတ်တမ်း · Official Clinical Summary</div>
      </div>
      <div style="text-align:right;">
        <div><strong>ထုတ်ယူသည့်ရက်:</strong> ${getLocalDateStr()}</div>
        <div><strong>ကာကွယ်ဆေးပြီးစီးမှု:</strong> ${doneCount} / ${MYANMAR_VACCINES.length}</div>
      </div>
    </div>

    <div class="meta-grid">
      <div class="meta-box"><strong>အမည်:</strong> ${child.name} (${child.gender === 'boy' ? 'သား' : 'သမီး'})</div>
      <div class="meta-box"><strong>မွေးနေ့ / အသက်:</strong> ${child.dob} (${ageText})</div>
      <div class="meta-box"><strong>သွေးအုပ်စု:</strong> ${child.blood || 'မသိရသေး'}</div>
      <div class="meta-box"><strong>မွေးစ ကိုယ်အလေးချိန်:</strong> ${child.birthWeight ? child.birthWeight + ' kg' : '-'}</div>
      <div class="meta-box"><strong>နောက်ဆုံး တိုင်းတာမှု:</strong> ${latestG.weight ? latestG.weight + ' kg' : '-'} / ${latestG.height ? latestG.height + ' cm' : '-'}</div>
      <div class="meta-box"><strong>ငယ်သွားပေါက်မှု & ဓာတ်မတည့်:</strong> ${teethCount}/20 ချောင်း · ${child.allergy || 'မရှိပါ'}</div>
    </div>

    <div style="padding:8px 12px; background:#f0f9ff; border:1px solid #bae6fd; border-radius:8px; margin-bottom:10px;">
      <strong>WHO ကြီးထွားမှု သုံးသပ်ချက်:</strong> ${whoSummary}
    </div>

    <h2>💉 ၁။ ကာကွယ်ဆေးထိုးနှံမှု မှတ်တမ်း (Immunization Record)</h2>
    <table><thead><tr><th>အသက်အရွယ်</th><th>ကာကွယ်ဆေးအမည်</th><th>အခြေအနေ</th></tr></thead><tbody>${vacRows}</tbody></table>

    <h2>📈 ၂။ ကြီးထွားမှု မှတ်တမ်း (Growth & Anthropometry)</h2>
    <table><thead><tr><th>ရက်စွဲ</th><th>အသက်</th><th>ကိုယ်အလေးချိန်</th><th>အရပ်</th><th>ဦးခေါင်းလုံးပတ်</th></tr></thead><tbody>${growthRows}</tbody></table>

    <h2>🏥 ၃။ ဆေးဝါးနှင့် ကျန်းမာရေး မှတ်တမ်း (Clinical & Medication Log)</h2>
    <table><thead><tr><th>အချိန်</th><th>ကိုယ်အပူချိန်</th><th>တိုက်ကျွေးသောဆေး</th><th>မှတ်ချက်</th></tr></thead><tbody>${medRows}</tbody></table>

    <div class="footer-sign">
      <span>Generated by ရင်သွေးမှတ်တမ်း (BabyCare Super-App v19.0.0)</span>
      <span>ဆရာဝန် လက်မှတ် / မှတ်ချက်: ___________________________</span>
    </div>
    <script>window.onload = function(){ window.print(); };</script>
  </body></html>`;

  const w = window.open('', '_blank');
  if (w) {
    w.document.write(html);
    w.document.close();
  } else {
    triggerAndroidSafeDownload(html, 'text/html', `${child.name}-Health-Passport-${getLocalDateStr()}.html`);
    showToast('📘 Pediatric Health Passport ဖိုင် သိမ်းဆည်းပြီးပါပြီ');
  }
}

async function scheduleAdvanceVaccineNotifications() {
  const child = getActiveChild();
  if (!child || !child.dob) return;
  const dob = new Date(child.dob);
  if (isNaN(dob.getTime())) return;

  const Cap = window.Capacitor;
  const hasCapNotif = Cap && Cap.Plugins && Cap.Plugins.LocalNotifications;
  const now = new Date();
  const notifs = [];
  let nid = 8500;

  MYANMAR_VACCINES.forEach(v => {
    if (child.vaccinesDone && child.vaccinesDone[v.id]) return;
    const dueDate = new Date(dob);
    dueDate.setDate(dueDate.getDate() + Math.round((v.months || 0) * 30.4375));
    dueDate.setHours(9, 0, 0, 0);

    const preDate = new Date(dueDate);
    preDate.setDate(preDate.getDate() - 3);
    if (preDate > now && (preDate - now) < 60 * 86400000) {
      notifs.push({
        id: nid++,
        title: `💉 ကာကွယ်ဆေးထိုးရန် ၃ ရက်အလို (${child.name})`,
        body: `${v.name} (${v.ageLabel}) ထိုးနှံရန် ၃ ရက်သာ လိုပါတော့သည်။`,
        schedule: { at: preDate }
      });
    }
    if (dueDate > now && (dueDate - now) < 60 * 86400000) {
      notifs.push({
        id: nid++,
        title: `💉 ယနေ့ ကာကွယ်ဆေးထိုးရမည့်ရက် (${child.name})`,
        body: `${v.name} (${v.ageLabel}) ထိုးနှံရမည့် နေ့ရက် ဖြစ်ပါသည်။`,
        schedule: { at: dueDate }
      });
    }
  });

  if (hasCapNotif && notifs.length > 0) {
    try {
      const perm = await Cap.Plugins.LocalNotifications.checkPermissions();
      if (perm.display === 'granted') {
        await Cap.Plugins.LocalNotifications.schedule({ notifications: notifs });
      }
    } catch (e) {}
  }
}

function initV18Suite() {
  loadDynamicVaccines().then(() => {
    if (getActiveChild()) {
      renderVaccines();
      renderVaccineCountdown();
      scheduleAdvanceVaccineNotifications();
    }
    handleWidgetQuickLogDeepLink();
  });
}


// ===== v19.1: Backup to phone Downloads (offline) + restore from file =====
function getDownloadSaverPlugin() {
  const Cap = window.Capacitor;
  if (!Cap) return null;
  if (Cap.Plugins && Cap.Plugins.DownloadSaver) return Cap.Plugins.DownloadSaver;
  try { if (typeof Cap.registerPlugin === 'function') return Cap.registerPlugin('DownloadSaver'); } catch (e) {}
  return null;
}

function storeHasUserData() {
  return !!(store && Array.isArray(store.children) && store.children.length > 0);
}

function markBackupDone() {
  store.lastBackupAt = getLocalDateStr();
  saveStore();
  applySettingsUI();
  checkBackupReminder();
}

// Returns true when the file was saved. `silent` = automatic backup (no alert on failure).
async function saveBackupToDownloads(silent) {
  if (silent !== true) silent = false;
  if (!storeHasUserData()) {
    if (!silent) alert('Backup သိမ်းရန် မှတ်တမ်း မရှိသေးပါ။');
    return false;
  }
  const name = `BabyCare-Backup-${getLocalDateStr()}.json`;
  const prevBackupAt = store.lastBackupAt;
  store.lastBackupAt = getLocalDateStr(); // so the saved file itself carries the date
  const data = JSON.stringify(store);
  store.lastBackupAt = prevBackupAt;
  const native = getDownloadSaverPlugin();
  try {
    if (native && window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) {
      const res = await native.save({ name, data, mime: 'application/json' });
      markBackupDone();
      showToast('✅ Backup သိမ်းပြီး: ' + (res && res.path ? res.path : 'Download/BabyCare'));
      if (!silent) alert('Backup ဖိုင်ကို ' + (res && res.path ? res.path : 'Download/BabyCare') + ' ထဲတွင် သိမ်းပြီးပါပြီ။');
      return true;
    }
    // Browser / PWA fallback: normal file download
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    markBackupDone();
    showToast('✅ Backup ဖိုင် Download လုပ်ပြီးပါပြီ');
    return true;
  } catch (e) {
    if (!silent) alert('Backup မသိမ်းနိုင်ပါ: ' + (e && e.message ? e.message : e));
    return false;
  }
}

function validateBackupData(data) {
  if (!data || typeof data !== 'object' || !Array.isArray(data.children)) return false;
  return data.children.every(c => c && typeof c === 'object' && c.id && c.name !== undefined);
}

function restoreBackupFile(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    let data;
    try { data = JSON.parse(e.target.result); } catch (err) { alert('ဖိုင်ဖတ်မရပါ။ BabyCare Backup (.json) ဖိုင် ဟုတ်/မဟုတ် စစ်ပါ။'); return; }
    if (!validateBackupData(data)) { alert('ဤဖိုင်သည် BabyCare Backup ပုံစံ မမှန်ပါ။'); return; }
    const info = `${data.children.length} ဦး (${data.children.map(c => c.name).join(', ')})`;
    if (!confirm(`လက်ရှိ မှတ်တမ်းအားလုံးကို Backup ဖိုင်ဖြင့် အစားထိုးမည် — ကလေး ${info}\nသေချာပါသလား?`)) return;
    // keep the current data once, in case the user picked the wrong file
    try { localStorage.setItem('babycare_pre_restore', JSON.stringify(store)); } catch (err) {}
    store = data;
    if (!store.settings) store.settings = { dark: false, weightUnit: 'kg', lengthUnit: 'cm', pinCode: null };
    if (!store.emergencyContacts) store.emergencyContacts = [];
    if (!store.momCareLogs) store.momCareLogs = [];
    if (!store.momWaterByDate) store.momWaterByDate = {};
    if (!store.activeChildId || !store.children.some(c => c.id === store.activeChildId)) store.activeChildId = store.children[0] ? store.children[0].id : null;
    saveStore();
    applySettingsUI();
    closeSettings();
    if (store.children.length === 0) renderNoChildWelcomeState(); else renderAll();
    showToast('✅ ဒေတာ ပြန်သွင်းပြီးပါပြီ');
  };
  reader.readAsText(file);
  event.target.value = '';
}

function toggleAutoBackup() {
  const el = document.getElementById('autoBackupToggle');
  store.settings.autoBackup = !!(el && el.checked);
  saveStore();
}

function checkBackupReminder() {
  const banner = document.getElementById('backupReminderBanner');
  if (!banner) return;
  const child = getActiveChild();
  const total = (child?.dailyLogs?.length || 0) + (child?.growthLogs?.length || 0) + (child?.healthLogs?.length || 0);
  const last = store.lastBackupAt ? new Date(store.lastBackupAt) : null;
  const days = last ? (Date.now() - last.getTime()) / 86400000 : 999;
  if (total >= 5 && days >= 7) {
    banner.innerHTML = `
      <div class="reminder-banner" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <span>💾 Backup သိမ်းတာ ${last ? Math.floor(days) + ' ရက်ရှိပါပြီ' : 'မသိမ်းရသေးပါ'}။</span>
        <button class="btn-sm" style="background:var(--warning); color:white;" onclick="saveBackupToDownloads()">အခုသိမ်းမည်</button>
      </div>`;
  } else {
    banner.innerHTML = '';
  }
}

// Called once on startup: weekly automatic backup into Download/BabyCare (Android app only).
async function runAutoBackupIfDue() {
  const t = document.getElementById('autoBackupToggle');
  if (t) t.checked = store.settings.autoBackup !== false;
  checkBackupReminder();
  const isNative = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  if (!isNative || store.settings.autoBackup === false || !storeHasUserData()) return;
  const last = store.lastBackupAt ? new Date(store.lastBackupAt) : null;
  const days = last ? (Date.now() - last.getTime()) / 86400000 : 999;
  if (days >= 7) await saveBackupToDownloads(true);
}


// ===== v19.2: daily snapshots (kept in IndexedDB, 7 days) =====
const SNAP_PREFIX = 'snap_';
const SNAP_KEEP = 7;

async function createDailySnapshot(force) {
  if (!idbOk || !storeHasUserData()) return false; // never overwrite good snapshots with an empty store
  const key = SNAP_PREFIX + getLocalDateStr();
  try {
    if (!force && await idbGet(key)) return false;
    await idbSet(key, JSON.stringify(store));
    const keys = (await idbKeys()).filter(k => typeof k === 'string' && k.startsWith(SNAP_PREFIX)).sort();
    for (const old of keys.slice(0, Math.max(0, keys.length - SNAP_KEEP))) await idbDel(old);
    return true;
  } catch (e) { return false; }
}

async function renderSnapshotUI() {
  const box = document.getElementById('snapshotBox');
  if (!box) return;
  let keys = [];
  try { keys = idbOk ? (await idbKeys()).filter(k => typeof k === 'string' && k.startsWith(SNAP_PREFIX)).sort().reverse() : []; } catch (e) {}
  const rows = keys.map(k => `<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.8rem;padding:4px 0;border-bottom:1px dashed var(--border);">
      <span>🗂️ ${k.slice(SNAP_PREFIX.length)}</span>
      <button type="button" class="btn-sm" style="background:var(--primary);" onclick="restoreSnapshot('${k}')">ပြန်ထားမည်</button></div>`).join('');
  box.innerHTML = `<div style="font-weight:700;font-size:0.82rem;margin:4px 0;">🛟 နေ့စဉ် အလိုအလျောက် Snapshot (${SNAP_KEEP} ရက်စာ)</div>` +
    (rows || '<div style="font-size:0.76rem;color:var(--muted);">Snapshot မရှိသေးပါ</div>');
}

async function restoreSnapshot(key) {
  try {
    const raw = await idbGet(key);
    const data = raw ? JSON.parse(raw) : null;
    if (!validateBackupData(data)) { alert('Snapshot မတွေ့ပါ/ပျက်စီးနေပါသည်။'); return; }
    if (!confirm(`${key.slice(SNAP_PREFIX.length)} ရက်နေ့ Snapshot ဖြင့် လက်ရှိမှတ်တမ်းကို အစားထိုးမည်။ သေချာပါသလား?`)) return;
    await createDailySnapshot(true); // keep the current data as today's snapshot first
    store = data;
    normalizeStore();
    if (!store.activeChildId || !store.children.some(c => c.id === store.activeChildId)) store.activeChildId = store.children[0] ? store.children[0].id : null;
    await flushStore();
    closeSettings();
    if (store.children.length === 0) renderNoChildWelcomeState(); else renderAll();
    showToast('✅ Snapshot မှ ပြန်ထားပြီးပါပြီ');
  } catch (e) { alert('ပြန်ထားမရပါ။'); }
}

// ===== Boot: load data from IndexedDB first, then start the app =====
window.onload = async () => {
  try { await loadStore(); } catch (e) { normalizeStore(); }
  init();
  createDailySnapshot(false).then(renderSnapshotUI).catch(() => {});
};

function initBilingualObserver() {
  if (typeof MutationObserver === 'undefined' || !document.body) return;
  let queued = false;
  const obs = new MutationObserver(() => {
    if (store.settings?.lang !== 'en' || queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      if (store.settings?.lang === 'en') applyDeepBilingualDOM('en');
    });
  });
  obs.observe(document.body, { childList: true, subtree: true });
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBilingualObserver);
} else {
  initBilingualObserver();
}
