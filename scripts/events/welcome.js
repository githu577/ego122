
const { getTime } = global.utils;
const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");
const { createCanvas, loadImage } = require("canvas");

if (!global.temp.welcomeEvent) global.temp.welcomeEvent = {};

const FONT = '"Segoe UI", Arial, sans-serif';

const THEMES = {
    welcome: { a: "#00f0ff", b: "#ff2bd6", c: "#7b61ff" },
    bot: { a: "#a855ff", b: "#00ffa3", c: "#ff3d81" }
};

function rgba(hex, alpha) {
    const h = hex.replace("#", "");
    return `rgba(${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4, 6), 16)},${alpha})`;
}

function font(ctx, size, weight = "bold") {
    ctx.font = `${weight} ${size}px ${FONT}`;
}

function fit(ctx, text, width, size) {
    text = String(text || "");
    font(ctx, size);
    while (ctx.measureText(text).width > width && size > 14) {
        size--;
        font(ctx, size);
    }
    while (ctx.measureText(text).width > width && text.length > 3) {
        text = text.slice(0, -1);
    }
    return text;
}

function round(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
}

function glow(ctx, color, width = 3, blur = 20) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.shadowColor = color;
    ctx.shadowBlur = blur;
    ctx.stroke();
    ctx.restore();
}

function text(ctx, value, x, y, color, size = 30) {
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    font(ctx, size);
    ctx.shadowColor = color;
    ctx.shadowBlur = 20;
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#ffffff";
    ctx.fillText(value, x, y);
    ctx.restore();
}

function background(ctx, w, h, t) {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#050510");
    g.addColorStop(0.5, "#11102a");
    g.addColorStop(1, "#030309");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    for (const [x, y, color] of [
        [0, 0, t.a], [w, h, t.b], [w, 0, t.c], [0, h, t.a]
    ]) {
        const rg = ctx.createRadialGradient(x, y, 0, x, y, 650);
        rg.addColorStop(0, rgba(color, 0.3));
        rg.addColorStop(1, rgba(color, 0));
        ctx.fillStyle = rg;
        ctx.fillRect(0, 0, w, h);
    }

    ctx.strokeStyle = "rgba(255,255,255,0.035)";
    ctx.lineWidth = 1;

    for (let x = 0; x < w; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
    }

    for (let y = 0; y < h; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
    }

    for (let i = 0; i < 90; i++) {
        ctx.fillStyle = rgba(Math.random() > 0.5 ? t.a : t.b, 0.5);
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 2 + 1, 0, Math.PI * 2);
        ctx.fill();
    }
}

function frame(ctx, w, h, t) {
    round(ctx, 30, 30, w - 60, h - 60, 25);
    glow(ctx, t.a, 4, 25);

    round(ctx, 50, 50, w - 100, h - 100, 18);
    ctx.strokeStyle = rgba(t.b, 0.5);
    ctx.lineWidth = 2;
    ctx.stroke();
}

function avatar(ctx, img, x, y, r, color) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r + 13, 0, Math.PI * 2);
    glow(ctx, color, 5, 25);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.clip();

    if (img) {
        const s = Math.max(r * 2 / img.width, r * 2 / img.height);
        const iw = img.width * s;
        const ih = img.height * s;
        ctx.drawImage(img, x - iw / 2, y - ih / 2, iw, ih);
    } else {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, rgba(color, 0.6));
        g.addColorStop(1, "#090918");
        ctx.fillStyle = g;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }

    ctx.restore();

    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.stroke();
}

function infoBox(ctx, x, y, w, label, value, color) {
    round(ctx, x, y, w, 100, 14);
    ctx.fillStyle = "rgba(10,10,28,0.9)";
    ctx.fill();
    glow(ctx, color, 2, 12);

    ctx.textAlign = "left";
    font(ctx, 18);
    ctx.fillStyle = "#999999";
    ctx.fillText(label, x + 25, y + 32);

    font(ctx, 30);
    ctx.fillStyle = "#ffffff";
    ctx.fillText(fit(ctx, value, w - 45, 30), x + 25, y + 76);
}

function ordinal(n) {
    const v = n % 100;
    return n + (["th", "st", "nd", "rd"][(v - 20) % 10] || ["th", "st", "nd", "rd"][v] || "th");
}

/* ========== FIXED IMAGE SYSTEM ========== */

