module.exports = {
	onlyadminbox: {
		description: "Group admins only mode",
		guide: "{pn} [on | off]",
		text: {
			turnedOn: "⚡ ɢʀᴏᴜᴘ ᴀᴅᴍɪɴ ᴍᴏᴅᴇ ᴏɴ",
			turnedOff: "💤 ɢʀᴏᴜᴘ ᴀᴅᴍɪɴ ᴍᴏᴅᴇ ᴏꜰꜰ",
			syntaxError: "⚠️ ᴜꜱᴇ {pn} on ᴏʀ {pn} off"
		}
	},
	adduser: {
		description: "Add user to group chat",
		guide: "{pn} [link | uid]",
		text: {
			alreadyInGroup: "⚠️ ᴀʟʀᴇᴀᴅʏ ɪɴ ɢʀᴏᴜᴘ",
			successAdd: "✅ ᴀᴅᴅᴇᴅ %1 ᴍᴇᴍʙᴇʀ(ꜱ)",
			failedAdd: "❌ ꜰᴀɪʟᴇᴅ ᴛᴏ ᴀᴅᴅ %1 ᴍᴇᴍʙᴇʀ(ꜱ)",
			approve: "⏳ %1 ɪɴ ᴀᴘᴘʀᴏᴠᴀʟ ʟɪꜱᴛ",
			invalidLink: "⚠️ ɪɴᴠᴀʟɪᴅ ꜰᴀᴄᴇʙᴏᴏᴋ ʟɪɴᴋ",
			cannotGetUid: "❌ ᴄᴀɴɴᴏᴛ ꜰᴇᴛᴄʜ ᴜɪᴅ",
			linkNotExist: "❌ ᴘʀᴏꜰɪʟᴇ ɴᴏᴛ ꜰᴏᴜɴᴅ",
			cannotAddUser: "❌ ʙʟᴏᴄᴋᴇᴅ ᴏʀ ᴘʀɪᴠᴀᴄʏ ʟᴏᴄᴋᴇᴅ"
		}
	},
	admin: {
		description: "Manage bot admins",
		guide: "{pn} [add|remove|list] <uid/@tag>",
		text: {
			added: "✅ ᴀᴅᴅᴇᴅ %1 ᴀᴅᴍɪɴ(ꜱ):\n%2",
			alreadyAdmin: "⚠️ ᴀʟʀᴇᴀᴅʏ ᴀᴅᴍɪɴ (%1):\n%2",
			missingIdAdd: "⚠️ ᴇɴᴛᴇʀ ᴜɪᴅ ᴏʀ @ᴛᴀɢ",
			removed: "✅ ʀᴇᴍᴏᴠᴇᴅ %1 ᴀᴅᴍɪɴ(ꜱ):\n%2",
			notAdmin: "⚠️ ɴᴏᴛ ᴀᴅᴍɪɴ (%1):\n%2",
			missingIdRemove: "⚠️ ᴇɴᴛᴇʀ ᴜɪᴅ ᴏʀ @ᴛᴀɢ",
			listAdmin: "👑 ʙᴏᴛ ᴀᴅᴍɪɴꜱ:\n%1"
		}
	},
	adminonly: {
		description: "Bot admins only mode",
		guide: "{pn} [on | off]",
		text: {
			turnedOn: "⚡ ʙᴏᴛ ᴀᴅᴍɪɴ ᴍᴏᴅᴇ ᴏɴ",
			turnedOff: "💤 ʙᴏᴛ ᴀᴅᴍɪɴ ᴍᴏᴅᴇ ᴏꜰꜰ",
			syntaxError: "⚠️ ᴜꜱᴇ {pn} on ᴏʀ {pn} off"
		}
	},
	all: {
		description: "Tag all group members",
		guide: "{pn} [message]"
	},
	anime: {
		description: "Random anime image",
		guide: "{pn} <neko|kitsune|hug|pat|waifu|cry|kiss|slap|smug|punch>",
		text: {
			loading: "⏳ ʟᴏᴀᴅɪɴɢ ᴀɴɪᴍᴇ ɪᴍᴀɢᴇ...",
			error: "❌ ꜰᴀɪʟᴇᴅ ᴛᴏ ʟᴏᴀᴅ ɪᴍᴀɢᴇ"
		}
	},
	antichangeinfobox: {
		description: "Lock group chat info",
		guide: "{pn} [avt|name|theme|emoji] [on|off]",
		text: {
			antiChangeAvatarOn: "🔒 ᴀᴠᴀᴛᴀʀ ʟᴏᴄᴋ ᴏɴ",
			antiChangeAvatarOff: "🔓 ᴀᴠᴀᴛᴀʀ ʟᴏᴄᴋ ᴏꜰꜰ",
			missingAvt: "⚠️ ɴᴏ ɢʀᴏᴜᴘ ᴀᴠᴀᴛᴀʀ ꜱᴇᴛ",
			antiChangeNameOn: "🔒 ɴᴀᴍᴇ ʟᴏᴄᴋ ᴏɴ",
			antiChangeNameOff: "🔓 ɴᴀᴍᴇ ʟᴏᴄᴋ ᴏꜰꜰ",
			antiChangeThemeOn: "🔒 ᴛʜᴇᴍᴇ ʟᴏᴄᴋ ᴏɴ",
			antiChangeThemeOff: "🔓 ᴛʜᴇᴍᴇ ʟᴏᴄᴋ ᴏꜰꜰ",
			antiChangeEmojiOn: "🔒 ᴇᴍᴏᴊɪ ʟᴏᴄᴋ ᴏɴ",
			antiChangeEmojiOff: "🔓 ᴇᴍᴏᴊɪ ʟᴏᴄᴋ ᴏꜰꜰ",
			antiChangeAvatarAlreadyOn: "⚠️ ᴀᴠᴀᴛᴀʀ ʟᴏᴄᴋ ᴀʟʀᴇᴀᴅʏ ᴏɴ",
			antiChangeNameAlreadyOn: "⚠️ ɴᴀᴍᴇ ʟᴏᴄᴋ ᴀʟʀᴇᴀᴅʏ ᴏɴ",
			antiChangeThemeAlreadyOn: "⚠️ ᴛʜᴇᴍᴇ ʟᴏᴄᴋ ᴀʟʀᴇᴀᴅʏ ᴏɴ",
			antiChangeEmojiAlreadyOn: "⚠️ ᴇᴍᴏᴊɪ ʟᴏᴄᴋ ᴀʟʀᴇᴀᴅʏ ᴏɴ"
		}
	},
	appstore: {
		description: "Search App Store apps",
		text: {
			missingKeyword: "⚠️ ᴇɴᴛᴇʀ ᴀɴ ᴀᴘᴘ ɴᴀᴍᴇ",
			noResult: "❌ ɴᴏ ʀᴇꜱᴜʟᴛꜱ ꜰᴏʀ '%1'"
		}
	},
	autosetname: {
		description: "Auto nickname for new members",
		guide: "{pn} set <nickname> | {pn} [on|off|info]",
		text: {
			missingConfig: "⚠️ ᴇɴᴛᴇʀ ɴɪᴄᴋɴᴀᴍᴇ ᴄᴏɴꜰɪɢ",
			configSuccess: "✅ ᴀᴜᴛᴏ-ɴɪᴄᴋɴᴀᴍᴇ ꜱᴀᴠᴇᴅ",
			currentConfig: "ℹ️ ᴄᴜʀʀᴇɴᴛ ᴄᴏɴꜰɪɢ:\n%1",
			notSetConfig: "⚠️ ɴᴏ ᴀᴜᴛᴏ-ɴɪᴄᴋɴᴀᴍᴇ ꜱᴇᴛ",
			syntaxError: "⚠️ ᴜꜱᴇ {pn} on ᴏʀ {pn} off",
			turnOnSuccess: "✅ ᴀᴜᴛᴏ-ɴɪᴄᴋɴᴀᴍᴇ ᴏɴ",
			turnOffSuccess: "❌ ᴀᴜᴛᴏ-ɴɪᴄᴋɴᴀᴍᴇ ᴏꜰꜰ",
			error: "❌ ᴅɪꜱᴀʙʟᴇ ɪɴᴠɪᴛᴇ ʟɪɴᴋ ᴀɴᴅ ʀᴇᴛʀʏ"
		}
	},
	avatar: {
		description: "Create anime signature avatar",
		guide: "{p}{n} <char> | <bg text> | <sign> | <color>",
		text: {
			initImage: "⏳ ɢᴇɴᴇʀᴀᴛɪɴɢ ᴀᴠᴀᴛᴀʀ...",
			invalidCharacter: "⚠️ ɪᴅ ᴍᴜꜱᴛ ʙᴇ < %1",
			notFoundCharacter: "❌ ᴄʜᴀʀᴀᴄᴛᴇʀ '%1' ɴᴏᴛ ꜰᴏᴜɴᴅ",
			errorGetCharacter: "❌ ᴄʜᴀʀᴀᴄᴛᴇʀ ᴇʀʀᴏʀ:\n%1: %2",
			success: "✨ ᴀᴠᴀᴛᴀʀ ʀᴇᴀᴅʏ\n• ᴄʜᴀʀ: %1 (%2)\n• ᴛᴇxᴛ: %3\n• ꜱɪɢɴ: %4\n• ᴄᴏʟᴏʀ: %5",
			defaultColor: "ᴅᴇꜰᴀᴜʟᴛ",
			error: "❌ ᴇʀʀᴏʀ:\n%1: %2"
		}
	},
	badwords: {
		description: "Bad words filter & auto-kick",
		guide: "{pn} [add|delete|list|unwarn|on|off]",
		text: {
			onText: "ᴏɴ",
			offText: "ᴏꜰꜰ",
			onlyAdmin: "⚠️ ᴀᴅᴍɪɴꜱ ᴏɴʟʏ",
			missingWords: "⚠️ ᴇɴᴛᴇʀ ʙᴀɴɴᴇᴅ ᴡᴏʀᴅꜱ",
			addedSuccess: "✅ ᴀᴅᴅᴇᴅ %1 ʙᴀɴɴᴇᴅ ᴡᴏʀᴅ(ꜱ)",
			alreadyExist: "⚠️ ᴀʟʀᴇᴀᴅʏ ʟɪꜱᴛᴇᴅ (%1): %2",
			tooShort: "⚠️ ᴛᴏᴏ ꜱʜᴏʀᴛ <2 ᴄʜᴀʀꜱ (%1): %2",
			onlyAdmin2: "⚠️ ᴀᴅᴍɪɴꜱ ᴏɴʟʏ",
			missingWords2: "⚠️ ᴇɴᴛᴇʀ ᴡᴏʀᴅꜱ ᴛᴏ ᴅᴇʟᴇᴛᴇ",
			deletedSuccess: "✅ ᴅᴇʟᴇᴛᴇᴅ %1 ᴡᴏʀᴅ(ꜱ)",
			notExist: "❌ ɴᴏᴛ ɪɴ ʟɪꜱᴛ (%1): %2",
			emptyList: "⚠️ ʙᴀɴɴᴇᴅ ᴡᴏʀᴅ ʟɪꜱᴛ ɪꜱ ᴇᴍᴘᴛʏ",
			badWordsList: "🚫 ʙᴀɴɴᴇᴅ ᴡᴏʀᴅꜱ: %1",
			onlyAdmin3: "⚠️ ᴀᴅᴍɪɴꜱ ᴏɴʟʏ ᴛᴏ %1",
			turnedOnOrOff: "✅ ꜰɪʟᴛᴇʀ %1",
			onlyAdmin4: "⚠️ ᴀᴅᴍɪɴꜱ ᴏɴʟʏ",
			missingTarget: "⚠️ ᴇɴᴛᴇʀ ᴜɪᴅ ᴏʀ @ᴛᴀɢ",
			notWarned: "⚠️ %1 ʜᴀꜱ ɴᴏ ᴡᴀʀɴꜱ",
			removedWarn: "✅ -1 ᴡᴀʀɴ ꜰᴏʀ %1 (%2)",
			warned: "⚠️ ʙᴀɴɴᴇᴅ ᴡᴏʀᴅ '%1' — ɴᴇxᴛ ᴛɪᴍᴇ = ᴋɪᴄᴋ",
			warned2: "⚠️ ʙᴀɴɴᴇᴅ ᴡᴏʀᴅ '%1' — 2/2 ᴡᴀʀɴꜱ, ᴋɪᴄᴋɪɴɢ",
			needAdmin: "⚠️ ᴍᴀᴋᴇ ʙᴏᴛ ɢʀᴏᴜᴘ ᴀᴅᴍɪɴ ᴛᴏ ᴋɪᴄᴋ",
			unwarned: "✅ ᴄʟᴇᴀʀᴇᴅ ᴡᴀʀɴꜱ ꜰᴏʀ %1 (%2)"
		}
	},
	balance: {
		description: "Check balance",
		guide: "{pn} [@tag]",
		text: {
			money: "💰 ʙᴀʟᴀɴᴄᴇ: %1$",
			moneyOf: "💰 %1: %2$"
		}
	},
	batslap: {
		description: "Batslap meme image",
		text: {
			noTag: "⚠️ @ᴛᴀɢ ꜱᴏᴍᴇᴏɴᴇ ᴛᴏ ꜱʟᴀᴘ"
		}
	},
	busy: {
		description: "Do not disturb mode",
		guide: "{pn} [reason | off]",
		text: {
			turnedOff: "💤 ʙᴜꜱʏ ᴍᴏᴅᴇ ᴏꜰꜰ",
			turnedOn: "🔕 ʙᴜꜱʏ ᴍᴏᴅᴇ ᴏɴ",
			turnedOnWithReason: "🔕 ʙᴜꜱʏ: %1",
			alreadyOn: "⚠️ %1 ɪꜱ ʙᴜꜱʏ",
			alreadyOnWithReason: "⚠️ %1 ɪꜱ ʙᴜꜱʏ (%2)"
		}
	},
	callad: {
		description: "Message bot admins",
		guide: "{pn} <message>",
		text: {
			missingMessage: "⚠️ ᴇɴᴛᴇʀ ᴀ ᴍᴇꜱꜱᴀɢᴇ",
			sendByGroup: "\n• ɢʀᴏᴜᴘ: %1 (%2)",
			sendByUser: "\n• ᴅᴍ",
			content: "\n\nᴍᴇꜱꜱᴀɢᴇ:\n%1\nʀᴇᴘʟʏ ᴛᴏ ᴀɴꜱᴡᴇʀ",
			success: "✅ ꜱᴇɴᴛ ᴛᴏ ᴀᴅᴍɪɴꜱ",
			reply: "📩 ᴀᴅᴍɪɴ %1:\n%2",
			replySuccess: "✅ ʀᴇᴘʟʏ ꜱᴇɴᴛ",
			feedback: "📬 ꜰʀᴏᴍ %1 (%2)%3\n\n%4",
			replyUserSuccess: "✅ ʀᴇᴘʟʏ ꜱᴇɴᴛ ᴛᴏ ᴜꜱᴇʀ"
		}
	},
	cmd: {
		description: "Manage command files",
		guide: "{pn} [load <name> | loadAll | install <url> <name.js>]",
		text: {
			missingFileName: "⚠️ ᴇɴᴛᴇʀ ᴄᴏᴍᴍᴀɴᴅ ɴᴀᴍᴇ",
			loaded: "✅ ʟᴏᴀᴅᴇᴅ '%1'",
			loadedError: "❌ ʟᴏᴀᴅ ꜰᴀɪʟᴇᴅ '%1':\n%2: %3",
			loadedSuccess: "✅ ʟᴏᴀᴅᴇᴅ '%1'",
			loadedFail: "❌ ꜰᴀɪʟᴇᴅ '%1':\n%2",
			missingCommandNameUnload: "⚠️ ᴇɴᴛᴇʀ ᴄᴏᴍᴍᴀɴᴅ ᴛᴏ ᴜɴʟᴏᴀᴅ",
			unloaded: "✅ ᴜɴʟᴏᴀᴅᴇᴅ '%1'",
			unloadedError: "❌ ᴜɴʟᴏᴀᴅ ꜰᴀɪʟᴇᴅ '%1':\n%2: %3",
			missingUrlCodeOrFileName: "⚠️ ᴇɴᴛᴇʀ ᴜʀʟ/ᴄᴏᴅᴇ & ꜰɪʟᴇɴᴀᴍᴇ",
			missingUrlOrCode: "⚠️ ᴇɴᴛᴇʀ ᴜʀʟ ᴏʀ ᴄᴏᴅᴇ",
			missingFileNameInstall: "⚠️ ᴇɴᴛᴇʀ .ᴊꜱ ꜰɪʟᴇɴᴀᴍᴇ",
			invalidUrlOrCode: "❌ ɪɴᴠᴀʟɪᴅ ᴄᴏᴅᴇ ꜱᴏᴜʀᴄᴇ",
			alreadExist: "⚠️ ꜰɪʟᴇ ᴇxɪꜱᴛꜱ — ʀᴇᴀᴄᴛ ᴛᴏ ᴏᴠᴇʀᴡʀɪᴛᴇ",
			installed: "✅ ɪɴꜱᴛᴀʟʟᴇᴅ '%1' (%2)",
			installedError: "❌ ɪɴꜱᴛᴀʟʟ ꜰᴀɪʟᴇᴅ '%1':\n%2: %3",
			missingFile: "❌ ꜰɪʟᴇ '%1' ɴᴏᴛ ꜰᴏᴜɴᴅ",
			invalidFileName: "⚠️ ɪɴᴠᴀʟɪᴅ ꜰɪʟᴇɴᴀᴍᴇ",
			unloadedFile: "✅ ᴜɴʟᴏᴀᴅᴇᴅ '%1'"
		}
	},
	count: {
		description: "View message count",
		guide: "{pn} [@tag | all]",
		text: {
			count: "📊 ᴍᴇꜱꜱᴀɢᴇ ᴄᴏᴜɴᴛꜱ:",
			endMessage: "ᴜɴʟɪꜱᴛᴇᴅ = 0 ᴍᴇꜱꜱᴀɢᴇꜱ.",
			page: "ᴘᴀɢᴇ [%1/%2]",
			reply: "ʀᴇᴘʟʏ ᴡɪᴛʜ ᴘᴀɢᴇ ɴᴜᴍʙᴇʀ",
			result: "%1 • #%2 (%3 ᴍꜱɢꜱ)",
			yourResult: "📊 ʀᴀɴᴋ #%1 • %2 ᴍꜱɢꜱ",
			invalidPage: "⚠️ ɪɴᴠᴀʟɪᴅ ᴘᴀɢᴇ"
		}
	},
	customrankcard: {
		description: "Customize rank card",
		guide: {
			body: "{pn} [maincolor|subcolor|linecolor|progresscolor|alphasubcolor|textcolor|namecolor|expcolor|rankcolor|levelcolor|reset] <value>",
			attachment: {
				[`${process.cwd()}/scripts/cmds/assets/guide/customrankcard_1.jpg`]: "https://i.ibb.co/BZ2Qgs1/image.png",
				[`${process.cwd()}/scripts/cmds/assets/guide/customrankcard_2.png`]: "https://i.ibb.co/wy1ZHHL/image.png"
			}
		},
		text: {
			invalidImage: "⚠️ ᴜꜱᴇ ᴊᴘɢ/ᴘɴɢ/ɢɪꜰ ᴜʀʟ",
			invalidAttachment: "⚠️ ᴀᴛᴛᴀᴄʜ ᴀɴ ɪᴍᴀɢᴇ",
			invalidColor: "⚠️ ᴜꜱᴇ ʜᴇx ᴏʀ ʀɢʙᴀ",
			notSupportImage: "⚠️ ɴᴏ ɪᴍᴀɢᴇ ꜱᴜᴘᴘᴏʀᴛ ꜰᴏʀ '%1'",
			success: "✅ ꜱᴀᴠᴇᴅ — ᴘʀᴇᴠɪᴇᴡ ʙᴇʟᴏᴡ",
			reseted: "✅ ʀᴇꜱᴇᴛ ᴛᴏ ᴅᴇꜰᴀᴜʟᴛ",
			invalidAlpha: "⚠️ ᴀʟᴘʜᴀ ᴍᴜꜱᴛ ʙᴇ 0–1"
		}
	},
	dhbc: {
		description: "Catch-the-word game",
		guide: "{pn}",
		text: {
			reply: "🎯 ʀᴇᴘʟʏ ᴡɪᴛʜ ᴀɴꜱᴡᴇʀ:\n%1",
			isSong: "🎵 ꜱᴏɴɢ ʙʏ %1",
			notPlayer: "⚠️ ɴᴏᴛ ʏᴏᴜʀ ʀᴏᴜɴᴅ",
			correct: "🎉 ᴄᴏʀʀᴇᴄᴛ! +%1$",
			wrong: "❌ ᴡʀᴏɴɢ ᴀɴꜱᴡᴇʀ"
		}
	},
	emojimix: {
		description: "Mix two emojis",
		guide: "{pn} <emoji1> <emoji2>"
	},
	eval: {
		description: "Evaluate JS code",
		guide: "{pn} <code>",
		text: {
			error: "❌ ᴇᴠᴀʟ ᴇʀʀᴏʀ:"
		}
	},
	event: {
		description: "Manage event files",
		guide: "{pn} [load <name> | loadAll | install <url> <name.js>]",
		text: {
			missingFileName: "⚠️ ᴇɴᴛᴇʀ ᴇᴠᴇɴᴛ ɴᴀᴍᴇ",
			loaded: "✅ ʟᴏᴀᴅᴇᴅ '%1'",
			loadedError: "❌ ʟᴏᴀᴅ ꜰᴀɪʟᴇᴅ '%1':\n%2: %3",
			loadedSuccess: "✅ ʟᴏᴀᴅᴇᴅ '%1'",
			loadedFail: "❌ ꜰᴀɪʟᴇᴅ '%1':\n%2",
			missingCommandNameUnload: "⚠️ ᴇɴᴛᴇʀ ᴇᴠᴇɴᴛ ᴛᴏ ᴜɴʟᴏᴀᴅ",
			unloaded: "✅ ᴜɴʟᴏᴀᴅᴇᴅ '%1'",
			unloadedError: "❌ ᴜɴʟᴏᴀᴅ ꜰᴀɪʟᴇᴅ '%1':\n%2: %3",
			missingUrlCodeOrFileName: "⚠️ ᴇɴᴛᴇʀ ᴜʀʟ/ᴄᴏᴅᴇ & ꜰɪʟᴇɴᴀᴍᴇ",
			missingUrlOrCode: "⚠️ ᴇɴᴛᴇʀ ᴜʀʟ ᴏʀ ᴄᴏᴅᴇ",
			missingFileNameInstall: "⚠️ ᴇɴᴛᴇʀ .ᴊꜱ ꜰɪʟᴇɴᴀᴍᴇ",
			invalidUrlOrCode: "❌ ɪɴᴠᴀʟɪᴅ ᴄᴏᴅᴇ ꜱᴏᴜʀᴄᴇ",
			alreadExist: "⚠️ ꜰɪʟᴇ ᴇxɪꜱᴛꜱ — ʀᴇᴀᴄᴛ ᴛᴏ ᴏᴠᴇʀᴡʀɪᴛᴇ",
			installed: "✅ ɪɴꜱᴛᴀʟʟᴇᴅ '%1' (%2)",
			installedError: "❌ ɪɴꜱᴛᴀʟʟ ꜰᴀɪʟᴇᴅ '%1':\n%2: %3",
			missingFile: "❌ ꜰɪʟᴇ '%1' ɴᴏᴛ ꜰᴏᴜɴᴅ",
			invalidFileName: "⚠️ ɪɴᴠᴀʟɪᴅ ꜰɪʟᴇɴᴀᴍᴇ",
			unloadedFile: "✅ ᴜɴʟᴏᴀᴅᴇᴅ '%1'"
		}
	},
	filteruser: {
		description: "Kick inactive or locked accounts",
		guide: "{pn} [<min messages> | die]",
		text: {
			needAdmin: "⚠️ ᴍᴀᴋᴇ ʙᴏᴛ ɢʀᴏᴜᴘ ᴀᴅᴍɪɴ",
			confirm: "⚠️ ᴋɪᴄᴋ ᴍᴇᴍʙᴇʀꜱ ᴡɪᴛʜ < %1 ᴍꜱɢꜱ? ʀᴇᴀᴄᴛ",
			kickByBlock: "✅ ᴋɪᴄᴋᴇᴅ %1 ʟᴏᴄᴋᴇᴅ ᴀᴄᴄᴏᴜɴᴛ(ꜱ)",
			kickByMsg: "✅ ᴋɪᴄᴋᴇᴅ %1 ᴍᴇᴍʙᴇʀ(ꜱ) (< %2 ᴍꜱɢꜱ)",
			kickError: "❌ ꜰᴀɪʟᴇᴅ ᴛᴏ ᴋɪᴄᴋ %1:\n%2",
			noBlock: "✅ ɴᴏ ʟᴏᴄᴋᴇᴅ ᴀᴄᴄᴏᴜɴᴛꜱ",
			noMsg: "✅ ɴᴏ ᴍᴇᴍʙᴇʀꜱ < %1 ᴍꜱɢꜱ"
		}
	},
	getfbstate: {
		description: "Get current fbstate",
		guide: "{pn}",
		text: {
			success: "✅ ꜱᴇɴᴛ ꜰʙꜱᴛᴀᴛᴇ ɪɴ ᴅᴍ"
		}
	},
	grouptag: {
		description: "Custom group tags & mentions",
		guide: "{pn} [add|del|remove|rename|list|info]",
		text: {
			noGroupTagName: "⚠️ ᴇɴᴛᴇʀ ᴛᴀɢ ɴᴀᴍᴇ",
			noMention: "⚠️ @ᴛᴀɢ ᴍᴇᴍʙᴇʀ(ꜱ)",
			addedSuccess: "✅ ᴀᴅᴅᴇᴅ:\n%1\nᴛᴏ '%2'",
			addedSuccess2: "✅ ᴄʀᴇᴀᴛᴇᴅ '%1':\n%2",
			existedInGroupTag: "⚠️ ᴀʟʀᴇᴀᴅʏ ɪɴ '%2':\n%1",
			notExistedInGroupTag: "⚠️ ɴᴏᴛ ɪɴ '%2':\n%1",
			noExistedGroupTag: "❌ ᴛᴀɢ '%1' ɴᴏᴛ ꜰᴏᴜɴᴅ",
			noExistedGroupTag2: "⚠️ ɴᴏ ɢʀᴏᴜᴘ ᴛᴀɢꜱ",
			noMentionDel: "⚠️ @ᴛᴀɢ ᴛᴏ ʀᴇᴍᴏᴠᴇ ꜰʀᴏᴍ '%1'",
			deletedSuccess: "✅ ʀᴇᴍᴏᴠᴇᴅ ꜰʀᴏᴍ '%2':\n%1",
			deletedSuccess2: "✅ ᴅᴇʟᴇᴛᴇᴅ ᴛᴀɢ '%1'",
			tagged: "📣 %1:\n%2",
			noGroupTagName2: "⚠️ ᴜꜱᴇ <ᴏʟᴅ> | <ɴᴇᴡ>",
			renamedSuccess: "✅ '%1' ➔ '%2'",
			infoGroupTag: "🏷️ %1 (%2)\n%3"
		}
	},
	help: {
		description: "Command list & guide",
		guide: "{pn} [page | command]",
		text: {
			help: "╭─────────────⭓\n%1\n├─────⭔\n│ ᴘᴀɢᴇ [%2/%3] • %4 ᴄᴍᴅꜱ\n│ %5help <ᴘᴀɢᴇ> | %5help <ᴄᴍᴅ>\n├────────⭔\n│ %6\n╰─────────────⭓",
			help2: "%1├───────⭔\n│ %2 ᴄᴍᴅꜱ • %3help <ᴄᴍᴅ>\n│ %4\n╰─────────────⭓",
			commandNotFound: "❌ ᴄᴍᴅ '%1' ɴᴏᴛ ꜰᴏᴜɴᴅ",
			getInfoCommand: "╭── ᴄᴍᴅ ────⭓\n│ %1\n├── ɪɴꜰᴏ\n│ %2\n│ ᴀʟɪᴀꜱ: %3 | ɢʀᴏᴜᴘ: %4\n│ ᴠ%5 • ʀᴏʟᴇ %6 • %7ꜱ\n│ ʙʏ %8\n├── ᴜꜱᴀɢᴇ\n%9\n╰──────⭔",
			doNotHave: "ɴᴏɴᴇ",
			roleText0: "0 (ᴀʟʟ)",
			roleText1: "1 (ᴀᴅᴍɪɴꜱ)",
			roleText2: "2 (ʙᴏᴛ ᴀᴅᴍɪɴ)",
			roleText0setRole: "0 (ᴀʟʟ)",
			roleText1setRole: "1 (ᴀᴅᴍɪɴꜱ)",
			pageNotFound: "❌ ᴘᴀɢᴇ %1 ɴᴏᴛ ꜰᴏᴜɴᴅ"
		}
	},
	kick: {
		description: "Kick tagged members",
		guide: "{pn} @tags"
	},
	loadconfig: {
		description: "Reload bot config"
	},
	moon: {
		description: "Moon phase by date (dd/mm/yyyy)",
		guide: "{pn} <dd/mm/yyyy> [caption]",
		text: {
			invalidDateFormat: "⚠️ ꜰᴏʀᴍᴀᴛ: ᴅᴅ/ᴍᴍ/ʏʏʏʏ",
			error: "❌ ᴇʀʀᴏʀ ꜰᴏʀ %1",
			invalidDate: "⚠️ ɪɴᴠᴀʟɪᴅ ᴅᴀᴛᴇ %1",
			caption: "🌙 ᴍᴏᴏɴ • %1"
		}
	},
	notification: {
		description: "Broadcast to all groups",
		guide: "{pn} <message>",
		text: {
			missingMessage: "⚠️ ᴇɴᴛᴇʀ ʙʀᴏᴀᴅᴄᴀꜱᴛ ᴍᴇꜱꜱᴀɢᴇ",
			notification: "📢 ʙᴏᴛ ʙʀᴏᴀᴅᴄᴀꜱᴛ (ᴅᴏ ɴᴏᴛ ʀᴇᴘʟʏ)",
			sendingNotification: "⏳ ꜱᴇɴᴅɪɴɢ ᴛᴏ %1 ɢʀᴏᴜᴘ(ꜱ)...",
			sentNotification: "✅ ꜱᴇɴᴛ ᴛᴏ %1 ɢʀᴏᴜᴘ(ꜱ)",
			errorSendingNotification: "❌ ꜰᴀɪʟᴇᴅ ꜰᴏʀ %1 ɢʀᴏᴜᴘ(ꜱ):\n%2"
		}
	},
	prefix: {
		description: "Change chat or global prefix",
		guide: "{pn} [<prefix> [-g] | reset]",
		text: {
			reset: "✅ ᴘʀᴇꜰɪx ʀᴇꜱᴇᴛ: %1",
			onlyAdmin: "⚠️ ʙᴏᴛ ᴀᴅᴍɪɴꜱ ᴏɴʟʏ ꜰᴏʀ -ɢ",
			confirmGlobal: "⚠️ ʀᴇᴀᴄᴛ ᴛᴏ ꜱᴇᴛ ɢʟᴏʙᴀʟ ᴘʀᴇꜰɪx",
			confirmThisThread: "⚠️ ʀᴇᴀᴄᴛ ᴛᴏ ꜱᴇᴛ ɢʀᴏᴜᴘ ᴘʀᴇꜰɪx",
			successGlobal: "✅ ɢʟᴏʙᴀʟ ᴘʀᴇꜰɪx: %1",
			successThisThread: "✅ ɢʀᴏᴜᴘ ᴘʀᴇꜰɪx: %1",
			myPrefix: "🌐 ɢʟᴏʙᴀʟ: %1 • 🛸 ɢʀᴏᴜᴘ: %2"
		}
	},
	rank: {
		description: "View level & rank"
	},
	rankup: {
		description: "Toggle level-up alerts",
		guide: "{pn} [on | off]",
		text: {
			syntaxError: "⚠️ ᴜꜱᴇ {pn} on ᴏʀ {pn} off",
			turnedOn: "🔔 ʀᴀɴᴋ-ᴜᴘ ᴀʟᴇʀᴛꜱ ᴏɴ",
			turnedOff: "🔕 ʀᴀɴᴋ-ᴜᴘ ᴀʟᴇʀᴛꜱ ᴏꜰꜰ",
			notiMessage: "🎉 ʟᴇᴠᴇʟ %1 ᴜɴʟᴏᴄᴋᴇᴅ!"
		}
	},
	refresh: {
		description: "Refresh group or user data",
		guide: "{pn} [thread|group [tid] | user [uid/@tag]]",
		text: {
			refreshMyThreadSuccess: "✅ ɢʀᴏᴜᴘ ᴅᴀᴛᴀ ʀᴇꜰʀᴇꜱʜᴇᴅ",
			refreshThreadTargetSuccess: "✅ ʀᴇꜰʀᴇꜱʜᴇᴅ %1"
		}
	},
	rules: {
		description: "Manage group rules",
		guide: "{pn} [add|edit|move|delete|remove] ..."
	},
	sendnoti: {
		description: "Notify managed group lists",
		guide: "{pn} [create|add|delete|send|remove] ...",
		text: {
			missingGroupName: "⚠️ ᴇɴᴛᴇʀ ɢʀᴏᴜᴘ ɴᴀᴍᴇ",
			groupNameExists: "⚠️ '%1' ᴀʟʀᴇᴀᴅʏ ᴇxɪꜱᴛꜱ",
			createdGroup: "✅ ᴄʀᴇᴀᴛᴇᴅ '%1' (ɪᴅ: %2)",
			missingGroupNameToAdd: "⚠️ ᴇɴᴛᴇʀ ɢʀᴏᴜᴘ ᴛᴏ ᴀᴅᴅ",
			groupNameNotExists: "❌ '%1' ɴᴏᴛ ꜰᴏᴜɴᴅ",
			notAdmin: "⚠️ ɴᴏᴛ ᴀᴅᴍɪɴ ᴏꜰ ᴛʜɪꜱ ɢʀᴏᴜᴘ",
			added: "✅ ᴀᴅᴅᴇᴅ ᴛᴏ '%1'",
			missingGroupNameToDelete: "⚠️ ᴇɴᴛᴇʀ ɢʀᴏᴜᴘ ᴛᴏ ʀᴇᴍᴏᴠᴇ",
			notInGroup: "⚠️ ɴᴏᴛ ɪɴ '%1'",
			deleted: "✅ ʀᴇᴍᴏᴠᴇᴅ ꜰʀᴏᴍ '%1'",
			failed: "❌ ꜰᴀɪʟᴇᴅ ꜰᴏʀ %1 ɢʀᴏᴜᴘ(ꜱ):\n%2",
			missingGroupNameToRemove: "⚠️ ᴇɴᴛᴇʀ ɢʀᴏᴜᴘ ᴛᴏ ᴅᴇʟᴇᴛᴇ",
			removed: "✅ ᴅᴇʟᴇᴛᴇᴅ '%1'",
			missingGroupNameToSend: "⚠️ ᴇɴᴛᴇʀ ɢʀᴏᴜᴘ ᴛᴏ ꜱᴇɴᴅ",
			groupIsEmpty: "⚠️ '%1' ɪꜱ ᴇᴍᴘᴛʏ",
			sending: "⏳ ꜱᴇɴᴅɪɴɢ ᴛᴏ %1 ɢʀᴏᴜᴘ(ꜱ)...",
			success: "✅ ꜱᴇɴᴛ ᴛᴏ %1 ɪɴ '%2'",
			notAdminOfGroup: "⚠️ ɴᴏᴛ ᴀᴅᴍɪɴ ᴏꜰ ᴛʜᴀᴛ ɢʀᴏᴜᴘ",
			missingGroupNameToView: "⚠️ ᴇɴᴛᴇʀ ɢʀᴏᴜᴘ ɴᴀᴍᴇ",
			groupInfo: "📌 %1 • ɪᴅ %2 • %3\n%4",
			groupInfoHasGroup: "ɢʀᴏᴜᴘꜱ:\n%1",
			noGroup: "⚠️ ɴᴏ ɴᴏᴛɪꜰɪᴄᴀᴛɪᴏɴ ɢʀᴏᴜᴘꜱ"
		}
	},
	setalias: {
		description: "Manage command aliases",
		guide: "{pn} [add <alias> <cmd> [-g] | rm <alias> <cmd> [-g] | list [-g]]"
	},
	setavt: {
		description: "Change bot avatar",
		text: {
			cannotGetImage: "❌ ꜰᴀɪʟᴇᴅ ᴛᴏ ꜰᴇᴛᴄʜ ɪᴍᴀɢᴇ",
			invalidImageFormat: "❌ ɪɴᴠᴀʟɪᴅ ɪᴍᴀɢᴇ ꜰᴏʀᴍᴀᴛ",
			changedAvatar: "✅ ʙᴏᴛ ᴀᴠᴀᴛᴀʀ ᴜᴘᴅᴀᴛᴇᴅ"
		}
	},
	setlang: {
		description: "Set bot language",
		guide: "{pn} <lang code> (e.g. en, vi, ja)",
		text: {
			setLangForAll: "✅ ɢʟᴏʙᴀʟ ʟᴀɴɢ: %1",
			setLangForCurrent: "✅ ɢʀᴏᴜᴘ ʟᴀɴɢ: %1",
			noPermission: "⚠️ ʙᴏᴛ ᴀᴅᴍɪɴꜱ ᴏɴʟʏ"
		}
	},
	setleave: {
		description: "Configure leave message",
		guide: {
			body: "{pn} [on|off|text <msg|reset>|file]",
			attachment: {
				[`${process.cwd()}/scripts/cmds/assets/guide/setleave/setleave_en_1.png`]: "https://i.ibb.co/2FKJHJr/guide1.png"
			}
		},
		text: {
			missingContent: "⚠️ ᴇɴᴛᴇʀ ʟᴇᴀᴠᴇ ᴍᴇꜱꜱᴀɢᴇ",
			edited: "✅ ʟᴇᴀᴠᴇ ᴍꜱɢ ꜱᴇᴛ:\n%1",
			reseted: "✅ ʟᴇᴀᴠᴇ ᴍꜱɢ ʀᴇꜱᴇᴛ",
			noFile: "⚠️ ɴᴏ ʟᴇᴀᴠᴇ ꜰɪʟᴇ ᴛᴏ ʀᴇꜱᴇᴛ",
			resetedFile: "✅ ʟᴇᴀᴠᴇ ꜰɪʟᴇ ʀᴇꜱᴇᴛ",
			missingFile: "⚠️ ʀᴇᴘʟʏ ᴡɪᴛʜ ᴍᴇᴅɪᴀ ꜰɪʟᴇ",
			addedFile: "✅ ᴀᴅᴅᴇᴅ %1 ꜰɪʟᴇ(ꜱ)"
		}
	},
	setname: {
		description: "Change nicknames",
		guide: {
			body: "{pn} [<nickname> | @tags <nickname> | all <nickname>]",
			attachment: {
				[`${process.cwd()}/scripts/cmds/assets/guide/setname_1.png`]: "https://i.ibb.co/gFh23zb/guide1.png",
				[`${process.cwd()}/scripts/cmds/assets/guide/setname_2.png`]: "https://i.ibb.co/BNWHKgj/guide2.png"
			}
		},
		text: {
			error: "❌ ᴅɪꜱᴀʙʟᴇ ɪɴᴠɪᴛᴇ ʟɪɴᴋ ᴀɴᴅ ʀᴇᴛʀʏ"
		}
	},
	setrole: {
		description: "Change command role",
		guide: "{pn} [<cmd> <0|1|default> | viewrole]",
		text: {
			noEditedCommand: "✅ ɴᴏ ᴇᴅɪᴛᴇᴅ ᴄᴏᴍᴍᴀɴᴅꜱ",
			editedCommand: "⚠️ ᴇᴅɪᴛᴇᴅ ᴄᴏᴍᴍᴀɴᴅꜱ:\n",
			noPermission: "⚠️ ᴀᴅᴍɪɴꜱ ᴏɴʟʏ",
			commandNotFound: "❌ ᴄᴍᴅ '%1' ɴᴏᴛ ꜰᴏᴜɴᴅ",
			noChangeRole: "⚠️ ᴄᴀɴɴᴏᴛ ᴄʜᴀɴɢᴇ ʀᴏʟᴇ ꜰᴏʀ '%1'",
			resetRole: "✅ '%1' ʀᴇꜱᴇᴛ ᴛᴏ ᴅᴇꜰᴀᴜʟᴛ",
			changedRole: "✅ '%1' ʀᴏʟᴇ ➔ %2"
		}
	},
	setwelcome: {
		description: "Configure welcome message",
		guide: {
			body: "{pn} [text <msg|reset> | file]",
			attachment: {
				[`${process.cwd()}/scripts/cmds/assets/guide/setwelcome/setwelcome_en_1.png`]: "https://i.ibb.co/vsCz0ks/setwelcome-en-1.png"
			}
		},
		text: {
			missingContent: "⚠️ ᴇɴᴛᴇʀ ᴡᴇʟᴄᴏᴍᴇ ᴍᴇꜱꜱᴀɢᴇ",
			edited: "✅ ᴡᴇʟᴄᴏᴍᴇ ᴍꜱɢ ꜱᴇᴛ: %1",
			reseted: "✅ ᴡᴇʟᴄᴏᴍᴇ ᴍꜱɢ ʀᴇꜱᴇᴛ",
			noFile: "⚠️ ɴᴏ ᴡᴇʟᴄᴏᴍᴇ ꜰɪʟᴇ ᴛᴏ ʀᴇꜱᴇᴛ",
			resetedFile: "✅ ᴡᴇʟᴄᴏᴍᴇ ꜰɪʟᴇ ʀᴇꜱᴇᴛ",
			missingFile: "⚠️ ʀᴇᴘʟʏ ᴡɪᴛʜ ᴍᴇᴅɪᴀ ꜰɪʟᴇ",
			addedFile: "✅ ᴀᴅᴅᴇᴅ %1 ꜰɪʟᴇ(ꜱ)"
		}
	},
	shortcut: {
		description: "Custom chat shortcuts",
		text: {
			missingContent: "⚠️ ᴇɴᴛᴇʀ ꜱʜᴏʀᴛᴄᴜᴛ ᴍᴇꜱꜱᴀɢᴇ",
			shortcutExists: "⚠️ '%1' ᴇxɪꜱᴛꜱ — ʀᴇᴀᴄᴛ ᴛᴏ ᴏᴠᴇʀᴡʀɪᴛᴇ",
			shortcutExistsByOther: "⚠️ '%1' ᴛᴀᴋᴇɴ ʙʏ ᴀɴᴏᴛʜᴇʀ ᴜꜱᴇʀ",
			added: "✅ ꜱᴀᴠᴇᴅ: %1 ➔ %2",
			addedAttachment: " (+%1 ꜰɪʟᴇꜱ)",
			missingKey: "⚠️ ᴇɴᴛᴇʀ ᴋᴇʏᴡᴏʀᴅ ᴛᴏ ᴅᴇʟᴇᴛᴇ",
			notFound: "❌ ꜱʜᴏʀᴛᴄᴜᴛ '%1' ɴᴏᴛ ꜰᴏᴜɴᴅ",
			onlyAdmin: "⚠️ ᴀᴅᴍɪɴꜱ ᴏɴʟʏ ꜰᴏʀ ᴏᴛʜᴇʀꜱ' ꜱʜᴏʀᴛᴄᴜᴛꜱ",
			deleted: "✅ ᴅᴇʟᴇᴛᴇᴅ '%1'",
			empty: "⚠️ ɴᴏ ꜱʜᴏʀᴛᴄᴜᴛꜱ ꜱᴇᴛ",
			message: "ᴛᴇxᴛ",
			attachment: "ꜰɪʟᴇ",
			list: "📋 ꜱʜᴏʀᴛᴄᴜᴛꜱ",
			onlyAdminRemoveAll: "⚠️ ᴀᴅᴍɪɴꜱ ᴏɴʟʏ",
			confirmRemoveAll: "⚠️ ᴅᴇʟᴇᴛᴇ ᴀʟʟ ꜱʜᴏʀᴛᴄᴜᴛꜱ? ʀᴇᴀᴄᴛ",
			removedAll: "✅ ᴄʟᴇᴀʀᴇᴅ ᴀʟʟ ꜱʜᴏʀᴛᴄᴜᴛꜱ"
		}
	},
	simsimi: {
		description: "Chat with SimSimi",
		guide: "{pn} [on | off | <text>]",
		text: {
			turnedOn: "💬 ꜱɪᴍꜱɪᴍɪ ᴏɴ",
			turnedOff: "💤 ꜱɪᴍꜱɪᴍɪ ᴏꜰꜰ",
			chatting: "⏳ ᴛʜɪɴᴋɪɴɢ...",
			error: "⚠️ ꜱɪᴍꜱɪᴍɪ ʙᴜꜱʏ — ʀᴇᴛʀʏ"
		}
	},
	sorthelp: {
		description: "Sort help menu",
		guide: "{pn} [name | category]",
		text: {
			savedName: "✅ ꜱᴏʀᴛᴇᴅ ʙʏ ɴᴀᴍᴇ",
			savedCategory: "✅ ꜱᴏʀᴛᴇᴅ ʙʏ ᴄᴀᴛᴇɢᴏʀʏ"
		}
	},
	thread: {
		description: "Manage group chats",
		guide: "{pn} [find <name> | ban [tid] <reason> | unban [tid]]",
		text: {
			noPermission: "⚠️ ᴘᴇʀᴍɪꜱꜱɪᴏɴ ᴅᴇɴɪᴇᴅ",
			found: "🔎 %1 ᴍᴀᴛᴄʜ(ᴇꜱ) ꜰᴏʀ '%3':\n%3",
			notFound: "❌ ɴᴏ ɢʀᴏᴜᴘ '%1'",
			hasBanned: "⚠️ [%1 | %2] ʙᴀɴɴᴇᴅ: %3 (%4)",
			banned: "🔨 ʙᴀɴɴᴇᴅ [%1 | %2]: %3 (%4)",
			notBanned: "⚠️ [%1 | %2] ɴᴏᴛ ʙᴀɴɴᴇᴅ",
			unbanned: "✅ ᴜɴʙᴀɴɴᴇᴅ [%1 | %2]",
			missingReason: "⚠️ ᴇɴᴛᴇʀ ʙᴀɴ ʀᴇᴀꜱᴏɴ",
			info: "📌 %1 • %2 • %4 ᴍᴇᴍꜱ (♂ %5 / ♀ %6) • %7 ᴍꜱɢꜱ%8"
		}
	},
	tid: {
		description: "Get group thread ID",
		guide: "{pn}"
	},
	tik: {
		description: "Download TikTok media",
		guide: "{pn} [video|audio] <url>",
		text: {
			invalidUrl: "⚠️ ɪɴᴠᴀʟɪᴅ ᴛɪᴋᴛᴏᴋ ᴜʀʟ",
			downloadingVideo: "⏳ ᴅᴏᴡɴʟᴏᴀᴅɪɴɢ ᴠɪᴅᴇᴏ: %1",
			downloadedSlide: "✅ ꜱʟɪᴅᴇ: %1\n%2",
			downloadedVideo: "✅ ᴠɪᴅᴇᴏ: %1\nᴜʀʟ: %2",
			downloadingAudio: "⏳ ᴅᴏᴡɴʟᴏᴀᴅɪɴɢ ᴀᴜᴅɪᴏ: %1",
			downloadedAudio: "✅ ᴀᴜᴅɪᴏ: %1"
		}
	},
	trigger: {
		description: "Trigger meme image",
		guide: "{pn} [@tag]"
	},
	uid: {
		description: "Get Facebook UID",
		guide: "{pn} [@tag | profile link]",
		text: {
			syntaxError: "⚠️ @ᴛᴀɢ ꜱᴏᴍᴇᴏɴᴇ ᴏʀ ʟᴇᴀᴠᴇ ʙʟᴀɴᴋ"
		}
	},
	unsend: {
		description: "Unsend bot message",
		guide: "Reply to bot message with {pn}",
		text: {
			syntaxError: "⚠️ ʀᴇᴘʟʏ ᴛᴏ ᴀ ʙᴏᴛ ᴍᴇꜱꜱᴀɢᴇ"
		}
	},
	user: {
		description: "Manage bot users",
		guide: "{pn} [find <name> | ban [uid/@tag] <reason> | unban [uid/@tag]]",
		text: {
			noUserFound: "❌ ɴᴏ ᴜꜱᴇʀ '%1'",
			userFound: "🔎 %1 ᴍᴀᴛᴄʜ(ᴇꜱ) ꜰᴏʀ '%2':\n%3",
			uidRequired: "⚠️ ᴜɪᴅ / @ᴛᴀɢ / ʀᴇᴘʟʏ ʀᴇQᴜɪʀᴇᴅ",
			reasonRequired: "⚠️ ʙᴀɴ ʀᴇᴀꜱᴏɴ ʀᴇQᴜɪʀᴇᴅ",
			userHasBanned: "⚠️ [%1 | %2] ʙᴀɴɴᴇᴅ: %3 (%4)",
			userBanned: "🔨 ʙᴀɴɴᴇᴅ [%1 | %2]: %3 (%4)",
			uidRequiredUnban: "⚠️ ᴜɪᴅ ʀᴇQᴜɪʀᴇᴅ ᴛᴏ ᴜɴʙᴀɴ",
			userNotBanned: "⚠️ [%1 | %2] ɴᴏᴛ ʙᴀɴɴᴇᴅ",
			userUnbanned: "✅ ᴜɴʙᴀɴɴᴇᴅ [%1 | %2]"
		}
	},
	videofb: {
		description: "Download public FB video/story",
		guide: "{pn} <url>",
		text: {
			missingUrl: "⚠️ ᴇɴᴛᴇʀ ꜰʙ ᴠɪᴅᴇᴏ/ꜱᴛᴏʀʏ ᴜʀʟ",
			error: "❌ ꜰᴀᴄᴇʙᴏᴏᴋ ᴅᴏᴡɴʟᴏᴀᴅ ꜰᴀɪʟᴇᴅ",
			downloading: "⏳ ᴅᴏᴡɴʟᴏᴀᴅɪɴɢ ꜰʙ ᴠɪᴅᴇᴏ...",
			tooLarge: "⚠️ ᴠɪᴅᴇᴏ ᴇxᴄᴇᴇᴅꜱ 83ᴍʙ"
		}
	},
	warn: {
		description: "Warn members (3 warns = ban)",
		guide: "{pn} [@tag <reason> | list | listban | info | unban <uid> | unwarn <uid> | warn reset]",
		text: {
			list: "⚠️ ᴡᴀʀɴᴇᴅ ᴜꜱᴇʀꜱ:\n%1\nɪɴꜰᴏ: %2warn info",
			listBan: "🚫 3/3 ᴡᴀʀɴ ʙᴀɴꜱ:\n%1",
			listEmpty: "✅ ɴᴏ ᴡᴀʀɴᴇᴅ ᴜꜱᴇʀꜱ",
			listBanEmpty: "✅ ɴᴏ ʙᴀɴɴᴇᴅ ᴜꜱᴇʀꜱ",
			invalidUid: "⚠️ ɪɴᴠᴀʟɪᴅ ᴜɪᴅ",
			noData: "ɴᴏ ᴅᴀᴛᴀ",
			noPermission: "⚠️ ɢʀᴏᴜᴘ ᴀᴅᴍɪɴꜱ ᴏɴʟʏ",
			invalidUid2: "⚠️ ɪɴᴠᴀʟɪᴅ ᴜɪᴅ",
			notBanned: "⚠️ %1 ɴᴏᴛ ʙᴀɴɴᴇᴅ",
			unbanSuccess: "✅ ᴜɴʙᴀɴɴᴇᴅ [%1 | %2]",
			noPermission2: "⚠️ ɢʀᴏᴜᴘ ᴀᴅᴍɪɴꜱ ᴏɴʟʏ",
			invalidUid3: "⚠️ ᴜɪᴅ ᴏʀ @ᴛᴀɢ ʀᴇQᴜɪʀᴇᴅ",
			noData2: "⚠️ ɴᴏ ᴡᴀʀɴꜱ ꜰᴏʀ %1",
			notEnoughWarn: "❌ %1 ʜᴀꜱ ᴏɴʟʏ %2 ᴡᴀʀɴ(ꜱ)",
			unwarnSuccess: "✅ ʀᴇᴍᴏᴠᴇᴅ ᴡᴀʀɴ #%1 ꜰʀᴏᴍ [%2 | %3]",
			noPermission3: "⚠️ ɢʀᴏᴜᴘ ᴀᴅᴍɪɴꜱ ᴏɴʟʏ",
			resetWarnSuccess: "✅ ᴡᴀʀɴ ᴅᴀᴛᴀ ʀᴇꜱᴇᴛ",
			noPermission4: "⚠️ ɢʀᴏᴜᴘ ᴀᴅᴍɪɴꜱ ᴏɴʟʏ",
			invalidUid4: "⚠️ @ᴛᴀɢ ᴏʀ ʀᴇᴘʟʏ ᴛᴏ ᴍᴇꜱꜱᴀɢᴇ",
			warnSuccess: "⚠️ %1 (%2) ᴡᴀʀɴᴇᴅ — %4 (%5) | 3/3 ʙᴀɴ! ᴜɴʙᴀɴ: %6warn unban %3",
			noPermission5: "⚠️ ᴍᴀᴋᴇ ʙᴏᴛ ɢʀᴏᴜᴘ ᴀᴅᴍɪɴ ᴛᴏ ᴋɪᴄᴋ",
			warnSuccess2: "⚠️ %1 (%2) ᴡᴀʀɴᴇᴅ — %4 (%5) | %6 ʟᴇꜰᴛ",
			hasBanned: "⚠️ ᴀʟʀᴇᴀᴅʏ ʙᴀɴɴᴇᴅ (3/3):\n%1",
			failedKick: "❌ ᴋɪᴄᴋ ꜰᴀɪʟᴇᴅ:\n%1"
		}
	},
	weather: {
		description: "Weather & 5-day forecast",
		guide: "{pn} <location>",
		text: {
			syntaxError: "⚠️ ᴇɴᴛᴇʀ ᴀ ʟᴏᴄᴀᴛɪᴏɴ",
			notFound: "❌ ɴᴏᴛ ꜰᴏᴜɴᴅ: %1",
			error: "❌ ᴇʀʀᴏʀ: %1",
			today: "🌤️ %1 • %2°C–%3°C (ꜰᴇᴇʟꜱ %4°C–%5°C) • 🌅 %6 / 🌇 %7"
		}
	},
	ytb: {
		description: "YouTube video/audio/info",
		guide: "{pn} [video|audio|info] <query or url>",
		text: {
			error: "❌ ᴇʀʀᴏʀ: %1",
			noResult: "❌ ɴᴏ ʀᴇꜱᴜʟᴛꜱ ꜰᴏʀ '%1'",
			choose: "%1ʀᴇᴘʟʏ ᴡɪᴛʜ ɴᴜᴍʙᴇʀ ᴏʀ ᴄᴀɴᴄᴇʟ",
			downloading: "⏳ ᴅᴏᴡɴʟᴏᴀᴅɪɴɢ ᴠɪᴅᴇᴏ: %1",
			noVideo: "⚠️ ɴᴏ ᴠɪᴅᴇᴏ < 83ᴍʙ",
			downloadingAudio: "⏳ ᴅᴏᴡɴʟᴏᴀᴅɪɴɢ ᴀᴜᴅɪᴏ: %1",
			noAudio: "⚠️ ɴᴏ ᴀᴜᴅɪᴏ < 26ᴍʙ",
			info: "🎬 %1 • %2 • %4 • 👁️ %5 • 👍 %6",
			listChapter: "\n📖 ᴄʜᴀᴘᴛᴇʀꜱ: %1"
		}
	}
};
