const { config } = global.GoatBot;
const { writeFileSync } = require("fs-extra");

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
const footer = `\n${line}\n🎀 ${bold("Author")}: ${bold(AUTHOR)} 🐼🌸`;

// 🧸 Cute emoji mix (🐼🎀 beshi)
const pets = ["🐼", "🎀", "🐼", "🧸", "🎀", "🌸", "🐼", "🦋", "🎀", "🍓"];
const ends = ["🎀", "🐼", "💖", "🎀", "🌸", "🐼"];

// 🐼 User list formatter
const fmt = (list) =>
	list
		.map(({ uid, name }, i) => `${pets[i % pets.length]} ${bold(name || "Unknown User")} (${bold(uid)}) ${ends[i % ends.length]}`)
		.join("\n");

const fmtIds = (ids) =>
	ids.map((uid, i) => `${pets[i % pets.length]} ${bold(uid)} ${ends[i % ends.length]}`).join("\n");

// safe name lookup: never throws, falls back to "Unknown User"
const withNames = (usersData, uids) =>
	Promise.all(uids.map(async (uid) => {
		try { return { uid, name: await usersData.getName(uid) }; }
		catch (e) { return { uid, name: "Unknown User" }; }
	}));

// collect target uids: @mention > reply > numeric ids (unique, as strings)
const getUids = (event, args) => {
	let uids = [];
	if (event.mentions && Object.keys(event.mentions).length > 0)
		uids = Object.keys(event.mentions);
	else if (event.messageReply)
		uids = [event.messageReply.senderID];
	else
		uids = args.slice(1).filter(arg => /^\d+$/.test(arg));
	return [...new Set(uids.map(String))];
};

// ✨ Avatar effects only (same 4 as uptime.js / effect.js).
// Every reply of this command is sent as a text message with one of them;
// if Messenger refuses the effect, the same text is sent plain.
const avatarEffects = ["avatar_love", "avatar_anger", "avatar_laugh", "avatar_cry"];
const say = async (message, body) => {
	const effect = avatarEffects[Math.floor(Math.random() * avatarEffects.length)];
	let sent;
	try { sent = await message.reply({ body, effect }); } catch (e) { }
	if (!sent) sent = await message.reply(body);
	return sent;
};

const usageText = (prefix) =>
	`🐼🎀 ${bold("ADMIN MANAGER")} 🎀🐼\n${line}\n\n` +
	`🎀 ${prefix}${bold("admin add")} <uid | @tag | reply>\n   🐼 ${bold("Add admin role")}\n\n` +
	`🧸 ${prefix}${bold("admin remove")} <uid | @tag | reply>\n   🌸 ${bold("Remove admin role")}\n\n` +
	`🦋 ${prefix}${bold("admin list")}\n   🍓 ${bold("Show all admins")}` + footer;

const saveConfig = () => writeFileSync(global.client.dirConfig, JSON.stringify(config, null, 2));

