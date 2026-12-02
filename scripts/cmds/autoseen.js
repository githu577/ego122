module.exports = {
	config: {
		name: "autoseen",
		version: "1.0",
		author: "Hamim",
		countDown: 2,
		role: 1,
		category: "box chat",
		guide: {
			en: "{pn} [on | off]"
		}
	},

	onStart: async function ({ message, args, threadsData, event, getLang, prefix }) {
		if (!event.isGroup)
			return message.reply("❌ This command can only be used in group chats.");

		const currentState = await threadsData.get(event.threadID, "settings.autoSeen", true);
		const action = args[0]?.toLowerCase();

		let nextState;
		if (action === "on") {
			nextState = true;
		}
		else if (action === "off") {
			nextState = false;
		}
		else if (!action) {
			nextState = !currentState;
		}
		else {
			return message.reply(`❌ Invalid option. Use ${prefix}autoseen on or ${prefix}autoseen off.`);
		}

		await threadsData.set(event.threadID, nextState, "settings.autoSeen");
		return message.reply(
			nextState
				? "✅ Auto seen is now **ON** for this group."
				: "🔕 Auto seen is now **OFF** for this group."
		);
	}
};
