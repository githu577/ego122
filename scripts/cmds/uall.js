
module.exports = {
	config: {
		name: "uall",
		version: "1.0",
		author: "Hamim Developer",
		countDown: 30,
		role: 2,
		description: {
			en: "Unsend bot messages"
		},
		category: "box chat",
		guide: {
			en: "Type -uall to unsend tracked bot messages"
		}
	},

	onStart: async function ({ message, event, api }) {
		const threadID = event.threadID;

		// Only messages tracked by this command can be removed.
		const ids = global.GoatBot?.sentMessageIDs?.[threadID] || [];

		if (!ids.length)
			return message.reply("❌ কোনো সংরক্ষিত Bot message ID পাওয়া যায়নি!");

		let deleted = 0;

		for (const id of [...ids]) {
			try {
				await api.unsendMessage(id);
				deleted++;
			} catch (e) {}
		}

		global.GoatBot.sentMessageIDs[threadID] = [];

		return message.reply(
			`✅ ${deleted} টি Bot message Unsend হয়েছে!`
		);
	}
};
ualluall
