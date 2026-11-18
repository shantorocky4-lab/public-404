/**
 * 🎀 Truth or Dare — GoatBot command (td)
 * 🌸 Bold style + cute emojis + Messenger effects (like uptime) + lots of funny questions
 */

const truths = [
  "তোমার জীবনের সবচেয়ে বড় মিথ্যা কথা কোনটা ছিল?",
  "তুমি গোপনে কার প্রোফাইল সবচেয়ে বেশি দেখো?",
  "তোমার জীবনের সবচেয়ে লজ্জাজনক মুহূর্ত কোনটা?",
  "তুমি কি কখনো পরীক্ষায় নকল করেছ? সত্যি করে বলো!",
  "এই গ্রুপে কাকে তুমি সবচেয়ে বেশি পছন্দ করো?",
  "তোমার সবচেয়ে বড় ভয় কী?",
  "কারও মেসেজ দেখেও ইচ্ছা করে রিপ্লাই দাওনি— কার মেসেজ ছিল?",
  "তোমার ফোনের গ্যালারিতে সবচেয়ে অদ্ভুত ছবি কোনটা?",
  "জীবনে সবচেয়ে বড় ভুল সিদ্ধান্ত কী নিয়েছিলে?",
  "তোমার প্রথম ক্রাশের নামের প্রথম অক্ষর কী?",
  "তুমি কি কখনো বাসা থেকে পালানোর কথা ভেবেছ?",
  "তোমার সবচেয়ে বাজে অভ্যাস কোনটা?",
  "এই গ্রুপের কার সাথে তুমি সবচেয়ে বেশি রাগ করেছ?",
  "কখনো কাউকে ব্লক করেছ? কেন?",
  "তোমার সবচেয়ে প্রিয় মানুষ কে এবং কেন?",
  "যদি একদিনের জন্য অদৃশ্য হতে পারতে, তাহলে কী করতে?",
  "তুমি কি কখনো কারও সামনে কেঁদে ফেলেছ? কেন?",
  "তোমার ফোনে সবচেয়ে বেশি কোন অ্যাপ ব্যবহার করো?",
  "গত এক বছরে সবচেয়ে বড় মিথ্যা কাকে বলেছ?",
  "তুমি কি কখনো গোপনে কারও চ্যাট পড়েছ?",
  "তোমার সবচেয়ে বড় স্বপ্ন কী?",
  "তুমি কি এমন কোনো কাজ করেছ যেটা বাসায় জানলে বকা খেতে?",
  "জীবনে সবচেয়ে বেশি কাকে মিস করো?",
  "তোমার নিজের কোন দোষটা তুমি সবচেয়ে বেশি অপছন্দ করো?",
  "কাউকে কি কখনো ঠকিয়েছ? কীভাবে?",
  "তোমার নামে কি কোনো মজার ডাকনাম আছে? সেটা কী?",
  "এই গ্রুপে কে সবচেয়ে বেশি ফেক বলে তোমার মনে হয়?",
  "সবচেয়ে অদ্ভুত স্বপ্ন কোনটা দেখেছ যেটা এখনো মনে আছে?",
  "তুমি কি কখনো কাউকে প্রপোজ করেছ? ফলাফল কী হয়েছিল?",
  "যদি একটা সিক্রেট সবাইকে বলে দিতে হয়, কোনটা বলবে?",
  "রাত জেগে সবচেয়ে বেশি কী করো?",
  "তোমার সবচেয়ে বড় অনুশোচনা কী?",
  "তুমি কি কখনো কারও জন্য মিথ্যা বলে ফেঁসে গেছ?",
  "বন্ধুদের মধ্যে কাকে তুমি সবচেয়ে কম বিশ্বাস করো?",
  "কখনো কি কাউকে দেখে মনে মনে হিংসা করেছ? কাকে?",
  "তোমার জীবনের সবচেয়ে মজার ঘটনা কোনটা?",
  "তুমি কি এখনো কোনো ছোটবেলার অভ্যাস লুকিয়ে রেখেছ?",
  "যদি জীবনের একটা দিন ফিরে পেতে পারো, কোন দিনটা চাইবে?",
  "তুমি কি কখনো টাকা ধার নিয়ে সময়মতো ফেরত দাওনি?",
  "তোমার সবচেয়ে প্রিয় সিক্রেট জায়গা কোনটা?",
  "কাউকে দেখে প্রথম দেখাতেই কি ভালো লেগেছিল? কাকে?",
  "ফোনের লক স্ক্রিনে কী ছবি আছে? কেন রেখেছ?",
  "তুমি কি কখনো কাউকে ভুল করে মেসেজ পাঠিয়ে বিপদে পড়েছ?",
  "তোমার মতে এই গ্রুপে কে সবচেয়ে মজার মানুষ?",
  "ইনবক্সে সবচেয়ে বেশি কার সাথে কথা বলো?",
  "যদি একটা দোষ বদলাতে পারো, সেটা কোনটা হবে?",
  "কখনো কি ভুল করে অন্য কাউকে 'আই লাভ ইউ' পাঠিয়েছ?",
  "তুমি কি কখনো কারও জন্মদিন ইচ্ছা করে ভুলে গেছ?",
  "তোমার সবচেয়ে বড় সিক্রেট কী যেটা কেউ জানে না?",
  "জীবনে সবচেয়ে বেশি কষ্ট কখন পেয়েছ?",
  "কোন কাজটা করলে তুমি সবচেয়ে বেশি খুশি হও?",
  "বিয়ের জন্য মানুষের মধ্যে তুমি কোন গুণটা সবচেয়ে বেশি খোঁজো?",
  "এমন কোনো কথা আছে যেটা কাউকে বলতে চেয়েও বলতে পারোনি?",
  "তুমি কি কখনো কাউকে ইগনোর করেছ যদিও সে তোমাকে পছন্দ করত?",
  "তোমার সবচেয়ে বড় দুর্বলতা কী?",

  // 🐥 নতুন মজার প্রশ্ন
  "বাথরুমে গোসল করতে করতে কোন গানটা সবচেয়ে বেশি গাও? 🚿🎤",
  "কখনো কি ফোন হাতে নিয়েই ফোনটা খুঁজেছ? 😂 ঘটনাটা বলো!",
  "তোমার জীবনের সবচেয়ে অদ্ভুত খাবার খাওয়ার অভিজ্ঞতা কী? 🍛",
  "একদিনের জন্য এই গ্রুপের অ্যাডমিন হলে প্রথমে কী করতে? 👑",
  "মুভিতে দেখা কোন চরিত্র হতে চাও আর কেন? 🎬",
  "কখনো কি ঘুমের ঘোরে উল্টাপাল্টা কিছু বলেছ বা করেছ? 😴",
  "তোমার ফোনের সবচেয়ে অদ্ভুত রিংটোন বা নোটিফিকেশন সাউন্ড কোনটা? 🔔",
  "১ কোটি টাকা পেলে প্রথম ১ ঘণ্টায় কী করবে? 💰",
  "ছোটবেলার সবচেয়ে মজার দুষ্টুমি কোনটা করেছিলে? 🐒",
  "কখনো কি আয়নার সামনে দাঁড়িয়ে নিজের সাথে কথা বলেছ? কী বলেছিলে? 🪞",
  "তুমি প্রায়ই কোন ডায়ালগটা বলো যেটা নিয়ে বন্ধুরা হাসে? 😆",
  "কোনো প্রাণী হতে পারলে কোনটা হতে আর কেন? 🐥",
  "কখনো রান্না করতে গিয়ে কিছু পুড়িয়ে ফেলেছ? কী পুড়েছিল? 🍳🔥",
  "ফোনের ব্যাটারি ১% হলে তুমি কী করো? 🔋😂",
  "কখনো কারও নাম ভুল করে ডেকে লজ্জা পেয়েছ? কী হয়েছিল? 🙈",
  "একটা সুপারপাওয়ার পেলে কোনটা বেছে নেবে আর কী করবে? 🦸",
  "বৃষ্টির দিনে তোমার সবচেয়ে প্রিয় কাজ কী? 🌧️☕",
  "কোন খাবার দেখলে তুমি নিজেকে সামলাতে পারো না? 🍗",
  "কখনো কি ক্লাসে বা অফিসে বসে চুপি চুপি কিছু খেয়েছ? 🤫",
  "তুমি কি নিজেকে এই গ্রুপের সবচেয়ে সুন্দর/হ্যান্ডসাম মনে করো? সত্যি বলো! 😎",
  "ভূতের ভয় আছে? কখনো ভূতের গল্প শুনে রাতে একা থাকতে পারোনি? 👻",
  "ঘুম থেকে উঠে প্রথম কাজ কী করো? ⏰",
  "তোমার ফোনের সবচেয়ে বেশি ব্যবহৃত ইমোজি কোনটা? 😜",
  "কখনো কি সিনেমা দেখে কেঁদে ফেলেছ? কোন সিনেমা? 🥹",
  "তোমার জীবন নিয়ে সিনেমা বানালে নাম কী হবে? 🎞️",
  "কখনো কারও প্লেট থেকে চুপি চুপি খাবার তুলে খেয়েছ? 🍟",
  "বন্ধুদের মধ্যে তুমি কোন চরিত্র— হাসাও, কাঁদাও, নাকি সবার গার্জিয়ান? 🐤",
  "সবচেয়ে অদ্ভুত কোন নামে কেউ তোমাকে ডেকেছে? 🏷️",
  "কোন মিথ্যাটা তুমি সবচেয়ে বেশি বলো— 'আসছি', 'পাঁচ মিনিট', নাকি 'চার্জ নেই'? 😂",
  "পানি ভেবে অন্য কিছু খেয়ে ফেলেছ কখনো? 😅",
  "তুমি কি কখনো নিজের পাঠানো মেসেজ আবার পড়ে নিজেই হেসেছ? 🤭",

  // 😹 আরও মজার প্রশ্ন (A to Z funny)
  "তুমি কি কখনো মাছি মারতে গিয়ে নিজের গায়েই থাপ্পড় মেরেছ? 🪰😂",
  "কখনো কি রাস্তায় হাঁটতে গিয়ে হোঁচট খেয়ে এমনভাবে দাঁড়িয়েছ যেন কিছুই হয়নি? 🚶😅",
  "তোমার ফোনের সার্চ হিস্ট্রিতে সবচেয়ে হাস্যকর জিনিস কোনটা? 🔍🤭",
  "কখনো কি 'ধুর, আর খাব না' বলে পাঁচ মিনিট পরেই আবার খেয়েছ? 🍕",
  "ঘুম থেকে উঠে প্রথমে মনে হয়েছে 'আজ ছুটি' কিন্তু আসলে ছুটি ছিল না— এমন হয়েছে? 😵",
  "তোমার হাতের লেখা কি ডাক্তারের চেয়েও খারাপ? কখনো নিজের লেখা নিজেই পড়তে পারোনি? ✍️😂",
  "কখনো কি কারও বিয়েতে গিয়ে শুধু খাওয়ার জন্যই গেছ? 🍛",
  "মোবাইলে চার্জ থাকা সত্ত্বেও 'চার্জ নেই' বলে মিথ্যা বলেছ কখনো? 🔋🙈",
  "তুমি কি কখনো আয়নায় নিজেকে দেখে বলেছ 'আমি এত সুন্দর কেন?' 😎🪞",
  "কখনো কি ভুল করে ভুল গ্রুপে মেসেজ পাঠিয়ে চুপচাপ লিভ নিয়েছ? 🏃💨",
  "তুমি কি কখনো সিনেমা হলে ঘুমিয়ে পড়েছ? কোন সিনেমায়? 🎥😴",
  "কখনো কি রিকশাওয়ালার সাথে দরদাম করে ২ টাকা বাঁচিয়ে নিজেকে বিজয়ী মনে করেছ? 🛺🏆",
  "তুমি কি কখনো ঘরে একা থাকলে নাচ করো? কোন গানে? 💃🕺",
  "কোন সিরিয়াল বা নাটক দেখে তুমি আসলেই কেঁদেছ বা রেগে গেছ? 📺😤",
  "কখনো কি ছোটবেলায় বড়দের ফোনে গেম খেলতে গিয়ে ধরা পড়েছ? 🎮",
  "তোমার ঘুমের স্টাইল কেমন— কুমিরের মতো পড়ে থাকো নাকি ঘূর্ণিঝড়ের মতো ঘোরো? 🐊🌪️",
  "কখনো কি কাউকে 'দেখা হবে' বলে আর কোনোদিন দেখা করোনি? 😬",
  "তুমি কি চায়ে বিস্কুট ডুবিয়ে খাওয়ার সময় কখনো বিস্কুট হারিয়েছ? ☕🍪💔",
  "কখনো কি রাতে ফ্রিজ খুলে দাঁড়িয়ে থেকেছ কিন্তু কী খাবে বুঝতে পারোনি? 🧊🤔",
  "কখনো কি ক্লাস বা অফিসের বাথরুমে বসে ফোন চালিয়ে এক ঘণ্টা কাটিয়েছ? 🚽📱",
  "তোমার ফোনে সবচেয়ে বেশি স্টোরেজ নেয় কী— সেলফি, মিম, নাকি অকাজের ভিডিও? 📸",
  "কখনো কি 'এইটা শেষ বিস্কুট' বলে পুরো প্যাকেট শেষ করেছ? 🍪😆",
  "তুমি কি কখনো বৃষ্টিতে ভিজতে ভিজতে ভেবেছ 'আমি এখন সিনেমার নায়ক/নায়িকা'? 🌧️🎬",
  "কখনো কি জুতা উল্টো পরে বাইরে বেরিয়ে গেছ? 👟🙃",
  "তুমি কি কখনো অ্যালার্ম বন্ধ করে ঘুমিয়ে আবার দেরিতে উঠে দৌড় দিয়েছ? ⏰🏃",
  "তোমার প্রিয় 'ঘুম না আসার' অজুহাত কোনটা? 🌙",
  "কখনো কি ফোনের স্ক্রিন ভেঙে গেছে আর তুমি 'এতে কিছু হয়নি' বলে চালিয়ে গেছ? 📱💥",
  "যদি তোমার নামে একটা সিনেমার পোস্টার হয়, ট্যাগলাইন কী হবে? 🎞️",
  "কখনো কি ডায়েট শুরু করার আগের দিন সবচেয়ে বেশি খেয়েছ? 🍔😂",
  "কখনো কি কারও সামনে হাসতে গিয়ে এমন শব্দ করে ফেলেছ যে নিজেই লজ্জা পেয়েছ? 🐷😳",
  "তুমি কি কখনো 'ওকে' বলে আসলে মোটেও ওকে ছিলে না? 🙂",
  "পরীক্ষার আগের রাতে সবচেয়ে অদ্ভুত কাজ কোনটা করেছ? 📚🌙",
  "কখনো কি বন্ধুর সামনে নিজের নতুন জামা নিয়ে দেমাক দেখিয়ে পরে দাগ লাগিয়েছ? 👕😅",
  "তুমি কি কখনো কোনো গান এতবার শুনেছ যে বাসার সবাই বিরক্ত হয়ে গেছে? 🎧🔁",
  "যদি তোমার কুকুর বা বিড়াল কথা বলতে পারত, তোমার সম্পর্কে সবচেয়ে লজ্জার কথা কী বলত? 🐶🐱",
  "কখনো কি 'আমি আসছি' বলে আধা ঘণ্টা পর বের হয়েছ? 🕐😂",
  "তুমি কি কখনো কাউকে দূর থেকে হাত নেড়েছ আর পরে বুঝেছ সে অন্য কাউকে ডাকছিল? 👋🤦",
  "কখনো কি দাঁত ব্রাশ করতে করতে গান গেয়ে ফেনা ছিটিয়েছ? 🪥🎤",
  "কোন খাবারটা তুমি দেখলেই বলো 'এটা আমার, কেউ ছোঁবে না'? 🍗🛡️",
  "তুমি কি কখনো ম্যাপ দেখে হাঁটতে গিয়ে উল্টো দিকে চলে গেছ? 🗺️🙈",
  "কখনো কি মিটিং বা ক্লাসে বসে মনে মনে অন্য কিছু ভেবে 'জি স্যার' বলেছ আর প্রশ্নই শোনোনি? 🎓😶",
  "তুমি কি এখনো কার্টুন দেখো? কোনটা সবচেয়ে প্রিয়? 📺🐭",
  "কখনো কি চোখে ঘুম নিয়ে কথা বলতে গিয়ে উল্টাপাল্টা শব্দ বলেছ? 😪",
  "তোমার সবচেয়ে বড় 'ফেল' মুহূর্ত কোনটা যেটা এখন মনে করলে হাসি পায়? 🤣",
  "যদি একদিন সবাই তোমার কথা শুনতে বাধ্য হতো, প্রথম কী আদেশ দিতে? 👑😈",
  "কখনো কি কোনো মিম পাঠাতে গিয়ে ভুল মানুষকে পাঠিয়ে ফেলেছ? 😹",
  "তোমার সবচেয়ে অদ্ভুত ভয় কী— টিকটিকি, তেলাপোকা, নাকি অন্য কিছু? 🦎🪳",
  "কখনো কি রান্না করতে গিয়ে লবণ আর চিনি গুলিয়ে ফেলেছ? 🧂🍬😵",
  "তুমি কি নিজেকে 'মর্নিং পারসন' নাকি 'নাইট পারসন' মনে করো? কেন? 🌅🌃",
  "কখনো কি ফোন কানে ধরেই 'ফোন কোথায়?' বলে খুঁজেছ? 📞🤯",
  "কোন গানটা শুনলে তুমি নিজেকে মিউজিক ভিডিওর হিরো মনে করো? 🎵😎",
  "তুমি কি গোসলের সময় কখনো ভেবেছ 'আজ আর ক্লাসে/অফিসে যাব না' আর শেষে গিয়েছ? 🚿🏫",
  "কখনো কি জন্মদিনে মোমবাতি নেভানোর সময় কিছু মজার আশা করেছ? 🎂🕯️",
  "কখনো কি ছোটবেলায় নিজেকে সুপারহিরো ভেবে কোথাও থেকে লাফ দিয়েছ? 🦸💥",
  "তুমি কি কখনো 'আজকে কিছু করব না' বলে পুরো দিন কিছুই করোনি? 🛋️",
  "সবচেয়ে বিদঘুটে কোন ডাক নাম তুমি অন্য কাউকে দিয়েছ? 🏷️😜",
  "তোমার জীবনের সবচেয়ে বড় 'এটা আমার দোষ না' মুহূর্ত কোনটা? 🙊",
  "কখনো কি কারও মেসেজ 'সিন' করে এমন ভান করেছ যেন দেখোনি? 👀",
  "যদি এই গ্রুপের সবাইকে একটা করে মজার উপাধি দিতে হয়, তুমি নিজের জন্য কোনটা নেবে? 🏅🤭",
  "তুমি কি কখনো খেতে বসে এত গল্প করেছ যে খাবার ঠান্ডা হয়ে গেছে? 🍲🗣️",
  "কখনো কি 'আজ থেকে সকালে উঠব' বলে প্রতিজ্ঞা করে পরদিনই ভেঙে ফেলেছ? 🌄💔",
  "কোন জিনিসটা সবসময় হারিয়ে ফেলো— চাবি, চার্জার, নাকি ফোন? 🔑🔌",
  "তুমি কি কখনো টিভিতে বিজ্ঞাপন দেখে 'এইটা আমার দরকার' ভেবে কেনার প্ল্যান করেছ? 📺🛒"
];

