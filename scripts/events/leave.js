
const { getTime, drive } = global.utils;

module.exports = {
	config: {
		name: "leave",
		version: "1.5",
		author: "Hamim Developer",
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

			defaultLeaveMessage: `╔══════════════════╗
       📤 ɢᴏᴏᴅʙʏᴇ ɴᴏᴛɪᴄᴇ
╚══════════════════╝

👤 ᴍᴇᴍʙᴇʀ: {userNameTag}

💬 ꜱᴛᴀᴛᴜꜱ: {type} {boxName}

🕒 ᴛɪᴍᴇ: {time}
🌙 ꜱᴇꜱꜱɪᴏɴ: {session}

━━━━━━━━━━━━━━━━━━
『 ᴛʜᴀɴᴋꜱ ꜰᴏʀ ʙᴇɪɴɢ ᴡɪᴛʜ ᴜꜱ 』
━━━━━━━━━━━━━━━━━━

⚡ ᴘᴏᴡᴇʀᴇᴅ ʙʏ ʜᴀᴍɪᴍ ᴅᴇᴠᴇʟᴏᴘᴇʀ`
		}
	},

	onStart: async ({
		threadsData,
		message,
		event,
		api,
		usersData,
		getLang
	}) => {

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
						userName = (
							await api.getUserInfo(leftParticipantFbId)
						)[leftParticipantFbId]?.name;
					}
					catch (e) {
						userName = null;
					}
				}

				userName = userName || String(leftParticipantFbId);

				let {
					leaveMessage = getLang("defaultLeaveMessage")
				} = threadData.data;

				const form = {
					mentions: leaveMessage.includes("{userNameTag}")
						? [{
							tag: userName,
							id: leftParticipantFbId
						}]
						: null
				};

				const leaveType =
					leftParticipantFbId == event.author
						? getLang("leaveType1")
						: getLang("leaveType2");

				const session =
					hours <= 10
						? getLang("session1")
						: hours <= 12
							? getLang("session2")
							: hours <= 18
								? getLang("session3")
								: getLang("session4");

				leaveMessage = leaveMessage
					.replace(/\{userName\}|\{userNameTag\}/g, userName)
					.replace(/\{type\}/g, leaveType)
					.replace(/\{threadName\}|\{boxName\}/g, threadName)
					.replace(/\{time\}/g, hours)
					.replace(/\{session\}/g, session);

				form.body = leaveMessage;

				// LEAVE ATTACHMENT
				if (threadData.data.leaveAttachment) {
					const files = threadData.data.leaveAttachment;

					const attachments = files.map(file =>
						drive.getFile(file, "stream")
					);

					form.attachment = (
						await Promise.allSettled(attachments)
					)
						.filter(({ status }) => status == "fulfilled")
						.map(({ value }) => value);
				}

				await message.send(form);
			};
	}
};