async function fetchImage(url) {
    if (!url || typeof url !== "string") return null;

    try {
        const response = await axios.get(url, {
            responseType: "arraybuffer",
            headers: {
                "User-Agent": "Mozilla/5.0",
                "Accept": "image/avif,image/webp,image/apng,image/*,*/*;q=0.8"
            },
            timeout: 25000,
            maxRedirects: 5,
            validateStatus: status => status >= 200 && status < 300
        });

        const buffer = Buffer.from(response.data);

        if (!buffer.length) return null;

        return await loadImage(buffer);
    } catch (error) {
        console.error("[WELCOME IMAGE ERROR]", error.message);
        return null;
    }
}

async function getAvatarImage(api, usersData, userID) {
    if (!userID) return null;

    const urls = [];

    // First: GoatBot database
    try {
        const url = await usersData.getAvatarUrl(userID);
        if (url) urls.push(url);
    } catch (error) {
        console.error("[WELCOME DATABASE AVATAR]", error.message);
    }

    // Second: Fresh Facebook profile URL
    try {
        const info = await new Promise(resolve => {
            let finished = false;

            const done = data => {
                if (finished) return;
                finished = true;
                resolve(data);
            };

            try {
                api.getUserInfo(userID, (err, data) => {
                    done(err ? null : data);
                });
            } catch (error) {
                done(null);
            }

            setTimeout(() => done(null), 10000);
        });

        const user = info && (info[userID] || info);

        if (user) {
            if (user.thumbSrc) urls.push(user.thumbSrc);
            if (user.profileUrl) urls.push(user.profileUrl);
        }
    } catch (error) {
        console.error("[WELCOME FACEBOOK AVATAR]", error.message);
    }

    // Third: Facebook fallback
    urls.push(
        `https://graph.facebook.com/${userID}/picture?type=large&redirect=true`
    );

    for (const url of [...new Set(urls.filter(Boolean))]) {
        const image = await fetchImage(url);
        if (image) return image;
    }

    console.error("[WELCOME] Avatar unavailable:", userID);
    return null;
}

/* ========== WELCOME CARD ========== */

async function createWelcomeCard(d) {
    const W = 1600, H = 900;
    const t = THEMES.welcome;
    const canvas = createCanvas(W, H);
    const ctx = canvas.getContext("2d");

    background(ctx, W, H, t);
    frame(ctx, W, H, t);

    text(ctx, "WELCOME", 800, 120, t.a, 100);
    text(ctx, fit(ctx, "TO " + d.groupName.toUpperCase(), 1100, 42), 800, 195, t.b, 42);

    avatar(ctx, d.groupImg, 290, 430, 125, t.a);
    text(ctx, fit(ctx, d.groupName, 420, 36), 290, 620, t.a, 36);

    avatar(ctx, d.userImg, 1310, 425, 150, t.b);
    text(ctx, fit(ctx, d.userName, 450, 44), 1310, 635, t.b, 44);

    round(ctx, 1110, 690, 400, 65, 30);
    ctx.fillStyle = "rgba(10,10,25,0.9)";
    ctx.fill();
    glow(ctx, t.a, 3, 20);
    text(ctx, `${ordinal(d.memberCount)} MEMBER`, 1310, 723, t.a, 28);

    infoBox(ctx, 520, 285, 560, "TOTAL MEMBERS", String(d.memberCount), t.a);
    infoBox(ctx, 520, 400, 560, "ADDED BY", d.adderName, t.b);
    infoBox(ctx, 520, 515, 560, "JOINED ON", `${d.dateStr} | ${d.timeStr}`, t.c);

    text(ctx, "Created By Hamim Developer", 800, 835, "#ffffff", 22);

    return canvas.toBuffer("image/png");
}

/* ========== BOT CARD ========== */

async function createBotCard(d) {
    const W = 1600, H = 900;
    const t = THEMES.bot;
    const canvas = createCanvas(W, H);
    const ctx = canvas.getContext("2d");

    background(ctx, W, H, t);
    frame(ctx, W, H, t);

    text(ctx, "THANKS FOR INVITING ME", 800, 120, t.a, 75);
    text(ctx, `I AM ${d.botName.toUpperCase()}`, 800, 195, t.b, 40);

    avatar(ctx, d.groupImg, 280, 400, 110, t.a);
    text(ctx, fit(ctx, d.groupName, 400, 34), 280, 570, t.a, 34);
    text(ctx, "GROUP", 280, 615, "#ffffff", 20);

    avatar(ctx, d.botImg, 800, 400, 140, t.b);
    text(ctx, fit(ctx, d.botName, 440, 44), 800, 590, t.b, 44);
    text(ctx, "BOT", 800, 630, "#ffffff", 20);

    avatar(ctx, d.adderImg, 1320, 400, 110, t.a);
    text(ctx, fit(ctx, d.adderName, 400, 34), 1320, 570, t.a, 34);
    text(ctx, "ADDED BY", 1320, 615, "#ffffff", 20);

    infoBox(ctx, 110, 670, 320, "TOTAL MEMBERS", String(d.memberCount), t.a);
    infoBox(ctx, 460, 670, 320, "ADMINS", String(d.adminCount), t.b);
    infoBox(ctx, 810, 670, 320, "PREFIX", d.prefix, t.c);
    infoBox(ctx, 1160, 670, 320, "ADDED ON", d.dateStr, t.a);

    text(ctx, `TYPE [ ${d.prefix}help ] TO SEE MY MENU`, 800, 820, t.b, 28);
    text(ctx, "Created By Hamim Developer", 800, 865, "#ffffff", 18);

    return canvas.toBuffer("image/png");
}