const dares = [
  "গ্রুপে একটা ভয়েস মেসেজ দিয়ে ১০ সেকেন্ড গান গেয়ে শোনাও! 🎤",
  "তোমার সবচেয়ে বাজে সেলফিটা গ্রুপে পাঠাও! 🤳",
  "গ্রুপের যেকোনো একজনকে 'আই লাভ ইউ' বলে মেসেজ দাও! 😂",
  "পরবর্তী ১০ মিনিট শুধু ইমোজি দিয়ে কথা বলো! 😜",
  "নিজের নিকনেম ১ ঘণ্টার জন্য 'আমি একটা গাধা' রাখো! 🫏",
  "একটা মজার জোকস বলো, সবাইকে হাসাতে না পারলে আবার বলো! 🤣",
  "ভয়েস মেসেজে মুরগির মতো ডাকো! 🐔",
  "গ্রুপের একজনকে ফোন দিয়ে বলো 'আমি তোমার ফ্যান!' 📞",
  "তোমার ফোনের শেষ ছবিটা গ্রুপে শেয়ার করো! 📷",
  "ভয়েস মেসেজে একটা ডায়ালগ ইমোশন দিয়ে বলো! 🎭",
  "পরবর্তী ৫ মিনিট প্রতিটা মেসেজের শেষে '😎' দিয়ে লেখো!",
  "গ্রুপের সবার নাম দিয়ে একটা মজার কবিতা লেখো! ✍️",
  "তোমার প্রোফাইল পিকচার ১ ঘণ্টার জন্য একটা কার্টুন ছবি দিয়ে বদলাও! 🧸",
  "নাচের একটা ভিডিও বানিয়ে গ্রুপে পাঠাও! 💃",
  "ভয়েস মেসেজে ১ থেকে ২০ পর্যন্ত উল্টো গুনে শোনাও, ভুল করলে আবার! 🔢",
  "গ্রুপের যে কাউকে একটা কমপ্লিমেন্ট দাও যেটা শুনে সে লজ্জা পায়! 😳",
  "একটা অদ্ভুত প্রাণীর শব্দ নকল করে ভয়েস মেসেজ দাও! 🦁",
  "নিজের সবচেয়ে প্রিয় গানের দুই লাইন গ্রুপে লিখে দাও! 🎶",
  "পরবর্তী ১০ মিনিট সবার মেসেজে '👍' রিয়্যাক্ট দিতে থাকো!",
  "একটা মজার ছবি আঁকো এবং গ্রুপে পাঠাও! 🎨",
  "তোমার ফোনের চার্জ কত পার্সেন্ট এখন? স্ক্রিনশট দাও! 🔋",
  "গ্রুপের একজনকে বেছে নিয়ে তার একটা ভালো গুণ বলো! 🌟",
  "ইংরেজিতে ১ মিনিট নিজের পরিচয় দাও ভয়েস মেসেজে! 🇬🇧",
  "ভয়েস মেসেজে 'আমি সবচেয়ে সুন্দর' ৩ বার বলো! 😎",
  "গ্রুপে একটা ছোট গল্প বানিয়ে শোনাও যেখানে তুমি হিরো! 🦸",
  "পাশে যে আছে তাকে একটা হাগ দাও এবং ছবি তুলো (সম্মতি নিয়ে)! 🤗",
  "নিজের একটা টিক-টক স্টাইল ভিডিও বানাও! 🎬",
  "পরবর্তী ৩ মিনিট শুধু প্রশ্ন দিয়ে কথা বলো, উত্তর দিলে হেরে গেলে!",
  "ফোনের কন্টাক্ট থেকে র‍্যান্ডম একজনকে 'হ্যালো সুন্দরী/সুন্দর' মেসেজ দাও! 😆",
  "গ্রুপে তোমার সবচেয়ে পুরনো ছবিটা শেয়ার করো! 📸",
  "ভয়েস মেসেজে একটা ভিলেনের মতো হাসি দাও! 😈",
  "বাংলা না বলে শুধু ইংরেজিতে পরবর্তী ৫ মিনিট কথা বলো! 🗣️",
  "তোমার সবচেয়ে বড় ভক্তকে একটা শুভেচ্ছা মেসেজ পাঠাও! 💌",
  "একটা ধাঁধা বানিয়ে গ্রুপে জিজ্ঞেস করো! 🧩",
  "ফোনের ক্যামেরা অন করে তোমার চারপাশের সবচেয়ে অদ্ভুত জিনিসটা দেখাও! 🔍",
  "গ্রুপের সবার জন্য একটা করে ইমোজি বেছে দাও! 😀😎🤩",
  "ভয়েস মেসেজে একটা রোবটের মতো কথা বলো! 🤖",
  "১ মিনিটের মধ্যে ৫টা ফলের নাম বলো, ভুল হলে আবার! 🍎",
  "গ্রুপে 'আমি আজ থেকে ভালো ছেলে/মেয়ে' লিখে প্রতিজ্ঞা করো! 🙏",
  "তোমার প্রিয় সিনেমার একটা ডায়ালগ ভয়েসে বলো! 🎥",
  "তোমার নামের প্রতিটা অক্ষর দিয়ে একটা করে মজার শব্দ বানাও! 🔤",
  "গ্রুপের একজনকে মজার একটা ডাকনাম দাও যেটা সবাই ১ ঘণ্টা ব্যবহার করবে! 🏷️",
  "চোখ বন্ধ করে নিজের নাম কাগজে লিখে সেই ছবি পাঠাও! ✍️",
  "ভয়েস মেসেজে একটা বিজ্ঞাপনের মতো করে নিজেকে বিক্রি করো! 📢",
  "পরবর্তী ১০ মিনিট সবার মেসেজের উত্তরে 'জি স্যার' বলো! 🫡",
  "পানি না খেয়ে ১ মিনিটে ৫টা কঠিন শব্দ বলো (জিভ-পাকানো)! 👅",
  "গ্রুপে তোমার সবচেয়ে অদ্ভুত খাবারের কম্বিনেশন শেয়ার করো! 🍛",
  "তোমার হাতের লেখা দিয়ে 'I am the best' লিখে ছবি পাঠাও! 😄",
  "একটা ছোট্ট ভিডিও করে সবাইকে গুড মর্নিং/নাইট উইশ করো! 🌙",
  "ফোনের ব্রাউজারে সর্বশেষ কী সার্চ করেছিলে সেটা বলো! 🔎",
  "গ্রুপে ৩টা সত্যি আর ১টা মিথ্যা বলো, সবাই ধরুক কোনটা মিথ্যা! 🕵️",
  "ভয়েস মেসেজে বিড়ালের মতো মিউ মিউ করো ১০ সেকেন্ড! 🐱",
  "পরবর্তী ১৫ মিনিট কোনো ফোন ঘাঁটবে না, ফিরে এসে জানাও! ⏳",

  // 🐤 নতুন মজার ডেয়ার
  "গ্রুপে একটা জোকস লিখে সবাইকে হাসানোর চেষ্টা করো, ৩ জন 😂 না দিলে আবার! 🎭",
  "ভয়েস মেসেজে ১০ সেকেন্ড হাঁস আর মুরগির ডাক মিলিয়ে ডাকো! 🐥🐔",
  "একটা বাংলা গানের লাইন ইংরেজিতে অনুবাদ করে পাঠাও! 😆",
  "নিজের নাম দিয়ে একটা সুপারহিরোর নাম বানাও আর তার ক্ষমতা বলো! 🦸",
  "গ্রুপের প্রত্যেককে একটা করে ফুল 🌷 পাঠাও (ইমোজি দিয়েই)!",
  "ভয়েস মেসেজে 'কেমন আছো সবাই' বলো সিনেমার ভিলেনের মতো! 😈🎬",
  "১ মিনিটে নিজের ৫টা গুণ বলো, না পারলে ৫টা মজার দোষ বলো! ⏱️",
  "তোমার সবচেয়ে প্রিয় ইমোজি দিয়ে একটা ছোট্ট গল্প লেখো! 📖✨",
  "পরবর্তী ৫ মিনিট প্রতিটা বাক্যের শেষে 'ব্যস!' লেখো! 😤",
  "গ্রুপের যেকোনো একজনকে একটা মজার চ্যালেঞ্জ দাও! 🎯",
  "তোমার ঘরের সবচেয়ে মজার জিনিসটার ছবি তুলে পাঠাও! 📸🏠",
  "ভয়েস মেসেজে সংবাদ পাঠকের মতো করে আজকের আবহাওয়া বলো! 📺",
  "দুই হাতের বদলে এক আঙুলে নিজের নাম টাইপ করো, স্ক্রিনশট দাও! ⌨️",
  "'ঘুম', 'চা' আর 'বৃষ্টি' এই তিনটা শব্দ দিয়ে একটা কবিতা বানাও! ☕🌧️",
  "যে তোমাকে সবচেয়ে বেশি সাহায্য করেছে তাকে একটা ধন্যবাদ মেসেজ লেখো! 💌",
  "ভয়েস মেসেজে বাচ্চাদের মতো করে 'আমি স্কুলে যাব না' বলো! 🍼",
  "গ্যালারি থেকে সবচেয়ে সুন্দর প্রকৃতির ছবিটা শেয়ার করো! 🌅",
  "গ্রুপের একজনকে বেছে নিয়ে তার জন্য ২ লাইনের মজার রাইম লেখো! 🎤",
  "১০ সেকেন্ড চুপ থেকে তারপর শুধু 'হুম' লিখে মেসেজ দাও, সবাই ভাববে কী হলো! 🤫",
  "নিজেকে একটা পশুপাখির সাথে তুলনা করে মজার করে পরিচয় দাও! 🐤",
  "পরবর্তী ১০ মিনিট সবাইকে 'আপনি' করে ডাকো, রাজকীয় স্টাইলে! 👑",
  "নিজের বানানো একটা ভালো উক্তি গ্রুপে লিখে দাও! 🪶",
  "ভয়েস মেসেজে শুধু 'আ', 'ও', 'ই' দিয়ে একটা গান গাও! 🎶",
  "ব্যাখ্যা দাও— তুমি কেন এই গ্রুপের সবচেয়ে ভালো সদস্য! 🏆",
  "২ মিনিট এমনভাবে কথা বলো যেন তুমি একজন কুইজ শোয়ের উপস্থাপক! 🎙️",
  "তোমার প্রিয় রঙ আর তার কারণ ভয়েসে বলো, একদম নাটকীয়ভাবে! 🎨",
  "গ্রুপে একটা মজার 'আজকের রাশিফল' বানিয়ে সবার জন্য লিখে দাও! 🔮",
  "তোমার সবচেয়ে প্রিয় খাবারের একটা বিজ্ঞাপন বানাও! 🍔",
  "এক নিঃশ্বাসে 'কাচা কাঁঠাল পাকা কাঁঠাল' ৫ বার বলে ভয়েস দাও! 🍈",
  "এখনকার মুডটা একটা গানের নাম দিয়ে বোঝাও আর কেন বলো! 🎧",

  // 🤪 আরও মজার ডেয়ার (A to Z funny)
  "গ্রুপে একটা ভয়েস মেসেজে কাকের মতো ডাকো আর সবাইকে বলো 'কা কা, সবাই কেমন আছো?' 🐦‍⬛",
  "নিজের একটা মজার ভুয়া বিজ্ঞাপন বানাও— 'ঘুমানোর জন্য ভাড়া দেওয়া হবে আমাকে!' 😴📢",
  "পরবর্তী ৫ মিনিট প্রতিটা মেসেজ রাজা-মহারাজার ভাষায় লেখো! 👑📜",
  "গ্রুপে 'আজ আমি কী খেয়েছি' সেটা সিনেমার ট্রেলারের মতো করে বর্ণনা করো! 🎬🍛",
  "ভয়েস মেসেজে সিংহের মতো গর্জন দাও, তারপর ইঁদুরের মতো কিচকিচ করো! 🦁🐭",
  "নিজেকে একজন বিখ্যাত শেফ ভেবে একটা কাল্পনিক রেসিপি বলো! 👨‍🍳🍝",
  "এক মিনিট ধরে শুধু 'হা হা হা' লিখে একটা লম্বা হাসির মেসেজ পাঠাও! 😂",
  "গ্রুপের একজনকে 'আজকের সেরা মানুষ' ঘোষণা দিয়ে একটা পুরস্কার ইমোজি দাও! 🏆🥇",
  "ভয়েস মেসেজে ক্রিকেট কমেন্ট্রির স্টাইলে নিজের আজকের দিনের গল্প বলো! 🏏🎙️",
  "নিজের নামকে উল্টো করে লিখে সবাইকে জিজ্ঞেস করো 'এটা কী?' 🔄",
  "পরবর্তী ৫ মিনিট প্রতিটা মেসেজে একটা করে নতুন ইমোজি ব্যবহার করো, কোনোটাই রিপিট করা যাবে না! 😀😎🥳",
  "ভয়েস মেসেজে ভূতের মতো 'ভুউউউ' শব্দ করে সবাইকে ভয় দেখানোর চেষ্টা করো! 👻",
  "গ্রুপের কোনো একজনের জন্য ৪ লাইনের একটা মজার ছড়া বানাও! 📝🤭",
  "ফোনের সবচেয়ে মজার স্টিকারটা গ্রুপে পাঠাও! 🧸",
  "এক নিঃশ্বাসে নিজের পুরো নাম আর ঠিকানা বলে ভয়েস দাও! 🫁",
  "পরবর্তী ১০ মিনিট সবার মেসেজের উত্তরে শুধু 'আচ্ছা বুঝলাম' বলো! 🧐",
  "তোমার বাসার একটা অদ্ভুত শব্দ রেকর্ড করে পাঠাও (ফ্যান, দরজা, বা যেকোনো কিছু)! 🔊",
  "গ্রুপে একটা অদ্ভুত খাবারের নাম বানাও আর তার রেসিপি লেখো! 🍜🧪",
  "ভয়েস মেসেজে 'আমি আজ থেকে সবাইকে সম্মান করব' বলে সিরিয়াস মুখে শপথ নাও! 🙌",
  "নিজের চোখ বন্ধ করে ফোনে 'আমি সবচেয়ে বুদ্ধিমান' টাইপ করার চেষ্টা করো, যা আসে তাই পাঠাও! ⌨️🙈",
  "গ্রুপে একটা ছোট্ট নাটক লেখো যেখানে চরিত্র তিনজন— তুমি, চা, আর ঘুম! ☕😴🎭",
  "পরবর্তী ৫ মিনিট শুধু কবিতার ভাষায় কথা বলো! 🪶",
  "ভয়েস মেসেজে ১০ সেকেন্ডে যতগুলো প্রাণীর নাম পারো বলো, দ্রুত! 🐘🦒🐅",
  "নিজের মুখে একটা মজার সাজ দিয়ে (টিপ, গোঁফ বা চশমা) সেলফি তুলে পাঠাও! 🥸📸",
  "তোমার সবচেয়ে প্রিয় মিমের ডায়ালগটা ভয়েসে নকল করো! 😹",
  "গ্রুপের সবাইকে একটা করে মজার 'অ্যাওয়ার্ড' দাও (ইমোজি সহ)— যেমন 'ঘুমকাতুর সম্রাট' 🏅😴",
  "ভয়েস মেসেজে 'আমি কেন সবচেয়ে মজার মানুষ' এই বিষয়ে ৩০ সেকেন্ড বক্তৃতা দাও! 🎤😎",
  "পরবর্তী ৩ মিনিট প্রতিটা মেসেজের শুরুতে 'শুনুন শুনুন' লেখো, ঘোষকের মতো! 📢",
  "গ্রুপে তোমার কাল্পনিক পোষা প্রাণীর নাম আর তার একটা মজার অভ্যাস বলো! 🐶🐥",
  "ভয়েস মেসেজে ঘুমের ঘোরে কথা বলার অভিনয় করো! 😴🗣️",
  "একটা মজার 'হ্যাপি বার্থডে' গান বানিয়ে গ্রুপের যেকোনো একজনের জন্য গাও! 🎂🎶",
  "গ্রুপে 'আজকের দিনের শিক্ষা' নামে একটা উদ্ভট কিন্তু মজার উপদেশ লেখো! 🧠✨",
  "ভয়েস মেসেজে একটা রেডিও জকির মতো করে সবাইকে 'গুড মর্নিং' বলো! 📻",
  "এক হাত পিঠের পেছনে রেখে এক হাতে নিজের নাম টাইপ করে স্ক্রিনশট দাও! 🤹",
  "পরবর্তী ৫ মিনিট 'আমি' শব্দ ব্যবহার না করে কথা বলো, ভুল হলে হেরে গেলে! 🚫",
  "নিজের ঘরের একটা জিনিসকে সুপারহিরো বানিয়ে তার গল্প বলো (যেমন চামচ ম্যান)! 🥄🦸",
  "ভয়েস মেসেজে একটা বাচ্চার মতো করে 'আমাকে চকলেট দাও' বলে আবদার করো! 🍫🍼",
  "গ্রুপে ৫টা শব্দ দিয়ে নিজের পুরো জীবনের গল্প বলো! 📖",
  "ভয়েস মেসেজে ঘোড়ার মতো টগবগ শব্দ করে হাঁটার অভিনয় করো! 🐎",
  "তোমার প্রিয় ফলের পক্ষে একটা মজার নির্বাচনী ভাষণ দাও! 🍉🗳️",
  "গ্রুপে একটা 'ভুল উচ্চারণের' প্রতিযোগিতা শুরু করো— একটা কঠিন শব্দ ভুল উচ্চারণ করে সবাইকে ধরতে বলো! 🗣️🤪",
  "ভয়েস মেসেজে ভিডিও গেমের চরিত্রের মতো 'লেভেল আপ!' বলে আনন্দ প্রকাশ করো! 🎮🆙",
  "নিজের একটা ছবি আঁকো যেন তুমি ৫০ বছর বয়সে কেমন দেখতে হবে, তারপর পাঠাও! 👴👵🎨",
  "পরবর্তী ১০ মিনিট সবার মেসেজে একটা করে 'হাহা' রিয়্যাক্ট দিতে থাকো! 😆",
  "গ্রুপে একটা অদ্ভুত কিন্তু মজার প্রশ্ন করো যেটার উত্তর কেউ জানে না! ❓🤔",
  "ভয়েস মেসেজে অ্যালার্ম ঘড়ির মতো 'টিং টিং টিং' শব্দ করে সবাইকে ঘুম থেকে জাগাও! ⏰",
  "নিজের নাম দিয়ে একটা মজার সিনেমার নাম বানাও আর তার কাহিনি এক লাইনে বলো! 🎬🍿",
  "গ্রুপে তোমার সবচেয়ে প্রিয় মিঠাইয়ের ছবি বা নাম পাঠাও আর সবাইকে জিজ্ঞেস করো কার কোনটা প্রিয়! 🍬🍥",
  "ভয়েস মেসেজে সবাইকে 'বাবু সোনা' বলে ডেকে গ্রুপে হাসির ঝড় তোলো (মজা করে)! 🥰😂",
  "এক মিনিটের মধ্যে ৫টা মজার ডাকনাম বানাও গ্রুপের বন্ধুদের জন্য! 🏷️🎯",
  "তোমার সবচেয়ে অদ্ভুত স্বপ্নটা গল্পের মতো করে গ্রুপে লিখে ফেলো! 🌙💭",
  "ভয়েস মেসেজে কার্টুনের ভিলেনের মতো 'আমি পৃথিবী জয় করব!' বলে হাসো! 🌍😈",
  "এক মিনিট ধরে একটা সিরিয়াস মুখ করে রাখো, হাসলে আবার শুরু! (ভিডিও/ছবি দাও) 😐📹",
  "গ্রুপে একটা নকল 'ব্রেকিং নিউজ' লেখো, একদম মজার কিছু নিয়ে! 📰🚨",
  "ভয়েস মেসেজে তোমার প্রিয় গায়কের স্টাইলে নিজের নাম গেয়ে শোনাও! 🎤🎼",
  "পরবর্তী ৫ মিনিট সবাইকে 'ভাই/আপু' বলে ডাকো, নাম ধরে না! 🤝",
  "গ্রুপে 'আমি যদি রাজা/রানী হতাম' এই নিয়ে ৩ লাইন লেখো! 👑🏰"
];

