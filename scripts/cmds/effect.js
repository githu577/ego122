"use strict";

const FX = [
	{ id: "love", icon: "❤️", label: "ʟσvє" },
	{ id: "fire", icon: "🔥", label: "ғιяє" },
	{ id: "celebration", icon: "🎉", label: "cєʟєвяαтισи" },
	{ id: "gift_wrap", icon: "🎁", label: "gιғт ωяαρ" },
	{ id: "avatar_love", icon: "🥰", label: "αvαтαя ʟσvє", solo: true },
	{ id: "avatar_laugh", icon: "😂", label: "αvαтαя ʟαυɢн", solo: true },
	{ id: "avatar_angry", icon: "😡", label: "αvαтαя αиɢяу", solo: true },
	{ id: "avatar_cry", icon: "😭", label: "αvαтαя cяу", solo: true }
];

function findFx(key) {
	if (key === "r" || key === "random")
		return FX[Math.floor(Math.random() * FX.length)];

	return FX[Number(key) - 1] ||
		FX.find(fx => fx.id === key);
}

function menu(cmd) {
	const rows = FX.map(
		(fx, i) => `├‣ ${i + 1} : ${fx.icon} ${fx.label}`
	);

	return [
		"╭─‣ ⚡ ғx ѕтυdισ",
		...rows,
		"├‣",
		"├‣ я : 🎲 яαиdσм",
		"├‣",
		`├‣ υѕє : ${cmd} 2 нєʟʟσ`,
		`├‣ υѕє : ${cmd} r нєʟʟσ`,
		`├‣ яєρʟу : ${cmd} fire`,
		"╰────────────◊"
	].join("\n");
}

module.exports = {
	config: {
		name: "effect",
		aliases: ["fx"],
		version: "1.1",
		author: "EryXenX",
		countDown: 5,
		role: 0,
		description: {
			en: "Send text with a Messenger effect"
		},
		category: "fun",
		guide: {
			en: "{pn} <number | name | r> <text>"
		}
	},

	onStart: async function ({
		api,
		event,
		args,
		commandName
	}) {
		const {
			threadID,
			messageID,
			messageReply
		} = event;

		const cmd =
			global.utils.getPrefix(threadID) + commandName;

		const say = text =>
			api.sendMessage(text, threadID, messageID);

		if (!args.length)
			return say(menu(cmd));

		const fx = findFx(args[0].toLowerCase());

		if (!fx)
			return say([
				"╭─‣ 🚫 єғғєcт єяяσя",
				"├‣",
				`├‣ "${args[0]}" иσт ғσυиd`,
				`├‣ ʟιѕт : ${cmd}`,
				"╰────────────◊"
			].join("\n"));

		const text =
			args.slice(1).join(" ") ||
			(messageReply && messageReply.body) ||
			"";

		if (!text && !fx.solo)
			return say([
				"╭─‣ ✏️ тєxт яєqυιяєd",
				"├‣",
				`├‣ υѕє : ${cmd} ${fx.id} hello`,
				"╰────────────◊"
			].join("\n"));

		try {
			await api.sendMessage({
				body: text || " ",
				effect: fx.id
			}, threadID);

		} catch (err) {
			console.error(err);

			return say([
				"╭─‣ 💥 єғғєcт ғαιʟєd",
				"├‣",
				"├‣ тяу αɢαιи ʟαтєя",
				"╰────────────◊"
			].join("\n"));
		}
	}
};
