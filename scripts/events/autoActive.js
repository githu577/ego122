"use strict";

const delay = ms =>
  new Promise(resolve => setTimeout(resolve, ms));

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

module.exports = {
  config: {
    name: "autoActive",
    version: "2.2",
    author: "EGO",
    category: "system"
  },

  onStart: async function ({ api, threadsData }) {
    if (global.egoActiveSent) return;

    console.log(
      "[EGO ACTIVE] Waiting 5 seconds..."
    );

    const message = ` вσт ᴀᴄтɪᴠᴇ ѕтαтυѕ
╭────────────‣
├‣ ʙᴏᴛ ɪs ɴᴏᴡ ᴀᴄᴛɪᴠᴇ 🟢
├‣ ѕуѕтєм : ᴏɴʟɪɴᴇ
├‣ ɢʀᴏᴜᴘ : ᴀᴄᴛɪᴠᴇ
├‣ ᴛʏᴘᴇ -ʜᴇʟᴘ ғᴏʀ ᴄᴏᴍᴍᴀɴᴅs
├‣ ᴏᴡɴᴇʀ : ᴇ ɢᴏ
╰────────────◊`;

    const send = (payload, id) =>
      new Promise((resolve, reject) => {
        api.sendMessage(payload, id, err => {
          if (err) reject(err);
          else resolve();
        });
      });

    try {
      // Bot RUN এর ৫ সেকেন্ড পর
      await delay(5000);

      const threads = await threadsData.getAll();

      console.log(
        `[EGO ACTIVE] Threads: ${threads.length}`
      );

      let success = 0;
      let fxIndex = 0;

      for (const thread of threads) {
        const id =
          thread.threadID ||
          thread.threadId;

        if (!id || thread.isGroup !== true) {
          continue;
        }

        // র‍্যান্ডম effect চাইলে নিচের লাইন ব্যবহার করো:
        // const fx = FX[Math.floor(Math.random() * FX.length)];
        // সিরিয়ালি (round-robin) চাইলে:
        const fx = FX[fxIndex % FX.length];
        fxIndex++;

        try {
          if (fx.solo) {
            try {
              await send({
                body: fx.icon,
                effect: fx.id
              }, id);
            } catch {
              await send(fx.icon, id);
            }
          } else {
            try {
              await send({
                body: message,
                effect: fx.id
              }, id);
            } catch {
              await send(message, id);
            }
          }

          success++;

          console.log(
            `[EGO ACTIVE] Sent: ${id} (FX: ${fx.id})`
          );

        } catch (err) {
          console.log(
            `[EGO ACTIVE] Failed: ${id}`,
            err.message || err
          );
        }

        // পরবর্তী গ্রুপের জন্য ছোট বিরতি
        await delay(1000);
      }

      if (success > 0) {
        global.egoActiveSent = true;
      }

      console.log(
        `[EGO ACTIVE] Total Sent: ${success}`
      );

    } catch (err) {
      console.log(
        "[EGO ACTIVE] Error:",
        err.message || err
      );
    }
  }
};
