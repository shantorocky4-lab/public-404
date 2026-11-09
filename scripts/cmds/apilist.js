"use strict";

const fs = require("fs-extra");
const path = require("path");

// 🎀 Bold text converter (A-Z, a-z, 0-9 → 𝐁𝐨𝐥𝐝) 🐼
const bold = (text) =>
  String(text).replace(/[A-Za-z0-9]/g, (c) => {
    const n = c.charCodeAt(0);
    if (n >= 65 && n <= 90) return String.fromCodePoint(0x1d400 + n - 65);
    if (n >= 97 && n <= 122) return String.fromCodePoint(0x1d41a + n - 97);
    return String.fromCodePoint(0x1d7ce + n - 48);
  });

const AUTHOR = "Rocky Chowdhury"; // 🔒 Author lock
const line = "🐼🎀━━━━━━━━━🎀🐼";
const PER_PAGE = 10; // 🎀 ek page-e koyta API dekhabe

// 🧸 Cute emoji mix (🐼🎀 beshi)
const pets = ["🐼", "🎀", "🐼", "🧸", "🎀", "🌸", "🐼", "🦋", "🎀", "🍓"];

const lockMsg = () =>
  `🐼🎀 ${bold("Author Changed Detected!")} 🎀🐼\n${line}\n🔒 ${bold("This command is locked.")} 🐼\n🎀 ${bold("Original Author")}: ${bold(AUTHOR)} 🐼\n${line}\n🐼 ${bold("Please restore the original author name.")} 🎀`;

// 🎀 Page builder
const buildPage = (apis, page) => {
  const totalPages = Math.ceil(apis.length / PER_PAGE);
  const start = page * PER_PAGE;
  const slice = apis.slice(start, start + PER_PAGE);

  const lines = slice.map(
    (domain, i) => `${pets[(start + i) % pets.length]} ${bold(start + i + 1)}. ${domain}`
  );

  return (
    `🐼🎀 ${bold("Bot API List")} 🎀🐼\n` +
    `${line}\n` +
    `🎀 ${bold("Total APIs")}: ${bold(apis.length)} 🐼\n` +
    `🧸 ${bold("Page")}: ${bold(page + 1)}/${bold(totalPages)} 🎀\n\n` +
    lines.join("\n") +
    `\n${line}\n` +
    `🐼 ${bold("Reply")} ${bold("next")} ➡️ ${bold("for more")} 🎀\n` +
    `🎀 ${bold("Reply a number to get that API")} 🐼\n` +
    `🌸 ${bold("Author")}: ${bold(AUTHOR)} 🐼`
  );
};

// 🎀 Notun message pathano + reply data save kora
const sendWithReply = async (message, body, data) => {
  const info = await message.reply(body);
  if (info && info.messageID) {
    global.GoatBot.onReply.set(info.messageID, {
      commandName: "apilist",
      messageID: info.messageID,
      ...data
    });
  }
  return info;
};

// ✏️ neokex-fca: api.editMessage(text, messageID) returns a Promise.
// Callback style is also supported. 8s timeout so it never hangs.
const tryEdit = (api, body, messageID) =>
  new Promise((resolve) => {
    if (typeof api.editMessage !== "function") return resolve(false);
    let done = false;
    const end = (v) => { if (!done) { done = true; clearTimeout(timer); resolve(v); } };
    const timer = setTimeout(() => end(false), 8000);
    try {
      const ret = api.editMessage(body, messageID, (err) => end(!err));
      if (ret && typeof ret.then === "function") ret.then(() => end(true), () => end(false));
    } catch (_) {
      end(false);
    }
  });

// ✏️ Ager message edit kore dekhano (edit na hole: unsend + notun message)
const updateMessage = async ({ api, message, Reply, body, data }) => {
  const oldID = Reply.messageID;

  if (await tryEdit(api, body, oldID)) {
    // same message-ei reply system cholte thakbe
    global.GoatBot.onReply.set(oldID, {
      commandName: "apilist",
      messageID: oldID,
      ...data
    });
    return;
  }

  // Edit na hole: notun ta pathiye ager ta unsend
  await sendWithReply(message, body, data);
  try { global.GoatBot.onReply.delete(oldID); } catch (_) {}
  try { api.unsendMessage(oldID); } catch (_) {}
};

const react = (api, messageID, emoji) => {
  try { api.setMessageReaction(emoji, messageID, () => {}, true); } catch (_) {}
};