module.exports = {
	config: {
		name: "admin",
		version: "2.5",
		author: "Rocky Chowdhury",
		countDown: 5,
		role: 2,
		description: {
			vi: "Thêm, xóa, sửa quyền admin",
			en: "🐼 Add, remove, edit admin role 🎀"
		},
		category: "box chat",
		guide: {
			vi: '   {pn} [add | -a] <uid | @tag>: Thêm quyền admin cho người dùng'
				+ '\n	  {pn} [remove | -r] <uid | @tag>: Xóa quyền admin của người dùng'
				+ '\n	  {pn} [list | -l]: Liệt kê danh sách admin',
			en: '🎀 {pn} [add | -a] <uid | @tag | reply>: 🐼 Add admin role for user 🌸'
				+ '\n	  🎀 {pn} [remove | -r] <uid | @tag | reply>: 🐼 Remove admin role of user 🧸'
				+ '\n	  🎀 {pn} [list | -l]: 🐼 List all admins 🦋'
		}
	},

	langs: {
		vi: {
			added: "✅ | Đã thêm quyền admin cho %1 người dùng:\n%2",
			alreadyAdmin: "\n⚠️ | %1 người dùng đã có quyền admin từ trước rồi:\n%2",
			missingIdAdd: "⚠️ | Vui lòng nhập ID hoặc tag người dùng muốn thêm quyền admin",
			removed: "✅ | Đã xóa quyền admin của %1 người dùng:\n%2",
			notAdmin: "⚠️ | %1 người dùng không có quyền admin:\n%2",
			missingIdRemove: "⚠️ | Vui lòng nhập ID hoặc tag người dùng muốn xóa quyền admin",
			listAdmin: "👑 | Danh sách admin:\n%1"
		},
		en: {
			added: `🐼🎀 ${bold("Admin Role Added")} 🎀🐼\n${line}\n\n🐼 ${bold("Added admin role for")} %1 ${bold("users")} 🎀\n\n%2` + footer,
			alreadyAdmin: `\n\n🎀 %1 ${bold("users already have admin role")} 🐼\n\n%2` + footer,
			missingIdAdd: `🐼🎀 ${bold("Please enter ID or tag user to add admin role")} 🎀🐼`,
			removed: `🐼🎀 ${bold("Admin Role Removed")} 🎀🐼\n${line}\n\n🐼 ${bold("Removed admin role of")} %1 ${bold("users")} 🎀\n\n%2` + footer,
			notAdmin: `\n\n🎀 %1 ${bold("users don't have admin role")} 🐼\n\n%2` + footer,
			missingIdRemove: `🐼🎀 ${bold("Please enter ID or tag user to remove admin role")} 🎀🐼`,
			listAdmin: `🐼🎀 ${bold("List of Admins")} 🎀🐼\n${line}\n\n🧸 ${bold("Total")}: %2 💖\n\n%1` + footer
		}
	},

	onStart: async function ({ message, args, usersData, event, getLang }) {
		// 🔒 Author lock: author change korle command kaj korbe na
		if (module.exports.config.author !== AUTHOR) {
			return say(message, 
				`🐼🎀 ${bold("Author Changed Detected!")} 🎀🐼\n${line}\n🔒 ${bold("This command is locked.")} 🐼\n🎀 ${bold("Original Author")}: ${bold(AUTHOR)} 🐼\n${line}\n🐼 ${bold("Please restore the original author name.")} 🎀`
			);
		}

		switch (args[0]) {
			case "add":
			case "-a": {
				const uids = getUids(event, args);
				if (uids.length === 0)
					return say(message, getLang("missingIdAdd"));

				const adminIds = uids.filter(uid => config.adminBot.map(String).includes(uid));
				const notAdminIds = uids.filter(uid => !adminIds.includes(uid));

				config.adminBot.push(...notAdminIds);
				const names = await withNames(usersData, notAdminIds);
				if (notAdminIds.length > 0) saveConfig();
				return say(message, 
					(notAdminIds.length > 0 ? getLang("added", notAdminIds.length, fmt(names)) : "")
					+ (adminIds.length > 0 ? getLang("alreadyAdmin", adminIds.length, fmtIds(adminIds)) : "")
				);
			}
			case "remove":
			case "-r": {
				const uids = getUids(event, args);
				if (uids.length === 0)
					return say(message, getLang("missingIdRemove"));

				const adminIds = uids.filter(uid => config.adminBot.map(String).includes(uid));
				const notAdminIds = uids.filter(uid => !adminIds.includes(uid));

				const names = await withNames(usersData, adminIds);
				for (const uid of adminIds) {
					const idx = config.adminBot.findIndex(id => String(id) === uid);
					if (idx !== -1) config.adminBot.splice(idx, 1);
				}
				if (adminIds.length > 0) saveConfig();
				return say(message, 
					(adminIds.length > 0 ? getLang("removed", adminIds.length, fmt(names)) : "")
					+ (notAdminIds.length > 0 ? getLang("notAdmin", notAdminIds.length, fmtIds(notAdminIds)) : "")
				);
			}
			case "list":
			case "-l": {
				const names = await withNames(usersData, config.adminBot.map(String));
				return say(message, getLang("listAdmin", fmt(names), names.length));
			}
			default:
				return say(message, usageText(global.utils.getPrefix(event.threadID)));
		}
	}
};