const _crypto = require("crypto");

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const lastUsed = new Map();
const pending = new Map(); // task card messageID -> timeout timer

// ---- 🎀 Bold text converter (A-Z, a-z, 0-9 → 𝐁𝐨𝐥𝐝) ----
const B = (text) =>
  String(text).replace(/[A-Za-z0-9]/g, (c) => {
    const n = c.charCodeAt(0);
    if (n >= 65 && n <= 90) return String.fromCodePoint(0x1d400 + n - 65);
    if (n >= 97 && n <= 122) return String.fromCodePoint(0x1d41a + n - 97);
    return String.fromCodePoint(0x1d7ce + n - 48);
  });

// ---- 🌸 Cute emojis ----
const CUTE = ["🎀", "🌸", "🐼", "🐥", "🐤", "🌷", "🪶", "🕊️", "💋", "💌", "💝", "🫀"];
const cute = () => CUTE[Math.floor(Math.random() * CUTE.length)];
const cute2 = () => `${cute()}${cute()}`;

const LINE = "🌷┈┈┈┈┈┈┈┈┈┈┈┈🌷";
const LINE2 = "🎀🌸━━━━━━━━━━━━🌸🎀";

// ---- ✨ Avatar effects only (same 4 as uptime.js / effect.js) ----
// Messenger plays an effect only when a NEW text message arrives (never on an edit),
// so every new message of this game is sent with one of these.
const AVATAR_EFFECTS = ["avatar_love", "avatar_anger", "avatar_laugh", "avatar_cry"];
const START_EFFECTS = AVATAR_EFFECTS;                  // menu / task card / play again / ended
const DONE_EFFECTS = ["avatar_love", "avatar_laugh"];  // task completed 🎉
const FAIL_EFFECTS = ["avatar_cry", "avatar_anger"];   // time up 😿
const pickOne = (arr) => arr[Math.floor(Math.random() * arr.length)];

