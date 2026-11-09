const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

const supportedDomains = [
  "facebook.com", "fb.watch",
  "youtube.com", "youtu.be",
  "tiktok.com",
  "instagram.com", "instagr.am",
  "likee.com", "likee.video",
  "capcut.com",
  "spotify.com",
  "terabox.com",
  "twitter.com", "x.com",
  "drive.google.com",
  "soundcloud.com",
  "ndown.app",
  "pinterest.com", "pin.it"
];

const API_BASE = "https://xsaim8x-xxx-api.onrender.com/api/auto";
const MAX_SIZE = 25 * 1024 * 1024; // Messenger upload limit (~25MB)

// returns the matching supported domain for a url, using the real hostname
// (so "https://evil.com/?a=youtube.com" does NOT match)
function matchDomain(link) {
  let host;
  try { host = new URL(link).hostname.toLowerCase(); }
  catch (_) { return null; }
  return supportedDomains.find(d => host === d || host.endsWith("." + d)) || null;
}

module.exports = {
  config: {
    name: "autodl",
    version: "4.1.0",
    author: "Mr.king",
    countDown: 5,
    role: 0,
    description: { en: "All-in-one video/media downloader" },
    shortDescription: { en: "All-in-one video/media downloader" },
    longDescription: {
      en: "Automatically downloads videos or media from Facebook, YouTube, TikTok, Instagram, Likee, CapCut, Spotify, Terabox, Twitter, Google Drive, SoundCloud, NDown, Pinterest, and more."
    },
    category: "utility",
    guide: { en: "Just send any supported media link (https://) to auto-download." }
  },

  onStart: async function ({ message }) {
    return message.reply(
      "📥 Send a video/media link (https://) from any supported site (YouTube, Facebook, TikTok, Instagram, Likee, CapCut, Spotify, Terabox, Twitter, Google Drive, SoundCloud, NDown, Pinterest, etc.) to auto-download."
    );
  },

  onChat: async function ({ api, event, message }) {
    const content = event.body ? event.body.trim() : "";
    if (!content.startsWith("https://")) return;
    if (/\s/.test(content)) return; // only a bare link, not a sentence

    // never react to the bot's own messages
    try { if (String(event.senderID) === String(api.getCurrentUserID())) return; } catch (_) {}

    const domain = matchDomain(content);
    if (!domain) return;

    const react = (emoji) => {
      try { api.setMessageReaction(emoji, event.messageID, () => {}, true); } catch (_) {}
    };

    react("⌛️");

    let filePath;
    try {
      const res = await axios.get(`${API_BASE}?url=${encodeURIComponent(content)}`, { timeout: 60000 });

      if (!res.data) throw new Error("No response from API");

      const mediaURL = res.data.high_quality || res.data.low_quality;
      if (!mediaURL) throw new Error("Media not found");

      const platformName = domain.replace(/(\.com|\.app|\.video|\.net)/, "").toUpperCase();
      const infoCard =
        `╭──${platformName}──⬣\n` +
        `│ 𝐌𝐚𝐝𝐞 𝐰𝐢𝐭𝐡 🤍 𝐛𝐲 --⍣⃝↣𝗥𝗢𝗖𝗞𝗬⍣⃝↣\n` +
        `╰────────────────⬣`;

      const extension = /\.mp3(\?|$)/i.test(mediaURL) ? "mp3" : "mp4";
      filePath = path.join(__dirname, "cache", `auto_media_${Date.now()}.${extension}`);
      await fs.ensureDir(path.dirname(filePath));

      let buffer;
      try {
        buffer = (await axios.get(mediaURL, {
          responseType: "arraybuffer",
          timeout: 120000,
          maxContentLength: MAX_SIZE
        })).data;
      } catch (e) {
        // too big for Messenger (or download blocked): send the direct link instead
        react("✅️");
        return message.reply(`${infoCard}\n\n⚠️ File too large to send, direct link:\n${mediaURL}`);
      }

      await fs.writeFile(filePath, Buffer.from(buffer));

      await message.reply({ body: infoCard, attachment: fs.createReadStream(filePath) });
      react("✅️");
    } catch (err) {
      console.log("[autodl]", err && err.message ? err.message : err);
      react("❌️");
    } finally {
      if (filePath) fs.remove(filePath).catch(() => {});
    }
  }
};
