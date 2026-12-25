"use strict";

const delay = ms =>
  new Promise(resolve => setTimeout(resolve, ms));

// Bot run হওয়ার কতক্ষণ পর শুরু হবে (১ মিনিটের মধ্যে: 15s = 15000ms)
const STARTUP_DELAY_MS = 15000;
// প্রতি গ্রুপের মাঝে বিরতি (rate-limit এড়াতে ছোট রাখা হয়েছে)
const PER_GROUP_DELAY_MS = 350;

const FX = [
  { id: "love", icon: "❤️" },
  { id: "fire", icon: "🔥" },
  { id: "celebration", icon: "🎉" },
  { id: "gift_wrap", icon: "🎁" },
  { id: "avatar_love", icon: "🥰", solo: true },
  { id: "avatar_laugh", icon: "😂", solo: true },
  { id: "avatar_angry", icon: "😡", solo: true },
  { id: "avatar_cry", icon: "😭", solo: true }
];

const MESSAGE = ` вσт ᴀᴄтɪᴠᴇ ѕтαтυѕ
╭────────────‣
├‣ ʙᴏᴛ ɪs ɴᴏᴡ ᴀᴄᴛɪᴠᴇ 🟢
├‣ ѕуѕтєм : ᴏɴʟɪɴᴇ
├‣ ɢʀᴏᴜᴘ : ᴀᴄᴛɪᴠᴇ
├‣ ᴛʏᴘᴇ -ʜᴇʟᴘ ғᴏʀ ᴄᴏᴍᴍᴀɴᴅs
├‣ ᴏᴡɴᴇʀ : ᴇ ɢᴏ
╰────────────◊`;

async function getGroupIds(api, threadsData) {
  const ids = new Set();

  try {
    const db = threadsData || global.GoatBot?.threadsData;
    if (db && typeof db.getAll === "function") {
      const threads = await db.getAll();
      for (const t of threads || []) {
        const id = t?.threadID || t?.threadId;
        if (id && (t.isGroup === true || String(id).length >= 15)) {
          ids.add(String(id));
        }
      }
    }
  } catch (_) {}

  if (ids.size === 0 && typeof api.getThreadList === "function") {
    const list = await new Promise((resolve, reject) => {
      api.getThreadList(100, null, ["INBOX"], (err, data) => {
        if (err) reject(err);
        else resolve(data || []);
      });
    });

    for (const item of list) {
      if (item?.isGroup && item?.threadID) {
        ids.add(String(item.threadID));
      }
    }
  }

  return [...ids];
}

async function waitForApi(maxWaitMs = 45000) {
  const start = Date.now();
  while (Date.now() - start < maxWaitMs) {
    const api = global.GoatBot?.api;
    if (api && typeof api.sendMessage === "function") {
      return api;
    }
    await delay(1000);
  }
  return null;
}

async function runAutoActive(ctx = {}) {
  if (global.egoActiveRunning || global.egoActiveSent) return;
  global.egoActiveRunning = true;

  const send = (api, payload, id) =>
    new Promise((resolve, reject) => {
      api.sendMessage(payload, id, err => {
        if (err) reject(err);
        else resolve();
      });
    });

  try {
    console.log(`[EGO ACTIVE] Starting in ${STARTUP_DELAY_MS / 1000}s...`);
    await delay(STARTUP_DELAY_MS);

    const api =
      (ctx.api && typeof ctx.api.sendMessage === "function"
        ? ctx.api
        : null) || (await waitForApi(45000));

    if (!api) {
      console.log("[EGO ACTIVE] API not ready within timeout.");
      return;
    }

    const threadsData = ctx.threadsData || global.GoatBot?.threadsData;
    const groupIds = await getGroupIds(api, threadsData);
    console.log(`[EGO ACTIVE] Groups found: ${groupIds.length}`);

    let success = 0;
    let fxIndex = 0;

    for (const id of groupIds) {
      const fx = FX[fxIndex % FX.length];
      fxIndex++;

      const body = fx.solo ? fx.icon : MESSAGE;

      try {
        try {
          await send(api, { body, effect: fx.id }, id);
        } catch {
          await send(api, body, id);
        }

        success++;
        console.log(`[EGO ACTIVE] Sent: ${id} (FX: ${fx.id})`);
      } catch (err) {
        console.log(`[EGO ACTIVE] Failed: ${id}`, err?.message || err);
      }

      if (PER_GROUP_DELAY_MS > 0) {
        await delay(PER_GROUP_DELAY_MS);
      }
    }

    if (success > 0) {
      global.egoActiveSent = true;
    }

    console.log(`[EGO ACTIVE] Total Sent: ${success}`);
  } catch (err) {
    console.log("[EGO ACTIVE] Error:", err?.message || err);
  } finally {
    global.egoActiveRunning = false;
  }
}

module.exports = {
  config: {
    name: "autoActive",
    version: "3.1",
    author: "EGO",
    category: "events"
  },

  onLoad: async function (ctx = {}) {
    runAutoActive(ctx);
  },

  onStart: async function (ctx = {}) {
    await runAutoActive(ctx);
  },

  onEvent: async function (ctx = {}) {
    if (!global.egoActiveSent && !global.egoActiveRunning) {
      runAutoActive(ctx);
    }
  }
};