module.exports = {
  config: {
    name: "apilist",
    aliases: ["apis", "links"],
    version: "1.4.0",
    author: "Rocky Chowdhury",
    countDown: 10,
    role: 0, // সবাই দেখতে পারবে
    category: "utility",
    description: { en: "🐼 List all APIs used in this bot 🎀" },
    shortDescription: { en: "🐼 List all APIs used in this bot 🎀" },
    longDescription: { en: "🎀 Scans bot scripts and lists every API domain, with pages. 🐼" },
    guide: { en: "🎀 {pn}" }
  },

  onStart: async function ({ api, event, message }) {
    // 🔒 Author lock
    if (module.exports.config.author !== AUTHOR) {
      return message.reply(lockMsg());
    }

    react(api, event.messageID, "⏳");

    // this file lives in scripts/cmds, so these paths work from any start folder
    const cmdsDir = __dirname;
    const eventsDir = path.join(__dirname, "..", "events");

    const foundApis = new Set();
    const urlRegex = /(https?:\/\/[^\s'"`<>)]+)/g;

    // ইগনোর করার লিস্ট (যেমন গিটহাব, npm বা ইমেজের লিংক)
    const ignoreKeywords = [
      "github.com", "githubusercontent.com", "npmjs.com",
      "w3.org", "schema.org", "discord.gg", "example.com",
      ".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg"
    ];

    const scanDir = (dirPath) => {
      if (!fs.existsSync(dirPath)) return;
      const files = fs.readdirSync(dirPath).filter(f => f.endsWith(".js"));

      for (const file of files) {
        try {
          const content = fs.readFileSync(path.join(dirPath, file), "utf8");
          const matches = content.match(urlRegex) || [];

          for (const url of matches) {
            const shouldIgnore = ignoreKeywords.some(kw => url.toLowerCase().includes(kw));
            if (shouldIgnore) continue;

            try {
              foundApis.add(new URL(url).origin);
            } catch (_) {
              // যদি ভ্যালিড URL না হয় তবে স্কিপ
            }
          }
        } catch (e) {
          console.log(`[apilist] Error reading ${file}:`, e.message);
        }
      }
    };

    scanDir(cmdsDir);
    scanDir(eventsDir);

    if (foundApis.size === 0) {
      react(api, event.messageID, "❌");
      return message.reply(`🐼🎀 ${bold("No APIs found in your bot scripts.")} 🎀🐼`);
    }

    // অ্যালফাবেটিক্যালি সর্ট করা
    const apiArray = Array.from(foundApis).sort();

    react(api, event.messageID, "✅");

    // 🎀 Page 1 pathano + reply system on kora
    return sendWithReply(message, buildPage(apiArray, 0), {
      author: event.senderID,
      apis: apiArray,
      page: 0
    });
  },

  // 🐼 Reply system: next / back / number
  onReply: async function ({ api, event, message, Reply }) {
    if (module.exports.config.author !== AUTHOR) {
      return message.reply(lockMsg());
    }

    // 🔒 Shudhu je command dise she-i reply korte parbe
    if (String(event.senderID) !== String(Reply.author)) return;

    const { apis, page } = Reply;
    const totalPages = Math.ceil(apis.length / PER_PAGE);
    const body = String(event.body || "").trim().toLowerCase();

    // ➡️ NEXT
    if (body === "next" || body === "n") {
      if (page + 1 >= totalPages) return;
      return updateMessage({
        api, message, Reply,
        body: buildPage(apis, page + 1),
        data: { author: Reply.author, apis, page: page + 1 }
      });
    }

    // ⬅️ BACK
    if (body === "back" || body === "prev" || body === "b") {
      if (page - 1 < 0) return;
      return updateMessage({
        api, message, Reply,
        body: buildPage(apis, page - 1),
        data: { author: Reply.author, apis, page: page - 1 }
      });
    }

    // 🔢 NUMBER → shudhu oi API ta
    if (/^\d+$/.test(body)) {
      const num = parseInt(body, 10);
      if (num < 1 || num > apis.length) return;

      const msg =
        `🐼🎀 ${bold("API Number")} ${bold(num)} 🎀🐼\n` +
        `${line}\n\n` +
        `${pets[(num - 1) % pets.length]} ${apis[num - 1]}\n\n` +
        `${line}\n` +
        `🐼 ${bold("Reply")} ${bold("back")} ⬅️ ${bold("to see the list")} 🎀\n` +
        `🎀 ${bold("Author")}: ${bold(AUTHOR)} 🐼🌸`;

      return updateMessage({
        api, message, Reply,
        body: msg,
        data: { author: Reply.author, apis, page }
      });
    }
  }
};
