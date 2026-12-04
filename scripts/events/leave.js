const { getTime, drive } = global.utils;

// ───────────── Settings ─────────────
// Messenger effects (same kind uptime.js uses). One is picked at random each time.
// Available: avatar_love, avatar_laugh, avatar_anger, avatar_cry,
//            love, gift_wrap, celebration, fire, halloween, nom_nom_dash, new_years, valentines_day, anti_valentines
// Use [] to turn the effect off.
const LEFT_EFFECTS = ["avatar_cry"];     // member left by himself
const KICKED_EFFECTS = ["avatar_anger"]; // member was kicked
const pick = (list) => list.length ? list[Math.floor(Math.random() * list.length)] : undefined;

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

module.exports = {
	config: {
		name: "leave",
		version: "1.5",
		author: "Roc Ky",
		category: "events"
	},

	langs: {
		vi: {
			session1: "sáng",
			session2: "trưa",
			session3: "chiều",
			session4: "tối",
			leaveType1: "tự rời",
			leaveType2: "bị kick",
			defaultLeaveMessage: "{userName} đã {type} khỏi nhóm"
		},
		en: {
			session1: "morning",
			session2: "noon",
			session3: "afternoon",
			session4: "evening",
			leaveType1: "left",
			leaveType2: "was kicked from",
			defaultLeaveMessage: "{userName} {type} the group"
		}
	},

	onStart: async ({ threadsData, message, event, api, usersData, getLang }) => {
		if (event.logMessageType == "log:unsubscribe")
			return async function () {
				const { threadID } = event;
				const threadData = await threadsData.get(threadID);
				if (!threadData.settings.sendLeaveMessage)
					return;
				const { leftParticipantFbId } = event.logMessageData;
				if (leftParticipantFbId == api.getCurrentUserID())
					return;
				const hours = getTime("HH");

				const threadName = threadData.threadName;
				let userName = await usersData.getName(leftParticipantFbId);
				if (!userName) {
					try {
						userName = (await api.getUserInfo(leftParticipantFbId))[leftParticipantFbId]?.name;
					}
					catch (e) {
						userName = null;
					}
				}
				userName = userName || String(leftParticipantFbId);

				// {userName}   : name of the user who left the group
				// {type}       : type of the message (leave)
				// {boxName}    : name of the box
				// {threadName} : name of the box
				// {time}       : time
				// {session}    : session

				const isLeft = leftParticipantFbId == event.author; // true = left by himself, false = kicked
				const sessionText =
					hours <= 10 ? "MORNING"
						: hours <= 12 ? "NOON"
							: hours <= 18 ? "AFTERNOON"
								: "EVENING";
				const form = {};

				if (threadData.data.leaveMessage) {
					// custom text set with the "setleave" command: keep it exactly as the admin wrote it
					const leaveMessage = threadData.data.leaveMessage;
					if (leaveMessage.match(/\{userNameTag\}/g))
						form.mentions = [{ id: leftParticipantFbId, tag: userName }];
					form.body = leaveMessage
						.replace(/\{userName\}|\{userNameTag\}/g, userName)
						.replace(/\{type\}/g, isLeft ? getLang("leaveType1") : getLang("leaveType2"))
						.replace(/\{threadName\}|\{boxName\}/g, threadName)
						.replace(/\{time\}/g, hours)
						.replace(/\{session\}/g, sessionText.toLowerCase());
				}
				else if (isLeft) {
					// default cute message: member left by himself
					form.body = [
						`🎀🌸🌷 ${bold("GOODBYE")} 🌷🌸🎀`,
						`🥺 ${bold(userName)} ${bold("LEFT THE GROUP")} 💔`,
						`🫶 ${bold("WE WILL MISS YOU")} 🦋✨`,
						`🧸 ${bold("TAKE CARE POOKIE")} 🎀`
					].join("\n");
				}
				else {
					// default cute message: member was kicked
					form.body = [
						`🎀🌸🌷 ${bold("BYE BYE")} 🌷🌸🎀`,
						`😾 ${bold(userName)} ${bold("WAS KICKED FROM THE GROUP")} 💔`,
						`🫶 ${bold("FOLLOW THE RULES NEXT TIME")} 🦋✨`
					].join("\n");
				}

				const effect = pick(isLeft ? LEFT_EFFECTS : KICKED_EFFECTS);
				if (effect)
					form.effect = effect;

				if (threadData.data.leaveAttachment) {
					const files = threadData.data.leaveAttachment;
					const attachments = files.reduce((acc, file) => {
						acc.push(drive.getFile(file, "stream"));
						return acc;
					}, []);
					form.attachment = (await Promise.allSettled(attachments))
						.filter(({ status }) => status == "fulfilled")
						.map(({ value }) => value);
				}
				try {
					await api.sendMessage(form, threadID);
				}
				catch (err) {
					// if the effect is rejected, send the same message without it
					if (form.effect) {
						delete form.effect;
						await api.sendMessage(form, threadID);
					}
				}
			};
	}
};
