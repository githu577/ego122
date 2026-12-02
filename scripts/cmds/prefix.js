const fs = require("fs-extra");
const moment = require("moment-timezone");

const getStreamFromURL = global.utils.getStreamFromURL;

const gifList = [
	"https://i.postimg.cc/7hjs8H2n/nxai-prefix.gif"
];

const getRandomGif = () =>
	gifList[Math.floor(Math.random() * gifList.length)];

const delay = ms =>
	new Promise(resolve => setTimeout(resolve, ms));

async function egoLoading(message) {
	const bars = [
		["⚡ 𝐈𝐍𝐈𝐓𝐈𝐀𝐋𝐈𝐙𝐈𝐍𝐆...", "▰▰▱▱▱▱▱▱▱▱ 20%"],
		["🌐 𝐂𝐎𝐍𝐍𝐄𝐂𝐓𝐈𝐍𝐆...", "▰▰▰▰▱▱▱▱▱▱ 40%"],
		["🔍 𝐂𝐇𝐄𝐂𝐊𝐈𝐍𝐆 𝐃𝐀𝐓𝐀...", "▰▰▰▰▰▰▱▱▱▱ 60%"],
		["⚙️ 𝐋𝐎𝐀𝐃𝐈𝐍𝐆...", "▰▰▰▰▰▰▰▰▱▱ 80%"],
		["✅ 𝐒𝐘𝐒𝐓𝐄𝐌 𝐑𝐄𝐀𝐃𝐘!", "▰▰▰▰▰▰▰▰▰▰ 100%"]
	];

	const info = await message.reply(
		"🔥 𝐄𝐆𝐎 𝐏𝐑𝐄𝐅𝐈𝐗\n\n" +
		bars[0][0] + "\n" + bars[0][1]
	);

	if (!info || !info.messageID || typeof global.api?.editMessage !== "function")
		return info;

	for (let i = 1; i < bars.length; i++) {
		await delay(500);
		try {
			await global.api.editMessage(
				"🔥 𝐄𝐆𝐎 𝐏𝐑𝐄𝐅𝐈𝐗\n\n" +
				bars[i][0] + "\n" + bars[i][1],
				info.messageID
			);
		}
		catch (err) {
			break;
		}
	}

	await delay(400);
	return info;
}

module.exports = {
	config: {
		name: "prefix",
		version: "5.0",
		author: "EGO",
		countDown: 5,
		role: 0,
		description: "Change and show bot prefix",
		category: "system"
	},

	langs: {
		en: {
			usage: "❌ Usage: prefix <newPrefix> | prefix reset | prefix <newPrefix> -g",
			reset: "✅ Prefix reset successful!\nSystem prefix: %1",
			onlyAdmin: "⛔ Only bot admin can change global prefix.",
			confirmGlobal: "⚙️ Global prefix change requested.\nReact to confirm.",
			confirmThisThread: "🛠️ Group prefix change requested.\nReact to confirm.",
			successGlobal: "✅ Global prefix changed!\nNew prefix: %1",
			successThisThread: "✅ Group prefix changed!\nNew prefix: %1"
		}
	},

	onStart: async function ({
		message,
		role,
		args,
		commandName,
		event,
		threadsData,
		getLang
	}) {
		if (!args[0])
			return message.reply(getLang("usage"));

		const setGlobal = args[1] === "-g";

		if (setGlobal && role < 2)
			return message.reply(getLang("onlyAdmin"));

		const loadingInfo = await egoLoading(message);

		const removeLoading = async () => {
			if (loadingInfo?.messageID && typeof message.unsend === "function") {
				try {
					await message.unsend(loadingInfo.messageID);
				}
				catch (e) {}
			}
		};

		if (args[0] === "reset") {
			await threadsData.set(
				event.threadID,
				null,
				"data.prefix"
			);
			await removeLoading();

			return message.reply(
				getLang("reset", global.GoatBot.config.prefix)
			);
		}

		const newPrefix = args[0];

		const confirmMsg = setGlobal
			? getLang("confirmGlobal")
			: getLang("confirmThisThread");

		let attachment;
		try {
			attachment = await getStreamFromURL(getRandomGif());
		}
		catch (e) {
			attachment = null;
		}

		await removeLoading();

		message.reply({
			body: confirmMsg,
			...(attachment ? { attachment } : {})
		}, (err, info) => {
			if (err || !info) return;

			global.GoatBot.onReaction.set(info.messageID, {
				commandName,
				author: event.senderID,
				newPrefix,
				setGlobal
			});
		});
	},

	onReaction: async function ({
		event,
		message,
		threadsData,
		Reaction,
		getLang
	}) {
		if (event.userID !== Reaction.author)
			return;

		global.GoatBot.onReaction.delete(event.messageID);

		if (Reaction.setGlobal) {
			global.GoatBot.config.prefix = Reaction.newPrefix;

			fs.writeFileSync(
				global.client.dirConfig,
				JSON.stringify(global.GoatBot.config, null, 2)
			);

			return message.reply(
				getLang("successGlobal", Reaction.newPrefix)
			);
		}

		await threadsData.set(
			event.threadID,
			Reaction.newPrefix,
			"data.prefix"
		);

		return message.reply(
			getLang("successThisThread", Reaction.newPrefix)
		);
	},

	onChat: async function ({
		event,
		message
	}) {
		if (
			!event.body ||
			event.body.toLowerCase() !== "prefix"
		) return;

		const systemPrefix = global.GoatBot.config.prefix;

		const time = moment()
			.tz("Asia/Dhaka")
			.format("hh:mm A");

		let attachment;
		try {
			attachment = await getStreamFromURL(getRandomGif());
		}
		catch (e) {
			attachment = null;
		}

		return message.reply({
			body:
`PREFIX: ${systemPrefix}
TIME: ${time}
CREATE BY EGO`,
			...(attachment ? { attachment } : {})
		});
	}
};
