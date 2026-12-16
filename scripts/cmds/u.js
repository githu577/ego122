
module.exports = {
	config: {
		name: "u",
		version: "1.0",
		author: "Hamim Developer",
		countDown: 2,
		role: 0,
		description: {
			en: "Unsend bot message"
		},
		category: "box chat",
		guide: {
			en: "Reply to a bot message and type -u"
		}
	},

	onStart: async function ({ message, event, api }) {
		if (!event.messageReply)
			return message.reply("কোন SMS টা ডিলিট দিতে চাও? Reply করে -u দাও! ❤️");

		if (event.messageReply.senderID != api.getCurrentUserID())
			return message.reply("শুধু বটের SMS ডিলিট করা যাবে!");

		return message.unsend(event.messageReply.messageID);
	}
};
