const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

const VIDEOS = [
    "https://files.catbox.moe/eqxd0q.mp4",
    "https://files.catbox.moe/0iib9o.mp4",
    "https://files.catbox.moe/a67poh.mp4",
    "https://files.catbox.moe/htt8wj.mp4",
    "https://files.catbox.moe/up16lu.mp4",
    "https://files.catbox.moe/0q1dn1.mp4",
    "https://files.catbox.moe/bei56p.mp4",
    "https://files.catbox.moe/w93ovb.mp4",
    "https://files.catbox.moe/n156pc.mp4"
];

module.exports = {
    config: {
        name: "ruru",
        aliases: ["ri", "ruruinfo", "botinfo"],
        version: "2.0",
        author: "Sumon",
        countDown: 5,
        role: 0,
        description: {
            en: "Ri Ruru bot information"
        },
        category: "info",
        guide: {
            en: "Mention the bot"
        }
    },

    langs: {
        en: {
            info: `╭━━━〔 🤖 RI RURU 〕━━━╮
┃
┃ ✦ Name : Sizu 🎀❤️‍🩹
┃ ✦ prefix : -
┃ ✦ Status : Active ⚡
┃ ✦ Type : Messenger Bot 🤖
┃ ✦ Developer : Ahmed Sumon
┃ ✦ amk bot bby bole dak deo 😗
╰━━━━━━━━━━━━━━━━━━╯`,
            error: "❌ Video পাঠানো যায়নি।"
        }
    },

    onStart: async function ({ api, event, message, getLang }) {

        try {

            // Bot ID
            const botID = String(api.getCurrentUserID());

            /*
             * Messenger mention object সাধারণত:
             * {
             *   "BOT_ID": "Ri Ruru"
             * }
             */

            const mentions = event.mentions || {};

            // Mention করা ID-গুলোর মধ্যে bot ID আছে কিনা
            const isMentioned = Object.keys(mentions).some(
                id => String(id) === botID
            );

            if (!isMentioned) {
                return;
            }

            // Random video select
            const videoURL =
                VIDEOS[Math.floor(Math.random() * VIDEOS.length)];

            const cacheDir = path.join(__dirname, "cache");

            await fs.ensureDir(cacheDir);

            const filePath = path.join(
                cacheDir,
                `ruru_${Date.now()}.mp4`
            );

            // Download video
            const response = await axios({
                url: videoURL,
                method: "GET",
                responseType: "stream",
                timeout: 60000
            });

            const writer = fs.createWriteStream(filePath);

            response.data.pipe(writer);

            writer.on("finish", async () => {

                try {

                    await message.reply({
                        body: getLang("info"),
                        attachment: fs.createReadStream(filePath)
                    });

                } catch (error) {

                    console.error(
                        "RI RURU SEND ERROR:",
                        error
                    );

                    await message.reply(getLang("error"));

                } finally {

                    setTimeout(async () => {
                        try {
                            if (await fs.pathExists(filePath)) {
                                await fs.remove(filePath);
                            }
                        } catch (e) {}
                    }, 10000);

                }
            });

            writer.on("error", async (error) => {

                console.error(
                    "RI RURU DOWNLOAD ERROR:",
                    error
                );

                try {
                    if (await fs.pathExists(filePath)) {
                        await fs.remove(filePath);
                    }
                } catch (e) {}

                await message.reply(getLang("error"));
            });

        } catch (error) {

            console.error(
                "RI RURU ERROR:",
                error
            );

            return message.reply(
                "❌ Ri Ruru চালাতে সমস্যা হয়েছে।"
            );
        }
    }
};
