const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");
const { pipeline } = require("stream");
const { promisify } = require("util");

const streamPipeline = promisify(pipeline);

const API_BASE = "https://video-album-api.vercel.app/category";
const CACHE_DIR = path.join(__dirname, "cache");
const ITEMS_PER_PAGE = 8;

const rocky_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36";

fs.ensureDirSync(CACHE_DIR);

// 𝐁𝐨𝐥𝐝 text (A-Z, a-z) and 𝟎𝟏𝟐 numbers
const fancy = (t) =>
  String(t).replace(/[A-Za-z]/g, (c) => {
    const n = c.charCodeAt(0);
    return String.fromCodePoint(n >= 97 ? 0x1d41a + n - 97 : 0x1d400 + n - 65);
  });
const numStyle = (n) =>
  String(n).replace(/[0-9]/g, (d) => String.fromCodePoint(0x1d7ec + Number(d)));

function buildMenu(categories, page, totalPages, short) {
  const start = (page - 1) * ITEMS_PER_PAGE;
  const list = categories.slice(start, start + ITEMS_PER_PAGE);

  let text = `✨ ─── ✦ 𝐀𝐋𝐁𝐔𝐌 ✦ ─── ✨\n\n`;
  list.forEach((cat, index) => {
    text += ` ⚡ ${numStyle(index + 1)} ❯ ${fancy(cat)}\n`;
  });
  text += `\n📊 𝐏𝐚𝐠𝐞 [ ${numStyle(page)} / ${numStyle(totalPages)} ]\n`;
  text += `─────────────────────\n`;
  if (short) {
    text += `↩️ p | ↪️ n\n`;
  } else {
    text += `↩️ Reply "p" = Previous\n`;
    text += `↪️ Reply "n" = Next\n`;
    text += `💬 Reply number to select\n`;
  }
  return text;
}

// send the menu and register the reply handler
async function sendMenu(message, body, data) {
  const info = await message.reply(body);
  if (info && info.messageID) {
    global.GoatBot.onReply.set(info.messageID, {
      commandName: "album",
      messageID: info.messageID,
      ...data
    });
  }
  return info;
}

module.exports = {
  config: {
    name: "album",
    aliases: ["gallery", "alb"],
    version: "10.2",
    author: "Rocky Chowdhury",
    countDown: 5,
    role: 0,
    category: "ANIME & MEDIA",
    description: { en: "get category based video from API" },
    shortDescription: { en: "get category based video from API" },
    guide: { en: "{pn} [page]" }
  },

  onStart: async function ({ message, event, args }) {
    try {
      const catRes = await axios.get(API_BASE, { timeout: 20000 });
      const allCategories =
        catRes.data.categories || catRes.data.available_categories;

      if (!allCategories || !Array.isArray(allCategories) || allCategories.length === 0) {
        return message.reply("⚠️ No categories found in API.");
      }

      const totalPages = Math.ceil(allCategories.length / ITEMS_PER_PAGE);
      let page = parseInt(args[0]) || 1;
      if (page < 1) page = 1;
      if (page > totalPages) page = totalPages;

      return sendMenu(message, buildMenu(allCategories, page, totalPages, false), {
        author: event.senderID,
        categories: allCategories,
        page,
        totalPages
      });
    } catch (err) {
      return message.reply("⚠️ API Connection Error!");
    }
  },

  onReply: async function ({ message, event, Reply }) {
    const { author, categories, page, totalPages, messageID } = Reply;
    if (String(event.senderID) !== String(author)) return;

    const input = String(event.body || "").trim().toLowerCase();

    // ⬅️ ➡️ page change
    if (input === "n" || input === "p") {
      let newPage = page;
      if (input === "n" && page < totalPages) newPage++;
      if (input === "p" && page > 1) newPage--;
      if (newPage === page) return; // already first/last page

      message.unsend(messageID).catch(() => {});
      try { global.GoatBot.onReply.delete(messageID); } catch (_) {}

      return sendMenu(message, buildMenu(categories, newPage, totalPages, true), {
        author,
        categories,
        page: newPage,
        totalPages
      });
    }

    const start = (page - 1) * ITEMS_PER_PAGE;
    const currentPageCategories = categories.slice(start, start + ITEMS_PER_PAGE);

    const pick = parseInt(input);
    if (isNaN(pick) || pick < 1 || pick > currentPageCategories.length)
      return message.reply("🔢 Invalid");

    const category = currentPageCategories[pick - 1];

    message.unsend(messageID).catch(() => {});
    try { global.GoatBot.onReply.delete(messageID); } catch (_) {}

    const wait = await message.reply(`🌀 Streaming ${String(category).toUpperCase()}...`);
    const removeWait = () => {
      if (wait && wait.messageID) message.unsend(wait.messageID).catch(() => {});
    };

    let filePath;
    try {
      const res = await axios.get(`${API_BASE}?name=${encodeURIComponent(category)}`, { timeout: 20000 });
      const mediaUrl = res.data && res.data.data;

      if (!mediaUrl || typeof mediaUrl !== "string") {
        removeWait();
        return message.reply("❌ Not found");
      }

      // safe extension
      const rawExt = mediaUrl.split("?")[0].split(".").pop().toLowerCase();
      const ext = /^[a-z0-9]{2,4}$/.test(rawExt) ? rawExt : "mp4";
      filePath = path.join(CACHE_DIR, `stream_${Date.now()}.${ext}`);

      const response = await axios({
        method: "get",
        url: mediaUrl,
        responseType: "stream",
        timeout: 120000,
        headers: { "User-Agent": rocky_UA }
      });

      await streamPipeline(response.data, fs.createWriteStream(filePath));

      removeWait();

      await message.reply({
        body: `🎬 𝐀𝐋𝐁𝐔𝐌\n💎 ${String(category).toUpperCase()}`,
        attachment: fs.createReadStream(filePath)
      });
    } catch (err) {
      console.error("[album]", err);
      removeWait();
      return message.reply("⚠️ Stream Failed");
    } finally {
      if (filePath) fs.remove(filePath).catch(() => {});
    }
  }
};
