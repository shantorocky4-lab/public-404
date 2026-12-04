const { getTime, drive } = global.utils;
// ───────────── Settings ─────────────
// Messenger effects for the welcome message (same kind uptime.js uses). One is picked at random each time.
// Available: avatar_love, avatar_laugh, avatar_anger, avatar_cry,
//            love, gift_wrap, celebration, fire, halloween, nom_nom_dash, new_years, valentines_day, anti_valentines
// Use [] to turn the effect off.
const WELCOME_EFFECTS = ["avatar_love", "avatar_laugh"];
const pickEffect = () => WELCOME_EFFECTS.length ? WELCOME_EFFECTS[Math.floor(Math.random() * WELCOME_EFFECTS.length)] : undefined;

// Messenger has no real bold, so A-Z a-z 0-9 are turned into Unicode bold letters (𝐀𝐁𝐂 𝐚𝐛𝐜 𝟏𝟐𝟑)
function bold(str) {
	return Array.from(String(str)).map(ch => {
		const c = ch.codePointAt(0);
		if (c >= 65 && c <= 90) return String.fromCodePoint(0x1D400 + c - 65);   // A-Z
		if (c >= 97 && c <= 122) return String.fromCodePoint(0x1D41A + c - 97);  // a-z
		if (c >= 48 && c <= 57) return String.fromCodePoint(0x1D7CE + c - 48);   // 0-9
		return ch;
	}).join("");
}

if (!global.temp.welcomeEvent)
	global.temp.welcomeEvent = {};

module.exports = {
	config: {
		name: "welcome",
		version: "1.9",
		author: "Roc Ky",
		category: "events"
	},

	langs: {
		vi: {
			session1: "sáng",
			session2: "trưa",
			session3: "chiều",
			session4: "tối",
			welcomeMessage: "Cảm ơn bạn đã mời tôi vào nhóm!\nPrefix bot: %1\nĐể xem danh sách lệnh hãy nhập: %1help",
			multiple1: "bạn",
			multiple2: "các bạn",
			defaultWelcomeMessage: "Xin chào {userName}.\nChào mừng bạn đến với {boxName}.\nChúc bạn có buổi {session} vui vẻ!"
		},
		en: {
			session1: "morning",
			session2: "noon",
			session3: "afternoon",
			session4: "evening",
			welcomeMessage: "Thank you for inviting me to the group!\nBot prefix: %1\nTo view the list of commands, please enter: %1help",
			multiple1: "you",
			multiple2: "you guys",
			defaultWelcomeMessage: `Hello {userName}.\nWelcome {multiple} to the chat group: {boxName}\nHave a nice {session} 😊`
		}
	},

	onStart: async ({ threadsData, message, event, api, getLang }) => {
		if (event.logMessageType == "log:subscribe")
			return async function () {
				const hours = getTime("HH");
				const { threadID } = event;
				const { nickNameBot } = global.GoatBot.config;
				const prefix = global.utils.getPrefix(threadID);
				const dataAddedParticipants = event.logMessageData.addedParticipants;
				// if new member is bot
				if (dataAddedParticipants.some((item) => item.userFbId == api.getCurrentUserID())) {
					if (nickNameBot)
						api.changeNickname(nickNameBot, threadID, api.getCurrentUserID());
					return message.send({
						body: [
							`🎀🌸🌷 ${bold("THANKS FOR ADDING ME")} 🌷🌸🎀`,
							`🧸 ${bold("PREFIX")} ➜ ${bold(prefix)} 💖`,
							`🫶 ${bold("TYPE")} ${bold(prefix + "help")} ${bold("TO SEE COMMANDS")} 🦋✨`
						].join("\n"),
						effect: pickEffect()
					});
				}
				// if new member:
				if (!global.temp.welcomeEvent[threadID])
					global.temp.welcomeEvent[threadID] = {
						joinTimeout: null,
						dataAddedParticipants: []
					};

				// push new member to array
				global.temp.welcomeEvent[threadID].dataAddedParticipants.push(...dataAddedParticipants);
				// if timeout is set, clear it
				clearTimeout(global.temp.welcomeEvent[threadID].joinTimeout);

				// set new timeout
				global.temp.welcomeEvent[threadID].joinTimeout = setTimeout(async function () {
					const threadData = await threadsData.get(threadID);
					if (threadData.settings.sendWelcomeMessage == false)
						return;
					const dataAddedParticipants = global.temp.welcomeEvent[threadID].dataAddedParticipants;
					const dataBanned = threadData.data.banned_ban || [];
					const threadName = threadData.threadName;
					const userName = [],
						mentions = [];
					let multiple = false;

					if (dataAddedParticipants.length > 1)
						multiple = true;

					for (const user of dataAddedParticipants) {
						if (dataBanned.some((item) => item.id == user.userFbId))
							continue;
						userName.push(user.fullName);
						mentions.push({
							tag: user.fullName,
							id: user.userFbId
						});
					}
					// {userName}:   name of new member
					// {multiple}:
					// {boxName}:    name of group
					// {threadName}: name of group
					// {session}:    session of day
					if (userName.length == 0) return;
					const sessionText =
						hours <= 10 ? "MORNING"
							: hours <= 12 ? "NOON"
								: hours <= 18 ? "AFTERNOON"
									: "EVENING";
					const form = {};

					if (threadData.data.welcomeMessage) {
						// custom text set with the "setwelcome" command: keep it exactly as the admin wrote it
						let welcomeMessage = threadData.data.welcomeMessage;
						if (welcomeMessage.match(/\{userNameTag\}/g))
							form.mentions = mentions;
						form.body = welcomeMessage
							.replace(/\{userName\}|\{userNameTag\}/g, userName.join(", "))
							.replace(/\{boxName\}|\{threadName\}/g, threadName)
							.replace(/\{multiple\}/g, multiple ? getLang("multiple2") : getLang("multiple1"))
							.replace(/\{session\}/g, sessionText.toLowerCase());
					}
					else {
						// default cute welcome. The name is left plain and tagged, so the member gets a notification
						form.mentions = mentions;
						form.body = [
							`🎀🌸🌷 ${bold("WELCOME")} 🌷🌸🎀`,
							`🧸 ${userName.join(", ")} 💖`,
							`🫶 ${bold("JOINED")} ${bold(threadName || "THE GROUP")} 🦋`,
							`✨ ${bold("HAVE A NICE " + sessionText)} 🎀`
						].join("\n");
					}
					const effect = pickEffect();
					if (effect)
						form.effect = effect;

					if (threadData.data.welcomeAttachment) {
						const files = threadData.data.welcomeAttachment;
						const attachments = files.reduce((acc, file) => {
							acc.push(drive.getFile(file, "stream"));
							return acc;
						}, []);
						form.attachment = (await Promise.allSettled(attachments))
							.filter(({ status }) => status == "fulfilled")
							.map(({ value }) => value);
					}
					delete global.temp.welcomeEvent[threadID];
					try {
						await api.sendMessage(form, threadID);
					}
					catch (err) {
						// if the effect is rejected, send the same welcome without it
						if (form.effect) {
							delete form.effect;
							await api.sendMessage(form, threadID);
						}
					}
				}, 1500);
			};
	}
};