/* ========== GROUP INFORMATION ========== */

async function getGroupInfo(api, threadID, threadData) {
    let info = null;

    try {
        info = await api.getThreadInfo(threadID);
    } catch (error) {
        console.error("[WELCOME GROUP INFO]", error.message);
    }

    const members = threadData && threadData.members;
    const memberArray = Array.isArray(members)
        ? members
        : Object.values(members || {});

    return {
        name: (info && (info.threadName || info.name)) ||
            (threadData && threadData.threadName) || "Our Group",

        memberCount: (info && info.participantIDs && info.participantIDs.length) ||
            memberArray.filter(x => x && x.inGroup !== false).length || 1,

        adminCount: (info && info.adminIDs && info.adminIDs.length) ||
            (threadData && threadData.adminIDs && threadData.adminIDs.length) || 0,

        image: (info && info.imageSrc) ||
            (threadData && threadData.imageSrc) ||
            null
    };
}

/* ========== SEND IMAGE ========== */

async function sendCard(message, buffer, body, mentions) {
    const dir = path.join(__dirname, "..", "cache");
    await fs.ensureDir(dir);

    const filePath = path.join(dir, `welcome_${Date.now()}.png`);

    await fs.writeFile(filePath, buffer);

    try {
        const payload = {
            attachment: fs.createReadStream(filePath)
        };

        if (body) payload.body = body;
        if (mentions && mentions.length) payload.mentions = mentions;

        await message.send(payload);
    } finally {
        setTimeout(() => {
            fs.remove(filePath).catch(() => {});
        }, 15000);
    }
}

/* ========== MAIN EVENT ========== */

