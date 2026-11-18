// 🎀 Bold text converter (A-Z, a-z, 0-9 → 𝐁𝐨𝐥𝐝) 🐼
const bold = (text) =>
  String(text).replace(/[A-Za-z0-9]/g, (c) => {
    const n = c.charCodeAt(0);
    if (n >= 65 && n <= 90) return String.fromCodePoint(0x1d400 + n - 65);
    if (n >= 97 && n <= 122) return String.fromCodePoint(0x1d41a + n - 97);
    return String.fromCodePoint(0x1d7ce + n - 48);
  });

const AUTHOR = "Rocky"; // 🔒 Author lock

const line = "🐼🎀━━━━━━━━━━━━━━🎀🐼";
const thin = "🌸─────────────────🌸";

// 🧸 Cute emoji mix for the tag list
const pets = ["🐼", "🎀", "🧸", "🌸", "🦋", "🍓", "💖", "🐰", "🍭", "✨"];

// ✨ Same Messenger message effects as the uptime command
const avatarEffects = ["avatar_love", "avatar_anger", "avatar_laugh", "avatar_cry"];

const MAX_TAGS = 100; // safety limit for "tag all"

const lockMsg = () =>
  `🐼🎀 ${bold("Author Changed Detected!")} 🎀🐼\n${line}\n` +
  `🔒 ${bold("This command is locked.")} 🐼\n` +
  `🎀 ${bold("Original Author")}: ${bold(AUTHOR)} 🐼\n${line}\n` +
  `🐼 ${bold("Please restore the original author name.")} 🎀`;

module.exports = {
  config: {
    name: "tag",
    category: "box chat",
    role: 0,
    author: "Rocky",
    version: "2.1",
    countDown: 3,
    description: {
      en: "Tag members by name, reply or everyone (with Messenger effect)"
    },
    guide: {
      en: "{pn} [name] [msg]\n{pn} all [msg]\nReply + {pn} [msg]"
    }
  },

  onStart: async function ({ api, event, usersData, threadsData, args, message }) {
    const { threadID, messageID, messageReply } = event;

    // 🔒 Author lock: author change korle command kaj korbe na
    if (module.exports.config.author !== AUTHOR) {
      return message.reply(lockMsg());
    }

    const react = (emoji) => {
      try { api.setMessageReaction(emoji, messageID, () => { }, true); } catch (_) { }
    };

    try {
      let tagUsers = [];
      let text = "";

      if (messageReply) {
        // 🎀 reply + tag
        const uid = String(messageReply.senderID);
        let name = "User";
        try { name = (await usersData.getName(uid)) || name; } catch (_) { }
        tagUsers.push({ name, id: uid });
        text = args.join(" ");
      }
      else {
        if (!args[0]) {
          return message.reply(
            `🐼🎀 ${bold("Reply, name or all use korun")} 🎀🐼\n` +
            `${thin}\n` +
            `🎀 ${bold("tag")} <name> <msg>\n` +
            `🐼 ${bold("tag all")} <msg>\n` +
            `🧸 ${bold("Reply")} + ${bold("tag")} <msg>`
          );
        }

        // members of this group (name falls back to usersData if empty)
        const threadData = (await threadsData.get(threadID)) || {};
        const botID = String(api.getCurrentUserID());
        const rawMembers = (threadData.members || []).filter(m => m.inGroup && String(m.userID) !== botID);
        const members = [];
        for (const m of rawMembers) {
          let name = m.name;
          if (!name) {
            try { name = await usersData.getName(m.userID); } catch (_) { }
          }
          if (name) members.push({ name: String(name), id: String(m.userID) });
        }

        if (["all", "everyone", "cdi"].includes(args[0].toLowerCase())) {
          tagUsers = members;
          text = args.slice(1).join(" ");
        }
        else {
          const searchName = args[0].toLowerCase();
          text = args.slice(1).join(" ");
          tagUsers = members.filter(m => m.name.toLowerCase().includes(searchName));

          if (tagUsers.length === 0) {
            react("❌");
            return message.reply(`🐼🎀 ${bold("User Not Found")} 🥺💔`);
          }
        }
      }

      if (tagUsers.length === 0) {
        react("❌");
        return message.reply(`🐼🎀 ${bold("No member found to tag")} 🥺💔`);
      }

      const total = tagUsers.length;
      if (tagUsers.length > MAX_TAGS) tagUsers = tagUsers.slice(0, MAX_TAGS);

      react("⏳");

      // build the body, remembering where each name sits so every mention
      // points to the right place (even when two people have the same name)
      let body = `${line}\n   🎀 ${bold("TAG NOTICE")} 🐼\n${line}\n\n`;
      const mentions = [];
      tagUsers.forEach((user, i) => {
        body += `${pets[i % pets.length]} `;
        const fromIndex = body.length;
        body += user.name;
        mentions.push({ tag: user.name, id: user.id, fromIndex });
        body += "\n";
      });

      body += `\n${thin}\n`;
      if (text) body += `💬 ${text}\n${thin}\n`;
      body += `🧸 ${bold("Total")}: ${bold(tagUsers.length)}`;
      if (total > tagUsers.length) body += ` / ${bold(total)}`;
      body += ` 🎀\n${line}\n👑 ${bold("Author")}: ${bold(AUTHOR)} 💖`;

      const replyTo = messageReply ? messageReply.messageID : messageID;
      const effect = avatarEffects[Math.floor(Math.random() * avatarEffects.length)];

      // try with the effect first; if Messenger refuses it, send without effect
      try {
        await api.sendMessage({ body, mentions, effect }, threadID, undefined, replyTo);
      }
      catch (err) {
        await api.sendMessage({ body, mentions }, threadID, undefined, replyTo);
      }

      react("✅");
    }
    catch (error) {
      console.error("[tag]", error);
      react("❌");
      return message.reply(`🐼🎀 ${bold("Error")}: ${error.message || error} 🥺`);
    }
  }
};
