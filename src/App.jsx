import { useState, useRef, useEffect, useCallback } from "react";
import {
  ArrowLeft, ArrowRight, Check, Users, Timer, Eye, Trophy, RotateCcw, Undo2,
  Eraser, Pencil, Moon, Sun, Plus, Minus, X, Languages, Home, Shuffle, Sparkles, LogIn, RefreshCw, CircleHelp,
} from "lucide-react";
import { supabase, supabaseConfigured } from "./lib/supabase";

// ---------------------------------------------------------------------------
// Data: the 105 secret locations, in Kurdish (Sorani) and English
// ---------------------------------------------------------------------------
const LOCATIONS = {
  ckb: [
    ["فڕۆکەخانە", "✈️"], ["بانک", "🏦"], ["نەخۆشخانە", "🏥"], ["قوتابخانە", "🏫"],
    ["چێشتخانە", "🍽️"], ["مزگەوت", "🕌"], ["بازاڕ", "🛒"], ["هوتێل", "🏨"],
    ["کەشتی", "🚢"], ["یاریگای وەرزشی", "⚽"], ["شانۆ", "🎭"], ["مۆزەخانە", "🏛️"],
    ["پارکی گشتی", "🌳"], ["پۆلیسخانە", "🚓"], ["ڕێگای گەورە", "🛣️"], ["کتێبخانە", "📚"],
    ["سینەما", "🎬"], ["دوکانی ئەلیکترۆنی", "🛠️"], ["کارگە", "🏭"], ["شەمەندەفەر", "🚆"],
    ["زانکۆ", "🎓"], ["شوێنی پشوودانی هاوین", "🏔️"], ["ستۆدیۆی تەلەفزیۆن", "📺"], ["مۆڵ", "🛍️"],
    ["کافێ", "☕"], ["شارێکی جوان", "🏙️"], ["بەندیخانە", "🚔"], ["گەڕەکی کۆن", "🏚️"],
    ["کڵێسا", "⛪"], ["ڕووبار", "🌊"], ["چیای بەرز", "⛰️"], ["پۆمپەبەنزین", "⛽"],
    ["ئاگرکوژێنەوە", "🚒"], ["کۆنسێرت", "🎼"], ["باخچەی ئاژەڵان", "🦁"], ["مانگی دەستکرد", "🛰️"],
    ["ئەشکەوت", "🗿"], ["کەناری دەریا", "🏖️"], ["ژێر پردی بازاڕ", "🐪"], ["ستۆدیۆی مۆسیقا", "🎧"],
    ["دەرمانخانە", "💊"], ["ددانساز", "💒"], ["ئاهەنگی لەدایکبوون", "🎂"], ["شوێنی کاراتێ", "🥋"],
    ["ماڵی پەری", "👻"], ["نانەواخانە", "🥖"], ["دوکانی بەستەنی", "🍦"], ["شاری یاری", "🎡"],
    ["دوکانی کامێرا", "📸"], ["چێشتلێنەر", "👨‍🍳"], ["ستۆدیۆی یۆگا", "🧘"], ["سەلمانی", "💇"],
    ["وێستگەی پاس", "🚇"], ["سەنتەری یاری", "🎮"], ["جادووگەر", "🎩"], ["فاست فوود", "🍕"],
    ["دوکانی ئاژەڵی ماڵی", "🐶"], ["مەیدانی سکەیت", "⛸️"], ["بینینی بۆشایی نامۆ", "🛸"], ["ستۆدیۆی تاتۆ", "🖋️"],
    ["فەرمانگەی گومرگ", "🛃"], ["حەمام", "🧖"], ["شەوی یەڵدا", "🕯️"], ["سیرک", "🎪"],
    ["ڕۆبۆت", "🤖"], ["جەژن", "🎊"], ["ڕەمەزان", "🌙"], ["ئیفتاری ڕەمەزان", "🍽️"],
    ["نەورۆز", "🔥"], ["بەیانی جەژن", "🤝"], ["جەژنی قوربان", "🐐"], ["شەوی ساڵی نوێ", "🎆"],
    ["بەهار", "🌷"], ["هاوین", "☀️"], ["پاییز", "🍂"], ["زستان", "❄️"],
    ["شەوی یەڵدا (چا)", "🫖"], ["شوێنی بیناسازی", "🏗️"], ["کارگەی دەرزیکردن", "🧵"], ["تاقیگەی کیمیا", "🧪"],
    ["ئۆفیسی هەواڵ", "📰"], ["کێڵگە", "🚜"], ["دوکانی چاککردنەوەی کاتژمێر", "⏰"], ["گەیاندنی ئۆنلاین", "🛵"],
    ["دوکانی چاککردنەوەی مۆبایل", "📱"], ["تیک تۆک", "📲"], ["کارگەی شۆکولاتە", "🍫"], ["دوکانی جلوبەرگی شانۆیی", "🎭"],
    ["جەژنی بزن", "🐐"], ["یوتیوبەر", "🎥"], ["دوکانی شیرینی", "🥐"], ["شوێنی یاری مومکین", "🧩"],
    ["کارگەی بەستەنی", "🍨"], ["ڕیکلامی تەلەفزیۆن", "📺"], ["دوکانی ئامێری مۆسیقای کۆن", "📻"], ["یانەی وەرزشی", "🦾"],
    ["دوکانی پێداویستی ماڵ", "🥄"], ["گۆرانیبێژی کۆن", "🎤"], ["قوتابیی خەوالوو", "😴"], ["یانەی هەڵگرتنی کێش", "🏋️"],
    ["دوکانی جلوبەرگی ژنان", "👗"], ["وانەی چێشتلێنان", "🍳"], ["کارگەی شیرینی", "🧁"], ["فیلمی ترسناک", "🍿"],
    ["بۆمبی ئەتۆمی", "🌍"],
  ],
  en: [
    ["Airport", "✈️"], ["Bank", "🏦"], ["Hospital", "🏥"], ["School", "🏫"],
    ["Restaurant", "🍽️"], ["Mosque", "🕌"], ["Market", "🛒"], ["Hotel", "🏨"],
    ["Ship", "🚢"], ["Sports Club", "⚽"], ["Theater", "🎭"], ["Museum", "🏛️"],
    ["Public Park", "🌳"], ["Police Station", "🚓"], ["Highway", "🛣️"], ["Library", "📚"],
    ["Cinema", "🎬"], ["Electronics Shop", "🛠️"], ["Factory", "🏭"], ["Train", "🚆"],
    ["University", "🎓"], ["Summer Resort", "🏔️"], ["TV Studio", "📺"], ["Mall", "🛍️"],
    ["Café", "☕"], ["Beautiful City", "🏙️"], ["Prison", "🚔"], ["Old Neighborhood", "🏚️"],
    ["Church", "⛪"], ["River", "🌊"], ["High Mountain", "⛰️"], ["Gas Station", "⛽"],
    ["Fire Station", "🚒"], ["Concert", "🎼"], ["Zoo", "🦁"], ["Artificial Moon", "🛰️"],
    ["Cave", "🗿"], ["Beach", "🏖️"], ["Under the Bazaar Bridge", "🐪"], ["Music Studio", "🎧"],
    ["Pharmacy", "💊"], ["Dentist", "💒"], ["Birthday Party", "🎂"], ["Karate Place", "🥋"],
    ["Haunted House", "👻"], ["Bakery", "🥖"], ["Ice Cream Shop", "🍦"], ["Amusement Park", "🎡"],
    ["Camera Shop", "📸"], ["Chef / Kitchen", "👨‍🍳"], ["Yoga Studio", "🧘"], ["Barber Shop", "💇"],
    ["Bus Stop", "🚇"], ["Game Center", "🎮"], ["Magician", "🎩"], ["Fast Food", "🍕"],
    ["Pet Shop", "🐶"], ["Skating Rink", "⛸️"], ["UFO Sighting", "🛸"], ["Tattoo Studio", "🖋️"],
    ["Customs Office", "🛃"], ["Spa / Bathhouse", "🧖"], ["Yalda Night", "🕯️"], ["Circus", "🎪"],
    ["Robot", "🤖"], ["Holiday / Festival", "🎊"], ["Ramadan", "🌙"], ["Ramadan Iftar", "🍽️"],
    ["Newroz", "🔥"], ["Eid Morning", "🤝"], ["Eid Sacrifice", "🐐"], ["New Year's Eve", "🎆"],
    ["Spring", "🌷"], ["Summer", "☀️"], ["Autumn", "🍂"], ["Winter", "❄️"],
    ["Yalda Night (Tea)", "🫖"], ["Construction Site", "🏗️"], ["Sewing Workshop", "🧵"], ["Chemistry Lab", "🧪"],
    ["News Office", "📰"], ["Farm", "🚜"], ["Watch Repair Shop", "⏰"], ["Online Delivery", "🛵"],
    ["Mobile Repair Shop", "📱"], ["TikTok", "📲"], ["Chocolate Factory", "🍫"], ["Costume Shop", "🎭"],
    ["Goat Festival", "🐐"], ["YouTuber", "🎥"], ["Simit / Pastry Shop", "🥐"], ["Puzzle Place", "🧩"],
    ["Ice Cream Factory", "🍨"], ["TV Commercial", "📺"], ["Old Music Instruments Shop", "📻"], ["Gym", "🦾"],
    ["Home Supplies Shop", "🥄"], ["Old Singer", "🎤"], ["Sleepy Student", "😴"], ["Weightlifting Gym", "🏋️"],
    ["Women's Clothing Shop", "👗"], ["Cooking Class", "🍳"], ["Pastry Factory", "🧁"], ["Horror Movie", "🍿"],
    ["Atomic Bomb", "🌍"],
  ],
};

// A broad category per location (same order/index as LOCATIONS.en / LOCATIONS.ckb),
// used to give the Spy a vague clue in Pass & Play mode — not the topic itself,
// just enough that a sharp spy has a fighting chance.
const CATEGORY_OF = [
  "transport", "shopping", "health", "education", "food", "religion", "shopping", "transport", "transport", "fitness",
  "entertainment", "entertainment", "nature", "safety", "transport", "education", "entertainment", "shopping", "industry", "transport",
  "education", "nature", "media", "shopping", "food", "nature", "safety", "home", "religion", "nature",
  "nature", "transport", "safety", "entertainment", "entertainment", "media", "nature", "nature", "shopping", "arts",
  "health", "health", "home", "fitness", "entertainment", "food", "food", "entertainment", "shopping", "food",
  "fitness", "personalcare", "transport", "entertainment", "entertainment", "food", "shopping", "entertainment", "media", "personalcare",
  "transport", "personalcare", "festival", "entertainment", "media", "festival", "festival", "festival", "festival", "festival",
  "festival", "festival", "festival", "festival", "festival", "festival", "festival", "industry", "industry", "industry",
  "media", "nature", "shopping", "transport", "shopping", "media", "food", "shopping", "festival", "media",
  "food", "entertainment", "food", "media", "arts", "fitness", "shopping", "arts", "education", "fitness",
  "shopping", "food", "food", "entertainment", "media",
];

const CATEGORY_HINTS = {
  ckb: {
    transport: "شوێنێکە پەیوەندی بە گواستنەوە و گەشتەوە هەیە.",
    health: "شوێنێکە پەیوەندی بە تەندروستی و چاودێرییەوە هەیە.",
    education: "شوێنێکە پەیوەندی بە فێربوون و خوێندنەوە هەیە.",
    food: "شوێنێکە پەیوەندی بە خواردن و خواردنەوەوە هەیە.",
    religion: "شوێنێکی ئایینییە.",
    shopping: "شوێنێکە بۆ کڕین و فرۆشتن.",
    industry: "شوێنێکە پەیوەندی بە کار و بەرهەمهێنانەوە هەیە.",
    safety: "شوێنێکە پەیوەندی بە یاسا و ئاسایشەوە هەیە.",
    entertainment: "شوێنێکە بۆ کاتبەسەربردن و خۆشی.",
    nature: "شوێنێکی سروشتییە، لە دەرەوە.",
    media: "شوێنێکە پەیوەندی بە میدیا یان تەکنەلۆژیاوە هەیە.",
    arts: "شوێنێکە پەیوەندی بە هونەر و مۆسیقاوە هەیە.",
    fitness: "شوێنێکە بۆ وەرزش و بەهێزکردنی لەش.",
    personalcare: "شوێنێکە بۆ خۆڕازاندنەوە و چاودێری تاکەکەسی.",
    festival: "کاتێکی تایبەت یان جەژنە لە ساڵدا.",
    home: "پەیوەندی بە ژیانی ماڵەوە و خێزانەوە هەیە.",
  },
  en: {
    transport: "Somewhere connected to travel or transport.",
    health: "Somewhere connected to health and care.",
    education: "Somewhere connected to learning.",
    food: "Somewhere connected to food or drink.",
    religion: "A place of worship.",
    shopping: "Somewhere for buying or selling things.",
    industry: "Somewhere connected to work or production.",
    safety: "Somewhere connected to safety or law.",
    entertainment: "Somewhere for fun or entertainment.",
    nature: "A natural, outdoor place.",
    media: "Somewhere connected to media or technology.",
    arts: "Somewhere connected to art or music.",
    fitness: "Somewhere for sport or exercise.",
    personalcare: "Somewhere for personal care or grooming.",
    festival: "A special time or celebration of the year.",
    home: "Connected to home or family life.",
  },
};

