// 🎀 Bold text converter (A-Z, a-z, 0-9 → 𝐁𝐨𝐥𝐝) 🎀
const bold = (text) =>
  String(text).replace(/[A-Za-z0-9]/g, (c) => {
    const n = c.charCodeAt(0);
    if (n >= 65 && n <= 90) return String.fromCodePoint(0x1d400 + n - 65);
    if (n >= 97 && n <= 122) return String.fromCodePoint(0x1d41a + n - 97);
    return String.fromCodePoint(0x1d7ce + n - 48);
  });

const AUTHOR = "Rocky Chowdhury"; // 🔒 Author lock

const line = "🌸━━━━━━━━━━━━━━━━━━🌸";
const header = `🎀✨💖 ${bold("Admin Support Group")} 💖✨🎀`;

const SUPPORT_GROUP_ID = "1587378085745477"; // Support group ID
const ADMIN_UID = "100002344705976"; // Admin UID

// neokex-fca methods return Promises; this also accepts callback style.
const call = (fn, ...args) =>
  new Promise((resolve, reject) => {
    let done = false;
    const ok = (v) => { if (!done) { done = true; resolve(v); } };
    const fail = (e) => { if (!done) { done = true; reject(e); } };
    try {
      const ret = fn(...args, (err, data) => (err ? fail(err) : ok(data)));
      if (ret && typeof ret.then === "function") ret.then(ok, fail);
    } catch (e) { fail(e); }
  });

module.exports = {
  config: {
    name: "supportgc",
    aliases: ["supportbox"],
    version: "2.1",
    author: "Rocky Chowdhury",
    countDown: 5,
    role: 0,
    description: { en: "Add user to support group" },
    shortDescription: { en: "Add user to support group" },
    longDescription: {
      en: "This command adds the user to the admin support group, notifies the support group, and sends a copy to the admin inbox."
    },
    category: "supportgc",
    guide: { en: "To use this command, type {pn}" }
  },

  onStart: async function ({ api, event, message }) {
    const commandThreadID = event.threadID;

    // 🔒 Author lock: author change korle command kaj korbe na
    if (module.exports.config.author !== AUTHOR) {
      return message.reply(
        `🚫😾 ${bold("Author Changed Detected!")} 😾🚫\n${line}\n🔒 ${bold("This command is locked.")}\n🎀 ${bold("Original Author")}: ${bold(AUTHOR)} 💖\n${line}\n🐼 ${bold("Please restore the original author name.")}`
      );
    }

    const userID = String(event.senderID);

    try {
      let userName = "User";
      try {
        const userInfo = await call(api.getUserInfo.bind(api), userID);
        userName = (userInfo && userInfo[userID] && userInfo[userID].name) || userName;
      } catch (_) {}

      const threadInfo = await call(api.getThreadInfo.bind(api), SUPPORT_GROUP_ID);
      const participantIDs = (threadInfo.participantIDs || []).map(String);

      // 💕 Already member
      if (participantIDs.includes(userID)) {
        return message.reply(
          `${header}\n${line}\n\n🤖💖 ${bold("Notice")}: ${bold(userName)} 🥰\n🌷 ${bold("You are already a member of the support group!")} 🎀\n\n📩 ${bold("Check spam or message requests if not visible.")} 🐼💕\n\n${line}\n👑 ${bold("Author")}: ${bold(AUTHOR)} 🎀`
        );
      }

      try {
        await call(api.addUserToGroup.bind(api), userID, SUPPORT_GROUP_ID);
      } catch (err) {
        // 😿 Error
        return message.reply(
          `${header}\n${line}\n\n⚠️😿 ${bold("Error")}: ${bold("Unable to add")} ${bold(userName)} 🥺\n🆔 ${bold("ID")}: ${bold(userID)}\n\n❗ ${bold("Account might be private or message requests blocked.")} 🙈💔\n\n${line}\n👑 ${bold("Author")}: ${bold(AUTHOR)} 🎀`
        );
      }

      // 🎉 Success (command group)
      await message.reply(
        `${header}\n${line}\n\n✅🎉 ${bold(userName)} 💖\n🆔 ${bold("ID")}: ${bold(userID)}\n\n🌸 ${bold("Has been added to the support group!")} 🥳🎀\n🐼 ${bold("Welcome, cutie!")} 💕✨\n\n${line}\n👑 ${bold("Author")}: ${bold(AUTHOR)} 🎀`
      );

      // 📌 Notification (support group + admin inbox)
      const notificationMessage =
        `${header}\n${line}\n\n👤💕 ${bold("New user added")}: ${bold(userName)} 🥰\n🆔 ${bold("ID")}: ${bold(userID)}\n\n✅🌷 ${bold("Please approve or check the user in the support group.")} 🎀\n\n${line}\n👑 ${bold("Author")}: ${bold(AUTHOR)} 🐼💖`;

      for (const target of [SUPPORT_GROUP_ID, ADMIN_UID]) {
        try { await call(api.sendMessage.bind(api), notificationMessage, target); }
        catch (_) {}
      }
    } catch (e) {
      console.error("[supportgc]", e);
      return message.reply(
        `⚠️🥺 ${bold("Something went wrong.")} 🙈\n🎀 ${bold("Please try again later.")} 🐼💔`
      );
    }
  }
};
