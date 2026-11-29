const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

const VIDEO_URLS = [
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
        version: "1.0",
        author: "Sumon",
        countDown: 5,
        role: 0,
        description: {
            en: "Show Ri Ruru bot information when mentioned"
        },
        category: "info",
        guide: {
            en: "Mention Ri Ruru to get bot information"
        }
    },

    langs: {
        en: {
            info: `╭━━━〔 🤖 RI RURU 〕━━━╮
┃
┃ ✦ Name : Sizu 🎀❤️‍🩹
┃ ✦ Prefix : -
┃ ✦ Status : Active ⚡
┃ ✦ Type : Messenger Bot 🤖
┃ ✦ Developer : Ahmed Sumon
┃ ✦ bot bby jan bole dak deo 😗🔪
╰━━━━━━━━━━━━━━━━━━╯`
        }
    },

    onStart: async function ({ api, event, message, getLang }) {

        try {

            // Get bot's own ID
            const botID = api.getCurrentUserID();

            // Check if Ri Ruru bot is mentioned
            if (
                !event.mentions ||
                !Object.prototype.hasOwnProperty.call(
                    event.mentions,
                    botID
                )
            ) {
                return;
            }

            // Random video
            const videoURL =
                VIDEO_URLS[
                    Math.floor(Math.random() * VIDEO_URLS.length)
                ];

            const cacheDir = path.join(__dirname, "cache");

            if (!fs.existsSync(cacheDir)) {
                fs.mkdirSync(cacheDir, { recursive: true });
            }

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

                } catch (err) {

                    console.error("RI RURU SEND ERROR:", err);

                } finally {

                    // Delete temporary video
                    setTimeout(() => {
                        try {
                            if (fs.existsSync(filePath)) {
                                fs.unlinkSync(filePath);
                            }
                        } catch (e) {}
                    }, 5000);
                }

            });

            writer.on("error", (err) => {
                console.error("RI RURU DOWNLOAD ERROR:", err);

                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                }
            });

        } catch (err) {

            console.error("RI RURU ERROR:", err);

            return message.reply(
                "❌ Ri Ruru video পাঠাতে সমস্যা হয়েছে।"
            );
        }
    }
};