// ---------------------------------------------------------------------------
// UI text, in Kurdish (Sorani) and English
// ---------------------------------------------------------------------------
const T = {
  ckb: {
    dir: "rtl",
    appTitle: "بیدۆزەرەوە",
    tagline: "یاریەکی کۆمەڵایەتیی وێنەکێشانە. هەموو یاریزانان شوێنێکی نهێنی دەبینن جگە لە یەک کەس کە سیخوڕەکەیە — کاتژمێرێک بۆ وێنەکێشان، نۆرە بە خۆکاری دەگوازرێتەوە. سیخوڕەکەیش دەبێت خۆی بشارێتەوە.",
    modeLabel: "دۆخی یاری",
    modeClassicTitle: "دەست بەدەست",
    modeClassicDesc: "هەر یاریزان بە تەنها وێنەی خۆی دەکێشێت.",
    modeRelayTitle: "تەختەی هاوبەش",
    modeRelayDesc: "یەک تەختە، هەموویان بەیەکەوە وێنە دەکێشن.",
    playerCount: (n) => `ژمارەی یاریزانان: ${n}`,
    turnsPerPlayer: (n) => `ژمارەی نۆرە بۆ هەر یاریزان: ${n}`,
    totalLines: (n) => `کۆی هێڵەکان: ${n}`,
    namesLabel: "ناوی یاریزانەکان",
    randomizeAllBtn: "هەموو بگۆڕە",
    namePlaceholder: (i) => `ناوی یاریزانی ${i}`,
    boardLabel: "تەختەی وێنەکێشان",
    boardWhite: "تەختەی سپی",
    boardBlack: "تەختەی ڕەش",
    timerLabel: "کاتژمێری وێنەکێشان",
    timerOff: "کوژاوە",
    timerUnit: "چ",
    startBtn: "دەستپێکردن",
    startWarning: "کەمترین ٣ یاریزان پێویستە بۆ دەستپێکردن.",
    namesHint: "ئەگەر ناوێک بەتاڵ بێت یان دیسی 🎲 دابگرێت، ناوێکی گاڵتەجاری بۆ دەبڕدرێت.",
    passDeviceLabel: "مۆبایل بدە بە",
    playerOfTotal: (i, n) => `یاریزانی ${i} لە ${n} — کەسی تر نابێت ئەم شاشەیە ببینێت.`,
    tapReveal: "دەست لێبدە بۆ بینینی نهێنیەکەت",
    youAreSpy: "تۆ سیخوڕەکەیت",
    spyHint: "بە وردی سەیری وێنەکان بکە و خۆت بشارەوە.",
    spyClueLabel: "کلیلی گشتی بۆ تۆ",
    locationHint: "کلیلێک وێنا بکە — بۆ هاوڕێکانت ڕوون بێت، بۆ سیخوڕەکە تێکەڵ بێت.",
    gotItReady: "تێگەیشتم، ئامادەم",
    classicDrawIntro: "وێنە تایبەتیەکەت بکێشە.",
    relayDrawIntro: "تۆ تەنها یەک هێڵ زیاد دەکەیت بۆ تەختەی هاوبەش.",
    startDrawingBtn: (name) => `من ${name}م، دەست بە وێنەکێشان دەکەم`,
    reminderSpy: "🕵️ تۆ سیخوڕەکەیت",
    submitDrawing: "ناردنی وێنە",
    relayStrokeHint: "یەک هێڵ بکێشە — کاتێک پەنجەت هەڵدەگریت، نۆرە بەخۆکاری بۆ یاریزانی داهاتوو دەگوازرێتەوە.",
    lineLabel: "هێڵ",
    turnLabel: "نۆرەی",
    homeBtn: "سەرەکی",
    galleryLabel: "پێشانگا",
    galleryTitle: "سەیری وێنەکان بکە",
    gallerySubtitle: "مۆبایلەکە بگوازەوە و باسی بکەن — دواتر دەنگ بدەن بۆ سیخوڕەکە.",
    sharedBoardLabel: "تەختەی هاوبەش",
    turnOrderLabel: "ڕیزبەندی نۆرەکان:",
    startVotingBtn: "دەستپێکردنی دەنگدان",
    whoIsSpy: "پێت وایە کێ سیخوڕەکەیە؟",
    roundResult: (n) => `ئەنجامی خولی ${n}`,
    playersWin: "یاریزانەکان بردیانەوە!",
    spyWins: "سیخوڕەکە بردیەوە!",
    locationWasLabel: "شوێنەکە ئەمە بوو",
    spyWasLabel: "سیخوڕەکە ئەمە بوو",
    votesLabel: "دەنگەکان",
    playAgainBtn: "دووبارە یاریکردن، هەمان یاریزان",
    roundsLabel: "ژمارەی خولەکان",
    roundOf: (n, t) => `خولی ${n} لە ${t}`,
    scoreboardLabel: "خاڵەکان",
    pointsShort: "خاڵ",
    nextRoundBtn: "خولی داهاتوو",
    newMatchBtn: "یاریەکی نوێ، هەمان یاریزان",
    gameOverTitle: "یاری تەواو بوو!",
    finalWinnerLabel: "براوەی کۆتایی",
    finalWinnersLabel: "براوەکانی کۆتایی (یەکسان)",
    spyCaughtTitle: "سیخوڕ گیرا! 🕵️",
    spyGuessIntro: "دوا هەل: ئەگەر شوێنە نهێنییەکە بزانیت، ٢ خاڵ دەبەیتەوە.",
    spyGuessPass: "مۆبایلەکە بدە بە سیخوڕ",
    spyGuessWaiting: (name) => `${name} هەوڵ دەدات شوێنەکە بزانێت...`,
    spyGuessedRight: (place) => `سیخوڕ شوێنەکەی زانی: «${place}» — +٢ خاڵ`,
    spyGuessedWrong: (place) => `سیخوڕ هەڵەی کرد: «${place}»`,
    spyNoGuess: "سیخوڕ هیچ شوێنێکی هەڵنەبژارد.",
    newGameBtn: "یاریەکی نوێ",
    playerDefault: (i) => `یاریزانی ${i}`,
    langToggle: "English",
    // -- how to play --
    howToBtn: "چۆن یاری بکەم؟",
    howToDesc: "ڕێنمایی و ڕۆڵەکانی یاری",
    howToTitle: "ڕێنمایی یاریکردن",
    howToClose: "تێگەیشتم",
    howTo: [
      { title: "🎯 ئامانجی یاری", items: [
        "هەموو یاریزانان یەک شوێنی نهێنی دەزانن، تەنها یەک کەس نەبێت: سیخوڕ.",
        "هەمووان وێنەیەک دەکێشن پەیوەست بە شوێنەکە، پاشان دەنگ دەدەن بۆ دۆزینەوەی سیخوڕ.",
      ] },
      { title: "🎭 ڕۆڵەکان", items: [
        "👥 یاریزان: شوێنەکە دەزانیت. شتێک بکێشە کە پەیوەندی بە شوێنەکەوە هەبێت — بەڵام زۆر ڕوونی مەکە، با سیخوڕ شوێنەکە نەزانێت.",
        "🕵️ سیخوڕ: شوێنەکە نازانیت. سەیری وێنەکانی ئەوانی تر بکە، شتێک بکێشە کە لەگەڵیان بگونجێت و خۆت بشارەوە.",
      ] },
      { title: "📱 یاری لەسەر یەک مۆبایل", numbered: true, items: [
        "ژمارەی یاریزانان (٣ تا ١٠) و ناوەکان دابنێ، پاشان «دەستپێکردن» دابگرە.",
        "مۆبایلەکە بە نۆرە بدە بە هەر یاریزانێک. دەست لە کارتەکە بدە، نهێنیەکەت ببینە و بە کەسی تری پیشان مەدە.",
        "هەر یاریزانێک بە نۆرە وێنەکەی دەکێشێت و دەینێرێت. سیخوڕ کلیلێکی گشتی وەردەگرێت بۆ یارمەتی.",
        "هەمووان پێکەوە سەیری وێنەکان دەکەن و باسی دەکەن.",
        "مۆبایلەکە بە نۆرە دەگوازرێتەوە و هەر کەسێک دەنگ دەدات بۆ ئەو کەسەی پێی وایە سیخوڕە.",
      ] },
      { title: "🌐 یاری ئۆنلاین", numbered: true, items: [
        "یەک کەس «دروستکردنی ژوور» دادەگرێت و کۆدە ٤ پیتییەکە دەدات بە هاوڕێکانی.",
        "ئەوانی تر «چوونە ژوورێک» دادەگرن و کۆدەکە دەنووسن. لانیکەم ٣ کەس پێویستە.",
        "خاوەنی ژوور دۆخی یاری و کات هەڵدەبژێرێت و یاریەکە دەست پێدەکات.",
        "هەر کەسێک لەسەر مۆبایلی خۆی نهێنیەکەی دەبینێت و «ئامادەم» دادەگرێت.",
        "هەمووان لە یەک کاتدا وێنە دەکێشن و دەینێرن. ئەگەر کات تەواو بێت، وێنەکە خۆکارانە دەنێردرێت.",
        "لە دۆخی «دەست بەدەست»دا، سیخوڕ تەنها یەک جار دەتوانێت بۆ ٥ چرکە بە زیندوویی سەیری وێنەکێشانی یاریزانێک بکات.",
        "پاشان وێنەکان پیشان دەدرێن و هەر کەسێک لە مۆبایلی خۆیەوە دەنگ دەدات.",
      ] },
      { title: "🎨 دوو دۆخی یاری", items: [
        "دەست بەدەست: هەر یاریزانێک وێنەی تایبەتی خۆی دەکێشێت.",
        "تەختەی هاوبەش: هەمووان بە نۆرە لەسەر یەک تەختە دەکێشن — لە هەر نۆرەیەکدا تەنها یەک هێڵ.",
      ] },
      { title: "🏆 خاڵەکان و براوە", items: [
        "ئەگەر زۆرترین دەنگ بۆ سیخوڕ بێت، سیخوڕ گیراوە: هەر یاریزانێک ١ خاڵ وەردەگرێت.",
        "ئەوەی دەنگی بۆ سیخوڕی ڕاستەقینە دابێت: ١ خاڵی زیاتر.",
        "ئەگەر سیخوڕ نەگیرێت (یان دەنگەکان یەکسان بن): سیخوڕ ٣ خاڵ وەردەگرێت.",
        "ئەگەر سیخوڕ گیرا، دوا هەلێکی هەیە شوێنەکە بزانێت — ئەگەر ڕاست بێت، ٢ خاڵ وەردەگرێت.",
        "لە هەر خولێکدا شوێنێکی نوێ دیاری دەکرێت کە پێشتر نەهاتبێت.",
        "پێش دەستپێکردن ژمارەی خولەکان هەڵبژێرە (٣، ٥ یان ٧). لە کۆتاییدا ئەوەی زۆرترین خاڵی هەبێت براوەیە 👑",
      ] },
    ],
    // -- online --
    menuTitle: "بیدۆزەرەوە",
    heroSub: "وێنە بکێشە و سیخوڕەکە بدۆزەرەوە",
    playOfflineTitle: "یاری لەسەر یەک مۆبایل",
    playOfflineDesc: "مۆبایلەکە بگۆڕنەوە نێوان یاریزانان.",
    playOnlineTitle: "یاری ئۆنلاین",
    playOnlineDesc: "هەر یاریزان مۆبایلی خۆی بەکاردەهێنێت.",
    createRoomBtn: "دروستکردنی ژوور",
    joinRoomBtn: "چوونە ژوورێک",
    createRoomDesc: "ژوورێکی نوێ دروست بکە و کۆدەکە بدە بە هاوڕێکانت.",
    joinRoomDesc: "کۆدی ژووری هاوڕێکەت بنووسە و بچۆ ژوورەوە.",
    yourNameLabel: "ناوت",
    yourNamePlaceholder: "ناوت بنووسە",
    enterCodeLabel: "کۆدی ژوور",
    codePlaceholder: "بۆ نموونە X7K9",
    createBtn: "دروستکردن",
    joinBtn: "چوونەژوورەوە",
    netBack: "گەڕانەوە",
    roomCodeLabel: "کۆدی ژوورەکەت",
    shareCodeHint: "ئەم کۆدە بدە بە هاوڕێکانت بۆ چوونە ژوورەوە.",
    lobbyPlayersLabel: (n) => `یاریزانان (${n})`,
    lobbyWaitingHost: "چاوەڕوانی دەستپێکردنی خاوەنی ژوور بە.",
    startOnlineBtn: "دەستپێکردنی یاری",
    notEnoughOnline: "کەمترین ٣ یاریزان پێویستە.",
    roomNotFound: "ژوورێک بەم کۆدە نەدۆزرایەوە.",
    roomAlreadyStarted: "ئەم یاریە پێشتر دەستی پێکردووە.",
    roomFull: "ژوورەکە پڕە.",
    missingStorage: "پەیوەندی بە داتابەیسەوە ڕێکنەخراوە. تکایە کلیلەکانی Supabase زیاد بکە.",
    readyBtn: "ئامادەم",
    waitingReady: (x, n) => `چاوەڕوانی ئامادەبوون... (${x}/${n})`,
    waitingSubmit: (x, n) => `چاوەڕوانی وێنەکان... (${x}/${n})`,
    waitingVotes: (x, n) => `چاوەڕوانی دەنگەکان... (${x}/${n})`,
    yourTurnLabel: "نۆرەی تۆیە",
    waitingTurnOf: (name) => `چاوەڕوانی ${name}`,
    leaveRoomBtn: "بەجێهێشتنی ژوور",
    hostOnlyNote: "تەنها خاوەنی ژوور دەتوانێت ڕێکخستنەکان بگۆڕێت.",
    peekBtn: "چاودێری یاریزانێک",
    peekPickTitle: "کێ دەتەوێت تەماشای بکەیت؟",
    peekWatching: (name) => `تەماشاکردنی ${name}...`,
    peekNothingYet: "هێشتا هیچی نەکێشاوە.",
    peekConnecting: "پەیوەندی دەگرێت...",
    reconnecting: "گەڕانەوە بۆ ژوورەکە...",
    netConnError: "پەیوەندی بە ئینتەرنێتەوە نییە. دووبارە هەوڵ بدەرەوە.",
    closeGameBtn: "کۆتایی یاری",
    closeGameConfirm: "دڵنیایت؟ هەموو یاریزانان دەگەڕێنەوە بۆ ژوورەکە.",
    netCancelBtn: "پاشگەزبوونەوە",
  },
  en: {
    dir: "ltr",
    appTitle: "Bidozerawa",
    tagline: "A social drawing party game. Everyone sees a secret location except one person — the Spy. Draw a clue, keep the timer in mind, and figure out who's hiding among you.",
    modeLabel: "Game Mode",
    modeClassicTitle: "Pass & Play",
    modeClassicDesc: "Each player draws their own private sketch.",
    modeRelayTitle: "Shared Board",
    modeRelayDesc: "One canvas — everyone draws on it together.",
    playerCount: (n) => `Players: ${n}`,
    turnsPerPlayer: (n) => `Turns per player: ${n}`,
    totalLines: (n) => `Total lines: ${n}`,
    namesLabel: "Player names",
    randomizeAllBtn: "Shuffle all",
    namePlaceholder: (i) => `Player ${i} name`,
    boardLabel: "Drawing board",
    boardWhite: "Light board",
    boardBlack: "Dark board",
    timerLabel: "Drawing timer",
    timerOff: "Off",
    timerUnit: "s",
    startBtn: "Start Game",
    startWarning: "Need at least 3 players to start.",
    namesHint: "Leave a name blank, or tap 🎲, and we'll assign a funny one.",
    passDeviceLabel: "Pass the device to",
    playerOfTotal: (i, n) => `Player ${i} of ${n} — no one else should see this screen.`,
    tapReveal: "Tap to reveal your secret",
    youAreSpy: "You are the Spy",
    spyHint: "Watch the drawings closely and blend in.",
    spyClueLabel: "A general clue, for you",
    locationHint: "Draw a clue — clear to allies, vague to the spy.",
    gotItReady: "Got it, I'm ready",
    classicDrawIntro: "Draw your private sketch.",
    relayDrawIntro: "You'll add exactly one stroke to the shared board.",
    startDrawingBtn: (name) => `I'm ${name}, start drawing`,
    reminderSpy: "🕵️ You are the Spy",
    submitDrawing: "Submit drawing",
    relayStrokeHint: "Draw one line — lifting your finger passes the turn to the next player automatically.",
    lineLabel: "Line",
    turnLabel: "Turn",
    homeBtn: "Home",
    galleryLabel: "Gallery",
    galleryTitle: "Study the drawings",
    gallerySubtitle: "Pass the device around and talk it over — then vote for the spy.",
    sharedBoardLabel: "Shared board",
    turnOrderLabel: "Turn order:",
    startVotingBtn: "Start voting",
    whoIsSpy: "Who do you think is the spy?",
    roundResult: (n) => `Round ${n} result`,
    playersWin: "Players win!",
    spyWins: "The Spy wins!",
    locationWasLabel: "The location was",
    spyWasLabel: "The spy was",
    votesLabel: "Votes",
    playAgainBtn: "Play again, same players",
    roundsLabel: "Number of rounds",
    roundOf: (n, t) => `Round ${n} of ${t}`,
    scoreboardLabel: "Points",
    pointsShort: "pts",
    nextRoundBtn: "Next round",
    newMatchBtn: "New match, same players",
    gameOverTitle: "Game over!",
    finalWinnerLabel: "Final winner",
    finalWinnersLabel: "Final winners (tie)",
    spyCaughtTitle: "The spy was caught! 🕵️",
    spyGuessIntro: "Last chance: guess the secret place to win 2 points.",
    spyGuessPass: "Give the phone to the spy",
    spyGuessWaiting: (name) => `${name} is trying to guess the place...`,
    spyGuessedRight: (place) => `The spy guessed the place: "${place}" — +2 points`,
    spyGuessedWrong: (place) => `The spy guessed wrong: "${place}"`,
    spyNoGuess: "The spy didn't pick a place.",
    newGameBtn: "New game",
    playerDefault: (i) => `Player ${i}`,
    langToggle: "کوردی",
    // -- how to play --
    howToBtn: "How to play?",
    howToDesc: "Rules and roles of the game",
    howToTitle: "How to play",
    howToClose: "Got it",
    howTo: [
      { title: "🎯 The goal", items: [
        "Everyone knows the same secret place — except one person: the Spy.",
        "Everyone draws something about the place, then you all vote to find the Spy.",
      ] },
      { title: "🎭 The roles", items: [
        "👥 Player: you know the place. Draw something connected to it — but not too obvious, so the Spy can't guess it.",
        "🕵️ Spy: you don't know the place. Watch the others' drawings, draw something that fits in, and don't get caught.",
      ] },
      { title: "📱 Play on one device", numbered: true, items: [
        "Set the number of players (3 to 10) and their names, then press Start.",
        "Pass the phone to each player in turn. Tap the card, see your secret, and don't show it to anyone.",
        "Each player draws their picture in turn and sends it. The Spy gets a general clue to help.",
        "Look at all the drawings together and talk about them.",
        "Pass the phone around again — each person votes for who they think the Spy is.",
      ] },
      { title: "🌐 Play online", numbered: true, items: [
        "One person presses \"Create a room\" and shares the 4-letter code with friends.",
        "Others press \"Join a room\" and type the code. You need at least 3 people.",
        "The room host picks the game mode and timer, then starts the game.",
        "Everyone sees their own secret on their own phone and presses \"I'm ready\".",
        "Everyone draws at the same time and sends it. If time runs out, the drawing is sent automatically.",
        "In Pass & Play mode, the Spy can watch one player draw live for 5 seconds — only once.",
        "Then the drawings are shown and everyone votes from their own phone.",
      ] },
      { title: "🎨 Two game modes", items: [
        "Pass & Play: each player draws their own picture.",
        "Shared Board: everyone draws on one board, taking turns — one line per turn.",
      ] },
      { title: "🏆 Points and the winner", items: [
        "If the Spy gets the most votes, the Spy is caught: every player gets 1 point.",
        "Everyone who voted for the real Spy gets 1 more point.",
        "If the Spy is not caught (or the votes are tied): the Spy gets 3 points.",
        "If the Spy is caught, they get one last chance to guess the place — a right guess gives them 2 points.",
        "Every round has a new secret place that hasn't been used yet.",
        "Before starting, choose the number of rounds (3, 5 or 7). At the end, whoever has the most points wins 👑",
      ] },
    ],
    // -- online --
    menuTitle: "Bidozerawa",
    heroSub: "Draw it, then catch the spy",
    playOfflineTitle: "Play on one device",
    playOfflineDesc: "Pass the phone between players.",
    playOnlineTitle: "Play online",
    playOnlineDesc: "Everyone uses their own phone.",
    createRoomBtn: "Create a room",
    joinRoomBtn: "Join a room",
    createRoomDesc: "Start a new room and share the code with friends.",
    joinRoomDesc: "Type a friend's room code to jump in.",
    yourNameLabel: "Your name",
    yourNamePlaceholder: "Type your name",
    enterCodeLabel: "Room code",
    codePlaceholder: "e.g. X7K9",
    createBtn: "Create",
    joinBtn: "Join",
    netBack: "Back",
    roomCodeLabel: "Your room code",
    shareCodeHint: "Share this code with friends so they can join.",
    lobbyPlayersLabel: (n) => `Players (${n})`,
    lobbyWaitingHost: "Waiting for the host to start.",
    startOnlineBtn: "Start Game",
    notEnoughOnline: "Need at least 3 players.",
    roomNotFound: "No room found with that code.",
    roomAlreadyStarted: "That game has already started.",
    roomFull: "That room is full.",
    missingStorage: "Database isn't configured. Add your Supabase keys to get online play working.",
    readyBtn: "I'm ready",
    waitingReady: (x, n) => `Waiting for everyone... (${x}/${n})`,
    waitingSubmit: (x, n) => `Waiting for drawings... (${x}/${n})`,
    waitingVotes: (x, n) => `Waiting for votes... (${x}/${n})`,
    yourTurnLabel: "Your turn",
    waitingTurnOf: (name) => `Waiting for ${name}`,
    leaveRoomBtn: "Leave room",
    hostOnlyNote: "Only the host can change these settings.",
    peekBtn: "Watch a player",
    peekPickTitle: "Who do you want to watch?",
    peekWatching: (name) => `Watching ${name}...`,
    peekNothingYet: "They haven't drawn anything yet.",
    peekConnecting: "Connecting...",
    reconnecting: "Getting you back into the room...",
    netConnError: "Couldn't connect. Check your internet and try again.",
    closeGameBtn: "End game",
    closeGameConfirm: "End the game for everyone and go back to the lobby?",
    netCancelBtn: "Cancel",
  },
};

const TIMER_OPTIONS = [0, 30, 60, 90, 120, 180];
const PEN_COLORS = ["#F3EFE6", "#F5B426", "#52C9BD", "#E1594F", "#8C8CF0", "#2EC4B6", "#F2C14E", "#14111F"];
const BRUSH_SIZES = [4, 9, 16];
// fixed colors for the first four players; anyone beyond that gets a
// randomly assigned color (picked once per game, stays consistent)
const FIXED_PLAYER_COLORS = ["#2F80ED", "#EB5757", "#27AE60", "#F2C14E"]; // blue, red, green, yellow
const RANDOM_COLOR_POOL = ["#9B51E0", "#F2994A", "#56CCF2", "#F471B5", "#6EE7B7", "#F5B426"];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildPlayerColors(count) {
  const colors = FIXED_PLAYER_COLORS.slice(0, count);
  const extra = count - FIXED_PLAYER_COLORS.length;
  if (extra > 0) {
    const pool = shuffle(RANDOM_COLOR_POOL);
    for (let i = 0; i < extra; i++) colors.push(pool[i % pool.length]);
  }
  return colors;
}

// Funny placeholder names for players who don't want to type their own
// Random player names: one simple funny word each — an animal, a car, or a
// food. No adjectives, so they sound natural in both languages.
const FUNNY_NAMES = {
  ckb: [
    // animals
    "پشیلە", "مەیموون", "پەنگوین", "زەڕافە", "پاندا", "کیسەڵ", "کانگەرۆ", "کوندەپەپوو",
    "مراوی", "ورچ", "تیمساح", "سمۆرە", "فیل", "ڕێوی", "کەروێشک", "هەڵۆ",
    // cars
    "فێراری", "لامبۆرگینی", "پۆرشە", "تەسلا", "پرادۆ", "لاندکروزەر", "هەمەر", "مێرسیدس",
    "کۆرۆلا", "سۆناتا",
    // food & funny things
    "دۆڵمە", "کەباب", "فەلافل", "پاقلاوە", "پیتزا", "بەستەنی", "پەتاتە", "تەماتە",
    "شووتی", "باینجان", "شەلغەم", "کێک",
  ],
  en: [
    // animals
    "Cat", "Monkey", "Penguin", "Giraffe", "Panda", "Turtle", "Kangaroo", "Owl",
    "Duck", "Bear", "Crocodile", "Squirrel", "Elephant", "Fox", "Rabbit", "Llama",
    // cars
    "Ferrari", "Lamborghini", "Porsche", "Tesla", "Prado", "Hummer", "Mercedes", "Corolla",
    "Sonata", "Beetle",
    // food & funny things
    "Dolma", "Kebab", "Falafel", "Baklava", "Pizza", "Donut", "Potato", "Tomato",
    "Watermelon", "Eggplant", "Pickle", "Pancake",
  ],
};

function pickFunnyName(lang, usedNames) {
  const pool = FUNNY_NAMES[lang];
  const available = pool.filter((n) => !usedNames.includes(n));
  if (available.length > 0) return available[rand(available.length)];
  // pool exhausted — add a number so it's still unique-ish
  return `${pool[rand(pool.length)]} ${rand(90) + 10}`;
}

function rand(n) { return Math.floor(Math.random() * n); }

// ---------------------------------------------------------------------------
// Online rooms: one row per room in Supabase. Phones get changes in real time
// (plus a slow safety poll) and update only the piece they changed.
// ---------------------------------------------------------------------------
const ROOM_CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I
function genRoomCode() {
  let c = "";
  for (let i = 0; i < 4; i++) c += ROOM_CODE_CHARS[rand(ROOM_CODE_CHARS.length)];
  return c;
}

// loadRoom: the room object, null when no such room exists, or undefined when
// it could not be checked (network error) — callers must not treat a failed
// check as "room gone".
async function loadRoom(code) {
  if (!supabase) return undefined;
  try {
    const { data, error } = await supabase.from("rooms").select("data").eq("code", code).maybeSingle();
    if (error) return undefined;
    if (!data) return null;
    return data.data;
  } catch (e) {
    return undefined;
  }
}
// Every saved version gets a stamp larger than the one before it, so phones can
// always tell a newer room from an older one, whatever their clocks say.
function nextStamp(prev) { return Math.max(Date.now(), (Number(prev) || 0) + 1); }
async function saveRoom(obj) {
  obj.updatedAt = nextStamp(obj.updatedAt);
  if (!supabase) return false;
  try {
    const { error } = await supabase.from("rooms").upsert({ code: obj.code, data: obj, updated_at: new Date().toISOString() });
    return !error;
  } catch (e) {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Partial room updates. Each one changes only its own piece of the room on the
// server (supabase-update-2.sql), so two phones saving at the same moment can
// never erase each other's drawing, vote or "ready". If those SQL functions are
// not installed yet, it falls back to read-change-save of the whole room.
// ---------------------------------------------------------------------------
let rpcMode = "unknown"; // unknown | rpc | fallback
function isMissingFnError(error) {
  const t = `${(error && error.code) || ""} ${(error && error.message) || ""}`;
  return /PGRST202|42883|could not find the function|function .* does not exist/i.test(t);
}
async function callRpc(name, args) {
  if (!supabase || rpcMode === "fallback") return { ok: false, fallback: true };
  try {
    const { data, error } = await supabase.rpc(name, args);
    if (!error) { rpcMode = "rpc"; return { ok: true, data }; }
    if (isMissingFnError(error)) { rpcMode = "fallback"; return { ok: false, fallback: true }; }
    return { ok: false };
  } catch (e) {
    return { ok: false };
  }
}
async function roomSetPath(code, path, value) {
  const r = await callRpc("room_set_path", { p_code: code, p_path: path, p_value: value });
  if (r.ok) return r.data !== false;
  if (!r.fallback) return false;
  const fresh = await loadRoom(code);
  if (!fresh) return false;
  let node = fresh;
  for (let i = 0; i < path.length - 1; i++) {
    if (!node[path[i]] || typeof node[path[i]] !== "object" || Array.isArray(node[path[i]])) node[path[i]] = {};
    node = node[path[i]];
  }
  node[path[path.length - 1]] = value;
  return saveRoom(fresh);
}
async function roomMerge(code, patch, guardKey = null, guardVal = null) {
  const r = await callRpc("room_merge", {
    p_code: code, p_patch: patch,
    p_guard_key: guardKey, p_guard_val: guardVal == null ? null : String(guardVal),
  });
  if (r.ok) return r.data !== false;
  if (!r.fallback) return false;
  const fresh = await loadRoom(code);
  if (!fresh) return false;
  if (guardKey && String(fresh[guardKey]) !== String(guardVal)) return false;
  Object.assign(fresh, patch);
  return saveRoom(fresh);
}
async function roomAddPlayer(code, player) {
  const r = await callRpc("room_add_player", { p_code: code, p_player: player });
  if (r.ok) return r.data !== false;
  if (!r.fallback) return false;
  const fresh = await loadRoom(code);
  if (!fresh || fresh.phase !== "lobby") return false;
  const list = fresh.players || [];
  if (list.some((p) => p.id === player.id)) return true;
  if (list.length >= 10) return false;
  fresh.players = [...list, player];
  return saveRoom(fresh);
}

// A player leaves. In the lobby they're taken off the list; during a game
// they're marked as gone (so nobody waits for them). If the host leaves, the
// next player becomes host. When the last player leaves, the whole room —
// points and everything — is deleted from the server.
async function roomLeave(code, playerId) {
  const r = await callRpc("room_leave", { p_code: code, p_id: playerId });
  if (r.ok || !r.fallback) return;
  const fresh = await loadRoom(code);
  if (!fresh) return;
  const left = { ...(fresh.left || {}) };
  if (fresh.phase === "lobby") fresh.players = (fresh.players || []).filter((p) => p.id !== playerId);
  else left[playerId] = true;
  fresh.left = left;
  const staying = (fresh.players || []).filter((p) => !left[p.id]);
  if (staying.length === 0) {
    try { await supabase.from("rooms").delete().eq("code", code); } catch (e) { /* ignore */ }
    return;
  }
  if (fresh.hostId === playerId) fresh.hostId = staying[0].id;
  await saveRoom(fresh);
}
// Deletes rooms nobody has used for a few hours (phones closed without
// pressing Leave). Runs quietly whenever someone creates a room.
function cleanupOldRooms() {
  callRpc("cleanup_old_rooms", {});
}

// Identifies one game in a room (changes on every Start / Play again), so
// remembered actions from an earlier game are never replayed into a new one.
function gameKeyOf(r) {
  if (!r) return "";
  return r.gameId || `legacy:${r.round}:${r.spyIndex}:${r.locIndex}`;
}
function newGameId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function readyCountOf(r) {
  if (!r) return 0;
  return new Set([...(r.readyIds || []), ...Object.keys(r.ready || {})]).size;
}
function isReadyIn(r, id) {
  return !!r && ((r.readyIds || []).includes(id) || !!(r.ready || {})[id]);
}

// ---------------------------------------------------------------------------
// Saved on the phone, so a refresh puts you back where you were.
// ---------------------------------------------------------------------------
const SESSION_KEY = "bz-session-v1";
const OFFLINE_KEY = "bz-offline-v1";
const PENDING_KEY = "bz-pending-v1";
const WIP_KEY = "bz-wip-v1";
function readJSON(key) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch (e) { return null; }
}
function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
}
function removeKey(key) {
  try { localStorage.removeItem(key); } catch (e) { /* ignore */ }
}
// Who this tab is. Kept per tab (sessionStorage) so two tabs on one computer
// are two different players. A brand-new tab only takes over the saved
// session if no other open tab is using it right now (e.g. the phone's
// browser closed the tab in the background).
const TAB_KEY = "bz-tab-v1";
const ALIVE_PREFIX = "bz-alive-";
function readTab() {
  try { const v = sessionStorage.getItem(TAB_KEY); return v ? JSON.parse(v) : null; } catch (e) { return null; }
}
function writeTab(v) {
  try { sessionStorage.setItem(TAB_KEY, JSON.stringify(v)); } catch (e) { /* ignore */ }
}
function pickSession() {
  const shared = readJSON(SESSION_KEY) || {};
  const tab = readTab();
  if (tab && tab.myId) return { ...shared, ...tab };
  const aliveAt = shared.myId ? Number(readJSON(ALIVE_PREFIX + shared.myId)) || 0 : 0;
  if (shared.myId && Date.now() - aliveAt > 6000) return shared; // nobody else is using it
  // another tab is using that player — this tab is a new player
  // (a one-device game is on this phone, not tied to a player, so it comes back)
  return { lang: shared.lang, myName: shared.myName, appMode: shared.appMode === "offline" ? "offline" : "menu" };
}
const SAVED_SESSION = pickSession();
const SAVED_OFFLINE = readJSON(OFFLINE_KEY) || {};

// The spy's look at another player's board.
const PEEK_MS = 5000;
// After the timer runs out, the host waits this long for late drawings
// (e.g. a phone that was refreshing) before showing the gallery anyway.
const LATE_GRACE_MS = 10000;

// A small JPEG of the board for the live spy view (light enough to stream).
let peekScratch = null;
function captureSmall(canvas, bg) {
  if (!canvas || !canvas.width || !canvas.height) return null;
  const scale = Math.min(1, 360 / canvas.width);
  const w = Math.max(1, Math.round(canvas.width * scale));
  const h = Math.max(1, Math.round(canvas.height * scale));
  if (!peekScratch) peekScratch = document.createElement("canvas");
  peekScratch.width = w;
  peekScratch.height = h;
  const x = peekScratch.getContext("2d");
  x.fillStyle = bg;
  x.fillRect(0, 0, w, h);
  x.drawImage(canvas, 0, 0, w, h);
  return peekScratch.toDataURL("image/jpeg", 0.6);
}

