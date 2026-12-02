
const { getTime, drive } = global.utils;
const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");
const { createCanvas, loadImage } = require("canvas");

if (!global.temp.welcomeEvent)
    global.temp.welcomeEvent = {};

const FONT = '"Segoe UI", Arial, sans-serif';

const THEMES = {
    welcome: { a: "#00f0ff", b: "#ff2bd6", c: "#7b61ff" },
    bot: { a: "#a855ff", b: "#00ffa3", c: "#ff3d81" }
};

function rgba(hex, alpha) {
    const h = hex.replace("#", "");
    return `rgba(${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4, 6), 16)},${alpha})`;
}

function setFont(ctx, size, weight = "bold") {
    ctx.font = `${weight} ${size}px ${FONT}`;
}

function fitText(ctx, text, maxWidth, size, weight = "bold") {
    let s = size;
    setFont(ctx, s, weight);
    while (ctx.measureText(String(text)).width > maxWidth && s > 14) {
        s--;
        setFont(ctx, s, weight);
    }
    let result = String(text);
    while (ctx.measureText(result).width > maxWidth && result.length > 1) {
        result = result.slice(0, -1);
    }
    return result === String(text) ? result : result + "...";
}

function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.closePath();
}

function glowStroke(ctx, color, width = 3, blur = 20) {
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = blur;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.restore();
}

function neonText(ctx, text, x, y, color, blur = 20) {
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = blur;
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#ffffff";
    ctx.fillText(text, x, y);
    ctx.restore();
}

async function fetchImage(url) {
    if (!url) return null;
    try {
        const res = await axios.get(url, {
            responseType: "arraybuffer",
            timeout: 12000,
            headers: { "User-Agent": "Mozilla/5.0" }
        });
        return await loadImage(Buffer.from(res.data));
    } catch (e) {
        console.log("[WELCOME] Image error:", e.message);
        return null;
    }
}

function drawBackground(ctx, w, h, t) {
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#06060f");
    bg.addColorStop(0.5, "#100b24");
    bg.addColorStop(1, "#030309");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    for (const [x, y, r, color] of [
        [0, 0, 700, t.a],
        [w, h, 800, t.b],
        [w, 0, 500, t.c]
    ]) {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, rgba(color, 0.3));
        g.addColorStop(1, rgba(color, 0));
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
    }

    ctx.strokeStyle = rgba(t.a, 0.06);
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

    for (let i = 0; i < 100; i++) {
        ctx.fillStyle = rgba(t.a, Math.random() * 0.4);
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 2 + 0.5, 0, Math.PI * 2);
        ctx.fill();
    }
}

function drawFrame(ctx, w, h, t) {
    roundRectPath(ctx, 30, 30, w - 60, h - 60, 25);
    glowStroke(ctx, t.a, 4, 25);

    roundRectPath(ctx, 48, 48, w - 96, h - 96, 18);
    ctx.strokeStyle = rgba(t.b, 0.5);
    ctx.lineWidth = 2;
    ctx.stroke();
}

function drawDivider(ctx, x1, x2, y, t) {
    const g = ctx.createLinearGradient(x1, 0, x2, 0);
    g.addColorStop(0, rgba(t.a, 0));
    g.addColorStop(0.5, t.a);
    g.addColorStop(1, rgba(t.b, 0));

    ctx.save();
    ctx.strokeStyle = g;
    ctx.lineWidth = 3;
    ctx.shadowColor = t.a;
    ctx.shadowBlur = 15;
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(x2, y);
    ctx.stroke();
    ctx.restore();
}

function drawAvatar(ctx, img, x, y, r, color) {
    ctx.save();

    ctx.beginPath();
    ctx.arc(x, y, r + 16, 0, Math.PI * 2);
    glowStroke(ctx, color, 5, 25);

    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.clip();

    if (img) {
        const scale = Math.max(2 * r / img.width, 2 * r / img.height);
        const iw = img.width * scale;
        const ih = img.height * scale;
        ctx.drawImage(img, x - iw / 2, y - ih / 2, iw, ih);
    } else {
        ctx.fillStyle = "#17172d";
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }

    ctx.restore();

    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.stroke();
}

