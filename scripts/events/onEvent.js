const log = console;

module.exports = {
config: {
name: "onEvent",
version: "1.2",
author: "NTKhang",
description: "Run all loaded event handlers",
category: "events"
},

onStart: async ({
	api,
	args,
	message,
	event,
	threadsData,
	usersData,
	dashBoardData,
	threadModel,
	userModel,
	dashBoardModel,
	role,
	commandName
}) => {
	// Get the latest event list every time
	const allOnEvent = global.GoatBot?.onEvent || [];

	for (const item of allOnEvent) {
		if (!item || typeof item === "string")
			continue;

		if (typeof item.onStart !== "function")
			continue;

		try {
			await item.onStart({
				api,
				args,
				message,
				event,
				threadsData,
				usersData,
				dashBoardData,
				threadModel,
				userModel,
				dashBoardModel,
				role,
				commandName
			});
		}
		catch (err) {
			log.error(
				`[ON EVENT ERROR] ${item.config?.name || "Unknown"}:`,
				err
			);
		}
	}
}

};