// ---- 💰 Reward / Penalty / Time (এখান থেকে বদলাতে পারবে) ----
const REWARD = 1_000_000; // সময়ের মধ্যে reply দিলে পাবে
const PENALTY = 1_000_000; // reply না দিলে কাটা যাবে (balance এর বেশি কাটবে না)
const TASK_TIMEOUT = 2 * 60 * 1000; // 2 minutes

// ================== 🔒 PROTECTION (এই অংশ বদলালে কমান্ড কাজ করবে না) ==================
const _SALT = "rk#9fQ2!vLx7";
const _AUTH_HASH = "ca0127ca8898e700708cf32fe30a66c5eb0237fefff4aa2126f67dec81bdd689";
const _GUARD_HASH = "67b8ad91500b85033822616c665d47233a1e2da90b6659192b5ad2847f5c664f";

function _hashOf(s) {
  return _crypto.createHash("sha256").update(String(s)).digest("hex");
}

function _verifyAuthor(a) {
  return typeof a === "string" && _hashOf(a + _SALT) === _AUTH_HASH;
}

function _integrity() {
  const material =
    [_hashOf, _verifyAuthor, _integrity]
      .map((f) => f.toString().replace(/\s+/g, ""))
      .join("|") +
    _AUTH_HASH +
    _SALT;
  return _hashOf(material) === _GUARD_HASH;
}