module.exports = {
    config: {
        name: "welcome",
        version: "7.0",
        author: "Hamim Developer",
        category: "events"
    },

    langs: {
        en: {
            session1: "morning",
            session2: "noon",
            session3: "afternoon",
            session4: "evening",

            welcomeMessage:
                "╔═════════════════╗\n" +
                "       📥 INVITATION ACCEPTED\n" +
                "╚═════════════════╝\n" +
                "━━━━━━━━━━━━━━━━━━\n" +
                "✨ PREFIX: [ %1 ]\n" +
                "📖 TYPE [ %1help ] TO SEE MY MENU\n\n" +
                "『 THANK YOU FOR ADDING ME! 』",

            multiple1: "NEW SOUL",
            multiple2: "NEW SOULS",

            defaultWelcomeMessage:
                "『 WELCOME TO THE NIGHTMARE 』\n" +
                "━━━━━━━━━━━━━━━━━━\n" +
                "👋 HELLO, {userNameTag}!\n" +
                "🏘️ WELCOME TO: {boxName}\n" +
                "🕒 HAVE A GOOD {session}\n\n" +
                "[ 📝 NOTE: PLEASE READ THE GROUP RULES CAREFULLY ]"
        }
    },

    onStart: async ({
        threadsData,
        message,
        event,
        api,
        getLang,
        usersData
    }) => {
        if (event.logMessageType !== "log:subscribe") return;

        const addedParticipants =
            event.logMessageData &&
            event.logMessageData.addedParticipants;

        if (!Array.isArray(addedParticipants) || !addedParticipants.length) return;

        const threadID = event.threadID;
        const hours = Number(getTime("HH"));
        const botID = api.getCurrentUserID();
        const prefix = global.utils.getPrefix(threadID);
        const nickNameBot = global.GoatBot.config.nickNameBot;

        // BOT ADDED TO GROUP
        if (addedParticipants.some(item => String(item.userFbId) === String(botID))) {
            try {
                if (nickNameBot) {
                    api.changeNickname(nickNameBot, threadID, botID);
                }

                const threadData = await threadsData.get(threadID);
                const group = await getGroupInfo(api, threadID, threadData);

                const adderID = event.author;

                const [botImg, adderImg, groupImg, adderNameRaw, botNameRaw] =
                    await Promise.all([
                        getAvatarImage(api, usersData, botID),
                        getAvatarImage(api, usersData, adderID),
                        fetchImage(group.image),
                        usersData.getName(adderID).catch(() => null),
                        usersData.getName(botID).catch(() => null)
                    ]);

                const buffer = await createBotCard({
                    botImg,
                    adderImg,
                    groupImg,
                    botName: nickNameBot || botNameRaw || "BOT",
                    groupName: group.name,
                    adderName: adderNameRaw || "Unknown",
                    memberCount: group.memberCount,
                    adminCount: group.adminCount,
                    prefix,
                    dateStr: getTime("DD/MM/YYYY")
                });

                return await sendCard(message, buffer);
            } catch (error) {
                console.error("[WELCOME BOT CARD ERROR]", error);
                return message.send(getLang("welcomeMessage", prefix));
            }
        }

        // MEMBER WELCOME
        if (!global.temp.welcomeEvent[threadID]) {
            global.temp.welcomeEvent[threadID] = {
                joinTimeout: null,
                dataAddedParticipants: []
            };
        }

        const welcomeData = global.temp.welcomeEvent[threadID];

        welcomeData.dataAddedParticipants.push(...addedParticipants);

        clearTimeout(welcomeData.joinTimeout);

        welcomeData.joinTimeout = setTimeout(async () => {
            try {
                const threadData = await threadsData.get(threadID);

                if (
                    threadData.settings &&
                    threadData.settings.sendWelcomeMessage === false
                ) {
                    delete global.temp.welcomeEvent[threadID];
                    return;
                }

                const participants = welcomeData.dataAddedParticipants;
                const banned = (threadData.data && threadData.data.banned_ban) || [];

                const validUsers = participants.filter(user =>
                    !banned.some(item => String(item.id) === String(user.userFbId))
                );

                if (!validUsers.length) {
                    delete global.temp.welcomeEvent[threadID];
                    return;
                }

                const names = validUsers.map(user => user.fullName || "New Member");
                const mentions = validUsers.map(user => ({
                    tag: user.fullName || "New Member",
                    id: user.userFbId
                }));

                const group = await getGroupInfo(api, threadID, threadData);

                let welcomeMessage =
                    (threadData.data && threadData.data.welcomeMessage) ||
                    getLang("defaultWelcomeMessage");

                welcomeMessage = welcomeMessage
                    .replace(/\{userNameTag\}|\{userName\}/g, names.join(", "))
                    .replace(/\{boxName\}|\{threadName\}/g, group.name)
                    .replace(/\{multiple\}/g, names.length > 1
                        ? getLang("multiple2")
                        : getLang("multiple1"))
                    .replace(/\{session\}/g,
                        hours <= 10 ? getLang("session1") :
                        hours <= 12 ? getLang("session2") :
                        hours <= 18 ? getLang("session3") :
                        getLang("session4")
                    );

                const firstUser = validUsers[0];
                const adderID = event.author;

                const [userImg, adderImg, groupImg, adderName] =
                    await Promise.all([
                        getAvatarImage(api, usersData, firstUser.userFbId),
                        getAvatarImage(api, usersData, adderID),
                        fetchImage(group.image),
                        usersData.getName(adderID).catch(() => null)
                    ]);

                const displayName = names.length > 1
                    ? `${names[0]} +${names.length - 1}`
                    : names[0];

                const buffer = await createWelcomeCard({
                    groupImg,
                    userImg,
                    adderImg,
                    userName: displayName,
                    memberCount: group.memberCount,
                    groupName: group.name,
                    adderName: adderName || "Unknown",
                    dateStr: getTime("DD/MM/YYYY"),
                    timeStr: getTime("hh:mm A")
                });

                await sendCard(message, buffer, welcomeMessage, mentions);

            } catch (error) {
                console.error("[WELCOME MAIN ERROR]", error);

                try {
                    await message.send({
                        body: getLang("defaultWelcomeMessage"),
                        mentions: []
                    });
                } catch (sendError) {
                    console.error("[WELCOME SEND ERROR]", sendError);
                }
            } finally {
                delete global.temp.welcomeEvent[threadID];
            }
        }, 400);
    }
};

module.exports.createWelcomeCard = createWelcomeCard;
module.exports.createBotCard = createBotCard;