// ---------------------------------------------------------------------------
// Rounds, points and secret places
// ---------------------------------------------------------------------------
const ROUND_OPTIONS = [3, 5, 7];
const LOC_COUNT = LOCATIONS.ckb.length;
const SPY_GUESS_CHOICES = 8; // the spy's last guess: pick from this many places
const SPY_GUESS_MS = 45000;  // online: how long the spy has to guess
// Pictures are only needed until voting is done — then they're removed from
// the server so the database stays small and fast.
const NO_PICTURES = { drawings: {}, relayCanvas: null, relayLog: [] };
// A new secret place every round — never one already used in this match
// (only starts repeating after every single place has been used).
function pickLocation(used) {
  const usedSet = new Set(used || []);
  let pool = [];
  for (let i = 0; i < LOC_COUNT; i++) if (!usedSet.has(i)) pool.push(i);
  if (pool.length === 0) pool = Array.from({ length: LOC_COUNT }, (_, i) => i);
  return pool[rand(pool.length)];
}
function nextUsedLocs(used, loc) {
  const list = used || [];
  return list.length >= LOC_COUNT - 1 ? [loc] : [...list, loc];
}
// Places already played on this phone — kept across rounds, new matches and
// new games, so friends who play again don't get a place they've seen.
const LOC_HISTORY_KEY = "bz-loc-history-v1";
function locHistory() {
  const v = readJSON(LOC_HISTORY_KEY);
  return Array.isArray(v) ? v.filter((x) => Number.isInteger(x) && x >= 0 && x < LOC_COUNT) : [];
}
function rememberLoc(loc) {
  const h = locHistory().filter((x) => x !== loc);
  writeJSON(LOC_HISTORY_KEY, nextUsedLocs(h, loc));
}
// a new place not in this room's list or this phone's history
function pickFreshLocation(roomUsed) {
  const used = [...new Set([...(roomUsed || []), ...locHistory()])];
  const loc = pickLocation(used);
  rememberLoc(loc);
  return loc;
}
function shuffled(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
// the real place + random other places, mixed up fresh every time
function makeGuessOptions(locIndex) {
  const others = shuffled(Array.from({ length: LOC_COUNT }, (_, i) => i).filter((i) => i !== locIndex));
  return shuffled([locIndex, ...others.slice(0, SPY_GUESS_CHOICES - 1)]);
}
// Points for one round.
//  spy caught      → every player +1
//  voted right     → +1 more (for each player who voted for the real spy)
//  spy not caught  → spy +3 (also when the votes are tied)
//  spy's last guess right (only when caught) → spy +2
function roundPoints(ids, spyId, votes, caught, guessRight) {
  const pts = {};
  ids.forEach((id) => {
    if (id === spyId) return;
    let n = caught ? 1 : 0;
    if (votes && String(votes[id]) === String(spyId)) n += 1;
    pts[id] = n;
  });
  pts[spyId] = caught ? (guessRight ? 2 : 0) : 3;
  return pts;
}
function addPoints(scores, pts) {
  const out = { ...(scores || {}) };
  Object.keys(pts).forEach((k) => { out[k] = (out[k] || 0) + pts[k]; });
  return out;
}

function makeRoom(code, hostId, hostName) {
  return {
    code, hostId,
    mode: "classic", boardColor: "dark", timerSec: 60, turnsPerPlayer: 3,
    players: [{ id: hostId, name: hostName }],
    phase: "lobby", round: 1,
    spyIndex: null, locIndex: null, playerColors: [],
    readyIds: [], drawerIdx: 0, turnsTaken: 0,
    drawings: {}, relayCanvas: null, relayLog: [],
    votes: {},
    ready: {}, peekUsed: false, gameId: null,
    drawStartedAt: null, turnStartedAt: null, // shared clock for the drawing timer
    roundsTotal: 5, scores: {}, usedLocs: [], lastPoints: {},
    guessOptions: null, spyGuess: null, guessStartedAt: null,
  };
}
function netTally(playersArr, votesObj, spyId) {
  const counts = {};
  playersArr.forEach((p) => { counts[p.id] = 0; });
  Object.values(votesObj || {}).forEach((targetId) => {
    if (counts[targetId] !== undefined) counts[targetId]++;
  });
  const max = Math.max(0, ...Object.values(counts));
  const top = Object.keys(counts).filter((id) => counts[id] === max);
  const spyCaught = max > 0 && top.length === 1 && top[0] === spyId;
  return { counts, spyCaught };
}

// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// Game background: a night sky of floating hand-drawn doodles. Defined outside
// App so it never re-mounts (and never restarts its animations) on re-render.
// ---------------------------------------------------------------------------
const DOODLES = [
  // pencil
  { x: "6%", y: "10%", s: 64, r: -24, c: "#FFC23D", d: 17, p: '<path d="M8 50 L44 14 L52 22 L16 58 L6 60 Z"/><path d="M40 18 L48 26"/><path d="M6 60 L10 50"/>' },
  // magnifying glass
  { x: "84%", y: "14%", s: 70, r: 12, c: "#3DDCC8", d: 21, p: '<circle cx="26" cy="26" r="16"/><path d="M38 38 L56 56"/><path d="M18 22 Q22 16 30 16"/>' },
  // spy hat
  { x: "78%", y: "56%", s: 76, r: -8, c: "#8B7CFF", d: 19, p: '<path d="M6 42 Q32 34 58 42"/><path d="M14 40 L18 20 Q32 14 46 20 L50 40"/><path d="M17 30 Q32 26 47 30"/>' },
  // question mark
  { x: "12%", y: "48%", s: 54, r: 14, c: "#FF5D6C", d: 15, p: '<path d="M20 20 Q20 8 32 8 Q44 8 44 20 Q44 28 32 32 L32 40"/><circle cx="32" cy="52" r="2.5"/>' },
  // star
  { x: "52%", y: "6%", s: 40, r: 0, c: "#FFC23D", d: 13, p: '<path d="M32 6 L39 24 L58 25 L43 37 L48 56 L32 45 L16 56 L21 37 L6 25 L25 24 Z"/>' },
  // squiggle
  { x: "30%", y: "86%", s: 90, r: -6, c: "#3DDCC8", d: 23, p: '<path d="M4 34 Q14 14 24 34 T44 34 T64 34"/>' },
  // eye
  { x: "62%", y: "80%", s: 62, r: 8, c: "#FFC23D", d: 18, p: '<path d="M4 32 Q32 6 60 32 Q32 58 4 32 Z"/><circle cx="32" cy="32" r="9"/>' },
  // paint drop
  { x: "88%", y: "86%", s: 46, r: 0, c: "#FF5D6C", d: 16, p: '<path d="M32 6 Q50 30 50 40 A18 18 0 0 1 14 40 Q14 30 32 6 Z"/>' },
  // footprints
  { x: "3%", y: "78%", s: 58, r: 30, c: "#8B7CFF", d: 20, p: '<ellipse cx="20" cy="22" rx="6" ry="9"/><ellipse cx="40" cy="42" rx="6" ry="9"/>' },
  // second star (small)
  { x: "40%", y: "40%", s: 26, r: 18, c: "#8B7CFF", d: 12, p: '<path d="M32 6 L39 24 L58 25 L43 37 L48 56 L32 45 L16 56 L21 37 L6 25 L25 24 Z"/>' },
];

const SPARKS = Array.from({ length: 26 }, (_, i) => ({
  x: (i * 37.3) % 100,
  y: (i * 61.7) % 100,
  size: 1 + ((i * 7) % 3),
  delay: (i % 7) * 0.7,
}));

function GameBackground() {
  return (
    <div className="bz-bg" aria-hidden="true">
      <div className="bz-bg-glow g1" />
      <div className="bz-bg-glow g2" />
      <div className="bz-bg-glow g3" />
      <div className="bz-bg-grid" />
      {SPARKS.map((sp, i) => (
        <span
          key={"s" + i}
          className="bz-spark"
          style={{ left: sp.x + "%", top: sp.y + "%", width: sp.size, height: sp.size, animationDelay: sp.delay + "s" }}
        />
      ))}
      {DOODLES.map((d, i) => (
        <svg
          key={"d" + i}
          className="bz-doodle"
          viewBox="0 0 64 64"
          width={d.s}
          height={d.s}
          style={{ left: d.x, top: d.y, "--r": d.r + "deg", "--dur": d.d + "s", stroke: d.c }}
          dangerouslySetInnerHTML={{ __html: d.p }}
        />
      ))}
    </div>
  );
}

// The game's logo emblem: a magnifying glass catching a spy in a fedora.
function SpyEmblem({ size = 96 }) {
  return (
    <svg className="bz-emblem" width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id="bzLens" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5B4FD6" />
          <stop offset="1" stopColor="#2D2780" />
        </linearGradient>
      </defs>
      <circle cx="52" cy="52" r="38" fill="url(#bzLens)" stroke="#FFC23D" strokeWidth="8" />
      <path d="M80 80 L108 108" stroke="#FFC23D" strokeWidth="13" strokeLinecap="round" />
      <path d="M80 80 L108 108" stroke="#B9800F" strokeWidth="5" strokeLinecap="round" opacity="0.5" />
      {/* fedora */}
      <path d="M26 50 Q52 43 78 50 L74 54 Q52 48 30 54 Z" fill="#0B0A1F" />
      <path d="M34 50 L37 33 Q52 27 67 33 L70 50 Z" fill="#0B0A1F" />
      <path d="M35.5 44 Q52 40 68.5 44 L69 48 Q52 44 35 48 Z" fill="#FF5D6C" />
      {/* sunglasses */}
      <rect x="35" y="57" width="14" height="8" rx="4" fill="#0B0A1F" />
      <rect x="55" y="57" width="14" height="8" rx="4" fill="#0B0A1F" />
      <path d="M49 60 L55 60" stroke="#0B0A1F" strokeWidth="2.5" />
      <path d="M38 59 L42 59" stroke="#3DDCC8" strokeWidth="1.6" strokeLinecap="round" />
      {/* lens shine */}
      <path d="M28 34 Q34 22 48 20" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.35" />
    </svg>
  );
}

export default function App() {
  // ---- language ----
  const [lang, setLang] = useState(SAVED_SESSION.lang === "en" ? "en" : "ckb"); // ckb | en
  const s = T[lang];
  const dir = s.dir;
  const ForwardIcon = dir === "rtl" ? ArrowLeft : ArrowRight;
  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;
  const locs = LOCATIONS[lang];

  // ---- top-level: offline (this device) vs online (room code) ----
  const [appMode, setAppMode] = useState(() => {
    // come back to whatever was on screen before a refresh
    if (SAVED_SESSION.appMode === "online") return "online";
    if (SAVED_SESSION.appMode === "offline") return "offline";
    return "menu";
  }); // menu | offline | online

  // ---- online ----
  // the same player id after a refresh, so the room still recognises this phone
  const [myId] = useState(() => SAVED_SESSION.myId || "p" + Math.random().toString(36).slice(2, 9));
  const [myName, setMyName] = useState(SAVED_SESSION.myName || "");
  const [joinCodeInput, setJoinCodeInput] = useState("");
  const [netScreen, setNetScreen] = useState("landing"); // landing | create | join | (then mirrors room.phase)
  const [netLandingStep, setNetLandingStep] = useState("choose"); // choose | create | join
  const [showHowTo, setShowHowTo] = useState(false);
  const [room, setRoom] = useState(null);
  const [roomCode, setRoomCode] = useState(SAVED_SESSION.appMode === "online" ? SAVED_SESSION.roomCode || "" : "");
  const [netError, setNetError] = useState("");
  const [netBusy, setNetBusy] = useState(false);
  const [netRevealFlipped, setNetRevealFlipped] = useState(false);
  const [storageMissing, setStorageMissing] = useState(false);
  const [netTimeLeft, setNetTimeLeft] = useState(0);
  const roomRef = useRef(null); // always the latest room, for use inside timers/closures
  roomRef.current = room;
  // the room exactly as the server last sent it (no local guesses mixed in);
  // the host decides phase changes from this, never from optimistic state
  const serverRoomRef = useRef(null);
  // my own actions in the current game (drawing / vote / ready / peek used),
  // kept until the server has them, and re-sent if they ever go missing
  const pendingRef = useRef(readJSON(PENDING_KEY) || {});
  const retryAtRef = useRef(0);
  const advancingRef = useRef(null);
  const channelRef = useRef(null);

  const netCanvasRef = useRef(null);
  const netCtxRef = useRef(null);
  const netDrawingRef = useRef(false);
  const netLastPointRef = useRef({ x: 0, y: 0 });
  const netHistoryRef = useRef([]);
  const netStrokeBackupRef = useRef(null); // last known-good capture, taken during pointer events
  const netBoardLoadingRef = useRef(false);

  // ---- setup ----
  const [mode, setMode] = useState(SAVED_OFFLINE.mode === "relay" ? "relay" : "classic"); // classic | relay
  const [players, setPlayers] = useState(Array.isArray(SAVED_OFFLINE.players) && SAVED_OFFLINE.players.length >= 3 ? SAVED_OFFLINE.players : ["", "", "", ""]);
  const [turnsPerPlayer, setTurnsPerPlayer] = useState(SAVED_OFFLINE.turnsPerPlayer || 3);
  const [boardColor, setBoardColor] = useState(SAVED_OFFLINE.boardColor === "light" ? "light" : "dark"); // dark | light
  const [timerSec, setTimerSec] = useState(typeof SAVED_OFFLINE.timerSec === "number" ? SAVED_OFFLINE.timerSec : 60);

  // ---- game flow ----
  const [phase, setPhase] = useState(SAVED_OFFLINE.phase || "setup"); // setup | reveal | draw | gallery | vote | end
  const [round, setRound] = useState(SAVED_OFFLINE.round || 1);
  const [spyIndex, setSpyIndex] = useState(SAVED_OFFLINE.spyIndex || 0);
  const [locIndex, setLocIndex] = useState(SAVED_OFFLINE.locIndex || 0);
  const [playerColors, setPlayerColors] = useState(SAVED_OFFLINE.playerColors || []); // assigned at game start
  const [offGameId, setOffGameId] = useState(SAVED_OFFLINE.offGameId || "");
  const spyClue = CATEGORY_HINTS[lang][CATEGORY_OF[locIndex]];

  // ---- reveal ----
  const [revealIdx, setRevealIdx] = useState(SAVED_OFFLINE.revealIdx || 0);
  const [revealFlipped, setRevealFlipped] = useState(false);

  // ---- draw ----
  const [drawerIdx, setDrawerIdx] = useState(SAVED_OFFLINE.drawerIdx || 0);
  const [turnsTaken, setTurnsTaken] = useState(SAVED_OFFLINE.turnsTaken || 0); // relay only
  const [turnStarted, setTurnStarted] = useState(!!SAVED_OFFLINE.turnStarted);
  const [drawings, setDrawings] = useState(SAVED_OFFLINE.drawings || {}); // classic: {idx: dataURL}
  const [relaySnapshots, setRelaySnapshots] = useState(SAVED_OFFLINE.relaySnapshots || []); // [{idx, dataURL}]
  const [turnClock, setTurnClock] = useState(SAVED_OFFLINE.turnClock || null); // {key, deadline} — survives a refresh
  const [timeLeft, setTimeLeft] = useState(0);
  const [penColor, setPenColor] = useState(PEN_COLORS[1]);
  const [penSize, setPenSize] = useState(BRUSH_SIZES[1]);
  const [eraser, setEraser] = useState(false);

  // ---- vote ----
  const [voterIdx, setVoterIdx] = useState(SAVED_OFFLINE.voterIdx || 0);
  const [votes, setVotes] = useState(SAVED_OFFLINE.votes || {});

  // ---- rounds & points ----
  const [roundsTotal, setRoundsTotal] = useState(ROUND_OPTIONS.includes(SAVED_OFFLINE.roundsTotal) ? SAVED_OFFLINE.roundsTotal : 5);
  const [scores, setScores] = useState(SAVED_OFFLINE.scores || {}); // {playerIdx: points}
  const [lastPoints, setLastPoints] = useState(SAVED_OFFLINE.lastPoints || {});
  const [usedLocs, setUsedLocs] = useState(SAVED_OFFLINE.usedLocs || []);
  const [guessOptions, setGuessOptions] = useState(SAVED_OFFLINE.guessOptions || []);
  const [spyGuess, setSpyGuess] = useState(SAVED_OFFLINE.spyGuess ?? null);

  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef({ x: 0, y: 0 });
  const historyRef = useRef([]);
  const strokedThisTurnRef = useRef(false);

  const boardBg = boardColor === "dark" ? "#0C0A14" : "#FBF8F1";
  const totalRelayTurns = players.length * turnsPerPlayer;

  // ---- online: derived values from the synced room ----
  const netBoardBg = room ? (room.boardColor === "dark" ? "#0C0A14" : "#FBF8F1") : "#0C0A14";
  const netTotalRelayTurns = room ? room.players.length * room.turnsPerPlayer : 0;
  const myIdx = room ? room.players.findIndex((p) => p.id === myId) : -1;
  const isNetHost = room && room.hostId === myId;
  const netIsSpy = room && myIdx === room.spyIndex;
  const netDrawerId = room && room.players[room.drawerIdx] ? room.players[room.drawerIdx].id : null;
  const netIsMyTurn = room && room.mode === "relay" && netDrawerId === myId;

  // ------------------------------------------------------------------------
  // My own actions, layered on top of the server's room until the server has
  // them. This is what stops a sent drawing from "reopening": even if a room
  // update arrives that doesn't include it yet, this phone still shows it as
  // sent, and re-sends it (see the safety net below).
  // ------------------------------------------------------------------------
  function withPending(r) {
    const pd = pendingRef.current;
    if (!r || !pd || !pd.gameKey || pd.gameKey !== gameKeyOf(r)) return r;
    let out = r;
    if (pd.ready && out.phase === "reveal" && !isReadyIn(out, myId)) {
      out = { ...out, ready: { ...(out.ready || {}), [myId]: true } };
    }
    if (pd.drawing && out.phase === "draw" && out.mode === "classic" && !(out.drawings || {})[myId]) {
      out = { ...out, drawings: { ...(out.drawings || {}), [myId]: pd.drawing } };
    }
    if (pd.vote && out.phase === "vote" && !(out.votes || {})[myId]) {
      out = { ...out, votes: { ...(out.votes || {}), [myId]: pd.vote } };
    }
    if (pd.peekUsed && !out.peekUsed) out = { ...out, peekUsed: true };
    if (pd.guess !== undefined && out.phase === "guess" && (out.spyGuess === null || out.spyGuess === undefined)) {
      out = { ...out, spyGuess: pd.guess };
    }
    return out;
  }
  function rememberPending(gameKey, patch) {
    const pd = pendingRef.current && pendingRef.current.gameKey === gameKey ? pendingRef.current : { gameKey };
    pendingRef.current = { ...pd, ...patch };
    writeJSON(PENDING_KEY, pendingRef.current);
    retryAtRef.current = Date.now();
    setRoom((r) => withPending(r));
  }

  // ------------------------------------------------------------------------
  // Online: subscribe to real-time changes on this room (Supabase Realtime),
  // plus a slow safety poll in case a change is ever missed.
  // ------------------------------------------------------------------------
  useEffect(() => {
    if (appMode !== "online" || !roomCode) return;
    if (!supabaseConfigured || !supabase) {
      setStorageMissing(true);
      return;
    }
    let cancelled = false;
    serverRoomRef.current = null;

    const goBackToStart = (msg) => {
      cancelled = true;
      serverRoomRef.current = null;
      setRoom(null);
      setRoomCode("");
      setNetScreen("landing");
      setNetLandingStep("choose");
      setNetError(msg);
    };
    const applyIncoming = (incoming) => {
      if (cancelled || !incoming || (incoming.code && incoming.code !== roomCode)) return;
      const cur = serverRoomRef.current;
      // only ever move forward: an older copy (a slow poll, an out-of-order
      // update) is ignored instead of undoing newer changes
      if (cur && (Number(incoming.updatedAt) || 0) <= (Number(cur.updatedAt) || 0)) return;
      if (Array.isArray(incoming.players) && !incoming.players.some((p) => p.id === myId)) {
        // this phone is no longer one of the room's players
        goBackToStart("");
        return;
      }
      serverRoomRef.current = incoming;
      setRoom(withPending(incoming));
    };

    const init = async () => {
      const r = await loadRoom(roomCode);
      if (cancelled) return;
      if (r === null) {
        // the room no longer exists (or this code was never valid)
        goBackToStart(s.roomNotFound);
        return;
      }
      applyIncoming(r);
    };
    init();

    const channel = supabase
      .channel(`room-${roomCode}`, { config: { broadcast: { self: false } } })
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "rooms", filter: `code=eq.${roomCode}` },
        (payload) => applyIncoming(payload.new && payload.new.data)
      )
      // live spy view: these go phone-to-phone and are never saved
      .on("broadcast", { event: "peek-req" }, ({ payload }) => {
        if (!payload || payload.target !== myId) return;
        const ms = Math.max(0, Math.min(Number(payload.ms) || 0, PEEK_MS + 1500));
        peekStreamRef.current = { to: payload.from, until: Date.now() + ms };
        peekDirtyRef.current = true;
      })
      .on("broadcast", { event: "peek-frame" }, ({ payload }) => {
        if (!payload || payload.to !== myId) return;
        setPeekFrame({ from: payload.from, img: payload.img || null, sent: !!payload.sent, at: Date.now() });
      })
      .subscribe();
    channelRef.current = channel;

    const id = setInterval(init, 2500);
    // come back up to date straight away when the phone wakes up
    const onVisible = () => { if (!document.hidden) init(); };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      cancelled = true;
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
      channelRef.current = null;
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appMode, roomCode]);

  // the room's phase is the single source of truth once everyone has joined
  useEffect(() => {
    if (room && room.phase) setNetScreen(room.phase);
  }, [room]);

  // a new game (Start / Play again) always begins with the secret card face down
  const netGameKey = gameKeyOf(room);
  useEffect(() => {
    setNetRevealFlipped(false);
    setNetPeekWatching(null);
    setNetPeekPicking(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [netGameKey]);

  // ------------------------------------------------------------------------
  // Safety net: if the server is missing something this phone already did in
  // this game (its drawing, vote or "ready"), send it again.
  // ------------------------------------------------------------------------
  useEffect(() => {
    if (appMode !== "online" || !roomCode) return;
    const tick = () => {
      const srv = serverRoomRef.current;
      const pd = pendingRef.current;
      if (!srv || !pd || !pd.gameKey || pd.gameKey !== gameKeyOf(srv)) return;
      if (Date.now() - retryAtRef.current < 1800) return;
      if (pd.drawing && srv.phase === "draw" && srv.mode === "classic" && !(srv.drawings || {})[myId]) {
        retryAtRef.current = Date.now();
        roomSetPath(roomCode, ["drawings", myId], pd.drawing);
      } else if (pd.ready && srv.phase === "reveal" && !isReadyIn(srv, myId)) {
        retryAtRef.current = Date.now();
        roomSetPath(roomCode, ["ready", myId], true);
      } else if (pd.vote && srv.phase === "vote" && !(srv.votes || {})[myId]) {
        retryAtRef.current = Date.now();
        roomSetPath(roomCode, ["votes", myId], pd.vote);
      } else if (pd.guess !== undefined && srv.phase === "guess" && (srv.spyGuess === null || srv.spyGuess === undefined)) {
        retryAtRef.current = Date.now();
        roomSetPath(roomCode, ["spyGuess"], pd.guess);
      }
    };
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appMode, roomCode]);

  // ------------------------------------------------------------------------
  // Host only: move the game on when everyone is done. Decided from the
  // server's room (never from optimistic local state), and saved with a
  // guard so it only happens if the room is still in the phase it saw.
  // ------------------------------------------------------------------------
  useEffect(() => {
    if (appMode !== "online" || !roomCode || !isNetHost) return;
    const check = () => {
      const srv = serverRoomRef.current;
      if (!srv || !Array.isArray(srv.players) || srv.hostId !== myId) return;
      const allIds = srv.players.map((p) => p.id);
      const gone = srv.left || {};
      // players who left the game are not waited for
      const ids = allIds.filter((id) => !gone[id]);
      const now = Date.now();
      let patch = null;
      let guardKey = "phase";
      let guardVal = srv.phase;

      if (srv.phase === "reveal" && ids.every((id) => isReadyIn(srv, id))) {
        patch = { phase: "draw", drawStartedAt: now };
        if (srv.mode === "relay") patch.turnStartedAt = now;
      } else if (srv.phase === "draw" && srv.mode === "classic") {
        const all = ids.every((id) => (srv.drawings || {})[id] !== undefined);
        const late = srv.timerSec > 0 && srv.drawStartedAt && now > srv.drawStartedAt + srv.timerSec * 1000 + LATE_GRACE_MS;
        if (all || late) patch = { phase: "gallery" };
      } else if (srv.phase === "draw" && srv.mode === "relay") {
        const total = allIds.length * srv.turnsPerPlayer;
        const drawerGone = !!gone[allIds[srv.drawerIdx]];
        if ((srv.turnsTaken || 0) >= total || ids.length === 0) {
          patch = { phase: "gallery" };
        } else if (drawerGone || (srv.timerSec > 0 && srv.turnStartedAt && now > srv.turnStartedAt + srv.timerSec * 1000 + LATE_GRACE_MS)) {
          // the drawer left, or their phone is gone (closed, no signal): skip their turn
          const turnsTaken = (srv.turnsTaken || 0) + 1;
          patch = {
            relayLog: [...(srv.relayLog || []), allIds[srv.drawerIdx]],
            turnsTaken,
            drawerIdx: turnsTaken % allIds.length,
            turnStartedAt: now,
            phase: turnsTaken >= total ? "gallery" : "draw",
          };
          guardKey = "turnsTaken";
          guardVal = srv.turnsTaken || 0;
        }
      } else if (srv.phase === "vote" && ids.every((id) => (srv.votes || {})[id] !== undefined)) {
        const spyId = allIds[srv.spyIndex];
        const { spyCaught } = netTally(srv.players, srv.votes, spyId);
        if (spyCaught && !gone[spyId]) {
          // the spy was caught: one last chance to guess the place
          patch = { phase: "guess", guessOptions: makeGuessOptions(srv.locIndex), spyGuess: null, guessStartedAt: now, ...NO_PICTURES };
        } else {
          const pts = roundPoints(allIds, spyId, srv.votes, spyCaught, false);
          patch = { phase: "end", lastPoints: pts, scores: addPoints(srv.scores, pts), ...NO_PICTURES };
        }
      } else if (srv.phase === "guess") {
        const spyId = allIds[srv.spyIndex];
        const guessed = srv.spyGuess !== null && srv.spyGuess !== undefined;
        const timeUp = srv.guessStartedAt && now > srv.guessStartedAt + SPY_GUESS_MS;
        if (guessed || timeUp || gone[spyId]) {
          const right = guessed && Number(srv.spyGuess) === Number(srv.locIndex);
          const pts = roundPoints(allIds, spyId, srv.votes, true, right);
          patch = { phase: "end", lastPoints: pts, scores: addPoints(srv.scores, pts), ...NO_PICTURES };
        }
      }
      if (!patch) return;
      const key = `${gameKeyOf(srv)}|${srv.phase}|${srv.turnsTaken || 0}`;
      if (advancingRef.current === key) return; // already sent, waiting for the server
      advancingRef.current = key;
      roomMerge(roomCode, patch, guardKey, guardVal).finally(() => {
        setTimeout(() => { if (advancingRef.current === key) advancingRef.current = null; }, 3000);
      });
    };
    check();
    const id = setInterval(check, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appMode, roomCode, isNetHost, room]);

  // net canvas: (re)initialize whenever it's relevant to draw — a fresh
  // private canvas each classic turn, or the live shared board on your relay turn
  useEffect(() => {
    if (appMode !== "online" || netScreen !== "draw" || !room) return;
    if (room.mode === "relay" && !netIsMyTurn) return;
    const raf = requestAnimationFrame(() => netSetupCanvas());
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appMode, netScreen, room && room.mode, room && room.drawerIdx, room && room.turnsTaken,
      !!(room && room.drawings && room.drawings[myId]), gameKeyOf(room)]);

  function netSetupCanvas() {
    const canvas = netCanvasRef.current;
    if (!canvas || !room) return;
    const rect = canvas.getBoundingClientRect();
    // capped DPR — online drawings travel over the network on every poll,
    // so we keep the backing store modest instead of full retina resolution
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.fillStyle = netBoardBg;
    ctx.fillRect(0, 0, rect.width, rect.height);
    netCtxRef.current = ctx;
    netHistoryRef.current = [];
    netStrokeBackupRef.current = null;
    netBoardLoadingRef.current = false;
    if (room.mode === "relay" && room.relayCanvas) {
      // no drawing until the shared board is on screen, or earlier lines
      // could be left out of what gets sent
      netBoardLoadingRef.current = true;
      const img = new Image();
      img.onload = () => { ctx.drawImage(img, 0, 0, rect.width, rect.height); netBoardLoadingRef.current = false; };
      img.onerror = () => { netBoardLoadingRef.current = false; };
      img.src = room.relayCanvas;
    } else if (room.mode === "classic") {
      // after a refresh, put back what this player had already drawn
      const wip = readJSON(WIP_KEY);
      if (wip && wip.img && wip.gameKey === gameKeyOf(room)) {
        const img = new Image();
        img.onload = () => {
          if (netCtxRef.current !== ctx) return;
          ctx.drawImage(img, 0, 0, rect.width, rect.height);
          netStrokeBackupRef.current = wip.img;
          peekDirtyRef.current = true;
        };
        img.src = wip.img;
      }
    }
  }

  function netGetPos(e) {
    const canvas = netCanvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const point = e.touches ? e.touches[0] : e;
    return { x: point.clientX - rect.left, y: point.clientY - rect.top };
  }
  function netPushHistory() {
    const canvas = netCanvasRef.current;
    const ctx = netCtxRef.current;
    if (!canvas || !ctx) return;
    netHistoryRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    if (netHistoryRef.current.length > 25) netHistoryRef.current.shift();
  }
  function netActiveColor() {
    if (room.mode === "relay") return (room.playerColors && room.playerColors[room.drawerIdx]) || FIXED_PLAYER_COLORS[0];
    return penColor;
  }
  function netCaptureBackup() {
    // Called only from inside real pointer events, where canvas.toDataURL is
    // reliable on mobile. Background timers (peek broadcast, auto-submit) read
    // THIS instead of the live canvas, which can return blank when captured
    // from a timer after the tab was backgrounded.
    const canvas = netCanvasRef.current;
    if (canvas) netStrokeBackupRef.current = canvas.toDataURL("image/png");
  }
  function netHandlePointerDown(e) {
    e.preventDefault();
    const ctx = netCtxRef.current;
    if (!ctx || netBoardLoadingRef.current) return;
    netPushHistory();
    netDrawingRef.current = true;
    const pos = netGetPos(e);
    netLastPointRef.current = pos;
    ctx.globalCompositeOperation = eraser ? "destination-out" : "source-over";
    ctx.fillStyle = netActiveColor();
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, (eraser ? penSize * 1.6 : penSize) / 2, 0, Math.PI * 2);
    ctx.fill();
    netCaptureBackup();
    netPeekStrokeTick();
  }
  function netHandlePointerMove(e) {
    if (!netDrawingRef.current) return;
    e.preventDefault();
    const ctx = netCtxRef.current;
    const pos = netGetPos(e);
    ctx.strokeStyle = netActiveColor();
    ctx.lineWidth = eraser ? penSize * 1.6 : penSize;
    ctx.globalCompositeOperation = eraser ? "destination-out" : "source-over";
    ctx.beginPath();
    ctx.moveTo(netLastPointRef.current.x, netLastPointRef.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    netLastPointRef.current = pos;
    netCaptureBackup();
    netPeekStrokeTick();
  }
  async function netHandlePointerUp(e) {
    if (!netDrawingRef.current) return;
    e.preventDefault();
    netDrawingRef.current = false;
    netCaptureBackup();
    netPeekStrokeTick(true);
    if (room.mode === "relay") {
      await netFinishRelayTurn();
    } else {
      netSaveWip();
    }
  }
  function netSaveWip() {
    const cur = roomRef.current;
    if (!cur || !netStrokeBackupRef.current) return;
    writeJSON(WIP_KEY, { gameKey: gameKeyOf(cur), img: netStrokeBackupRef.current });
  }
  function netHandleUndo() {
    const ctx = netCtxRef.current;
    if (!ctx || netHistoryRef.current.length === 0) return;
    const prev = netHistoryRef.current.pop();
    ctx.putImageData(prev, 0, 0);
    netCaptureBackup();
    netPeekStrokeTick(true);
    if (roomRef.current && roomRef.current.mode === "classic") netSaveWip();
  }

  // ---- online drawing timer ----
  // The deadline itself lives in the room (drawStartedAt / turnStartedAt),
  // set once by whoever triggers the phase/turn change — every client just
  // reads it and computes its own remaining time from the same clock value.
  // Nothing here ever invents its own start time, so there's no way for an
  // effect re-run on one device to reset the countdown for anyone.
  const netMySubmitted = !!(room && room.drawings && room.drawings[myId] !== undefined);
  const netTimerActive =
    appMode === "online" && netScreen === "draw" && !!room && room.timerSec > 0 &&
    (room.mode === "relay" ? netIsMyTurn : !netMySubmitted);
  const netTimerAnchor = room ? (room.mode === "relay" ? room.turnStartedAt : room.drawStartedAt) : null;
  const netTimerKey = room ? `${room.mode}|${room.timerSec}|${room.drawerIdx}|${room.turnsTaken}|${room.round}|${netTimerAnchor}` : "";

  const netFiredRef = useRef(false);

  // Based on a real clock deadline (anchored to the room, not the device)
  // rather than counting ticks — mobile browsers routinely throttle or pause
  // setInterval in a backgrounded tab (screen off, switched apps, etc).
  // Counting ticks would silently stall or drift in that case; checking
  // "has the deadline passed" self-corrects the instant the tab wakes up,
  // even if several ticks were missed.
  useEffect(() => {
    if (!netTimerActive || !netTimerAnchor) {
      netFiredRef.current = false;
      setNetTimeLeft(0);
      return;
    }
    const deadline = netTimerAnchor + room.timerSec * 1000;
    netFiredRef.current = false;

    const check = () => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setNetTimeLeft(remaining);
      if (remaining <= 0 && !netFiredRef.current) {
        netFiredRef.current = true;
        netForceEndTurn();
      }
    };
    check();

    const id = setInterval(check, 500);
    // catch up immediately when the tab regains focus, instead of waiting
    // for the next (possibly-throttled) tick
    document.addEventListener("visibilitychange", check);
    window.addEventListener("focus", check);

    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("focus", check);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [netTimerActive, netTimerKey]);

  // ---- spy peek (classic online mode) ----
  // The spy picks one player, once per game. From that moment, for PEEK_MS,
  // that player's phone streams small pictures of its board straight to the
  // spy's phone (Realtime broadcast — never saved to the room, so it can't
  // disturb anyone's drawing). The spy sees the drawing live as it happens.
  const [netPeekPicking, setNetPeekPicking] = useState(false);
  const [netCloseConfirming, setNetCloseConfirming] = useState(false);
  const [netPeekWatching, setNetPeekWatching] = useState(null); // { id, name, until } | null
  const [peekFrame, setPeekFrame] = useState(null); // { from, img, sent, at }
  const [peekNow, setPeekNow] = useState(0);
  const peekStreamRef = useRef(null); // { to, until } while someone is watching me
  const peekDirtyRef = useRef(false);
  const peekLastSentRef = useRef({ at: 0, img: null });

  function netSendBroadcast(event, payload) {
    const ch = channelRef.current;
    if (!ch) return;
    try { ch.send({ type: "broadcast", event, payload }); } catch (e) { /* ignore */ }
  }
  // Called from inside pointer events (where reading the canvas is reliable
  // on phones). Sends a fresh frame at most every 150ms while being watched.
  function netPeekStrokeTick(force = false) {
    peekDirtyRef.current = true;
    const st = peekStreamRef.current;
    if (!st || Date.now() > st.until) return;
    if (!force && Date.now() - peekLastSentRef.current.at < 150) return;
    netPeekSendFrame();
  }
  function netPeekSendFrame() {
    const st = peekStreamRef.current;
    const cur = roomRef.current;
    if (!st || !cur) return;
    const sent = !!(cur.drawings && cur.drawings[myId]);
    let img = null;
    if (!sent && netCanvasRef.current) {
      img = peekDirtyRef.current || !peekLastSentRef.current.img
        ? captureSmall(netCanvasRef.current, netBoardBg)
        : peekLastSentRef.current.img;
    }
    peekDirtyRef.current = false;
    peekLastSentRef.current = { at: Date.now(), img };
    netSendBroadcast("peek-frame", { from: myId, to: st.to, img, sent });
  }
  // While being watched: keep frames coming even when not drawing (so the
  // spy's view is never empty), and pick up any strokes not yet sent.
  useEffect(() => {
    if (appMode !== "online" || !roomCode) return;
    const id = setInterval(() => {
      const st = peekStreamRef.current;
      if (!st) return;
      if (Date.now() > st.until) { peekStreamRef.current = null; return; }
      if (document.hidden) return;
      const since = Date.now() - peekLastSentRef.current.at;
      if ((peekDirtyRef.current && since >= 150) || since >= 800) netPeekSendFrame();
    }, 150);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appMode, roomCode]);

  // Spy side: keep asking for frames during the look, then close it.
  useEffect(() => {
    if (!netPeekWatching) return;
    const ask = () => {
      const left = netPeekWatching.until - Date.now();
      setPeekNow(Date.now());
      if (left <= 0) { setNetPeekWatching(null); setPeekFrame(null); return; }
      netSendBroadcast("peek-req", { target: netPeekWatching.id, from: myId, ms: left });
    };
    ask();
    const id = setInterval(ask, 500);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [netPeekWatching]);

  function netOpenPeekPicker() {
    setNetPeekPicking(true);
  }
  function netPeekAt(targetId, targetName) {
    const cur = roomRef.current;
    setNetPeekPicking(false);
    if (!cur || cur.peekUsed) return;
    setPeekFrame(null);
    setNetPeekWatching({ id: targetId, name: targetName, until: Date.now() + PEEK_MS });
    // used up for this game — also remembered across a refresh
    rememberPending(gameKeyOf(cur), { peekUsed: true });
    roomSetPath(roomCode, ["peekUsed"], true);
  }

  function netForceEndTurn(attempt = 0) {
    const cur = roomRef.current;
    if (!cur) return;
    const myTurn = cur.mode === "relay" && cur.players[cur.drawerIdx] && cur.players[cur.drawerIdx].id === myId;
    const submitted = !!(cur.drawings && cur.drawings[myId] !== undefined);
    const canvasReady = !!netCanvasRef.current;
    if (cur.mode === "relay") {
      if (!myTurn) return;
      if (!canvasReady && attempt < 10) { setTimeout(() => netForceEndTurn(attempt + 1), 200); return; }
      netFinishRelayTurn();
    } else {
      if (submitted) return;
      if (!canvasReady && attempt < 10) { setTimeout(() => netForceEndTurn(attempt + 1), 200); return; }
      netSubmitClassicDrawing();
    }
  }

  function netSubmitClassicDrawing() {
    const cur = roomRef.current;
    const canvas = netCanvasRef.current;
    if (!cur || !canvas) return;
    const gk = gameKeyOf(cur);
    if (pendingRef.current.gameKey === gk && pendingRef.current.drawing) return; // already sent
    // Prefer the backup captured during the last real pointer event — it's
    // the reliable source on mobile. Only fall back to a fresh canvas read
    // if no stroke was ever captured (e.g. the player truly drew nothing).
    let dataURL = netStrokeBackupRef.current;
    if (!dataURL) {
      // the board may still be restoring after a refresh — use what was saved
      const wip = readJSON(WIP_KEY);
      if (wip && wip.img && wip.gameKey === gk) dataURL = wip.img;
    }
    if (!dataURL) dataURL = canvas.toDataURL("image/png");
    // Shown as sent straight away, and kept that way: this phone won't
    // reopen the board even if a room update arrives before the server has it.
    rememberPending(gk, { drawing: dataURL });
    removeKey(WIP_KEY);
    // only my own drawing is written — nobody else's can be touched
    roomSetPath(roomCode, ["drawings", myId], dataURL);
    if (peekStreamRef.current) netPeekSendFrame();
  }

  const relaySendingRef = useRef(null);
  async function netFinishRelayTurn() {
    const cur = roomRef.current;
    const canvas = netCanvasRef.current;
    if (!cur || !canvas) return;
    const base = serverRoomRef.current || cur;
    const turnKey = `${gameKeyOf(base)}|${base.turnsTaken || 0}`;
    if (relaySendingRef.current === turnKey) return; // already handing this turn over
    if (!base.players[base.drawerIdx] || base.players[base.drawerIdx].id !== myId) return;
    relaySendingRef.current = turnKey;
    // prefer the in-event backup (reliable on mobile); the live read is the
    // fallback for the case where this player added no stroke, in which case
    // the board should just carry over unchanged
    // If this player drew nothing (time ran out), the board stays exactly as
    // it was — never replaced by a fresh read that could come back blank.
    const dataURL = netStrokeBackupRef.current || base.relayCanvas || null;
    const turnsTaken = (base.turnsTaken || 0) + 1;
    const patch = {
      relayCanvas: dataURL,
      relayLog: [...(base.relayLog || []), myId],
      turnsTaken,
      drawerIdx: turnsTaken % base.players.length,
      turnStartedAt: Date.now(), // fresh shared deadline for whoever's turn is next
      phase: turnsTaken >= base.players.length * base.turnsPerPlayer ? "gallery" : base.phase,
    };
    setRoom({ ...cur, ...patch }); // optimistic — hand off the turn instantly
    setEraser(false);
    // only goes through if the turn hasn't moved on in the meantime
    const ok = await roomMerge(roomCode, patch, "turnsTaken", base.turnsTaken || 0);
    if (!ok) {
      relaySendingRef.current = null;
      if (serverRoomRef.current) setRoom(withPending(serverRoomRef.current));
    }
  }

  // ------------------------------------------------------------------------
  // Online: room actions (create / join / settings / ready / vote / restart)
  // ------------------------------------------------------------------------
  // players still here (anyone who left mid-game is dropped from the next game)
  function stayingPlayers(r) {
    const gone = (r && r.left) || {};
    return ((r && r.players) || []).filter((p) => !gone[p.id]);
  }
  const freshGamePatch = () => ({
    lastPoints: {}, guessOptions: null, spyGuess: null, guessStartedAt: null,
    left: {},
    ready: {}, readyIds: [],
    drawerIdx: 0, turnsTaken: 0,
    drawings: {}, relayCanvas: null, relayLog: [],
    votes: {}, peekUsed: false,
    liveSnapshots: null, peekTargetId: null, peekUntil: null, peekFrame: null, // old fields, cleared
    drawStartedAt: null, turnStartedAt: null,
  });

  async function netCreateRoom() {
    if (!myName.trim()) return;
    if (!supabaseConfigured) { setStorageMissing(true); return; }
    setNetBusy(true);
    setNetError("");
    cleanupOldRooms();
    const code = genRoomCode();
    const obj = makeRoom(code, myId, myName.trim());
    obj.usedLocs = locHistory(); // places this phone already played
    const saved = await saveRoom(obj);
    if (!saved) { setNetError(s.netConnError); setNetBusy(false); return; }
    setRoom(obj);
    setRoomCode(code);
    setNetScreen("lobby");
    setNetBusy(false);
  }

  async function netJoinRoom() {
    const code = joinCodeInput.trim().toUpperCase();
    if (!code || !myName.trim()) return;
    if (!supabaseConfigured) { setStorageMissing(true); return; }
    setNetBusy(true);
    setNetError("");
    const r = await loadRoom(code); // joining needs a fresh read — must see the real player list
    if (r === undefined) { setNetError(s.netConnError); setNetBusy(false); return; }
    if (!r) { setNetError(s.roomNotFound); setNetBusy(false); return; }
    const already = (r.players || []).some((p) => p.id === myId);
    if (already && r.left && r.left[myId]) {
      // coming back after leaving mid-game
      await roomSetPath(code, ["left", myId], false);
    }
    if (!already) {
      if (r.phase !== "lobby") { setNetError(s.roomAlreadyStarted); setNetBusy(false); return; }
      if (r.players.length >= 10) { setNetError(s.roomFull); setNetBusy(false); return; }
      // adds only me to the list — two people joining together can't erase each other
      const ok = await roomAddPlayer(code, { id: myId, name: myName.trim() });
      if (!ok) {
        const again = await loadRoom(code);
        const inNow = again && (again.players || []).some((p) => p.id === myId);
        if (!inNow) {
          setNetError(again && again.phase !== "lobby" ? s.roomAlreadyStarted : again && again.players.length >= 10 ? s.roomFull : s.roomNotFound);
          setNetBusy(false);
          return;
        }
      }
    }
    setRoomCode(code);
    setNetScreen("lobby");
    setNetBusy(false);
  }

  async function netUpdateSetting(patch) {
    if (!isNetHost || !room) return;
    setRoom({ ...room, ...patch }); // optimistic
    if (patch.phase) await roomMerge(roomCode, patch, "phase", room.phase);
    else await roomMerge(roomCode, patch);
  }

  async function netStartGameOnline() {
    if (!isNetHost || !room) return;
    const list = stayingPlayers(room);
    if (list.length < 3) return;
    const loc = pickFreshLocation(room.usedLocs);
    const patch = {
      ...freshGamePatch(),
      players: list,
      gameId: newGameId(),
      round: 1, scores: {}, usedLocs: nextUsedLocs(room.usedLocs, loc),
      spyIndex: rand(list.length),
      locIndex: loc,
      playerColors: buildPlayerColors(list.length),
      phase: "reveal",
    };
    setNetRevealFlipped(false);
    setRoom({ ...room, ...patch });
    await roomMerge(roomCode, patch, "phase", "lobby");
  }

  function netToggleReady() {
    if (!room || isReadyIn(room, myId)) return;
    rememberPending(gameKeyOf(room), { ready: true });
    roomSetPath(roomCode, ["ready", myId], true);
  }

  function netSpyGuess(idx) {
    if (!room || room.phase !== "guess" || (room.spyGuess !== null && room.spyGuess !== undefined)) return;
    rememberPending(gameKeyOf(room), { guess: idx });
    roomSetPath(roomCode, ["spyGuess"], idx);
  }

  function netCastVote(targetId) {
    if (!room || (room.votes || {})[myId]) return;
    rememberPending(gameKeyOf(room), { vote: targetId });
    roomSetPath(roomCode, ["votes", myId], targetId);
  }

  // newMatch: points and used places start again from zero
  async function netPlayAgainOnline(newMatch = false) {
    if (!isNetHost || !room) return;
    const list = stayingPlayers(room);
    if (list.length < 3) { netCloseGameToLobby(); return; } // too few left: back to the lobby
    // never a place already played in this room or on the host's phone —
    // also after "New match"
    const used = room.usedLocs || [];
    const loc = pickFreshLocation(used);
    const patch = {
      ...freshGamePatch(),
      players: list,
      gameId: newGameId(),
      round: newMatch ? 1 : (room.round || 1) + 1,
      usedLocs: nextUsedLocs(used, loc),
      ...(newMatch ? { scores: {} } : {}),
      spyIndex: rand(list.length),
      locIndex: loc,
      playerColors: buildPlayerColors(list.length),
      phase: "reveal",
    };
    setNetRevealFlipped(false);
    setRoom({ ...room, ...patch });
    await roomMerge(roomCode, patch, "phase", room.phase);
  }

  async function netCloseGameToLobby() {
    if (!isNetHost || !room) return;
    const patch = { ...freshGamePatch(), players: stayingPlayers(room), gameId: null, phase: "lobby", spyIndex: null, locIndex: null, playerColors: [] };
    setNetRevealFlipped(false);
    setRoom({ ...room, ...patch });
    await roomMerge(roomCode, patch);
  }

  function renderCloseGameBtn() {
    if (!isNetHost) return null;
    return (
      <>
        <div
          className="bz-topbtn"
          style={{ marginBottom: 14, display: "inline-flex" }}
          onClick={() => setNetCloseConfirming(true)}
        >
          <Home size={14} /> {s.closeGameBtn}
        </div>
        {netCloseConfirming && (
          <div className="bz-peek-overlay" onClick={() => setNetCloseConfirming(false)}>
            <div className="bz-card" style={{ width: "100%", maxWidth: 360 }} onClick={(e) => e.stopPropagation()}>
              <div style={{ fontWeight: 700, marginBottom: 16 }}>{s.closeGameConfirm}</div>
              <div className="bz-row">
                <button className="bz-btn bz-btn-ghost" onClick={() => setNetCloseConfirming(false)}>{s.netCancelBtn}</button>
                <button
                  className="bz-btn"
                  style={{ background: "#E1594F" }}
                  onClick={() => { setNetCloseConfirming(false); netCloseGameToLobby(); }}
                >
                  {s.closeGameBtn}
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  function netLeaveRoom() {
    const cur = serverRoomRef.current || room;
    if (cur && roomCode && (cur.players || []).some((p) => p.id === myId)) {
      roomLeave(roomCode, myId);
    }
    pendingRef.current = {};
    removeKey(PENDING_KEY);
    removeKey(WIP_KEY);
    serverRoomRef.current = null;
    setNetPeekWatching(null);
    setRoom(null);
    setRoomCode("");
    setNetScreen("landing");
    setNetLandingStep("choose");
    setNetError("");
    setAppMode("menu");
  }

  // ------------------------------------------------------------------------
  // Canvas: every turn mounts a fresh <canvas>, so we (re)initialize it
  // completely each time, restoring the shared board in relay mode.
  // ------------------------------------------------------------------------
  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.fillStyle = boardBg;
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctxRef.current = ctx;
    historyRef.current = [];
    if (mode === "relay" && relaySnapshots.length > 0) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0, rect.width, rect.height);
      img.src = relaySnapshots[relaySnapshots.length - 1].dataURL;
    } else if (mode === "classic") {
      // after a refresh, put back this player's half-finished drawing
      const wip = readJSON(WIP_KEY + "-off");
      if (wip && wip.img && wip.key === `${offGameId}|${drawerIdx}`) {
        const img = new Image();
        img.onload = () => { if (ctxRef.current === ctx) ctx.drawImage(img, 0, 0, rect.width, rect.height); };
        img.src = wip.img;
      }
    }
  }, [boardBg, mode, relaySnapshots, offGameId, drawerIdx]);

  useEffect(() => {
    if (appMode !== "offline" || phase !== "draw" || !turnStarted) return;
    const raf = requestAnimationFrame(() => {
      setupCanvas();
      strokedThisTurnRef.current = false;
    });
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, turnStarted, drawerIdx, turnsTaken]);

  // ------------------------------------------------------------------------
  // Timer
  // ------------------------------------------------------------------------
  // The turn's end time is saved, so a refresh doesn't give extra time.
  useEffect(() => {
    if (appMode !== "offline" || phase !== "draw" || !turnStarted || timerSec === 0) return;
    const key = `${offGameId}|${drawerIdx}|${turnsTaken}`;
    let deadline = turnClock && turnClock.key === key ? turnClock.deadline : null;
    if (!deadline) {
      deadline = Date.now() + timerSec * 1000;
      setTurnClock({ key, deadline });
    }
    let fired = false;
    const check = () => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setTimeLeft(left);
      if (left <= 0 && !fired) {
        fired = true;
        // wait until the board is ready (it may be restoring after a refresh)
        const go = (n) => (canvasRef.current || n > 10 ? forceEndTurn() : setTimeout(() => go(n + 1), 200));
        go(0);
      }
    };
    check();
    const id = setInterval(check, 500);
    document.addEventListener("visibilitychange", check);
    return () => { clearInterval(id); document.removeEventListener("visibilitychange", check); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appMode, phase, turnStarted, drawerIdx, turnsTaken, offGameId]);

  // ------------------------------------------------------------------------
  // Remember everything on the phone, so a refresh continues the same game.
  // ------------------------------------------------------------------------
  useEffect(() => {
    const sess = { myId, myName, lang, appMode, roomCode: appMode === "online" ? roomCode : "" };
    writeJSON(SESSION_KEY, sess);
    writeTab(sess);
  }, [myId, myName, lang, appMode, roomCode]);

  // "this player is open in a tab right now" — stops a second tab from
  // taking over the same player
  useEffect(() => {
    const beat = () => writeJSON(ALIVE_PREFIX + myId, Date.now());
    beat();
    const id = setInterval(beat, 2000);
    const bye = () => removeKey(ALIVE_PREFIX + myId);
    window.addEventListener("pagehide", bye);
    return () => { clearInterval(id); window.removeEventListener("pagehide", bye); };
  }, [myId]);

  useEffect(() => {
    if (appMode !== "offline") return;
    const snap = {
      mode, players, turnsPerPlayer, boardColor, timerSec, phase, round, spyIndex, locIndex,
      playerColors, offGameId, revealIdx, drawerIdx, turnsTaken, turnStarted, voterIdx, votes, turnClock,
      roundsTotal, scores, lastPoints, usedLocs, guessOptions, spyGuess,
      // only the newest shared board picture is needed to carry on
      relaySnapshots: relaySnapshots.map((sn, i) => (i === relaySnapshots.length - 1 ? sn : { idx: sn.idx })),
      drawings,
    };
    if (!writeJSON(OFFLINE_KEY, snap)) {
      // phone storage full: keep the game going without the finished pictures
      writeJSON(OFFLINE_KEY, { ...snap, drawings: {} });
    }
  }, [appMode, mode, players, turnsPerPlayer, boardColor, timerSec, phase, round, spyIndex, locIndex,
      playerColors, offGameId, revealIdx, drawerIdx, turnsTaken, turnStarted, voterIdx, votes, turnClock,
      roundsTotal, scores, lastPoints, usedLocs, guessOptions, spyGuess,
      relaySnapshots, drawings]);

  // ------------------------------------------------------------------------
  // Drawing handlers
  // ------------------------------------------------------------------------
  function getPos(e) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const point = e.touches ? e.touches[0] : e;
    return { x: point.clientX - rect.left, y: point.clientY - rect.top };
  }

  function pushHistory() {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    if (!canvas || !ctx) return;
    historyRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    if (historyRef.current.length > 25) historyRef.current.shift();
  }

  function handlePointerDown(e) {
    e.preventDefault();
    const ctx = ctxRef.current;
    if (!ctx) return;
    pushHistory();
    drawingRef.current = true;
    strokedThisTurnRef.current = true;
    const pos = getPos(e);
    lastPointRef.current = pos;
    const activeColor = mode === "relay" ? (playerColors[drawerIdx] || FIXED_PLAYER_COLORS[0]) : penColor;
    ctx.globalCompositeOperation = eraser ? "destination-out" : "source-over";
    ctx.fillStyle = activeColor;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, (eraser ? penSize * 1.6 : penSize) / 2, 0, Math.PI * 2);
    ctx.fill();
  }

  function handlePointerMove(e) {
    if (!drawingRef.current) return;
    e.preventDefault();
    const ctx = ctxRef.current;
    const pos = getPos(e);
    const activeColor = mode === "relay" ? (playerColors[drawerIdx] || FIXED_PLAYER_COLORS[0]) : penColor;
    ctx.strokeStyle = activeColor;
    ctx.lineWidth = eraser ? penSize * 1.6 : penSize;
    ctx.globalCompositeOperation = eraser ? "destination-out" : "source-over";
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    lastPointRef.current = pos;
  }

  function handlePointerUp(e) {
    if (!drawingRef.current) return;
    e.preventDefault();
    drawingRef.current = false;
    if (mode === "relay") finishRelayTurn();
    else if (canvasRef.current) {
      writeJSON(WIP_KEY + "-off", { key: `${offGameId}|${drawerIdx}`, img: canvasRef.current.toDataURL("image/png") });
    }
  }

  function handleUndo() {
    const ctx = ctxRef.current;
    if (!ctx || historyRef.current.length === 0) return;
    const prev = historyRef.current.pop();
    ctx.putImageData(prev, 0, 0);
  }

  // ------------------------------------------------------------------------
  // Turn progression
  // ------------------------------------------------------------------------
  function forceEndTurn() {
    if (mode === "classic") submitClassicDrawing();
    else finishRelayTurn();
  }

  function submitClassicDrawing() {
    const canvas = canvasRef.current;
    const dataURL = canvas.toDataURL("image/png");
    removeKey(WIP_KEY + "-off");
    setDrawings((d) => ({ ...d, [drawerIdx]: dataURL }));
    const next = drawerIdx + 1;
    setTurnStarted(false);
    setEraser(false);
    setTimeLeft(0);
    if (next >= players.length) setPhase("gallery");
    else setDrawerIdx(next);
  }

  function finishRelayTurn() {
    const canvas = canvasRef.current;
    const dataURL = canvas.toDataURL("image/png");
    setRelaySnapshots((sn) => [...sn, { idx: drawerIdx, dataURL }]);
    const nextCount = turnsTaken + 1;
    setTimeLeft(0);
    setTurnsTaken(nextCount);
    if (nextCount >= totalRelayTurns) setPhase("gallery");
    else setDrawerIdx(nextCount % players.length);
    // relay mode stays continuous — turnStarted remains true, no pass-device interstitial
  }

  function beginTurn() {
    setTurnStarted(true);
  }

  // ------------------------------------------------------------------------
  // Setup helpers
  // ------------------------------------------------------------------------
  function updatePlayerName(i, name) {
    setPlayers((p) => p.map((n, idx) => (idx === i ? name : n)));
  }
  function randomizeAllNames() {
    setPlayers((p) => {
      const used = [];
      return p.map(() => {
        const name = pickFunnyName(lang, used);
        used.push(name);
        return name;
      });
    });
  }
  function setPlayerCount(n) {
    n = Math.max(3, Math.min(10, n));
    setPlayers((p) => {
      const arr = p.slice(0, n);
      while (arr.length < n) arr.push("");
      return arr;
    });
  }

  const canStart = players.length >= 3;

  // newMatch: points and used places start from zero (Start button / New match)
  function startGame(newMatch = true) {
    // fill in any blank name fields with a random funny name before we begin
    const filledNames = [];
    const finalPlayers = players.map((name) => {
      const trimmed = name.trim();
      if (trimmed) {
        filledNames.push(trimmed);
        return trimmed;
      }
      const funny = pickFunnyName(lang, filledNames);
      filledNames.push(funny);
      return funny;
    });
    setPlayers(finalPlayers);

    const spy = rand(finalPlayers.length);
    // a place nobody has played yet (also across new matches / new games)
    const loc = pickFreshLocation(usedLocs);
    setUsedLocs(nextUsedLocs(usedLocs, loc));
    if (newMatch) { setScores({}); setRound(1); }
    setLastPoints({});
    setGuessOptions([]);
    setSpyGuess(null);
    setSpyIndex(spy);
    setLocIndex(loc);
    setPlayerColors(buildPlayerColors(finalPlayers.length));
    setOffGameId(newGameId());
    setTurnClock(null);
    removeKey(WIP_KEY + "-off");
    setRevealIdx(0);
    setRevealFlipped(false);
    setDrawerIdx(0);
    setTurnsTaken(0);
    setTurnStarted(false);
    setDrawings({});
    setRelaySnapshots([]);
    setVoterIdx(0);
    setVotes({});
    setPhase("reveal");
  }

  function playAgain() {
    setRound((r) => r + 1);
    startGame(false);
  }

  function newGame() {
    setPhase("setup");
    setPlayers(["", "", "", ""]);
    setRound(1);
    setScores({});
    setLastPoints({});
  }

  // ------------------------------------------------------------------------
  // Voting
  // ------------------------------------------------------------------------
  function castVote(targetIdx) {
    const newVotes = { ...votes, [voterIdx]: targetIdx };
    setVotes(newVotes);
    const next = voterIdx + 1;
    if (next < players.length) { setVoterIdx(next); return; }
    const { spyCaught } = tallyOf(newVotes);
    if (spyCaught) {
      // the spy was caught: one last chance to guess the place
      setGuessOptions(makeGuessOptions(locIndex));
      setSpyGuess(null);
      setPhase("guess");
    } else {
      finishRound(newVotes, false, false);
    }
  }
  function submitSpyGuess(idx) {
    if (phase !== "guess") return;
    setSpyGuess(idx);
    finishRound(votes, true, idx === locIndex);
  }
  function finishRound(votesObj, caught, guessRight) {
    const ids = players.map((_, i) => i);
    const pts = roundPoints(ids, spyIndex, votesObj, caught, guessRight);
    setLastPoints(pts);
    setScores((sc) => addPoints(sc, pts));
    setDrawings({});
    setRelaySnapshots([]);
    removeKey(WIP_KEY + "-off");
    setPhase("end");
  }

  function tally() { return tallyOf(votes); }
  function tallyOf(votesObj) {
    const counts = players.map(() => 0);
    Object.values(votesObj).forEach((t) => counts[t]++);
    const max = Math.max(...counts);
    const top = counts.map((c, i) => (c === max ? i : -1)).filter((i) => i >= 0);
    const spyCaught = top.length === 1 && top[0] === spyIndex && max > 0;
    return { counts, spyCaught };
  }

  // ------------------------------------------------------------------------
  const stylesEl = (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=${dir === "rtl" ? "Zain:wght@300;400;700;800;900" : "Fredoka:wght@400;500;600;700"}&display=swap');
      * { box-sizing: border-box; }
      :root {
        --bz-night: #0B0A1F;
        --bz-panel: rgba(27, 23, 64, 0.72);
        --bz-panel-solid: #1B1740;
        --bz-inset: rgba(9, 8, 26, 0.6);
        --bz-line: rgba(255, 255, 255, 0.09);
        --bz-line-strong: rgba(255, 255, 255, 0.16);
        --bz-text: #F6F2FF;
        --bz-muted: #A79FD0;
        --bz-dim: #7B73A8;
        --bz-gold: #FFC23D;
        --bz-gold-deep: #C98A0C;
        --bz-teal: #3DDCC8;
        --bz-teal-deep: #1C9C8B;
        --bz-coral: #FF5D6C;
        --bz-coral-deep: #C23345;
        --bz-violet: #8B7CFF;
      }
      .bz-root {
        position: relative;
        font-family: ${dir === "rtl" ? "'Zain', 'Segoe UI', 'Noto Sans Arabic', sans-serif" : "'Fredoka', 'Segoe UI', sans-serif"};
        background: var(--bz-night);
        color: var(--bz-text);
        min-height: 100vh;
        width: 100%;
        display: flex;
        justify-content: center;
        padding: 22px 16px 48px;
        overflow-x: hidden;
        isolation: isolate;
      }
      .bz-root > .bz-shell { position: relative; z-index: 1; }

      /* ---------- background scene ---------- */
      .bz-bg { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }
      .bz-bg-glow { position: absolute; border-radius: 50%; filter: blur(70px); opacity: 0.55; }
      .bz-bg-glow.g1 { width: 520px; height: 520px; background: #4B2DC9; top: -180px; left: -160px; }
      .bz-bg-glow.g2 { width: 460px; height: 460px; background: #0E7C7B; bottom: -200px; right: -140px; opacity: 0.45; }
      .bz-bg-glow.g3 { width: 300px; height: 300px; background: #A3205F; top: 40%; left: 55%; opacity: 0.28; }
      .bz-bg-grid {
        position: absolute; inset: 0;
        background-image:
          linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
        background-size: 34px 34px;
        mask-image: radial-gradient(ellipse at center, #000 30%, transparent 80%);
        -webkit-mask-image: radial-gradient(ellipse at center, #000 30%, transparent 80%);
      }
      .bz-spark {
        position: absolute; border-radius: 50%; background: #fff; opacity: 0.5;
        animation: bzTwinkle 3.2s ease-in-out infinite;
      }
      .bz-doodle {
        position: absolute; fill: none; stroke-width: 3.2; stroke-linecap: round; stroke-linejoin: round;
        opacity: 0.22; transform: rotate(var(--r));
        animation: bzFloat var(--dur) ease-in-out infinite;
        filter: drop-shadow(0 0 6px currentColor);
      }
      @keyframes bzFloat {
        0%, 100% { transform: translateY(0) rotate(var(--r)); }
        50% { transform: translateY(-18px) rotate(calc(var(--r) + 8deg)); }
      }
      @keyframes bzTwinkle {
        0%, 100% { opacity: 0.15; transform: scale(0.8); }
        50% { opacity: 0.85; transform: scale(1.3); }
      }
      @keyframes bzBob {
        0%, 100% { transform: translateY(0) rotate(-6deg); }
        50% { transform: translateY(-8px) rotate(4deg); }
      }
      @keyframes bzPop {
        0% { opacity: 0; transform: translateY(14px) scale(0.97); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      @media (prefers-reduced-motion: reduce) {
        .bz-doodle, .bz-spark, .bz-emblem, .bz-shell { animation: none !important; }
      }

      /* ---------- layout ---------- */
      .bz-shell { width: 100%; max-width: 480px; animation: bzPop .35s ease-out both; }
      .bz-topbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; gap: 10px; }
      .bz-topbar-actions { display: flex; gap: 8px; }
      .bz-topbtn {
        display: inline-flex; align-items: center; gap: 6px;
        background: var(--bz-panel); border: 1px solid var(--bz-line-strong);
        backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
        border-radius: 12px; padding: 9px 13px; font-size: 13px; font-weight: 600; color: var(--bz-text); cursor: pointer;
        box-shadow: 0 3px 0 rgba(0,0,0,0.35);
        transition: transform .08s ease, box-shadow .08s ease;
      }
      .bz-topbtn:active { transform: translateY(2px); box-shadow: 0 1px 0 rgba(0,0,0,0.35); }
      .bz-h1 {
        font-weight: 900; font-size: 30px; line-height: 1.25; margin: 0; color: var(--bz-text);
        text-shadow: 0 3px 0 rgba(0,0,0,0.35);
      }
      .bz-tagline { color: var(--bz-muted); font-size: 14px; margin-top: 10px; line-height: 1.8; }

      /* ---------- panels ---------- */
      .bz-card {
        position: relative;
        background: var(--bz-panel);
        backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
        border: 1px solid var(--bz-line);
        border-radius: 22px;
        padding: 20px; margin-top: 16px;
        box-shadow: 0 1px 0 rgba(255,255,255,0.06) inset, 0 16px 40px rgba(4, 3, 18, 0.45);
      }
      .bz-label { font-size: 13.5px; font-weight: 800; color: var(--bz-text); margin-bottom: 12px; letter-spacing: 0.01em; }
      .bz-sublabel { font-size: 12px; color: var(--bz-dim); margin-top: 6px; line-height: 1.6; }

      /* ---------- chunky game buttons ---------- */
      .bz-btn {
        font-family: inherit; font-weight: 800; font-size: 16px;
        border: none; color: #2A1A00; border-radius: 16px;
        background: linear-gradient(180deg, #FFD56B 0%, var(--bz-gold) 55%, #F2AE1D 100%);
        box-shadow: 0 6px 0 var(--bz-gold-deep), 0 12px 24px rgba(255, 194, 61, 0.25);
        padding: 16px 18px; cursor: pointer; display: inline-flex; align-items: center;
        justify-content: center; gap: 8px; width: 100%;
        transition: transform .08s ease, box-shadow .08s ease, filter .15s ease;
        margin-bottom: 6px;
      }
      .bz-btn:hover { filter: brightness(1.05); }
      .bz-btn:active { transform: translateY(5px); box-shadow: 0 1px 0 var(--bz-gold-deep), 0 4px 10px rgba(255, 194, 61, 0.2); }
      .bz-btn:disabled {
        cursor: not-allowed; transform: none; filter: none;
        background: rgba(255,255,255,0.07); color: var(--bz-dim);
        box-shadow: 0 6px 0 rgba(0,0,0,0.35);
      }
      .bz-btn:focus-visible, .bz-topbtn:focus-visible { outline: 3px solid var(--bz-teal); outline-offset: 3px; }
      .bz-btn-ghost {
        background: rgba(255,255,255,0.04); color: var(--bz-text);
        border: 1.5px solid var(--bz-line-strong);
        box-shadow: 0 5px 0 rgba(0,0,0,0.4);
      }
      .bz-btn-ghost:active { box-shadow: 0 1px 0 rgba(0,0,0,0.4); }
      .bz-btn-teal {
        background: linear-gradient(180deg, #6FF0DF 0%, var(--bz-teal) 60%, #27C5B1 100%);
        color: #04241F;
        box-shadow: 0 6px 0 var(--bz-teal-deep), 0 12px 24px rgba(61, 220, 200, 0.22);
      }
      .bz-btn-teal:active { box-shadow: 0 1px 0 var(--bz-teal-deep); }

      .bz-row { display: flex; gap: 10px; }

      /* ---------- inputs ---------- */
      .bz-input {
        background: var(--bz-inset); border: 1.5px solid var(--bz-line); border-radius: 12px; color: var(--bz-text);
        padding: 12px 14px; font-size: 14.5px; font-family: inherit; width: 100%; outline: none;
        text-align: ${dir === "rtl" ? "right" : "left"};
        transition: border-color .15s ease, box-shadow .15s ease;
      }
      .bz-input::placeholder { color: var(--bz-dim); }
      .bz-input:focus { border-color: var(--bz-gold); box-shadow: 0 0 0 4px rgba(255,194,61,0.15); }
      .bz-namegrid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
      .bz-nameitem { display: flex; align-items: center; gap: 6px; }
      .bz-dice-btn {
        flex-shrink: 0; width: 32px; height: 32px; border-radius: 10px; border: 1.5px solid var(--bz-line-strong);
        background: rgba(139,124,255,0.14); color: var(--bz-violet); display: flex; align-items: center; justify-content: center; cursor: pointer;
        box-shadow: 0 3px 0 rgba(0,0,0,0.35); transition: transform .08s ease;
      }
      .bz-dice-btn:active { transform: translateY(2px) rotate(20deg); background: var(--bz-gold); color: #2A1A00; border-color: var(--bz-gold); }
      .bz-namebadge {
        flex-shrink: 0; width: 24px; height: 24px; border-radius: 50%;
        background: linear-gradient(180deg, #2E2870, #201B54);
        color: var(--bz-gold); font-size: 12px; font-weight: 800; display: flex; align-items: center; justify-content: center;
        border: 1px solid var(--bz-line-strong);
      }

      /* ---------- sliders / steppers ---------- */
      .bz-sliderrow { display: flex; align-items: center; gap: 10px; }
      .bz-sqbtn {
        flex-shrink: 0; width: 38px; height: 38px; border-radius: 12px; border: 1.5px solid var(--bz-line-strong);
        background: rgba(255,255,255,0.05); color: var(--bz-text); display: flex; align-items: center; justify-content: center; cursor: pointer;
        box-shadow: 0 4px 0 rgba(0,0,0,0.4); transition: transform .08s ease, box-shadow .08s ease;
      }
      .bz-sqbtn:active { transform: translateY(3px); box-shadow: 0 1px 0 rgba(0,0,0,0.4); }
      .bz-slider {
        -webkit-appearance: none; appearance: none; flex: 1; height: 10px; border-radius: 999px;
        background: linear-gradient(90deg, rgba(255,194,61,0.35), rgba(139,124,255,0.35));
        accent-color: var(--bz-gold); outline: none;
      }
      .bz-slider::-webkit-slider-thumb {
        -webkit-appearance: none; width: 26px; height: 26px; border-radius: 50%;
        background: radial-gradient(circle at 35% 35%, #FFE29A, var(--bz-gold) 60%, #E39B12);
        border: 3px solid #fff; cursor: pointer; box-shadow: 0 3px 8px rgba(0,0,0,0.45);
      }
      .bz-slider::-moz-range-thumb {
        width: 22px; height: 22px; border-radius: 50%; background: var(--bz-gold); border: 3px solid #fff; cursor: pointer;
      }

      /* ---------- chips / mode tiles ---------- */
      .bz-chip {
        border: 1.5px solid var(--bz-line-strong); border-radius: 999px; padding: 9px 16px; font-size: 13.5px;
        font-weight: 700; cursor: pointer; background: rgba(255,255,255,0.04); color: var(--bz-muted);
        box-shadow: 0 3px 0 rgba(0,0,0,0.35); transition: transform .08s ease;
      }
      .bz-chip:active { transform: translateY(2px); }
      .bz-chip.active {
        background: linear-gradient(180deg, #FFD56B, var(--bz-gold)); color: #2A1A00; border-color: transparent;
        box-shadow: 0 3px 0 var(--bz-gold-deep);
      }
      .bz-modebox {
        border: 2px solid var(--bz-line); border-radius: 18px; padding: 16px; cursor: pointer; flex: 1;
        background: var(--bz-inset); transition: transform .12s ease, border-color .15s ease, background .15s ease;
      }
      .bz-modebox:active { transform: scale(0.98); }
      .bz-modebox.active {
        border-color: var(--bz-teal);
        background: linear-gradient(180deg, rgba(61,220,200,0.16), rgba(61,220,200,0.04));
        box-shadow: 0 0 0 4px rgba(61,220,200,0.12), 0 10px 26px rgba(61,220,200,0.15);
      }
      .bz-center { text-align: center; }
      .bz-icon-circle {
        width: 64px; height: 64px; border-radius: 50%;
        background: radial-gradient(circle at 35% 30%, #3A3290, #1E1950);
        display: flex; align-items: center; justify-content: center; margin: 18px auto 8px;
        border: 2px solid var(--bz-line-strong);
        box-shadow: 0 0 0 6px rgba(255,194,61,0.08), 0 10px 24px rgba(0,0,0,0.4);
      }

      /* ---------- board color picker ---------- */
      .bz-boardgrid { display: flex; gap: 12px; }
      .bz-boardcard {
        flex: 1; border-radius: 18px; padding: 14px; cursor: pointer; text-align: center;
        border: 2px solid var(--bz-line); background: var(--bz-inset); transition: transform .12s ease;
      }
      .bz-boardcard:active { transform: scale(0.98); }
      .bz-boardcard.active { border-color: var(--bz-gold); box-shadow: 0 0 0 4px rgba(255,194,61,0.14); }
      .bz-boardpreview { border-radius: 10px; height: 48px; display: flex; align-items: center; justify-content: center; margin-bottom: 10px; }
      .bz-boardpreview .stroke { width: 60%; height: 7px; border-radius: 999px; }

      /* ---------- secret reveal card ---------- */
      .bz-flipcard {
        position: relative; overflow: hidden;
        border: 2.5px dashed rgba(255,194,61,0.45); border-radius: 24px; padding: 48px 20px; text-align: center; cursor: pointer;
        min-height: 210px; display: flex; flex-direction: column; align-items: center; justify-content: center;
        background:
          radial-gradient(circle at 50% 40%, rgba(255,194,61,0.14), transparent 60%),
          repeating-linear-gradient(135deg, #1B1740, #1B1740 12px, #211C4E 12px, #211C4E 24px);
        margin-top: 18px; box-shadow: 0 16px 40px rgba(4,3,18,0.5);
        transition: transform .12s ease;
      }
      .bz-flipcard:active { transform: scale(0.98) rotate(-0.5deg); }
      .bz-reveal-face {
        border-radius: 24px; padding: 32px 20px; text-align: center; min-height: 210px; margin-top: 18px;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        border: 2.5px solid var(--bz-gold);
        background: radial-gradient(circle at 50% 0%, rgba(255,194,61,0.18), transparent 65%), var(--bz-panel-solid);
        box-shadow: 0 0 0 6px rgba(255,194,61,0.08), 0 18px 44px rgba(4,3,18,0.55);
        animation: bzPop .3s ease-out both;
      }
      .bz-reveal-face.spy {
        border-color: var(--bz-coral);
        background: radial-gradient(circle at 50% 0%, rgba(255,93,108,0.2), transparent 65%), var(--bz-panel-solid);
        box-shadow: 0 0 0 6px rgba(255,93,108,0.1), 0 18px 44px rgba(4,3,18,0.55);
      }
      .bz-spy-clue {
        margin-top: 14px; padding: 10px 16px; border-radius: 12px;
        background: rgba(255,93,108,0.1); border: 1.5px dashed var(--bz-coral); text-align: center;
      }
      .bz-emoji-huge { font-size: 60px; line-height: 1; margin-bottom: 12px; filter: drop-shadow(0 6px 10px rgba(0,0,0,0.45)); }

      /* ---------- drawing tools ---------- */
      .bz-toolbar {
        display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 12px;
        padding: 10px; border-radius: 18px; background: var(--bz-panel); border: 1px solid var(--bz-line);
        backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      }
      .bz-swatch {
        width: 28px; height: 28px; border-radius: 50%; border: 2.5px solid rgba(255,255,255,0.15); cursor: pointer;
        box-shadow: 0 2px 0 rgba(0,0,0,0.35); transition: transform .1s ease;
      }
      .bz-swatch:active { transform: scale(0.9); }
      .bz-swatch.active { border-color: #fff; box-shadow: 0 0 0 3px var(--bz-gold); transform: scale(1.1); }
      .bz-tool-btn {
        width: 40px; height: 40px; border-radius: 12px; border: 1.5px solid var(--bz-line-strong);
        background: rgba(255,255,255,0.05); color: var(--bz-text); display: flex; align-items: center; justify-content: center; cursor: pointer;
        box-shadow: 0 3px 0 rgba(0,0,0,0.4); transition: transform .08s ease;
      }
      .bz-tool-btn:active { transform: translateY(2px); }
      .bz-tool-btn.active { background: linear-gradient(180deg, #FFD56B, var(--bz-gold)); color: #2A1A00; border-color: transparent; box-shadow: 0 3px 0 var(--bz-gold-deep); }
      .bz-canvas-wrap {
        border-radius: 20px; overflow: hidden; touch-action: none; margin-top: 4px;
        border: 3px solid rgba(255,255,255,0.12);
        box-shadow: 0 0 0 6px rgba(139,124,255,0.1), 0 20px 48px rgba(4,3,18,0.6);
      }
      .bz-timer-pill {
        position: absolute; top: 10px; ${dir === "rtl" ? "left" : "right"}: 10px;
        background: linear-gradient(180deg, #FFD56B, var(--bz-gold)); color: #2A1A00;
        border-radius: 999px; padding: 5px 12px; font-size: 14px; font-weight: 800; display: flex; gap: 5px; align-items: center; z-index: 2;
        box-shadow: 0 3px 0 var(--bz-gold-deep), 0 6px 14px rgba(0,0,0,0.35);
      }
      .bz-reminder { font-size: 13px; color: var(--bz-muted); margin-bottom: 8px; display: flex; align-items: center; gap: 6px; }
      .bz-role-banner {
        display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-radius: 18px;
        border: 2px solid var(--bz-gold);
        background: linear-gradient(90deg, rgba(255,194,61,0.16), rgba(255,194,61,0.04)), var(--bz-panel-solid);
        margin-bottom: 12px; box-shadow: 0 8px 22px rgba(4,3,18,0.4);
      }
      .bz-role-banner.spy {
        border-color: var(--bz-coral);
        background: linear-gradient(90deg, rgba(255,93,108,0.18), rgba(255,93,108,0.04)), var(--bz-panel-solid);
      }
      .bz-emoji-med { font-size: 32px; line-height: 1; flex-shrink: 0; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.4)); }
      .bz-role-title { font-weight: 900; font-size: 18px; }
      .bz-role-sub { font-size: 12px; color: var(--bz-muted); margin-top: 2px; }

      /* ---------- gallery / voting / results ---------- */
      .bz-gallery-item {
        background: var(--bz-panel); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
        border: 1px solid var(--bz-line); border-radius: 22px; padding: 12px; margin-bottom: 16px;
        box-shadow: 0 14px 34px rgba(4,3,18,0.45);
        animation: bzPop .35s ease-out both;
      }
      .bz-gallery-item img { width: 100%; border-radius: 14px; display: block; border: 2px solid rgba(255,255,255,0.08); }
      .bz-name-pill {
        display: inline-block; font-weight: 800; font-size: 15px; margin-bottom: 10px; color: #2A1A00;
        background: linear-gradient(180deg, #FFD56B, var(--bz-gold)); padding: 4px 12px; border-radius: 999px;
        box-shadow: 0 3px 0 var(--bz-gold-deep);
      }
      .bz-vote-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 18px; }
      .bz-vote-btn {
        border: 2px solid var(--bz-line-strong); border-radius: 18px; padding: 20px 10px;
        background: var(--bz-panel); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
        color: var(--bz-text); font-weight: 800; cursor: pointer; font-size: 16px; font-family: inherit;
        box-shadow: 0 5px 0 rgba(0,0,0,0.45); transition: transform .08s ease, box-shadow .08s ease;
      }
      .bz-vote-btn:hover { border-color: var(--bz-coral); }
      .bz-vote-btn:active { transform: translateY(4px); box-shadow: 0 1px 0 rgba(0,0,0,0.45); background: var(--bz-coral); color: #fff; }
      .bz-tally-row { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
      .bz-tally-bar-bg { flex: 1; height: 14px; background: var(--bz-inset); border-radius: 999px; overflow: hidden; border: 1px solid var(--bz-line); }
      .bz-tally-bar { height: 100%; background: var(--bz-teal); border-radius: 999px; transition: width .6s ease; }
      .bz-result-banner {
        text-align: center; padding: 26px; border-radius: 24px; margin-top: 16px; font-weight: 900; font-size: 26px;
        backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
        box-shadow: 0 18px 44px rgba(4,3,18,0.5);
        animation: bzPop .4s ease-out both;
      }
      .bz-peek-overlay {
        position: fixed; inset: 0; background: rgba(11,10,31,0.94); z-index: 50;
        backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
        display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px;
      }
      .bz-score-card.final { border-color: rgba(245,180,38,0.45); }
      .bz-score-row { display: flex; align-items: center; gap: 10px; padding: 9px 10px; border-radius: 12px; margin-top: 6px; background: rgba(255,255,255,0.03); }
      .bz-score-row.lead { background: rgba(245,180,38,0.12); }
      .bz-score-rank { width: 26px; text-align: center; font-weight: 800; color: #9298B3; flex: none; }
      .bz-score-name { flex: 1; font-weight: 700; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .bz-score-plus { font-size: 12px; font-weight: 800; color: #52C9BD; background: rgba(82,201,189,0.14); padding: 2px 8px; border-radius: 99px; flex: none; }
      .bz-score-total { font-weight: 900; font-size: 18px; color: #F5B426; flex: none; min-width: 58px; text-align: end; }
      .bz-score-total span { font-size: 11px; font-weight: 700; color: #9298B3; }
      .bz-final-banner {
        text-align: center; padding: 20px 16px; margin-bottom: 14px; border-radius: 20px;
        background: radial-gradient(circle at 50% 0%, rgba(245,180,38,0.28), rgba(245,180,38,0.06) 70%);
        border: 2px solid rgba(245,180,38,0.6);
      }
      .bz-final-crown { font-size: 46px; line-height: 1; animation: bzBob 1.6s ease-in-out infinite; }
      @keyframes bzBob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
      .bz-final-title { font-weight: 900; font-size: 24px; margin: 6px 0 2px; }
      .bz-final-names { font-weight: 900; font-size: 26px; color: #F5B426; margin-top: 4px; }
      .bz-final-pts { font-weight: 700; color: #D9D6E8; margin-top: 2px; }
      .bz-guess-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 8px; }
      .bz-guess-btn {
        display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 14px 8px;
        border-radius: 16px; border: 1px solid rgba(255,255,255,0.08); background: rgba(255,255,255,0.04);
        color: #F3EFE6; font: inherit; font-weight: 700; font-size: 14px; cursor: pointer;
      }
      .bz-guess-btn .emo { font-size: 28px; }
      .bz-guess-btn:active { transform: scale(0.97); background: rgba(82,201,189,0.16); }
      .bz-howto-overlay {
        position: fixed; inset: 0; z-index: 60; background: rgba(11,10,31,0.86);
        backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
        display: flex; align-items: center; justify-content: center; padding: 16px;
        animation: bzFadeIn .2s ease;
      }
      .bz-howto-sheet {
        width: 100%; max-width: 480px; max-height: calc(100vh - 32px); max-height: calc(100dvh - 32px);
        display: flex; flex-direction: column;
        background: linear-gradient(180deg, #1B1935 0%, #131129 100%);
        border: 1px solid rgba(255,255,255,0.08); border-radius: 22px; padding: 18px;
        box-shadow: 0 24px 60px rgba(0,0,0,0.55);
      }
      .bz-howto-head { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
      .bz-howto-body { overflow-y: auto; -webkit-overflow-scrolling: touch; padding: 2px 4px; }
      .bz-howto-sec { background: rgba(255,255,255,0.035); border: 1px solid rgba(255,255,255,0.06); border-radius: 16px; padding: 12px 14px; margin-bottom: 10px; }
      .bz-howto-title { font-weight: 800; font-size: 16px; margin-bottom: 8px; color: #F5B426; }
      .bz-howto-item { display: flex; gap: 10px; align-items: flex-start; font-size: 14.5px; line-height: 1.7; color: #D9D6E8; margin-top: 6px; }
      .bz-howto-mark { flex: none; color: #52C9BD; font-weight: 800; min-width: 10px; text-align: center; }
      .bz-howto-mark.num {
        width: 24px; height: 24px; border-radius: 50%; background: rgba(82,201,189,0.16);
        display: inline-flex; align-items: center; justify-content: center; font-size: 13px; margin-top: 2px;
      }
      .bz-menu-icon.purple { background: linear-gradient(180deg, #B9B4FF, #7C74F0); color: #140F3A; }
      @keyframes bzFadeIn { from { opacity: 0; } to { opacity: 1; } }
      .bz-spin { animation: bzSpin 1s linear infinite; }
      @keyframes bzSpin { to { transform: rotate(360deg); } }
      .bz-live-dot { width: 11px; height: 11px; border-radius: 50%; background: #E1594F; box-shadow: 0 0 0 0 rgba(225,89,79,0.7); animation: bzLive 1.2s infinite; flex: none; }
      @keyframes bzLive { 0% { box-shadow: 0 0 0 0 rgba(225,89,79,0.7); } 70% { box-shadow: 0 0 0 10px rgba(225,89,79,0); } 100% { box-shadow: 0 0 0 0 rgba(225,89,79,0); } }
      .bz-peek-overlay img { max-width: 100%; border-radius: 18px; border: 3px solid var(--bz-teal); box-shadow: 0 0 0 6px rgba(61,220,200,0.15); }
      .bz-warn { font-size: 12.5px; color: var(--bz-muted); margin-top: 10px; text-align: center; line-height: 1.6; }

      /* ---------- shared board ---------- */
      .bz-relay-topbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
      .bz-relay-infocard {
        display: flex; justify-content: space-between; align-items: center;
        background: var(--bz-panel); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
        border: 1px solid var(--bz-line); border-radius: 20px; padding: 16px 20px; margin-bottom: 14px;
        box-shadow: 0 12px 30px rgba(4,3,18,0.4);
      }
      .bz-relay-infocard .col { text-align: center; }
      .bz-relay-infocard .big { font-size: 22px; font-weight: 900; margin-top: 2px; }
      .bz-relay-legend { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; justify-content: center; }
      .bz-relay-chip {
        display: flex; align-items: center; gap: 7px; border: 1.5px solid var(--bz-line-strong); border-radius: 999px;
        padding: 7px 13px; font-size: 13px; font-weight: 700; background: var(--bz-panel); color: var(--bz-text);
      }
      .bz-relay-chip.active { border-color: var(--bz-gold); box-shadow: 0 0 0 3px rgba(255,194,61,0.18); }
      .bz-dot { width: 11px; height: 11px; border-radius: 50%; flex-shrink: 0; box-shadow: 0 0 8px currentColor; }

      /* ---------- menu & lobby ---------- */
      .bz-hero { text-align: center; margin: 8px 0 6px; }
      .bz-emblem { display: block; margin: 0 auto 6px; animation: bzBob 4s ease-in-out infinite; filter: drop-shadow(0 12px 24px rgba(0,0,0,0.5)); }
      .bz-logo {
        margin: 0; font-weight: 900; font-size: 46px; line-height: 1.15;
        background: linear-gradient(180deg, #FFF3C9 0%, var(--bz-gold) 55%, #F08A1C 100%);
        -webkit-background-clip: text; background-clip: text; color: transparent;
        filter: drop-shadow(0 4px 0 #6B3A00) drop-shadow(0 10px 18px rgba(0,0,0,0.5));
      }
      .bz-logo-sub {
        display: inline-block; margin-top: 10px; font-size: 12px; font-weight: 800; color: var(--bz-teal);
        background: rgba(61,220,200,0.1); border: 1px solid rgba(61,220,200,0.35); border-radius: 999px; padding: 4px 12px;
      }
      .bz-menu-choice {
        display: flex; align-items: center; gap: 14px; cursor: pointer;
        transition: transform .12s ease, border-color .15s ease, box-shadow .15s ease;
        border: 1.5px solid var(--bz-line); padding: 18px;
      }
      .bz-menu-choice:hover { transform: translateY(-2px); border-color: var(--bz-line-strong); }
      .bz-menu-choice:active { transform: translateY(1px) scale(0.99); }
      .bz-menu-icon {
        flex-shrink: 0; width: 54px; height: 54px; border-radius: 16px;
        display: flex; align-items: center; justify-content: center;
        box-shadow: inset 0 -4px 0 rgba(0,0,0,0.25), 0 6px 14px rgba(0,0,0,0.35);
      }
      .bz-menu-icon.gold { background: linear-gradient(180deg, #FFD56B, #F2AE1D); color: #2A1A00; }
      .bz-menu-icon.teal { background: linear-gradient(180deg, #6FF0DF, #27C5B1); color: #04241F; }
      .bz-menu-title { font-weight: 900; font-size: 18px; }
      .bz-menu-arrow {
        flex-shrink: 0; width: 34px; height: 34px; border-radius: 50%; background: rgba(255,255,255,0.06);
        display: flex; align-items: center; justify-content: center; color: var(--bz-muted);
      }
      .bz-code-big {
        font-size: 46px; font-weight: 900; letter-spacing: 10px; margin: 10px 0;
        color: var(--bz-gold); text-shadow: 0 4px 0 #6B3A00, 0 0 24px rgba(255,194,61,0.45);
      }
      .bz-player-row {
        display: flex; justify-content: space-between; align-items: center; padding: 11px 12px; margin-bottom: 6px;
        border-radius: 14px; background: var(--bz-inset); border: 1px solid var(--bz-line); font-weight: 700;
      }
      .bz-host-tag {
        font-size: 10px; font-weight: 900; color: #2A1A00;
        background: linear-gradient(180deg, #FFD56B, var(--bz-gold));
        border-radius: 8px; padding: 3px 8px; letter-spacing: 0.06em; box-shadow: 0 2px 0 var(--bz-gold-deep);
      }

      /* ---------- online: create / join choice ---------- */
      .bz-choose { display: flex; flex-direction: column; gap: 18px; margin-top: 28px; }
      .bz-bigchoice {
        display: flex; align-items: center; gap: 16px; width: 100%;
        font-family: inherit; text-align: start; cursor: pointer; border: none;
        border-radius: 24px; padding: 22px 20px;
        transition: transform .08s ease, box-shadow .08s ease, filter .15s ease;
      }
      .bz-bigchoice:hover { filter: brightness(1.05); }
      .bz-bigchoice:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
      .bz-bigchoice.gold {
        background: linear-gradient(180deg, #FFD56B 0%, var(--bz-gold) 55%, #F2AE1D 100%); color: #2A1A00;
        box-shadow: 0 8px 0 var(--bz-gold-deep), 0 16px 32px rgba(255,194,61,0.25);
      }
      .bz-bigchoice.gold:active { transform: translateY(7px); box-shadow: 0 1px 0 var(--bz-gold-deep); }
      .bz-bigchoice.teal {
        background: linear-gradient(180deg, #6FF0DF 0%, var(--bz-teal) 60%, #27C5B1 100%); color: #04241F;
        box-shadow: 0 8px 0 var(--bz-teal-deep), 0 16px 32px rgba(61,220,200,0.22);
      }
      .bz-bigchoice.teal:active { transform: translateY(7px); box-shadow: 0 1px 0 var(--bz-teal-deep); }
      .bz-bigchoice-icon {
        flex-shrink: 0; width: 60px; height: 60px; border-radius: 18px;
        display: flex; align-items: center; justify-content: center;
        background: rgba(255,255,255,0.35); box-shadow: inset 0 -3px 0 rgba(0,0,0,0.12);
      }
      .bz-bigchoice-text { display: flex; flex-direction: column; gap: 4px; }
      .bz-bigchoice-title { font-size: 22px; font-weight: 900; line-height: 1.3; }
      .bz-bigchoice-desc { font-size: 13.5px; font-weight: 600; opacity: 0.75; line-height: 1.5; }
      .bz-code-input {
        text-align: center !important; letter-spacing: 10px; font-size: 24px; font-weight: 900;
        text-transform: uppercase; padding: 14px; color: var(--bz-gold);
      }
      .bz-code-input::placeholder { letter-spacing: 4px; font-size: 15px; font-weight: 600; }

      @media (max-width: 380px) {
        .bz-logo { font-size: 38px; }
        .bz-code-big { font-size: 38px; letter-spacing: 7px; }
        .bz-h1 { font-size: 26px; }
      }
    `}</style>
  );

  const currentPlayerName = (i) => players[i] || s.playerDefault(i + 1);

  // ==========================================================================
  // SETUP
  // ==========================================================================
  function renderSetup() {
    return (
      <div className="bz-shell">
        <div className="bz-topbar">
          <div className="bz-topbar-actions">
            <div className="bz-topbtn" onClick={() => setAppMode("menu")}>
              <BackIcon size={15} />
            </div>
            <div className="bz-topbtn" onClick={() => setBoardColor((c) => (c === "dark" ? "light" : "dark"))}>
              {boardColor === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </div>
            <div className="bz-topbtn" onClick={() => setLang((l) => (l === "ckb" ? "en" : "ckb"))}>
              <Languages size={15} /> {s.langToggle}
            </div>
            <div className="bz-topbtn" onClick={() => setShowHowTo(true)} title={s.howToTitle}>
              <CircleHelp size={15} />
            </div>
          </div>
          <h1 className="bz-h1" style={{ fontSize: 20 }}>{s.appTitle}</h1>
        </div>

        <p className="bz-tagline">{s.tagline}</p>

        <div className="bz-card">
          <div className="bz-label">{s.modeLabel}</div>
          <div className="bz-row">
            <div className={`bz-modebox ${mode === "classic" ? "active" : ""}`} onClick={() => setMode("classic")}>
              <Pencil size={18} color={mode === "classic" ? "#52C9BD" : "#9298B3"} />
              <div style={{ fontWeight: 700, marginTop: 8 }}>{s.modeClassicTitle}</div>
              <div className="bz-sublabel">{s.modeClassicDesc}</div>
            </div>
            <div className={`bz-modebox ${mode === "relay" ? "active" : ""}`} onClick={() => setMode("relay")}>
              <Users size={18} color={mode === "relay" ? "#52C9BD" : "#9298B3"} />
              <div style={{ fontWeight: 700, marginTop: 8 }}>{s.modeRelayTitle}</div>
              <div className="bz-sublabel">{s.modeRelayDesc}</div>
            </div>
          </div>
        </div>

        <div className="bz-card">
          <div className="bz-label">{s.playerCount(players.length)}</div>
          <div className="bz-sliderrow">
            <div className="bz-sqbtn" onClick={() => setPlayerCount(players.length + 1)}><Plus size={15} /></div>
            <input
              className="bz-slider" type="range" min={3} max={10} value={players.length}
              onChange={(e) => setPlayerCount(Number(e.target.value))}
            />
            <div className="bz-sqbtn" onClick={() => setPlayerCount(players.length - 1)}><Minus size={15} /></div>
          </div>

          {mode === "relay" && (
            <>
              <div className="bz-label" style={{ marginTop: 20 }}>{s.turnsPerPlayer(turnsPerPlayer)}</div>
              <div className="bz-sliderrow">
                <div className="bz-sqbtn" onClick={() => setTurnsPerPlayer((t) => Math.min(6, t + 1))}><Plus size={15} /></div>
                <input
                  className="bz-slider" type="range" min={1} max={6} value={turnsPerPlayer}
                  onChange={(e) => setTurnsPerPlayer(Number(e.target.value))}
                />
                <div className="bz-sqbtn" onClick={() => setTurnsPerPlayer((t) => Math.max(1, t - 1))}><Minus size={15} /></div>
              </div>
              <div className="bz-sublabel">{s.totalLines(totalRelayTurns)}</div>
            </>
          )}

          <div className="bz-row" style={{ marginTop: 20, alignItems: "center", justifyContent: "space-between" }}>
            <div className="bz-label" style={{ marginBottom: 0 }}>{s.namesLabel}</div>
            <div className="bz-topbtn" onClick={randomizeAllNames}>
              <Shuffle size={14} /> {s.randomizeAllBtn}
            </div>
          </div>
          <div className="bz-sublabel" style={{ marginTop: 6, marginBottom: 10 }}>{s.namesHint}</div>
          <div className="bz-namegrid">
            {players.map((name, i) => (
              <div className="bz-nameitem" key={i}>
                <input
                  className="bz-input"
                  placeholder={s.namePlaceholder(i + 1)}
                  value={name}
                  maxLength={16}
                  onChange={(e) => updatePlayerName(i, e.target.value)}
                />
                <div className="bz-namebadge">{i + 1}</div>
                <div
                  className="bz-dice-btn"
                  onClick={() => updatePlayerName(i, pickFunnyName(lang, players.filter((_, idx) => idx !== i)))}
                >
                  <Shuffle size={13} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bz-card">
          <div className="bz-label">{s.boardLabel}</div>
          <div className="bz-boardgrid">
            <div className={`bz-boardcard ${boardColor === "light" ? "active" : ""}`} onClick={() => setBoardColor("light")}>
              <div className="bz-boardpreview" style={{ background: "#FBF8F1" }}>
                <div className="stroke" style={{ background: "#14111F" }} />
              </div>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{s.boardWhite}</div>
            </div>
            <div className={`bz-boardcard ${boardColor === "dark" ? "active" : ""}`} onClick={() => setBoardColor("dark")}>
              <div className="bz-boardpreview" style={{ background: "#0C0A14", border: "1px solid #2C3050" }}>
                <div className="stroke" style={{ background: "#F5B426" }} />
              </div>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{s.boardBlack}</div>
            </div>
          </div>
        </div>

        <div className="bz-card">
          <div className="bz-label">{s.timerLabel}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {TIMER_OPTIONS.map((t) => (
              <div key={t} className={`bz-chip ${timerSec === t ? "active" : ""}`} onClick={() => setTimerSec(t)}>
                {t === 0 ? s.timerOff : `${t}${s.timerUnit}`}
              </div>
            ))}
          </div>
        </div>

        <div className="bz-card">
          <div className="bz-label">{s.roundsLabel}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {ROUND_OPTIONS.map((n) => (
              <div key={n} className={`bz-chip ${roundsTotal === n ? "active" : ""}`} onClick={() => setRoundsTotal(n)}>{n}</div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 18 }}>
          <button className="bz-btn" disabled={!canStart} onClick={() => startGame(true)}>
            <ForwardIcon size={17} /> {s.startBtn}
          </button>
          {!canStart && <div className="bz-warn">{s.startWarning}</div>}
        </div>
      </div>
    );
  }

  // ==========================================================================
  // REVEAL
  // ==========================================================================
  function renderReveal() {
    const isSpy = revealIdx === spyIndex;
    const [locName, locIcon] = locs[locIndex];
    return (
      <div className="bz-shell">
        <div className="bz-center" style={{ marginTop: 10 }}>
          <div className="bz-label" style={{ color: "#9298B3" }}>{s.passDeviceLabel}</div>
          <h1 className="bz-h1">{currentPlayerName(revealIdx)}</h1>
          <p className="bz-tagline">{s.playerOfTotal(revealIdx + 1, players.length)}</p>
        </div>

        {!revealFlipped ? (
          <div className="bz-flipcard" onClick={() => setRevealFlipped(true)}>
            <Eye size={30} color="#F5B426" />
            <div style={{ fontWeight: 700, fontSize: 17, marginTop: 10 }}>{s.tapReveal}</div>
          </div>
        ) : (
          <div className={`bz-reveal-face ${isSpy ? "spy" : ""}`}>
            {isSpy ? (
              <>
                <div className="bz-emoji-huge">🕵️</div>
                <div style={{ fontWeight: 800, fontSize: 22 }}>{s.youAreSpy}</div>
                <div className="bz-sublabel">{s.spyHint}</div>
                <div className="bz-spy-clue">
                  <div className="bz-sublabel" style={{ marginTop: 0 }}>{s.spyClueLabel}</div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginTop: 4 }}>{spyClue}</div>
                </div>
              </>
            ) : (
              <>
                <div className="bz-emoji-huge">{locIcon}</div>
                <div style={{ fontWeight: 800, fontSize: 22 }}>{locName}</div>
                <div className="bz-sublabel">{s.locationHint}</div>
              </>
            )}
          </div>
        )}

        {revealFlipped && (
          <button
            className="bz-btn"
            style={{ marginTop: 16 }}
            onClick={() => {
              const next = revealIdx + 1;
              setRevealFlipped(false);
              if (next >= players.length) {
                setPhase("draw");
                setDrawerIdx(0);
                setTurnStarted(mode === "relay");
              } else {
                setRevealIdx(next);
              }
            }}
          >
            <Check size={17} /> {s.gotItReady}
          </button>
        )}
      </div>
    );
  }

  // ==========================================================================
  // DRAW
  // ==========================================================================
  function renderDraw() {
    return mode === "relay" ? renderRelayDraw() : renderClassicDraw();
  }

  function renderClassicDraw() {
    const isSpy = drawerIdx === spyIndex;
    const [locName, locIcon] = locs[locIndex];

    if (!turnStarted) {
      return (
        <div className="bz-shell">
          <div className="bz-center" style={{ marginTop: 10 }}>
            <div className="bz-label" style={{ color: "#9298B3" }}>{s.passDeviceLabel}</div>
            <h1 className="bz-h1">{currentPlayerName(drawerIdx)}</h1>
            <p className="bz-tagline">{s.classicDrawIntro}</p>
          </div>

          <div className="bz-icon-circle"><Pencil size={22} color="#F5B426" /></div>

          <button className="bz-btn" style={{ marginTop: 16 }} onClick={beginTurn}>
            <ForwardIcon size={17} /> {s.startDrawingBtn(currentPlayerName(drawerIdx))}
          </button>
        </div>
      );
    }

    return (
      <div className="bz-shell">
        <div className={`bz-role-banner ${isSpy ? "spy" : ""}`}>
          {isSpy ? (
            <>
              <div className="bz-emoji-med">🕵️</div>
              <div>
                <div className="bz-role-title">{s.reminderSpy}</div>
                <div className="bz-role-sub">{spyClue}</div>
              </div>
            </>
          ) : (
            <>
              <div className="bz-emoji-med">{locIcon}</div>
              <div>
                <div className="bz-role-title">{locName}</div>
              </div>
            </>
          )}
        </div>
        <div style={{ position: "relative" }}>
          {timerSec > 0 && <div className="bz-timer-pill"><Timer size={13} /> {timeLeft}{s.timerUnit}</div>}
          <div className="bz-canvas-wrap">
            <canvas
              ref={canvasRef}
              style={{ width: "100%", height: 340, display: "block", background: boardBg }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
            />
          </div>

          <div className="bz-toolbar">
            {PEN_COLORS.map((c) => (
              <div
                key={c}
                className={`bz-swatch ${!eraser && penColor === c ? "active" : ""}`}
                style={{ background: c }}
                onClick={() => { setPenColor(c); setEraser(false); }}
              />
            ))}
            <div style={{ width: 1, height: 26, background: "#262B45", margin: "0 4px" }} />
            {BRUSH_SIZES.map((sz) => (
              <div key={sz} className={`bz-tool-btn ${penSize === sz ? "active" : ""}`} onClick={() => setPenSize(sz)}>
                <div style={{ width: sz, height: sz, borderRadius: "50%", background: penSize === sz ? "#14111F" : "#F3EFE6" }} />
              </div>
            ))}
            <div className={`bz-tool-btn ${eraser ? "active" : ""}`} onClick={() => setEraser((e) => !e)}>
              <Eraser size={16} />
            </div>
            <div className="bz-tool-btn" onClick={handleUndo}><Undo2 size={16} /></div>
          </div>

          <button className="bz-btn" style={{ marginTop: 14 }} onClick={submitClassicDrawing}>
            <Check size={17} /> {s.submitDrawing}
          </button>
        </div>
      </div>
    );
  }

  function renderRelayDraw() {
    const isSpy = drawerIdx === spyIndex;
    const currentLine = turnsTaken + 1;
    const activeColor = (playerColors[drawerIdx] || FIXED_PLAYER_COLORS[0]);

    return (
      <div className="bz-shell">
        <div className="bz-relay-topbar">
          <div className="bz-topbtn" onClick={() => setBoardColor((c) => (c === "dark" ? "light" : "dark"))}>
            {boardColor === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            {s.modeRelayTitle}
          </div>
          <div className="bz-topbtn" onClick={newGame}>
            {s.homeBtn} <Home size={15} />
          </div>
        </div>

        <div className="bz-relay-infocard">
          <div className="col">
            <div className="bz-sublabel">{s.lineLabel}</div>
            <div className="big">{totalRelayTurns} / {currentLine}</div>
          </div>
          <div className="col">
            <div className="bz-sublabel">{s.turnLabel}</div>
            <div className="big" style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {currentPlayerName(drawerIdx)}
              <span className="bz-dot" style={{ background: activeColor, width: 14, height: 14 }} />
            </div>
          </div>
        </div>

        {isSpy && (
          <div className="bz-reminder" style={{ justifyContent: "center", marginBottom: 8 }}>{s.reminderSpy}</div>
        )}

        <div style={{ position: "relative" }}>
          {timerSec > 0 && <div className="bz-timer-pill"><Timer size={13} /> {timeLeft}{s.timerUnit}</div>}
          <div className="bz-canvas-wrap">
            <canvas
              ref={canvasRef}
              style={{ width: "100%", height: 420, display: "block", background: boardBg }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
            />
          </div>
        </div>

        <div className="bz-warn">{s.relayStrokeHint}</div>

        <div className="bz-relay-legend">
          {players.map((_, i) => (
            <div key={i} className={`bz-relay-chip ${i === drawerIdx ? "active" : ""}`}>
              {currentPlayerName(i)} <span className="bz-dot" style={{ background: (playerColors[i] || FIXED_PLAYER_COLORS[0]) }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ==========================================================================
  // GALLERY
  // ==========================================================================
  function renderGallery() {
    return (
      <div className="bz-shell">
        <div className="bz-center" style={{ marginTop: 10, marginBottom: 6 }}>
          <div className="bz-label" style={{ color: "#9298B3" }}>{s.galleryLabel}</div>
          <h1 className="bz-h1" style={{ fontSize: 26 }}>{s.galleryTitle}</h1>
          <p className="bz-tagline">{s.gallerySubtitle}</p>
        </div>

        {mode === "classic" ? (
          players.map((_, i) => (
            <div className="bz-gallery-item" key={i}>
              <div className="bz-name-pill">{currentPlayerName(i)}</div>
              <img src={drawings[i]} alt={currentPlayerName(i)} style={{ background: boardBg }} />
            </div>
          ))
        ) : (
          <div className="bz-gallery-item">
            <div className="bz-name-pill">{s.sharedBoardLabel}</div>
            <img src={relaySnapshots[relaySnapshots.length - 1]?.dataURL} alt="shared board" style={{ background: boardBg }} />
            <div className="bz-sublabel" style={{ marginTop: 10 }}>
              {s.turnOrderLabel} {relaySnapshots.map((sn) => currentPlayerName(sn.idx)).join(dir === "rtl" ? " ← " : " → ")}
            </div>
          </div>
        )}

        <button className="bz-btn" style={{ marginTop: 6 }} onClick={() => setPhase("vote")}>
          <ForwardIcon size={17} /> {s.startVotingBtn}
        </button>
      </div>
    );
  }

  // ==========================================================================
  // VOTE
  // ==========================================================================
  function renderVote() {
    const voted = votes[voterIdx] !== undefined;
    return (
      <div className="bz-shell">
        <div className="bz-center" style={{ marginTop: 10 }}>
          <div className="bz-label" style={{ color: "#9298B3" }}>{s.passDeviceLabel}</div>
          <h1 className="bz-h1">{currentPlayerName(voterIdx)}</h1>
          <p className="bz-tagline">{s.whoIsSpy}</p>
        </div>

        <div className="bz-vote-grid">
          {players.map((_, i) =>
            i === voterIdx ? null : (
              <button key={i} className="bz-vote-btn" onClick={() => castVote(i)} disabled={voted}>
                {currentPlayerName(i)}
              </button>
            )
          )}
        </div>
      </div>
    );
  }

  // ==========================================================================
  // POINTS (shared by both modes)
  // ==========================================================================
  // rows: [{ key, name, total, plus, isSpy }]
  function renderScoreboard(rows, isFinal) {
    const sorted = [...rows].sort((a, b) => b.total - a.total);
    const top = sorted.length ? sorted[0].total : 0;
    return (
      <div className={`bz-card bz-score-card ${isFinal ? "final" : ""}`}>
        <div className="bz-label">{s.scoreboardLabel}</div>
        {sorted.map((r, i) => (
          <div key={r.key} className={`bz-score-row ${r.total === top && top > 0 ? "lead" : ""}`}>
            <div className="bz-score-rank">{r.total === top && top > 0 ? "👑" : i + 1}</div>
            <div className="bz-score-name">
              {r.name}{r.isSpy ? " 🕵️" : ""}
            </div>
            {r.plus > 0 && <div className="bz-score-plus" dir="ltr">+{r.plus}</div>}
            <div className="bz-score-total">{r.total} <span>{s.pointsShort}</span></div>
          </div>
        ))}
      </div>
    );
  }
  function renderFinalBanner(rows) {
    const top = Math.max(0, ...rows.map((r) => r.total));
    const winners = rows.filter((r) => r.total === top);
    return (
      <div className="bz-final-banner">
        <div className="bz-final-crown">👑</div>
        <div className="bz-final-title">{s.gameOverTitle}</div>
        <div className="bz-sublabel">{winners.length > 1 ? s.finalWinnersLabel : s.finalWinnerLabel}</div>
        <div className="bz-final-names">{winners.map((w) => w.name).join(" · ")}</div>
        <div className="bz-final-pts">{top} {s.pointsShort}</div>
      </div>
    );
  }
  function renderGuessGrid(options, onPick) {
    return (
      <div className="bz-guess-grid">
        {options.map((i) => (
          <button key={i} className="bz-guess-btn" onClick={() => onPick(i)}>
            <span className="emo">{locs[i][1]}</span>
            <span>{locs[i][0]}</span>
          </button>
        ))}
      </div>
    );
  }
  function guessResultLine(caught, guess, realLoc) {
    if (!caught) return null;
    const has = guess !== null && guess !== undefined;
    const right = has && Number(guess) === Number(realLoc);
    return (
      <div className="bz-warn" style={{ color: right ? "#F5B426" : "#9298B3", marginTop: 0, marginBottom: 12 }}>
        {!has ? s.spyNoGuess : right ? s.spyGuessedRight(locs[guess][0]) : s.spyGuessedWrong(locs[guess][0])}
      </div>
    );
  }

  // offline: the caught spy's last guess
  function renderGuess() {
    return (
      <div className="bz-shell">
        <div className="bz-center" style={{ marginTop: 10 }}>
          <div className="bz-label" style={{ color: "#52C9BD" }}>{s.spyCaughtTitle}</div>
          <div className="bz-sublabel">{s.spyGuessPass}</div>
          <h1 className="bz-h1">🕵️ {currentPlayerName(spyIndex)}</h1>
          <p className="bz-tagline">{s.spyGuessIntro}</p>
        </div>
        {renderGuessGrid(guessOptions, submitSpyGuess)}
      </div>
    );
  }

  // ==========================================================================
  // END
  // ==========================================================================
  function renderEnd() {
    const { counts, spyCaught } = tally();
    const offIsFinal = round >= roundsTotal;
    const offScoreRows = players.map((_, i) => ({
      key: i, name: currentPlayerName(i), total: scores[i] || 0, plus: lastPoints[i] || 0, isSpy: i === spyIndex,
    }));
    const [locName, locIcon] = locs[locIndex];
    return (
      <div className="bz-shell">
        <div className="bz-center" style={{ marginTop: 10 }}>
          <div className="bz-label" style={{ color: "#9298B3" }}>{s.roundOf(round, roundsTotal)}</div>
        </div>

        {offIsFinal && renderFinalBanner(offScoreRows)}

        <div
          className="bz-result-banner"
          style={{
            background: spyCaught ? "rgba(82,201,189,0.12)" : "rgba(225,89,79,0.12)",
            border: `2px solid ${spyCaught ? "#52C9BD" : "#E1594F"}`,
            color: spyCaught ? "#52C9BD" : "#E1594F",
          }}
        >
          <Trophy size={26} style={{ marginBottom: 6 }} />
          <div>{spyCaught ? s.playersWin : s.spyWins}</div>
        </div>

        {guessResultLine(spyCaught, spyGuess, locIndex)}

        {renderScoreboard(offScoreRows, offIsFinal)}

        <div className="bz-card">
          <div className="bz-row" style={{ alignItems: "center" }}>
            <div className="bz-emoji-huge" style={{ marginBottom: 0 }}>{locIcon}</div>
            <div>
              <div className="bz-sublabel">{s.locationWasLabel}</div>
              <div style={{ fontWeight: 800, fontSize: 20 }}>{locName}</div>
            </div>
          </div>
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid #232840" }}>
            <div className="bz-sublabel">{s.spyWasLabel}</div>
            <div style={{ fontWeight: 800, fontSize: 20, color: "#E1594F" }}>🕵️ {currentPlayerName(spyIndex)}</div>
          </div>
        </div>

        <div className="bz-card">
          <div className="bz-label">{s.votesLabel}</div>
          {players.map((_, i) => (
            <div className="bz-tally-row" key={i}>
              <div style={{ fontSize: 13, width: 90, flexShrink: 0, fontWeight: i === spyIndex ? 700 : 500, color: i === spyIndex ? "#E1594F" : "#F3EFE6" }}>
                {currentPlayerName(i)}
              </div>
              <div className="bz-tally-bar-bg">
                <div className="bz-tally-bar" style={{ width: `${(counts[i] / players.length) * 100}%`, background: i === spyIndex ? "#E1594F" : "#52C9BD" }} />
              </div>
              <div style={{ fontSize: 13, width: 18, textAlign: dir === "rtl" ? "left" : "right" }}>{counts[i]}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
          {offIsFinal ? (
            <button className="bz-btn" onClick={() => startGame(true)}><RotateCcw size={17} /> {s.newMatchBtn}</button>
          ) : (
            <button className="bz-btn" onClick={playAgain}><ForwardIcon size={17} /> {s.nextRoundBtn}</button>
          )}
          <button className="bz-btn bz-btn-ghost" onClick={newGame}><X size={17} /> {s.newGameBtn}</button>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // ONLINE: MENU / CREATE / JOIN / LOBBY
  // ==========================================================================
  function renderMenu() {
    return (
      <div className="bz-shell">
        <div className="bz-topbar" style={{ justifyContent: "flex-end" }}>
          <button className="bz-topbtn" onClick={() => setLang((l) => (l === "ckb" ? "en" : "ckb"))}>
            <Languages size={15} /> {s.langToggle}
          </button>
        </div>

        <div className="bz-hero">
          <SpyEmblem size={110} />
          <h1 className="bz-logo">{s.menuTitle}</h1>
          <div className="bz-logo-sub">{s.heroSub}</div>
          <p className="bz-tagline" style={{ maxWidth: 400, margin: "14px auto 0" }}>{s.tagline}</p>
        </div>

        <div className="bz-card bz-menu-choice" style={{ marginTop: 26 }} onClick={() => { setAppMode("offline"); setPhase("setup"); }}>
          <div className="bz-menu-icon gold"><Users size={26} /></div>
          <div style={{ flex: 1 }}>
            <div className="bz-menu-title">{s.playOfflineTitle}</div>
            <div className="bz-sublabel">{s.playOfflineDesc}</div>
          </div>
          <div className="bz-menu-arrow"><ForwardIcon size={17} /></div>
        </div>

        <div className="bz-card bz-menu-choice" onClick={() => { setAppMode("online"); setNetScreen("landing"); setNetLandingStep("choose"); setNetError(""); }}>
          <div className="bz-menu-icon teal"><Sparkles size={26} /></div>
          <div style={{ flex: 1 }}>
            <div className="bz-menu-title">{s.playOnlineTitle}</div>
            <div className="bz-sublabel">{s.playOnlineDesc}</div>
          </div>
          <div className="bz-menu-arrow"><ForwardIcon size={17} /></div>
        </div>

        <div className="bz-card bz-menu-choice bz-howto-card" onClick={() => setShowHowTo(true)}>
          <div className="bz-menu-icon purple"><CircleHelp size={26} /></div>
          <div style={{ flex: 1 }}>
            <div className="bz-menu-title">{s.howToBtn}</div>
            <div className="bz-sublabel">{s.howToDesc}</div>
          </div>
          <div className="bz-menu-arrow"><ForwardIcon size={17} /></div>
        </div>
      </div>
    );
  }

  function renderNetLanding() {
    const step = netLandingStep;
    const goBack = () => {
      setNetError("");
      if (step === "choose") setAppMode("menu");
      else setNetLandingStep("choose");
    };
    const title = step === "create" ? s.createRoomBtn : step === "join" ? s.joinRoomBtn : s.playOnlineTitle;

    return (
      <div className="bz-shell">
        <div className="bz-topbar">
          <button className="bz-topbtn" onClick={goBack}>
            <BackIcon size={15} /> {s.netBack}
          </button>
          <h1 className="bz-h1" style={{ fontSize: 20 }}>{title}</h1>
          <button className="bz-topbtn" onClick={() => setShowHowTo(true)} title={s.howToTitle}>
            <CircleHelp size={15} />
          </button>
        </div>

        {storageMissing && <div className="bz-warn" style={{ color: "#FF5D6C" }}>{s.missingStorage}</div>}

        {step === "choose" && (
          <div className="bz-choose">
            <button className="bz-bigchoice gold" onClick={() => { setNetError(""); setNetLandingStep("create"); }}>
              <span className="bz-bigchoice-icon"><Plus size={30} strokeWidth={2.6} /></span>
              <span className="bz-bigchoice-text">
                <span className="bz-bigchoice-title">{s.createRoomBtn}</span>
                <span className="bz-bigchoice-desc">{s.createRoomDesc}</span>
              </span>
            </button>
            <button className="bz-bigchoice teal" onClick={() => { setNetError(""); setNetLandingStep("join"); }}>
              <span className="bz-bigchoice-icon"><LogIn size={28} strokeWidth={2.6} /></span>
              <span className="bz-bigchoice-text">
                <span className="bz-bigchoice-title">{s.joinRoomBtn}</span>
                <span className="bz-bigchoice-desc">{s.joinRoomDesc}</span>
              </span>
            </button>
          </div>
        )}

        {step === "create" && (
          <div className="bz-card">
            <div className="bz-label">{s.yourNameLabel}</div>
            <input
              className="bz-input"
              placeholder={s.yourNamePlaceholder}
              value={myName}
              maxLength={16}
              autoFocus
              onChange={(e) => setMyName(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && myName.trim() && !netBusy) netCreateRoom(); }}
            />
            <button className="bz-btn" style={{ marginTop: 16 }} disabled={!myName.trim() || netBusy} onClick={netCreateRoom}>
              <Plus size={18} /> {s.createRoomBtn}
            </button>
            {netError && <div className="bz-warn" style={{ color: "#FF5D6C" }}>{netError}</div>}
          </div>
        )}

        {step === "join" && (
          <div className="bz-card">
            <div className="bz-label">{s.yourNameLabel}</div>
            <input
              className="bz-input"
              placeholder={s.yourNamePlaceholder}
              value={myName}
              maxLength={16}
              autoFocus
              onChange={(e) => setMyName(e.target.value)}
            />
            <div className="bz-label" style={{ marginTop: 18 }}>{s.enterCodeLabel}</div>
            <input
              className="bz-input bz-code-input"
              placeholder={s.codePlaceholder}
              value={joinCodeInput}
              maxLength={4}
              dir="ltr"
              onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
              onKeyDown={(e) => { if (e.key === "Enter" && myName.trim() && joinCodeInput.trim() && !netBusy) netJoinRoom(); }}
            />
            <button className="bz-btn bz-btn-teal" style={{ marginTop: 16 }} disabled={!myName.trim() || !joinCodeInput.trim() || netBusy} onClick={netJoinRoom}>
              <LogIn size={18} /> {s.joinRoomBtn}
            </button>
            {netError && <div className="bz-warn" style={{ color: "#FF5D6C" }}>{netError}</div>}
          </div>
        )}
      </div>
    );
  }

  function renderNetLobby() {
    if (!room) return null;
    const iAmReady = false; // lobby has no ready step — reveal phase does
    return (
      <div className="bz-shell">
        <div className="bz-topbar">
          <div className="bz-topbtn" onClick={netLeaveRoom}>
            <X size={15} /> {s.leaveRoomBtn}
          </div>
          <h1 className="bz-h1" style={{ fontSize: 20 }}>{s.playOnlineTitle}</h1>
        </div>

        <div className="bz-card bz-center">
          <div className="bz-sublabel">{s.roomCodeLabel}</div>
          <div className="bz-code-big">{room.code}</div>
          <div className="bz-sublabel">{s.shareCodeHint}</div>
        </div>

        <div className="bz-card">
          <div className="bz-label">{s.modeLabel}</div>
          <div className="bz-row">
            <div
              className={`bz-modebox ${room.mode === "classic" ? "active" : ""}`}
              onClick={() => isNetHost && netUpdateSetting({ mode: "classic" })}
            >
              <Pencil size={18} color={room.mode === "classic" ? "#52C9BD" : "#9298B3"} />
              <div style={{ fontWeight: 700, marginTop: 8 }}>{s.modeClassicTitle}</div>
              <div className="bz-sublabel">{s.modeClassicDesc}</div>
            </div>
            <div
              className={`bz-modebox ${room.mode === "relay" ? "active" : ""}`}
              onClick={() => isNetHost && netUpdateSetting({ mode: "relay" })}
            >
              <Users size={18} color={room.mode === "relay" ? "#52C9BD" : "#9298B3"} />
              <div style={{ fontWeight: 700, marginTop: 8 }}>{s.modeRelayTitle}</div>
              <div className="bz-sublabel">{s.modeRelayDesc}</div>
            </div>
          </div>

          {room.mode === "relay" && (
            <>
              <div className="bz-label" style={{ marginTop: 20 }}>{s.turnsPerPlayer(room.turnsPerPlayer)}</div>
              <div className="bz-sliderrow">
                <div className="bz-sqbtn" onClick={() => isNetHost && netUpdateSetting({ turnsPerPlayer: Math.min(6, room.turnsPerPlayer + 1) })}><Plus size={15} /></div>
                <input
                  className="bz-slider" type="range" min={1} max={6} value={room.turnsPerPlayer}
                  onChange={(e) => isNetHost && netUpdateSetting({ turnsPerPlayer: Number(e.target.value) })}
                  disabled={!isNetHost}
                />
                <div className="bz-sqbtn" onClick={() => isNetHost && netUpdateSetting({ turnsPerPlayer: Math.max(1, room.turnsPerPlayer - 1) })}><Minus size={15} /></div>
              </div>
            </>
          )}

          <div className="bz-label" style={{ marginTop: 20 }}>{s.boardLabel}</div>
          <div className="bz-boardgrid">
            <div className={`bz-boardcard ${room.boardColor === "light" ? "active" : ""}`} onClick={() => isNetHost && netUpdateSetting({ boardColor: "light" })}>
              <div className="bz-boardpreview" style={{ background: "#FBF8F1" }}><div className="stroke" style={{ background: "#14111F" }} /></div>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{s.boardWhite}</div>
            </div>
            <div className={`bz-boardcard ${room.boardColor === "dark" ? "active" : ""}`} onClick={() => isNetHost && netUpdateSetting({ boardColor: "dark" })}>
              <div className="bz-boardpreview" style={{ background: "#0C0A14", border: "1px solid #2C3050" }}><div className="stroke" style={{ background: "#F5B426" }} /></div>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{s.boardBlack}</div>
            </div>
          </div>

          <div className="bz-label" style={{ marginTop: 20 }}>{s.timerLabel}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {TIMER_OPTIONS.map((t) => (
              <div key={t} className={`bz-chip ${room.timerSec === t ? "active" : ""}`} onClick={() => isNetHost && netUpdateSetting({ timerSec: t })}>
                {t === 0 ? s.timerOff : `${t}${s.timerUnit}`}
              </div>
            ))}
          </div>

          <div className="bz-label" style={{ marginTop: 20 }}>{s.roundsLabel}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {ROUND_OPTIONS.map((n) => (
              <div key={n} className={`bz-chip ${(room.roundsTotal || 5) === n ? "active" : ""}`} onClick={() => isNetHost && netUpdateSetting({ roundsTotal: n })}>{n}</div>
            ))}
          </div>

          {!isNetHost && <div className="bz-warn">{s.hostOnlyNote}</div>}
        </div>

        <div className="bz-card">
          <div className="bz-label">{s.lobbyPlayersLabel(room.players.length)}</div>
          {room.players.map((p) => (
            <div key={p.id} className="bz-player-row">
              <span>{p.name}{p.id === myId ? " (تۆ)" : ""}</span>
              {p.id === room.hostId && <span className="bz-host-tag">HOST</span>}
            </div>
          ))}
        </div>

        {isNetHost ? (
          <div style={{ marginTop: 16 }}>
            <button className="bz-btn" disabled={room.players.length < 3} onClick={netStartGameOnline}>
              <ForwardIcon size={17} /> {s.startOnlineBtn}
            </button>
            {room.players.length < 3 && <div className="bz-warn">{s.notEnoughOnline}</div>}
          </div>
        ) : (
          <div className="bz-warn" style={{ marginTop: 16 }}>{s.lobbyWaitingHost}</div>
        )}
      </div>
    );
  }

  // ==========================================================================
  // ONLINE: REVEAL / DRAW / GALLERY / VOTE / END
  // ==========================================================================
  function renderNetReveal() {
    if (!room) return null;
    const [locName, locIcon] = locs[room.locIndex];
    const readyCount = readyCountOf(room);
    const iAmReady = isReadyIn(room, myId);

    return (
      <div className="bz-shell">
        {renderCloseGameBtn()}
        <div className="bz-center" style={{ marginTop: 10 }}>
          <div className="bz-label" style={{ color: "#9298B3" }}>{(room.players[myIdx]?.name || "")}</div>
        </div>

        {!netRevealFlipped ? (
          <div className="bz-flipcard" onClick={() => setNetRevealFlipped(true)}>
            <Eye size={30} color="#F5B426" />
            <div style={{ fontWeight: 700, fontSize: 17, marginTop: 10 }}>{s.tapReveal}</div>
          </div>
        ) : (
          <div className={`bz-reveal-face ${netIsSpy ? "spy" : ""}`}>
            {netIsSpy ? (
              <>
                <div className="bz-emoji-huge">🕵️</div>
                <div style={{ fontWeight: 800, fontSize: 22 }}>{s.youAreSpy}</div>
                <div className="bz-sublabel">{s.spyHint}</div>
              </>
            ) : (
              <>
                <div className="bz-emoji-huge">{locIcon}</div>
                <div style={{ fontWeight: 800, fontSize: 22 }}>{locName}</div>
                <div className="bz-sublabel">{s.locationHint}</div>
              </>
            )}
          </div>
        )}

        {(netRevealFlipped || iAmReady) && (
          iAmReady ? (
            <div className="bz-warn" style={{ marginTop: 16 }}>{s.waitingReady(readyCount, room.players.length)}</div>
          ) : (
            <button className="bz-btn" style={{ marginTop: 16 }} onClick={netToggleReady}>
              <Check size={17} /> {s.readyBtn}
            </button>
          )
        )}
      </div>
    );
  }

  function renderNetDraw() {
    if (!room) return null;
    return room.mode === "relay" ? renderNetRelayDraw() : renderNetClassicDraw();
  }

  function renderNetClassicDraw() {
    const [locName, locIcon] = locs[room.locIndex];
    const submitted = room.drawings && room.drawings[myId] !== undefined;
    const submittedCount = Object.keys(room.drawings || {}).length;

    if (submitted) {
      return (
        <div className="bz-shell">
          {renderCloseGameBtn()}
          <div className="bz-icon-circle"><Check size={22} color="#52C9BD" /></div>
          <div className="bz-warn">{s.waitingSubmit(submittedCount, room.players.length)}</div>
        </div>
      );
    }

    return (
      <div className="bz-shell">
        {renderCloseGameBtn()}
        <div className={`bz-role-banner ${netIsSpy ? "spy" : ""}`}>
          {netIsSpy ? (
            <>
              <div className="bz-emoji-med">🕵️</div>
              <div>
                <div className="bz-role-title">{s.reminderSpy}</div>
              </div>
            </>
          ) : (
            <>
              <div className="bz-emoji-med">{locIcon}</div>
              <div><div className="bz-role-title">{locName}</div></div>
            </>
          )}
        </div>
        <div style={{ position: "relative" }}>
          {room.timerSec > 0 && <div className="bz-timer-pill"><Timer size={13} /> {netTimeLeft}{s.timerUnit}</div>}
          <div className="bz-canvas-wrap">
            <canvas
              ref={netCanvasRef}
              style={{ width: "100%", height: 340, display: "block", background: netBoardBg }}
              onPointerDown={netHandlePointerDown}
              onPointerMove={netHandlePointerMove}
              onPointerUp={netHandlePointerUp}
              onPointerLeave={netHandlePointerUp}
            />
          </div>
          <div className="bz-toolbar">
            {PEN_COLORS.map((c) => (
              <div key={c} className={`bz-swatch ${!eraser && penColor === c ? "active" : ""}`} style={{ background: c }} onClick={() => { setPenColor(c); setEraser(false); }} />
            ))}
            <div style={{ width: 1, height: 26, background: "#262B45", margin: "0 4px" }} />
            {BRUSH_SIZES.map((sz) => (
              <div key={sz} className={`bz-tool-btn ${penSize === sz ? "active" : ""}`} onClick={() => setPenSize(sz)}>
                <div style={{ width: sz, height: sz, borderRadius: "50%", background: penSize === sz ? "#14111F" : "#F3EFE6" }} />
              </div>
            ))}
            <div className={`bz-tool-btn ${eraser ? "active" : ""}`} onClick={() => setEraser((e) => !e)}><Eraser size={16} /></div>
            <div className="bz-tool-btn" onClick={netHandleUndo}><Undo2 size={16} /></div>
          </div>
          <button className="bz-btn" style={{ marginTop: 14 }} onClick={netSubmitClassicDrawing}>
            <Check size={17} /> {s.submitDrawing}
          </button>

          {netIsSpy && !room.peekUsed && (
            <button className="bz-btn bz-btn-teal" style={{ marginTop: 10 }} onClick={netOpenPeekPicker}>
              <Eye size={17} /> {s.peekBtn}
            </button>
          )}
        </div>

        {netPeekPicking && (
          <div className="bz-peek-overlay" onClick={() => setNetPeekPicking(false)}>
            <div className="bz-card" style={{ width: "100%", maxWidth: 380 }} onClick={(e) => e.stopPropagation()}>
              <div className="bz-label">{s.peekPickTitle}</div>
              <div className="bz-vote-grid">
                {room.players.map((p) =>
                  p.id === myId ? null : (
                    <button key={p.id} className="bz-vote-btn" onClick={() => netPeekAt(p.id, p.name)}>
                      {p.name}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        )}

        {netPeekWatching && (() => {
          const live = peekFrame && peekFrame.from === netPeekWatching.id ? peekFrame : null;
          const done = room.drawings && room.drawings[netPeekWatching.id];
          const img = live && live.img ? live.img : done || null;
          const secs = Math.max(0, Math.ceil((netPeekWatching.until - (peekNow || Date.now())) / 1000));
          return (
            <div className="bz-peek-overlay">
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <span className="bz-live-dot" />
                <div style={{ fontWeight: 700, fontSize: 18 }}>{s.peekWatching(netPeekWatching.name)}</div>
                <div className="bz-timer-pill" style={{ position: "static" }}><Timer size={13} /> {secs}{s.timerUnit}</div>
              </div>
              {img ? (
                <img src={img} alt="peek" style={{ background: netBoardBg }} />
              ) : (
                <div className="bz-warn">{live ? s.peekNothingYet : s.peekConnecting}</div>
              )}
            </div>
          );
        })()}
      </div>
    );
  }

  function renderNetRelayDraw() {
    const currentLine = room.turnsTaken + 1;
    const activeColor = (room.playerColors && room.playerColors[room.drawerIdx]) || FIXED_PLAYER_COLORS[0];

    return (
      <div className="bz-shell">
        <div className="bz-relay-topbar">
          <div className="bz-topbtn" onClick={() => isNetHost && netUpdateSetting({ boardColor: room.boardColor === "dark" ? "light" : "dark" })}>
            {room.boardColor === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            {s.modeRelayTitle}
          </div>
          <div className="bz-topbtn" onClick={netLeaveRoom}>
            {s.leaveRoomBtn} <Home size={15} />
          </div>
        </div>

        {renderCloseGameBtn()}

        <div className="bz-relay-infocard">
          <div className="col">
            <div className="bz-sublabel">{s.lineLabel}</div>
            <div className="big">{netTotalRelayTurns} / {currentLine}</div>
          </div>
          <div className="col">
            <div className="bz-sublabel">{s.turnLabel}</div>
            <div className="big" style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {room.players[room.drawerIdx]?.name}
              <span className="bz-dot" style={{ background: activeColor, width: 14, height: 14 }} />
            </div>
          </div>
        </div>

        {netIsSpy && <div className="bz-reminder" style={{ justifyContent: "center", marginBottom: 8 }}>{s.reminderSpy}</div>}

        {netIsMyTurn ? (
          <div style={{ position: "relative" }}>
            {room.timerSec > 0 && <div className="bz-timer-pill"><Timer size={13} /> {netTimeLeft}{s.timerUnit}</div>}
            <div className="bz-canvas-wrap">
              <canvas
                ref={netCanvasRef}
                style={{ width: "100%", height: 420, display: "block", background: netBoardBg }}
                onPointerDown={netHandlePointerDown}
                onPointerMove={netHandlePointerMove}
                onPointerUp={netHandlePointerUp}
                onPointerLeave={netHandlePointerUp}
              />
            </div>
            <div className="bz-warn">{s.relayStrokeHint}</div>
          </div>
        ) : (
          <div>
            <div className="bz-canvas-wrap">
              {room.relayCanvas ? (
                <img src={room.relayCanvas} alt="board" style={{ width: "100%", height: 420, objectFit: "cover", display: "block", background: netBoardBg }} />
              ) : (
                <div style={{ width: "100%", height: 420, background: netBoardBg }} />
              )}
            </div>
            <div className="bz-warn">{s.waitingTurnOf(room.players[room.drawerIdx]?.name)}</div>
          </div>
        )}

        <div className="bz-relay-legend">
          {room.players.map((p, i) => (
            <div key={p.id} className={`bz-relay-chip ${i === room.drawerIdx ? "active" : ""}`}>
              {p.name} <span className="bz-dot" style={{ background: (room.playerColors && room.playerColors[i]) || FIXED_PLAYER_COLORS[0] }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  function renderNetGallery() {
    return (
      <div className="bz-shell">
        {renderCloseGameBtn()}
        <div className="bz-center" style={{ marginTop: 10, marginBottom: 6 }}>
          <div className="bz-label" style={{ color: "#9298B3" }}>{s.galleryLabel}</div>
          <h1 className="bz-h1" style={{ fontSize: 26 }}>{s.galleryTitle}</h1>
          <p className="bz-tagline">{s.gallerySubtitle}</p>
        </div>

        {room.mode === "classic" ? (
          room.players.map((p) => (
            <div className="bz-gallery-item" key={p.id}>
              <div className="bz-name-pill">{p.name}</div>
              {room.drawings && room.drawings[p.id] ? (
                <img src={room.drawings[p.id]} alt={p.name} style={{ background: netBoardBg }} />
              ) : (
                <div style={{ height: 160, borderRadius: 14, background: netBoardBg, display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.6 }}>—</div>
              )}
            </div>
          ))
        ) : (
          <div className="bz-gallery-item">
            <div className="bz-name-pill">{s.sharedBoardLabel}</div>
            <img src={room.relayCanvas} alt="shared board" style={{ background: netBoardBg }} />
            <div className="bz-sublabel" style={{ marginTop: 10 }}>
              {s.turnOrderLabel} {(room.relayLog || []).map((id) => room.players.find((p) => p.id === id)?.name).join(dir === "rtl" ? " ← " : " → ")}
            </div>
          </div>
        )}

        {isNetHost && (
          <button className="bz-btn" style={{ marginTop: 6 }} onClick={() => netUpdateSetting({ phase: "vote" })}>
            <ForwardIcon size={17} /> {s.startVotingBtn}
          </button>
        )}
      </div>
    );
  }

  function renderNetVote() {
    const voted = room.votes && room.votes[myId] !== undefined;
    const voteCount = Object.keys(room.votes || {}).length;

    if (voted) {
      return (
        <div className="bz-shell">
          {renderCloseGameBtn()}
          <div className="bz-icon-circle"><Check size={22} color="#52C9BD" /></div>
          <div className="bz-warn">{s.waitingVotes(voteCount, room.players.length)}</div>
        </div>
      );
    }

    return (
      <div className="bz-shell">
        {renderCloseGameBtn()}
        <div className="bz-center" style={{ marginTop: 10 }}>
          <p className="bz-tagline">{s.whoIsSpy}</p>
        </div>
        <div className="bz-vote-grid">
          {room.players.map((p) =>
            p.id === myId ? null : (
              <button key={p.id} className="bz-vote-btn" onClick={() => netCastVote(p.id)}>
                {p.name}
              </button>
            )
          )}
        </div>
      </div>
    );
  }

  function renderNetGuess() {
    const spy = room.players[room.spyIndex];
    const iAmSpy = spy && spy.id === myId;
    const chose = room.spyGuess !== null && room.spyGuess !== undefined;
    return (
      <div className="bz-shell">
        {renderCloseGameBtn()}
        <div className="bz-center" style={{ marginTop: 10 }}>
          <div className="bz-label" style={{ color: "#52C9BD" }}>{s.spyCaughtTitle}</div>
          <h1 className="bz-h1">🕵️ {spy?.name}</h1>
          {iAmSpy && !chose && <p className="bz-tagline">{s.spyGuessIntro}</p>}
        </div>
        {iAmSpy && !chose ? (
          renderGuessGrid(room.guessOptions || [], netSpyGuess)
        ) : (
          <>
            <div className="bz-icon-circle"><RefreshCw size={22} color="#F5B426" className="bz-spin" /></div>
            <div className="bz-warn">{s.spyGuessWaiting(spy?.name || "")}</div>
          </>
        )}
      </div>
    );
  }

  function renderNetEnd() {
    const spyId = room.players[room.spyIndex]?.id;
    const { counts, spyCaught } = netTally(room.players, room.votes, spyId);
    const roundsTotalNet = room.roundsTotal || 5;
    const netIsFinal = (room.round || 1) >= roundsTotalNet;
    const netScoreRows = room.players.map((p) => ({
      key: p.id, name: p.name, total: (room.scores || {})[p.id] || 0, plus: (room.lastPoints || {})[p.id] || 0, isSpy: p.id === spyId,
    }));
    const [locName, locIcon] = locs[room.locIndex];
    return (
      <div className="bz-shell">
        <div className="bz-center" style={{ marginTop: 10 }}>
          <div className="bz-label" style={{ color: "#9298B3" }}>{s.roundOf(room.round || 1, roundsTotalNet)}</div>
        </div>

        {netIsFinal && renderFinalBanner(netScoreRows)}

        <div
          className="bz-result-banner"
          style={{
            background: spyCaught ? "rgba(82,201,189,0.12)" : "rgba(225,89,79,0.12)",
            border: `2px solid ${spyCaught ? "#52C9BD" : "#E1594F"}`,
            color: spyCaught ? "#52C9BD" : "#E1594F",
          }}
        >
          <Trophy size={26} style={{ marginBottom: 6 }} />
          <div>{spyCaught ? s.playersWin : s.spyWins}</div>
        </div>

        {guessResultLine(spyCaught, room.spyGuess, room.locIndex)}

        {renderScoreboard(netScoreRows, netIsFinal)}

        <div className="bz-card">
          <div className="bz-row" style={{ alignItems: "center" }}>
            <div className="bz-emoji-huge" style={{ marginBottom: 0 }}>{locIcon}</div>
            <div>
              <div className="bz-sublabel">{s.locationWasLabel}</div>
              <div style={{ fontWeight: 800, fontSize: 20 }}>{locName}</div>
            </div>
          </div>
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid #232840" }}>
            <div className="bz-sublabel">{s.spyWasLabel}</div>
            <div style={{ fontWeight: 800, fontSize: 20, color: "#E1594F" }}>🕵️ {room.players[room.spyIndex]?.name}</div>
          </div>
        </div>

        <div className="bz-card">
          <div className="bz-label">{s.votesLabel}</div>
          {room.players.map((p) => (
            <div className="bz-tally-row" key={p.id}>
              <div style={{ fontSize: 13, width: 90, flexShrink: 0, fontWeight: p.id === spyId ? 700 : 500, color: p.id === spyId ? "#E1594F" : "#F3EFE6" }}>
                {p.name}
              </div>
              <div className="bz-tally-bar-bg">
                <div className="bz-tally-bar" style={{ width: `${(counts[p.id] / room.players.length) * 100}%`, background: p.id === spyId ? "#E1594F" : "#52C9BD" }} />
              </div>
              <div style={{ fontSize: 13, width: 18, textAlign: dir === "rtl" ? "left" : "right" }}>{counts[p.id]}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
          {isNetHost ? (
            netIsFinal ? (
              <button className="bz-btn" onClick={() => netPlayAgainOnline(true)}><RotateCcw size={17} /> {s.newMatchBtn}</button>
            ) : (
              <button className="bz-btn" onClick={() => netPlayAgainOnline(false)}><ForwardIcon size={17} /> {s.nextRoundBtn}</button>
            )
          ) : (
            <div className="bz-warn">{s.lobbyWaitingHost}</div>
          )}
          <button className="bz-btn bz-btn-ghost" onClick={netLeaveRoom}><X size={17} /> {s.leaveRoomBtn}</button>
        </div>
      </div>
    );
  }

  // ==========================================================================
  function renderHowTo() {
    if (!showHowTo) return null;
    return (
      <div className="bz-howto-overlay" onClick={() => setShowHowTo(false)}>
        <div className="bz-howto-sheet" dir={dir} onClick={(e) => e.stopPropagation()}>
          <div className="bz-howto-head">
            <SpyEmblem size={44} />
            <h2 className="bz-h1" style={{ fontSize: 22, margin: 0, flex: 1 }}>{s.howToTitle}</h2>
            <div className="bz-topbtn" onClick={() => setShowHowTo(false)}><X size={16} /></div>
          </div>
          <div className="bz-howto-body">
            {s.howTo.map((sec) => (
              <div className="bz-howto-sec" key={sec.title}>
                <div className="bz-howto-title">{sec.title}</div>
                {sec.items.map((it, i) => (
                  <div className="bz-howto-item" key={i}>
                    <span className={`bz-howto-mark ${sec.numbered ? "num" : ""}`}>
                      {sec.numbered ? (lang === "ckb" ? "١٢٣٤٥٦٧٨٩"[i] : i + 1) : "•"}
                    </span>
                    <span>{it}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <button className="bz-btn" style={{ marginTop: 14 }} onClick={() => setShowHowTo(false)}>
            <Check size={17} /> {s.howToClose}
          </button>
        </div>
      </div>
    );
  }

  let content;
  if (appMode === "menu") {
    content = renderMenu();
  } else if (appMode === "online") {
    if (!room && roomCode) {
      // after a refresh: the room is loading — don't show the start screen
      content = (
        <div className="bz-shell">
          <div className="bz-center" style={{ marginTop: 80 }}>
            <div className="bz-icon-circle"><RefreshCw size={22} color="#F5B426" className="bz-spin" /></div>
            <div className="bz-warn" style={{ marginTop: 12 }}>{s.reconnecting}</div>
            <button className="bz-btn bz-btn-ghost" style={{ marginTop: 18 }} onClick={netLeaveRoom}>
              <Home size={16} /> {s.leaveRoomBtn}
            </button>
          </div>
        </div>
      );
    } else if (!room) {
      content = renderNetLanding();
    } else if (netScreen === "lobby") {
      content = renderNetLobby();
    } else if (netScreen === "reveal") {
      content = renderNetReveal();
    } else if (netScreen === "draw") {
      content = renderNetDraw();
    } else if (netScreen === "gallery") {
      content = renderNetGallery();
    } else if (netScreen === "vote") {
      content = renderNetVote();
    } else if (netScreen === "guess") {
      content = renderNetGuess();
    } else if (netScreen === "end") {
      content = renderNetEnd();
    } else {
      content = renderNetLanding();
    }
  } else {
    if (phase === "setup") content = renderSetup();
    else if (phase === "reveal") content = renderReveal();
    else if (phase === "draw") content = renderDraw();
    else if (phase === "gallery") content = renderGallery();
    else if (phase === "vote") content = renderVote();
    else if (phase === "guess") content = renderGuess();
    else content = renderEnd();
  }

  return (
    <div className="bz-root" dir={dir}>
      {stylesEl}
      <GameBackground />
      {content}
      {renderHowTo()}
    </div>
  );
}
