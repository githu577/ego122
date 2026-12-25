"use strict";

const delay = ms =>
  new Promise(resolve => setTimeout(resolve, ms));

module.exports = {
  config: {
    name: "autoActive",
    version: "2.0",
    author: "EGO",
    category: "system"
  },

  onStart: async function ({ api, threadsData }) {
    if (global.egoActiveSent) return;

    console.log("[EGO ACTIVE] Starting...");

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
      await delay(10000);

      const threads = await threadsData.getAll();

      console.log(
        `[EGO ACTIVE] Threads found: ${threads.length}`
      );

      let success = 0;
      let failed = 0;

      for (const thread of threads) {
        const id = thread.threadID || thread.threadId;

        if (!id || thread.isGroup !== true) {
          console.log(
            `[EGO ACTIVE] Skipped: ${id}`
          );
          continue;
        }

        try {
          try {
            await send({
              body: message,
              effect: "avatar_love"
            }, id);
          } catch (effectError) {
            console.log(
              "[EGO ACTIVE] Effect failed, trying normal message"
            );

            await send(message, id);
          }

          success++;

          console.log(
            `[EGO ACTIVE] Sent: ${id}`
          );

        } catch (err) {
          failed++;

          console.log(
            `[EGO ACTIVE] Failed: ${id} | ${err.message || err}`
          );
        }

        await delay(5000);
      }

      console.log(
        `[EGO ACTIVE] Success: ${success} | Failed: ${failed}`
      );

      if (success > 0) {
        global.egoActiveSent = true;
      }

    } catch (err) {
      console.log(
        "[EGO ACTIVE] ERROR:",
        err.message || err
      );
    }
  }
};
