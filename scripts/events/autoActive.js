const FX = [
  { id: "love", icon: "❤️" },
  { id: "fire", icon: "🔥" },
  { id: "celebration", icon: "🎉" },
  { id: "gift_wrap", icon: "🎁" },
  { id: "avatar_love", icon: "🥰" },
  { id: "avatar_laugh", icon: "😂" },
  { id: "avatar_angry", icon: "😡" },
  { id: "avatar_cry", icon: "😭" }
];

function getRandomEffect() {
  return FX[Math.floor(Math.random() * FX.length)];
}

function sendMessage(api, message, threadID) {
  return new Promise((resolve, reject) => {
    api.sendMessage(message, threadID, (err, info) => {
      if (err) return reject(err);
      resolve(info);
    });
  });
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

module.exports = {
  config: {
    name: "autoActive",
    version: "2.0",
    author: "EGO",
    category: "system"
  },

  onStart: async function ({ api, threadsData }) {
    if (global.egoActiveSent) return;
    global.egoActiveSent = true;

    const message = ` вσт ᴀᴄтɪᴠᴇ ѕтαтυѕ 
╭────────────‣
├‣ ʙᴏᴛ ɪs ɴᴏᴡ ᴀᴄтɪᴠᴇ 🟢
├‣ ѕуѕтєм : !
├‣ ɢʀᴏᴜᴘ : !
├‣ ᴛʏᴘᴇ -ʜᴇʟᴘ ғᴏʀ ᴄᴏᴍᴍᴀɴᴅs
├‣ ᴏᴡɴᴇʀ : ᴇ ɢᴏ
╰────────────◊`;

    try {
      const threads = await threadsData.getAll();

      let count = 0;
      let effectCount = 0;
      let normalCount = 0;
      let failedCount = 0;

      console.log("━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log(" EGO AUTO ACTIVE v2.0");
      console.log(" ALL 8 EFFECTS LOADED");
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━");

      for (const thread of threads) {
        if (thread.isGroup !== true) continue;

        const threadID = thread.threadID;
        const fx = getRandomEffect();

        try {
          await sendMessage(api, {
            body: message,
            effect: fx.id
          }, threadID);

          count++;
          effectCount++;

          console.log(
            `[EGO FX] ${fx.icon} ${fx.id} | ${threadID}`
          );

        } catch (effectError) {

          console.log(
            `[EGO FX] ${fx.id} unavailable | Trying normal message`
          );

          try {
            await sendMessage(api, message, threadID);

            count++;
            normalCount++;

            console.log(
              `[EGO NORMAL] Sent to ${threadID}`
            );

          } catch (normalError) {
            failedCount++;

            console.log(
              `[EGO FAILED] ${threadID} | ${normalError.message || normalError}`
            );
          }
        }

        await sleep(5000);
      }

      console.log("━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log(`[EGO ACTIVE] Total Sent: ${count}`);
      console.log(`[EGO FX] Effect Sent: ${effectCount}`);
      console.log(`[EGO NORMAL] Normal Sent: ${normalCount}`);
      console.log(`[EGO FAILED] Failed: ${failedCount}`);
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━");

    } catch (err) {
      global.egoActiveSent = false;

      console.log(
        "[EGO ACTIVE] Error:",
        err.message || err
      );
    }
  }
};
