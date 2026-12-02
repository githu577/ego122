
const { getTime, drive } = global.utils;

if (!global.temp.welcomeEvent)
	global.temp.welcomeEvent = {};

module.exports = {
	config: {
		name: "welcome",
		version: "1.8",
		author: "Hamim Developer",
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
			defaultWelcomeMessage: "Xin chào {userNameTag}.\nChào mừng bạn đến với {boxName}."
		},

		en: {
			session1: "morning",
			session2: "noon",
			session3: "afternoon",
			session4: "evening",

			welcomeMessage: `╔═════════════════╗
       📥 ɪɴᴠɪᴛᴀᴛɪᴏɴ ᴀᴄᴄᴇᴘᴛᴇᴅ
╚═════════════════╝
━━━━━━━━━━━━━━━━━━
✨ ᴘʀᴇꜰɪx: [ %1 ]
📖 ᴛʏᴘᴇ [ %1ʜᴇʟᴘ ] ᴛᴏ ꜱᴇᴇ ᴍʏ ᴍᴇɴᴜ

『 ᴛʜᴀɴᴋ ʏᴏᴜ ꜰᴏʀ ᴀᴅᴅɪɴɢ ᴍᴇ! 』`,

			multiple1: "you",
			multiple2: "you guys",

			defaultWelcomeMessage: `『 ᴡᴇʟᴄᴏᴍᴇ ᴛᴏ ᴛʜᴇ ɴɪɢʜᴛᴍᴀʀᴇ 』
━━━━━━━━━━━━━━━━━━
👋 ʜᴇʟʟᴏ, {userNameTag}!
🏘️ ᴡᴇʟᴄᴏᴍᴇ ᴛᴏ: {boxName}
🕒 ʜᴀᴠᴇ ᴀ ɢᴏᴏᴅ {session}

[ 📝 ɴᴏᴛᴇ: ᴘʟᴇᴀꜱᴇ ʀᴇᴀᴅ ᴛʜᴇ ɢʀᴏᴜᴘ ʀᴜʟᴇꜱ ᴄᴀʀᴇꜰᴜʟʟʏ ]`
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

				// BOT ADDED
				if (dataAddedParticipants.some(
					item => item.userFbId == api.getCurrentUserID()
				)) {
					if (nickNameBot)
						api.changeNickname(
							nickNameBot,
							threadID,
							api.getCurrentUserID()
						);

					return message.send(getLang("welcomeMessage", prefix));
				}

				// NEW MEMBER
				if (!global.temp.welcomeEvent[threadID])
					global.temp.welcomeEvent[threadID] = {
						joinTimeout: null,
						dataAddedParticipants: []
					};

				global.temp.welcomeEvent[threadID].dataAddedParticipants.push(
					...dataAddedParticipants
				);

				clearTimeout(
					global.temp.welcomeEvent[threadID].joinTimeout
				);

				global.temp.welcomeEvent[threadID].joinTimeout =
					setTimeout(async function () {

						const threadData = await threadsData.get(threadID);

						if (threadData.settings.sendWelcomeMessage == false) {
							delete global.temp.welcomeEvent[threadID];
							return;
						}

						const dataAddedParticipants =
							global.temp.welcomeEvent[threadID].dataAddedParticipants;

						const dataBanned = threadData.data.banned_ban || [];
						const threadName = threadData.threadName;

						const userName = [];
						const mentions = [];

						const multiple = dataAddedParticipants.length > 1;

						for (const user of dataAddedParticipants) {
							if (dataBanned.some(item => item.id == user.userFbId))
								continue;

							userName.push(user.fullName);

							mentions.push({
								tag: user.fullName,
								id: user.userFbId
							});
						}

						if (userName.length == 0) {
							delete global.temp.welcomeEvent[threadID];
							return;
						}

						let {
							welcomeMessage = getLang("defaultWelcomeMessage")
						} = threadData.data;

						const form = {
							mentions: welcomeMessage.match(/\{userNameTag\}/g)
								? mentions
								: null
						};

						welcomeMessage = welcomeMessage
							.replace(
								/\{userName\}|\{userNameTag\}/g,
								userName.join(", ")
							)
							.replace(
								/\{boxName\}|\{threadName\}/g,
								threadName
							)
							.replace(
								/\{multiple\}/g,
								multiple
									? getLang("multiple2")
									: getLang("multiple1")
							)
							.replace(
								/\{session\}/g,
								hours <= 10
									? getLang("session1")
									: hours <= 12
										? getLang("session2")
										: hours <= 18
											? getLang("session3")
											: getLang("session4")
							);

						form.body = welcomeMessage;

						// WELCOME ATTACHMENT
						if (threadData.data.welcomeAttachment) {
							const files = threadData.data.welcomeAttachment;

							const attachments = files.map(file =>
								drive.getFile(file, "stream")
							);

							form.attachment = (await Promise.allSettled(attachments))
								.filter(({ status }) => status == "fulfilled")
								.map(({ value }) => value);
						}

						await message.send(form);

						delete global.temp.welcomeEvent[threadID];

					}, 1500);
			};
	}
};
