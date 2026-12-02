module.exports = {
    config: {
        name: "startup",
        eventType: ["log:subscribe"],
        version: "1.0.0",
        author: "EGO",
        category: "events"
    },

    onStart: async function ({ api }) {
        try {
            const threads = await api.getThreadList(100, null, ["INBOX"]);

            for (const thread of threads) {
                if (thread.isGroup) {
                    api.sendMessage(
                        "🤖 Ego Bot Active Now 🔰🟢",
                        thread.threadID
                    );
                }
            }
        } catch (err) {
            console.log("STARTUP ERROR:", err);
        }
    }
};