function _alive() {
  return _verifyAuthor(_command.config.author) && _integrity();
}
// ====================================================================================

function shortMoney(n) {
  const suf = ["", "K", "M", "B", "T", "QA", "QI"];
  let num = Number(n) || 0;
  let i = 0;
  while (Math.abs(num) >= 1000 && i < suf.length - 1) {
    num /= 1000;
    i++;
  }
  return `${Number(num.toFixed(2))}${suf[i]}`;
}

const FRAMES = {
  truth: [`💭  ${B("thinking")}...`, `🎀  ${B("picking")}...`, `💝  ${B("ready")}~`],
  dare: [`🔥  ${B("choosing")}...`, `🎯  ${B("aiming")}...`, `🫀  ${B("ready")}~`],
  random: [`🪙  ${B("flipping")}...`, `🎲  ${B("rolling")}...`, `🌸  ${B("ready")}~`]
};

function pickRandom(list, key) {
  let index;
  let tries = 0;
  do {
    index = Math.floor(Math.random() * list.length);
    tries++;
  } while (lastUsed.get(key) === index && tries < 5);
  lastUsed.set(key, index);
  return { text: list[index], number: index + 1, total: list.length };
}

function parseChoice(input) {
  const t = (input || "").toLowerCase().trim();
  if (["1", "truth", "t", "সত্য"].includes(t)) return "truth";
  if (["2", "dare", "d", "সাহস"].includes(t)) return "dare";
  if (["3", "random", "r", "rand"].includes(t)) return "random";
  if (["0", "stop", "end", "exit", "cancel"].includes(t)) return "stop";
  return null;
}

