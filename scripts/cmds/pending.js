module.exports = {
  config: {
    name: "pending",
    version: "1.1",
    author: "S A I M",
    countDown: 5,
    role: 2,
    description: { en: "Approve or refuse pending group requests" },
    shortDescription: { en: "Approve or refuse pending groups" },
    longDescription: { en: "Shows groups waiting in the pending/spam list. Reply with numbers to approve, or c<numbers> to refuse." },
    category: "Admin",
    guide: { en: "{pn}\nReply: 1 2 3 → approve\nReply: c1 2 → refuse (bot leaves)" }
  },

  langs: {
    en: {
      invaildNumber: "%1 is not a valid number",
      cancelSuccess: "Refused %1 thread!",
      approveSuccess: "Approved successfully %1 threads!",
      cantGetPendingList: "Can't get the pending list!",
      returnListPending: "»「PENDING」«❮ The number of threads to approve: %1 ❯\n\n%2",
      returnListClean: "「PENDING」There is no thread in the pending list"
    }
  },

  onReply: async function ({ api, event, Reply, message, getLang }) {
    if (String(event.senderID) !== String(Reply.author)) return;

    const body = String(event.body || "").trim().toLowerCase();
    if (!body) return;

    // "c1 2", "c 1 2", "cancel 1 2"  → refuse     |   "1 2 3" → approve
    const cancelMatch = body.match(/^(?:cancel|c)\s*(.*)$/);
    const isCancel = !!cancelMatch;
    const tokens = (isCancel ? cancelMatch[1] : body).split(/\s+/).filter(Boolean);

    if (tokens.length === 0) return message.reply(getLang("invaildNumber", body));

    // validate everything first, so nothing is half-done
    const numbers = [];
    for (const t of tokens) {
      const n = Number(t);
      if (!Number.isInteger(n) || n <= 0 || n > Reply.pending.length)
        return message.reply(getLang("invaildNumber", t));
      if (!numbers.includes(n)) numbers.push(n);
    }

    let count = 0;

    if (isCancel) {
      for (const n of numbers) {
        try {
          await api.removeUserFromGroup(api.getCurrentUserID(), Reply.pending[n - 1].threadID);
          count++;
        } catch (e) {
          console.log("[pending] refuse failed:", Reply.pending[n - 1].threadID, e && e.message ? e.message : e);
        }
      }
      return message.reply(getLang("cancelSuccess", count));
    }

    for (const n of numbers) {
      const targetThread = Reply.pending[n - 1].threadID;
      try {
        let threadInfo = {};
        try { threadInfo = (await api.getThreadInfo(targetThread)) || {}; } catch (_) {}
        const groupName = threadInfo.threadName || Reply.pending[n - 1].name || "Unnamed Group";
        const memberCount = threadInfo.participantIDs ? threadInfo.participantIDs.length : 0;
        const time = new Date().toLocaleString('en-BD', { timeZone: 'Asia/Dhaka' });

        // sending a message to the thread is what approves it
        await api.sendMessage(
`╔═══🗪 𝙶𝚁𝙾𝚄𝙿 𝙲𝙾𝙽𝙽𝙴𝙲𝚃𝙴𝙳  🗪 ═══╗
┃
┃ 🏷️ 𝙽𝚊𝚖𝚎: ${groupName}
┃ 🆔 𝙶𝚛𝚘𝚞𝚙 𝙸𝙳: ${targetThread}
┃ 👥 𝙼𝚎𝚖𝚋𝚎𝚛𝚜: ${memberCount}
┃ 🔒 𝙰𝚙𝚙𝚛𝚘𝚟𝚊𝚕 𝙼𝚘𝚍𝚎: ${threadInfo.approvalMode ? "On" : "Off"}
┃ 😊 𝙴𝚖𝚘𝚓𝚒: ${threadInfo.emoji || "None"}
┃ ⏰ 𝙹𝚘𝚒𝚗𝚎𝚍: ${time}
┃
╠══♛ 𝙾𝚆𝙽𝙴𝚁 𝙸𝙽𝙵𝙾  ♛══╣
┃ 🧑‍💻 𝙽𝚊𝚖𝚎:   ﴾ Rocky  ﴿‏
┃ 🌐 𝙵𝙰𝙲𝙴𝙱𝙾𝙾𝙺: m.me/rocky.mcf.founder
┃ 🗺️ 𝙲𝚘𝚞𝚗𝚝𝚛𝚢: Bangladesh
┃ ✅ 𝚂𝚝𝚊𝚝𝚞𝚜: Active
┃ 📞 𝚆𝚑𝚊𝚝𝚜𝙰𝚙𝚙: 01621251318
┃ ✉️ 𝙴𝚖𝚊𝚒𝚕: rocky262837266@gmail.com
┃ 🧵 𝚃𝚎𝚕𝚎𝚐𝚛𝚊𝚖: T.ME/rocky_chowdhury_mcf_founder
┃ 💡 𝚃𝚒𝚙: Type #help to see all commands!
╚════════════════════╝`, targetThread);

        count++;
      } catch (e) {
        console.log("[pending] approve failed:", targetThread, e && e.message ? e.message : e);
      }
    }
    return message.reply(getLang("approveSuccess", count));
  },

  onStart: async function ({ api, event, message, getLang, commandName }) {
    try {
      const spam = (await api.getThreadList(100, null, ["OTHER"])) || [];
      const pending = (await api.getThreadList(100, null, ["PENDING"])) || [];

      // merge both lists, no duplicates
      const seen = new Set();
      const list = [...spam, ...pending].filter(group => {
        if (!group || !group.isSubscribed || !group.isGroup) return false;
        if (seen.has(group.threadID)) return false;
        seen.add(group.threadID);
        return true;
      });

      if (list.length === 0)
        return message.reply(getLang("returnListClean"));

      let msg = "", index = 1;
      for (const item of list) msg += `${index++}/ ${item.name || item.threadName || "Unnamed Group"} (${item.threadID})\n`;

      const info = await message.reply(getLang("returnListPending", list.length, msg));
      if (info && info.messageID) {
        global.GoatBot.onReply.set(info.messageID, {
          commandName,
          messageID: info.messageID,
          author: event.senderID,
          pending: list
        });
      }
    } catch (e) {
      return message.reply(getLang("cantGetPendingList"));
    }
  }
};