function drawInfoBox(ctx, x, y, w, h, label, value, color) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 15);
    ctx.fillStyle = "rgba(12,12,28,0.9)";
    ctx.fill();
    glowStroke(ctx, color, 2, 14);
    ctx.restore();

    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";

    setFont(ctx, 18);
    ctx.fillStyle = "#9999aa";
    ctx.fillText(label, x + 25, y + 32);

    setFont(ctx, 30);
    ctx.fillStyle = "#ffffff";
    ctx.fillText(fitText(ctx, value, w - 45, 30), x + 25, y + h - 18);
}

function drawBanner(ctx, x, y, text, color) {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    setFont(ctx, 28);

    const fitted = fitText(ctx, text, 850, 28);
    const width = ctx.measureText(fitted).width + 70;

    roundRectPath(ctx, x - width / 2, y - 28, width, 56, 28);
    ctx.fillStyle = "rgba(10,10,26,0.9)";
    ctx.fill();
    glowStroke(ctx, color, 3, 20);
    neonText(ctx, fitted, x, y, color, 15);
}

function ordinal(n) {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

async function createWelcomeCard(d) {
    const W = 1600, H = 900;
    const t = THEMES.welcome;
    const canvas = createCanvas(W, H);
    const ctx = canvas.getContext("2d");

    drawBackground(ctx, W, H, t);
    drawFrame(ctx, W, H, t);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    setFont(ctx, 100);
    neonText(ctx, "WELCOME", W / 2, 120, t.a, 40);

    setFont(ctx, 42);
    neonText(ctx, fitText(ctx, "TO " + d.groupName.toUpperCase(), 1100, 42), W / 2, 190, t.b);

    drawDivider(ctx, 150, W - 150, 245, t);

    drawAvatar(ctx, d.groupImg, 290, 430, 120, t.a);
    setFont(ctx, 35);
    neonText(ctx, fitText(ctx, d.groupName, 420, 35), 290, 620, t.a);
    setFont(ctx, 20, "normal");
    ctx.fillStyle = "#aaaaaa";
    ctx.fillText("GROUP", 290, 665);

    drawAvatar(ctx, d.userImg, 1310, 430, 140, t.b);
    setFont(ctx, 42);
    neonText(ctx, fitText(ctx, d.userName, 450, 42), 1310, 640, t.b);

    drawBanner(ctx, 1310, 720, `${ordinal(d.memberCount)} MEMBER`, t.a);

    drawInfoBox(ctx, 520, 300, 560, 100, "TOTAL MEMBERS", String(d.memberCount), t.a);
    drawInfoBox(ctx, 520, 415, 560, 100, "ADDED BY", d.adderName, t.b);
    drawInfoBox(ctx, 520, 530, 560, 100, "JOINED ON", `${d.dateStr} | ${d.timeStr}`, t.c);

    drawDivider(ctx, 150, W - 150, 790, t);

    setFont(ctx, 22, "normal");
    ctx.fillStyle = "#aaaaaa";
    ctx.fillText("Created By Hamim Developer", W / 2, 830);

    return canvas.toBuffer("image/png");
}

async function createBotCard(d) {
    const W = 1600, H = 900;
    const t = THEMES.bot;
    const canvas = createCanvas(W, H);
    const ctx = canvas.getContext("2d");

    drawBackground(ctx, W, H, t);
    drawFrame(ctx, W, H, t);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    setFont(ctx, 75);
    neonText(ctx, "THANKS FOR INVITING ME", W / 2, 120, t.a, 40);

    setFont(ctx, 40);
    neonText(ctx, `I AM ${d.botName.toUpperCase()}`, W / 2, 190, t.b);

    drawDivider(ctx, 150, W - 150, 245, t);

    drawAvatar(ctx, d.groupImg, 280, 400, 105, t.a);
    drawAvatar(ctx, d.botImg, 800, 400, 135, t.b);
    drawAvatar(ctx, d.adderImg, 1320, 400, 105, t.a);

    setFont(ctx, 32);
    neonText(ctx, fitText(ctx, d.groupName, 400, 32), 280, 570, t.a);
    neonText(ctx, fitText(ctx, d.botName, 440, 32), 800, 590, t.b);
    neonText(ctx, fitText(ctx, d.adderName, 400, 32), 1320, 570, t.a);

    setFont(ctx, 20, "normal");
    ctx.fillStyle = "#aaaaaa";
    ctx.fillText("GROUP", 280, 615);
    ctx.fillText("BOT", 800, 635);
    ctx.fillText("ADDED BY", 1320, 615);

    const bw = 322, gap = 30, bx = 110, by = 665;
    drawInfoBox(ctx, bx, by, bw, 85, "MEMBERS", String(d.memberCount), t.a);
    drawInfoBox(ctx, bx + bw + gap, by, bw, 85, "ADMINS", String(d.adminCount), t.b);
    drawInfoBox(ctx, bx + (bw + gap) * 2, by, bw, 85, "PREFIX", `[ ${d.prefix} ]`, t.c);
    drawInfoBox(ctx, bx + (bw + gap) * 3, by, bw, 85, "ADDED ON", d.dateStr, t.a);

    drawBanner(ctx, W / 2, 790, `TYPE [ ${d.prefix}help ] TO SEE MY MENU`, t.b);

    setFont(ctx, 18, "normal");
    ctx.fillStyle = "#aaaaaa";
    ctx.fillText("Created By Hamim Developer", W / 2, 845);

    return canvas.toBuffer("image/png");
}

async function getGroupInfo(api, threadID, threadData) {
    let info = null;

    try {
        info = await api.getThreadInfo(threadID);
    } catch (e) {
        console.log("[WELCOME] Thread info error:", e.message);
    }

    const members = threadData?.members;
    const fallbackCount = Array.isArray(members)
        ? members.length
        : members ? Object.keys(members).length : 1;

    return {
        name: info?.threadName || info?.name || threadData?.threadName || "Group",
        memberCount: info?.participantIDs?.length || fallbackCount,
        adminCount: info?.adminIDs?.length || threadData?.adminIDs?.length || 0,
        image: info?.imageSrc || threadData?.imageSrc ||
            `https://graph.facebook.com/${threadID}/picture?width=720&height=720`
    };
}

async function sendCard(message, buffer, body, mentions) {
    const dir = path.join(__dirname, "..", "cache");
    await fs.ensureDir(dir);

    const filePath = path.join(dir, `welcome_${Date.now()}_${Math.random().toString(36).slice(2)}.png`);
    await fs.writeFile(filePath, buffer);

    try {
        const payload = {
            attachment: fs.createReadStream(filePath)
        };

        if (body) payload.body = body;
        if (mentions?.length) payload.mentions = mentions;

        await message.send(payload);
    } finally {
        setTimeout(() => fs.remove(filePath).catch(() => {}), 15000);
    }
}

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

            welcomeMessage: "╔═════════════════╗\n       📥 INVITATION ACCEPTED\n╚═════════════════╝\n━━━━━━━━━━━━━━━━━━\n✨ PREFIX: [ %1 ]\n📖 TYPE [ %1help ] TO SEE MY MENU\n\nTHANK YOU FOR ADDING ME!",

            multiple1: "NEW MEMBER",
            multiple2: "NEW MEMBERS",

            defaultWelcomeMessage: "👋 Hello {userNameTag}!\n🏘️ Welcome to {boxName}!\n🕒 Have a good {session}!"
        }
    },

    onStart: async ({ threadsData, message, event, api, getLang, usersData }) => {
        if (event.logMessageType !== "log:subscribe") return;

        const { threadID } = event;
        const hours = Number(getTime("HH"));
        const prefix = global.utils.getPrefix(threadID);
        const botID = api.getCurrentUserID();
        const added = event.logMessageData?.addedParticipants || [];

        if (!added.length) return;

        if (added.some(item => String(item.userFbId) === String(botID))) {
            try {
                const nick = global.GoatBot.config.nickNameBot;
                if (nick) await api.changeNickname(nick, threadID, botID);

                const threadData = await threadsData.get(threadID);
                const group = await getGroupInfo(api, threadID, threadData);

                const adderID = event.author;
                const [botAvatar, adderAvatar, botName, adderName] = await Promise.all([
                    usersData.getAvatarUrl(botID),
                    usersData.getAvatarUrl(adderID),
                    usersData.getName(botID),
                    usersData.getName(adderID)
                ]);

                const [botImg, groupImg, adderImg] = await Promise.all([
                    fetchImage(botAvatar),
                    fetchImage(group.image),
                    fetchImage(adderAvatar)
                ]);

                const buffer = await createBotCard({
                    botImg,
                    groupImg,
                    adderImg,
                    botName: nick || botName || "BOT",
                    groupName: group.name,
                    adderName: adderName || "Unknown",
                    memberCount: group.memberCount,
                    adminCount: group.adminCount,
                    prefix,
                    dateStr: getTime("DD/MM/YYYY")
                });

                return await sendCard(message, buffer);
            } catch (error) {
                console.error("[WELCOME] Bot card error:", error);
                return message.send(getLang("welcomeMessage", prefix));
            }
        }

        if (!global.temp.welcomeEvent[threadID]) {
            global.temp.welcomeEvent[threadID] = {
                joinTimeout: null,
                dataAddedParticipants: []
            };
        }

        const state = global.temp.welcomeEvent[threadID];
        state.dataAddedParticipants.push(...added);

        clearTimeout(state.joinTimeout);

        state.joinTimeout = setTimeout(async () => {
            try {
                const threadData = await threadsData.get(threadID);

                if (threadData.settings?.sendWelcomeMessage === false) {
                    delete global.temp.welcomeEvent[threadID];
                    return;
                }

                const participants = state.dataAddedParticipants;
                const banned = threadData.data?.banned_ban || [];
                const validUsers = participants.filter(user =>
                    !banned.some(item => String(item.id) === String(user.userFbId))
                );

                if (!validUsers.length) {
                    delete global.temp.welcomeEvent[threadID];
                    return;
                }

                const group = await getGroupInfo(api, threadID, threadData);
                const userNames = validUsers.map(user => user.fullName);
                const mentions = validUsers.map(user => ({
                    tag: user.fullName,
                    id: user.userFbId
                }));

                const adderID = event.author;

                const [adderAvatar, adderName] = await Promise.all([
                    usersData.getAvatarUrl(adderID),
                    usersData.getName(adderID)
                ]);

                const firstID = validUsers[0].userFbId;
                const userAvatar = await usersData.getAvatarUrl(firstID);

                const [userImg, adderImg, groupImg] = await Promise.all([
                    fetchImage(userAvatar),
                    fetchImage(adderAvatar),
                    fetchImage(group.image)
                ]);

                const displayName = userNames.length > 1
                    ? `${userNames[0]} +${userNames.length - 1}`
                    : userNames[0];

                let welcomeMessage =
                    threadData.data?.welcomeMessage || getLang("defaultWelcomeMessage");

                welcomeMessage = welcomeMessage
                    .replace(/\{userNameTag\}|\{userName\}/g, userNames.join(", "))
                    .replace(/\{boxName\}|\{threadName\}/g, group.name)
                    .replace(/\{multiple\}/g, userNames.length > 1
                        ? getLang("multiple2")
                        : getLang("multiple1"))
                    .replace(/\{session\}/g,
                        hours <= 10 ? getLang("session1") :
                        hours <= 12 ? getLang("session2") :
                        hours <= 18 ? getLang("session3") :
                        getLang("session4")
                    );

                const buffer = await createWelcomeCard({
                    groupImg,
                    userImg,
                    userName: displayName,
                    memberCount: group.memberCount,
                    groupName: group.name,
                    adderName: adderName || "Unknown",
                    dateStr: getTime("DD/MM/YYYY"),
                    timeStr: getTime("hh:mm A")
                });

                // Custom welcome attachments from GoatBot settings
                const form = {
                    body: welcomeMessage,
                    mentions: welcomeMessage.includes("{userNameTag}") ? mentions : mentions
                };

                if (threadData.data?.welcomeAttachment) {
                    const files = threadData.data.welcomeAttachment;
                    const attachments = await Promise.allSettled(
                        files.map(file => drive.getFile(file, "stream"))
                    );

                    form.attachment = attachments
                        .filter(result => result.status === "fulfilled")
                        .map(result => result.value);
                }

                await sendCard(message, buffer, welcomeMessage, mentions);

                // Send configured attachments separately if present
                if (form.attachment?.length) {
                    await message.send({
                        attachment: form.attachment
                    });
                }
            } catch (error) {
                console.error("[WELCOME] Card creation error:", error);
                try {
                    await message.send({
                        body: "👋 Welcome to the group!",
                        mentions: []
                    });
                } catch (sendError) {
                    console.error("[WELCOME] Fallback error:", sendError);
                }
            } finally {
                delete global.temp.welcomeEvent[threadID];
            }
        }, 1500);
    }
};

module.exports.createWelcomeCard = createWelcomeCard;
module.exports.createBotCard = createBotCard;