function frameText(frame) {
  return `${LINE2}\n   ${cute()} ${B("TRUTH OR DARE")} ${cute()}\n${LINE2}\n\n${frame}`;
}

function menuText(name) {
  return (
    `${LINE2}\n   ${cute()} ${B("TRUTH OR DARE")} ${cute()}\n${LINE2}\n\n` +
    `💌 ${B("hey")} ${name}~ ${cute()}\n\n` +
    `1️⃣  ${B("Truth")} 💙🐥\n` +
    `2️⃣  ${B("Dare")} 🔥🐤\n` +
    `3️⃣  ${B("Random")} 🎲🪶\n\n` +
    `${LINE}\n` +
    `💬 ${B("reply with")} 1, 2 ${B("or")} 3 ${cute()}\n` +
    `🕊️ 0 ${B("to stop")}`
  );
}

function cardText(type, name, item) {
  const isTruth = type === "truth";
  return (
    `${LINE2}\n` +
    `   ${isTruth ? "💙" : "🔥"} ${B(isTruth ? "TRUTH" : "DARE")} ${isTruth ? "💙" : "🔥"}\n` +
    `${LINE2}\n\n` +
    `${cute()} ${B(name)}  •  #${B(item.number)}/${B(item.total)}\n\n` +
    `💌 ${item.text}\n\n` +
    `${LINE}\n` +
    `⏳ ${B("reply within")} ${B(TASK_TIMEOUT / 60000)} ${B("min")}  →  +${B(shortMoney(REWARD))} 💰\n` +
    `😿 ${B("no reply")}  →  -${B(shortMoney(PENALTY))} 💸`
  );
}

