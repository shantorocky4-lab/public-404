const axios = require("axios");
const { getPrefix } = global.utils;
const { commands, aliases } = global.GoatBot;

// 🎀 Bold text converter (A-Z, a-z, 0-9 → 𝐁𝐨𝐥𝐝) 🐼
const bold = (text) =>
	String(text).replace(/[A-Za-z0-9]/g, (c) => {
		const n = c.charCodeAt(0);
		if (n >= 65 && n <= 90) return String.fromCodePoint(0x1d400 + n - 65);
		if (n >= 97 && n <= 122) return String.fromCodePoint(0x1d41a + n - 97);
		return String.fromCodePoint(0x1d7ce + n - 48);
	});

const line = "🐼🎀━━━━━━━━━━━━━━🎀🐼";
const thin = "🌸─────────────────🌸";

// 🧸 Cute emoji mix
const pets = ["🐼", "🎀", "🧸", "🌸", "🦋", "🍓", "💖", "🐰", "🍭", "✨"];
const catEmoji = {
	"INFO": "📖", "UTILITY": "🧰", "IMAGE": "🖼️", "LOVE": "💕", "GAME": "🎮", "GAMES": "🎮",
	"ECONOMY": "💰", "BOX CHAT": "💬", "SUPPORTGC": "🎧", "ADMIN": "👑", "OWNER": "👑",
	"MEDIA": "🎬", "MUSIC": "🎵", "FUN": "🎉", "AI": "🤖", "CONFIG": "⚙️", "RANK": "🏆",
	"TOOLS": "🛠️", "SYSTEM": "💻", "GROUP": "👥", "CONTACTS ADMIN": "📞", "UNCATEGORIZED": "🗂️"
};
const getCategoryEmoji = (cat) => catEmoji[cat] || catEmoji[cat.replace(/[^A-Z ]/g, "").trim()] || "🎀";

// ===== Video API (random video every time) =====
// NOTE: ফাইলের নাম (video.json) আপনার repo অনুযায়ী বদলে নিন
const VIDEO_API = "https://raw.githubusercontent.com/Alvee-Evan-telegrame-bot/rv-api/main/video.json";
const FALLBACK_VIDEO = "https://files.catbox.moe/uoljwh.mp4";
let videoList = null;

async function getRandomVideo() {
	try {
		if (!videoList) {
			const res = await axios.get(VIDEO_API, { timeout: 10000 });
			let data = res.data;
			if (typeof data === "string") data = JSON.parse(data);
			if (!Array.isArray(data)) data = data.videos || data.data || Object.values(data);
			videoList = data
				.map(v => (typeof v === "string" ? v : v.url || v.video || v.link))
				.filter(Boolean);
		}
		if (!videoList.length) return FALLBACK_VIDEO;
		return videoList[Math.floor(Math.random() * videoList.length)];
	} catch (err) {
		return FALLBACK_VIDEO;
	}
}

function levenshteinDistance(a, b) {
	const matrix = Array(b.length + 1).fill(0).map(() => Array(a.length + 1).fill(0));
	for (let i = 0; i <= a.length; i++) matrix[0][i] = i;
	for (let j = 0; j <= b.length; j++) matrix[j][0] = j;
	for (let j = 1; j <= b.length; j++) {
		for (let i = 1; i <= a.length; i++) {
			const cost = a[i - 1] === b[j - 1] ? 0 : 1;
			matrix[j][i] = Math.min(
				matrix[j][i - 1] + 1,
				matrix[j - 1][i] + 1,
				matrix[j - 1][i - 1] + cost
			);
		}
	}
	return matrix[b.length][a.length];
}

function getClosestCommand(name) {
	const lower = name.toLowerCase();
	let best = null, dist = Infinity;
	for (const cmd of commands.keys()) {
		const d = levenshteinDistance(lower, cmd.toLowerCase());
		if (d < dist) {
			dist = d;
			best = cmd;
		}
	}
	return dist <= 3 ? best : null;
}

// GoatBot roles: 0 = everyone, 1 = group admin, 2 = bot admin
function roleTextToString(role) {
	switch (role) {
		case 0: return "All Users";
		case 1: return "Group Admins";
		case 2: return "Bot Admin";
		default: return "Unknown";
	}
}

function getDescription(c) {
	const pick = (d) => (typeof d === "string" ? d : d?.en);
	return pick(c.longDescription) || pick(c.description) || pick(c.shortDescription) || "No description.";
}

function getGuide(c, prefix) {
	const g = typeof c.guide === "string" ? c.guide : c.guide?.en;
	return g ? g.replace(/{pn}/g, `${prefix}${c.name}`) : "No usage.";
}

// send text + random video; if the video fails, send the text only
async function replyWithVideo(message, body) {
	try {
		const helpImage = await getRandomVideo();
		const attachment = await global.utils.getStreamFromURL(helpImage);
		return await message.reply({ body, attachment });
	} catch (err) {
		return message.reply(body);
	}
}

