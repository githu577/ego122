const createFuncMessage = global.utils.message;
const handlerCheckDB = require("./handlerCheckData.js");

module.exports = (api, threadModel, userModel, dashBoardModel, globalModel, usersData, threadsData, dashBoardData, globalData) => {
	const handlerEvents = require("./handlerEvents.js")(
		api,
		threadModel,
		userModel,
		dashBoardModel,
		globalModel,
		usersData,
		threadsData,
		dashBoardData,
		globalData
	);

	return async function (event) {
		try {
			if (
				global.GoatBot.config.antiInbox == true &&
				(
					event.senderID == event.threadID ||
					event.userID == event.senderID ||
					event.isGroup == false
				)
			) return;

			const message = createFuncMessage(api, event);

			await handlerCheckDB(usersData, threadsData, event);

			const handlerChat = await handlerEvents(event, message);
			if (!handlerChat) return;

			const {
				onAnyEvent,
				onFirstChat,
				onStart,
				onChat,
				onReply,
				onEvent,
				handlerEvent,
				onReaction,
				typ,
				presence,
				read_receipt
			} = handlerChat;

			if (onAnyEvent) await onAnyEvent();

			switch (event.type) {
				case "message":
				case "message_reply":

					// AUTO TYPING: COMMAND ONLY, BEFORE REPLY
					if (
						event.type === "message" &&
						event.isGroup === true &&
						typeof event.body === "string" &&
						typeof global.GoatBot.config.prefix === "string" &&
						event.body.startsWith(global.GoatBot.config.prefix) &&
						typ
					) {
						await typ();
						await new Promise(resolve => setTimeout(resolve, 2000));
					}

					if (onFirstChat) await onFirstChat();
					if (onChat) await onChat();
					if (onStart) await onStart();
					if (onReply) await onReply();
					break;

				case "message_unsend":
					if (onFirstChat) await onFirstChat();
					if (onChat) await onChat();
					break;

				case "event":
					if (handlerEvent) await handlerEvent();
					if (onEvent) await onEvent();
					break;

				case "message_reaction":
					if (onReaction) await onReaction();
					break;

				case "typ":
					if (typ) await typ();
					break;

				case "presence":
					if (presence) await presence();
					break;

				case "read_receipt":
					if (read_receipt) await read_receipt();
					break;
			}
		}
		catch (error) {
			console.error("[HANDLER ERROR]", error);
		}
	};
};