function resultText(ans, name, item, cut, balance) {
  if (ans === "done") {
    return (
      `🎉${cute()} ${B("COMPLETED")} ${cute()}🎉\n` +
      `${LINE2}\n\n` +
      `${cute()} ${B(name)}  •  #${B(item.number)}\n` +
      `✨ ${B("well done")}~ ${cute2()}\n\n` +
      `💰 +${B(shortMoney(REWARD))}\n` +
      `💲 ${B("balance")}: ${B(shortMoney(balance))}\n\n` +
      `${LINE2}`
    );
  }
  return (
    `⏰${cute()} ${B("TIME UP")} ${cute()}⏰\n` +
    `${LINE2}\n\n` +
    `${cute()} ${B(name)}  •  #${B(item.number)}\n` +
    `🥺 ${B("no reply in")} ${B(TASK_TIMEOUT / 60000)} ${B("min")}~\n\n` +
    `💸 -${B(shortMoney(cut))}\n` +
    `💲 ${B("balance")}: ${B(shortMoney(balance))}\n\n` +
    `${LINE2}`
  );
}

function endedText() {
  return (
    `${LINE2}\n   ${cute()} ${B("GAME ENDED")} ${cute()}\n${LINE2}\n\n` +
    `🕊️ ${B("thanks for playing")}~ ${cute2()}\n` +
    `💌 ${B("type")} td ${B("to play again")} ${cute()}`
  );
}

// short "play again" block that goes inside the result message (one message instead of two)
function againTail(name) {
  return (
    `\n${LINE}\n` +
    `💌 ${name}, ${B("wanna play more")}? ${cute()}\n` +
    `1️⃣ ${B("Truth")} 💙🐥   2️⃣ ${B("Dare")} 🔥🐤   3️⃣ ${B("Random")} 🎲🪶\n` +
    `💬 ${B("reply")} 1, 2 ${B("or")} 3  •  🕊️ 0 ${B("to stop")}`
  );
}

// ---- helpers ----

// api.sendMessage that works with both Promise-style and callback-style fca.
function rawSend(api, form, threadID, replyID) {
  return new Promise((resolve, reject) => {
    let done = false;
    const ok = (v) => { if (!done) { done = true; clearTimeout(timer); resolve(v); } };
    const bad = (e) => { if (!done) { done = true; clearTimeout(timer); reject(e); } };
    const timer = setTimeout(() => bad(new Error("sendMessage timeout")), 30000);
    try {
      const ret = api.sendMessage(form, threadID, (err, info) => (err ? bad(err) : ok(info)), replyID);
      if (ret && typeof ret.then === "function") ret.then(ok, bad);
    } catch (e) {
      bad(e);
    }
  });
}

// sends text (optionally with a message effect). Falls back step by step:
// reply+effect → no-reply+effect → reply+plain → plain
async function sendMsg(api, event, text, effect) {
  const forms = effect ? [{ body: text, effect }, text] : [text];
  let lastErr;
  for (let f = 0; f < forms.length; f++) {
    for (const replyID of [event.messageID, undefined]) {
      try {
        return await rawSend(api, forms[f], event.threadID, replyID);
      } catch (e) {
        lastErr = e;
        console.log(`[td] send failed${effect && f === 0 ? ` (effect ${effect})` : ""}:`, e && e.message ? e.message : e);
      }
    }
  }
  throw lastErr;
}

// editMessage works with both Promise-style and callback-style fca
function rawEdit(api, text, messageID) {
  return new Promise((resolve, reject) => {
    let done = false;
    const ok = (v) => { if (!done) { done = true; clearTimeout(timer); resolve(v); } };
    const bad = (e) => { if (!done) { done = true; clearTimeout(timer); reject(e); } };
    const timer = setTimeout(() => bad(new Error("editMessage timeout")), 15000);
    try {
      const ret = api.editMessage(text, messageID, (err) => (err ? bad(err) : ok(true)));
      if (ret && typeof ret.then === "function") ret.then(() => ok(true), bad);
    } catch (e) {
      bad(e);
    }
  });
}