const footer = (total, prefix) =>
	`${line}\n` +
	`🐼 ${bold("Need help with a command?")} 🎀\n` +
	`🎀 ${bold("Use")} ${prefix}${bold("help")} <${bold("command")}> 🐼\n` +
	`${thin}\n` +
	`🧸 ${bold("Total Commands")}: ${bold(total)} 🎀\n` +
	`⚡ ${bold("Prefix")}: ${prefix} 🐼\n` +
	`👑 ${bold("Creator")}: ${bold("ROCKY")} 💖\n` +
	`${line}`;

module.exports = {
	config: {
		name: "help",
		aliases: ["menu"], // must be an array in GoatBot, a plain string stops the file from loading
		version: "2.3",
		author: "rocky404",
		countDown: 5,
		role: 0,
		description: { en: "Shows all commands or details." },
		shortDescription: { en: "Shows all commands or details." },
		longDescription: { en: "Display categories, command lists or specific command info." },
		category: "info",
		guide: { en: "{pn}, {pn} [command], {pn} -c [category]" }
	},

	onStart: async function ({ message, args, event, role }) {
		const prefix = getPrefix(event.threadID);

		const categories = {};
		for (const [name, cmd] of commands) {
			if (!cmd?.config || typeof cmd.onStart !== "function") continue;
			if (cmd.config.role > role) continue;
			const cat = (cmd.config.category || "UNCATEGORIZED").toUpperCase();
			if (!categories[cat]) categories[cat] = [];
			categories[cat].push(name);
		}
		const total = Object.values(categories).reduce((n, l) => n + l.length, 0);

		const input = args.join(" ").trim();

		// ===== help -c <category> =====
		if (args[0] === "-c" && args[1]) {
			const categoryName = args.slice(1).join(" ").toUpperCase();
			if (!categories[categoryName]) {
				return message.reply(`🐼🎀 ${bold("Category")} "${categoryName}" ${bold("not found")} 🥺💔`);
			}

			const list = categories[categoryName].sort();
			let msg = `${line}\n`;
			msg += `   🎀 ${bold("CATEGORY")} ${getCategoryEmoji(categoryName)} ${bold(categoryName)} 🐼\n`;
			msg += `${line}\n\n`;
			list.forEach((cmd, i) => {
				msg += `${pets[i % pets.length]} ${bold(cmd)}\n`;
			});
			msg += `\n${footer(list.length, prefix)}`;

			return replyWithVideo(message, msg);
		}

		// ===== help (all commands) =====
		if (!input) {
			let msg = `${line}\n`;
			msg += `   🎀 ${bold("COMMAND MENU")} 🐼\n`;
			msg += `${line}\n`;

			for (const cat of Object.keys(categories).sort()) {
				msg += `\n🎀 〔 ${getCategoryEmoji(cat)} ${bold(cat)} 〕 🐼\n`;
				categories[cat].sort().forEach((cmd, i) => {
					msg += `  ${pets[i % pets.length]} ${bold(cmd)}\n`;
				});
				msg += `${thin}\n`;
			}

			msg += `\n${footer(total, prefix)}`;
			return replyWithVideo(message, msg);
		}

		// ===== help <command> =====
		const cmdName = input.toLowerCase();
		const cmd = commands.get(cmdName) || commands.get(aliases.get(cmdName));

		if (!cmd || !cmd.config) {
			const suggestion = getClosestCommand(cmdName);
			return message.reply(
				`🐼🎀 ${bold("Command")} "${cmdName}" ${bold("not found")} 🥺💔` +
				(suggestion ? `\n🎀 ${bold("Maybe you meant")}: ${bold(suggestion)} 🐼` : "")
			);
		}

		const c = cmd.config;
		const msg =
			`${line}\n` +
			`   🎀 ${bold("COMMAND INFO")} 🐼\n` +
			`${line}\n\n` +
			`🐼 ${bold("Name")}: ${bold(c.name)}\n` +
			`🎀 ${bold("Category")}: ${getCategoryEmoji((c.category || "UNCATEGORIZED").toUpperCase())} ${bold((c.category || "UNCATEGORIZED").toUpperCase())}\n` +
			`🧸 ${bold("Description")}: ${getDescription(c)}\n` +
			`🌸 ${bold("Aliases")}: ${c.aliases ? [].concat(c.aliases).join(", ") : "None"}\n` +
			`🦋 ${bold("Version")}: ${bold(c.version || "1.0")}\n` +
			`🔐 ${bold("Permission")}: ${bold(c.role)} (${roleTextToString(c.role)})\n` +
			`⏱️ ${bold("Cooldown")}: ${bold(c.countDown || 5)}s\n` +
			`👑 ${bold("Author")}: ${c.author || "Unknown"}\n` +
			`🍓 ${bold("Usage")}:\n${getGuide(c, prefix)}\n\n` +
			`${line}`;

		return message.reply(msg);
	}
};
