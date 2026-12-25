module.exports = {
  config: {
    name: "autoActive",
    version: "1.0",
    author: "EGO",
    category: "system"
  },

  onStart: async function ({ api, threadsData }) {
    if (global.egoActiveSent) return;
    global.egoActiveSent = true;

    const message = ` вσт ᴀᴄтɪᴠᴇ ѕтαтυѕ 
╭────────────‣
├‣ ʙᴏᴛ ɪs ɴᴏᴡ ᴀᴄᴛɪᴠᴇ 🟢
├‣ ѕуѕтєм : !
├‣ ɢʀᴏᴜᴘ : !
├‣ ᴛʏᴘᴇ -ʜᴇʟᴘ ғᴏʀ ᴄᴏᴍᴍᴀɴᴅs
├‣ ᴏᴡɴᴇʀ : ᴇ ɢᴏ
╰────────────◊`;

    try {
      const threads = await threadsData.getAll();
      let count = 0;

      for (const thread of threads) {
        if (thread.isGroup !== true) continue;

        try {
          await new Promise((resolve, reject) => {
            api.sendMessage(message, thread.threadID, err => {
              if (err) reject(err);
              else resolve();
            });
          });

          count++;
          console.log(`[EGO ACTIVE] Sent to ${thread.threadID}`);

          await new Promise(resolve => setTimeout(resolve, 5000));
        } catch (err) {
          console.log(`[EGO ACTIVE] Failed: ${thread.threadID}`);
        }
      }

      console.log(`[EGO ACTIVE] Total groups: ${count}`);
    } catch (err) {
      global.egoActiveSent = false;
      console.log("[EGO ACTIVE] Error:", err.message);
    }
  }
};