async function safeEdit(api, messageID, text, retries = 3) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      await rawEdit(api, text, messageID);
      return true;
    } catch (e) {
      if (attempt === retries) {
        console.log("editMessage failed after retries:", e && e.message ? e.message : e);
        return false;
      }
      await delay(300);
    }
  }
  return false;
}

async function safeUnsend(api, messageID) {
  try {
    await Promise.race([
      Promise.resolve(api.unsendMessage(messageID, () => { })),
      delay(10000)
    ]);
    return true;
  } catch (e) {
    return false;
  }
}

function registerReply(info, event, commandName, extra = {}) {
  global.GoatBot.onReply.set(info.messageID, {
    commandName,
    messageID: info.messageID,
    threadID: event.threadID,
    stage: "menu",
    ...extra
  });
}

async function play(choice, { api, event, usersData, commandName }) {
  if (!_alive()) return;

  let name = "Player";
  try { name = (await usersData.getName(event.senderID)) || name; } catch (_) { }

  let type = choice;
  if (choice === "random") type = Math.random() < 0.5 ? "truth" : "dare";

  const list = type === "truth" ? truths : dares;
  const item = pickRandom(list, `${event.threadID}_${type}`);
  const frames = FRAMES[choice];

  // ONE message: sent with an avatar effect, then EDITED frame by frame into the task card
  // (no extra replies — the effect plays once when this message arrives)
  const sent = await sendMsg(api, event, frameText(frames[0]), pickOne(START_EFFECTS));

  for (let i = 1; i < frames.length; i++) {
    await delay(600);
    await safeEdit(api, sent.messageID, frameText(frames[i]));
  }
  await delay(600);

  // final card = the same message, edited
  const text = cardText(type, name, item);
  let cardID = sent.messageID;
  const ok = await safeEdit(api, cardID, text);
  if (!ok) {
    // edit not possible: send the card as a new message (with effect) and remove the animation
    const info = await sendMsg(api, event, text, pickOne(START_EFFECTS));
    cardID = info.messageID;
    await safeUnsend(api, sent.messageID);
  }

  const data = {
    stage: "task",
    playerID: event.senderID,
    name,
    item,
    triggerID: event.messageID
  };
  registerReply({ messageID: cardID }, event, commandName, data);

  // ⏳ ২ মিনিটের মধ্যে reply না দিলে balance কাটা যাবে
  const timer = setTimeout(async () => {
    if (!pending.has(cardID)) return; // আগেই reply পেয়ে গেছে
    pending.delete(cardID);
    global.GoatBot.onReply.delete(cardID);
    try {
      await settle(
        "timeout",
        { ...data, messageID: cardID, threadID: event.threadID },
        {
          api,
          event: { threadID: event.threadID, messageID: event.messageID },
          usersData,
          commandName
        }
      );
    } catch (e) {
      console.log("[td] timeout settle failed:", e);
    }
  }, TASK_TIMEOUT);
  pending.set(cardID, timer);
}

// reply পেলে (done) বা সময় শেষ হলে (timeout): balance update → card delete → result → "play again"
async function settle(ans, Reply, { api, event, usersData, commandName }) {
  if (!_alive()) return;

  const playerID = String(Reply.playerID);
  const userData = (await usersData.get(playerID)) || {};
  const balance = Number(userData.money) || 0;

  let cut = 0;
  let newBalance;
  if (ans === "done") {
    newBalance = balance + REWARD;
  } else {
    cut = Math.min(balance, PENALTY);
    newBalance = balance - cut;
  }

  // ---- balance save (দুইভাবে চেষ্টা করবে যাতে মিস না হয়) ----
  try {
    const update = { money: newBalance };
    if (userData.data) update.data = userData.data;
    await usersData.set(playerID, update);

    const check = (await usersData.get(playerID)) || {};
    if (Number(check.money) !== newBalance) {
      await usersData.set(playerID, newBalance, "money");
    }
  } catch (e) {
    console.log("[td] balance update failed:", e);
  }

  const finalData = (await usersData.get(playerID)) || {};
  const shownBalance = Number(finalData.money);
  const text = resultText(
    ans,
    Reply.name,
    Reply.item,
    cut,
    Number.isFinite(shownBalance) ? shownBalance : newBalance
  );

  // ✨ result message goes with an effect: happy for done, sad for time up
  const effect = pickOne(ans === "done" ? DONE_EFFECTS : FAIL_EFFECTS);

  // ---- আগের task card delete, তারপর ONE result মেসেজ (effect সহ) + play again ----
  await safeUnsend(api, Reply.messageID);

  const info = await sendMsg(api, event, text + againTail(Reply.name), effect);
  registerReply(info, event, commandName);
}

const _command = {
  config: {
    name: "td",
    aliases: ["truthdare", "truthordare"],
    version: "3.5.0",
    author: "Rocky",
    countDown: 3,
    role: 0,
    description: {
      en: "Cute Truth or Dare game with lots of funny truths and dares"
    },
    category: "game",
    guide: {
      en: "{pn} → Game menu\n{pn} truth → Random truth\n{pn} dare → Random dare\n{pn} random → Truth or Dare randomly"
    }
  },

  onStart: async function ({ api, message, event, args, usersData }) {
    if (!_alive()) return;

    const commandName = _command.config.name;
    const choice = parseChoice(args[0]);

    if (choice === "stop") {
      return sendMsg(api, event, endedText(), pickOne(START_EFFECTS));
    }

    if (choice) {
      return play(choice, { api, event, usersData, commandName });
    }

    let name = "Player";
    try { name = (await usersData.getName(event.senderID)) || name; } catch (_) { }
    const info = await sendMsg(api, event, menuText(name), pickOne(START_EFFECTS));
    registerReply(info, event, commandName);
  },

  onReply: async function ({ api, message, event, Reply, usersData }) {
    if (!_alive()) return;

    const commandName = _command.config.name;

    // ---- task card: ২ মিনিটের মধ্যে যেকোনো reply দিলেই balance পাবে ----
    if (Reply.stage === "task") {
      if (String(event.senderID) !== String(Reply.playerID)) return; // শুধু যে task পেয়েছে সে-ই
      if (!pending.has(Reply.messageID)) return; // সময় শেষ / আগেই নেওয়া হয়ে গেছে

      clearTimeout(pending.get(Reply.messageID));
      pending.delete(Reply.messageID);
      global.GoatBot.onReply.delete(Reply.messageID);

      return settle("done", Reply, { api, event, usersData, commandName });
    }

    // ---- menu / play again ----
    const choice = parseChoice(event.body);
    if (!choice) return;

    global.GoatBot.onReply.delete(Reply.messageID);

    if (choice === "stop") {
      return sendMsg(api, event, endedText(), pickOne(START_EFFECTS));
    }

    return play(choice, { api, event, usersData, commandName });
  }
};

// author বা protection বদলানো হলে এই লক-মডিউল লোড হবে, গেম চলবে না
const _locked = {
  config: _command.config,
  onStart: async function ({ message }) {
    return message.reply({ body: `⛔ ${B("this file was modified")} ~ ${B("author check failed")} 🔒`, effect: "avatar_anger" });
  },
  onReply: async function () { }
};

module.exports = _alive() ? _command : _locked;
