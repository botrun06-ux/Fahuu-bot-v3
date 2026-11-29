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

const CAPTIONS = [
    "✨ A little glimpse of Sizu — always here, always active. 🎀",
    "💫 Say hello to Sizu, your cute little Messenger companion. 🤖❤️",
    "🎀 Sizu is online — bringing good vibes, smiles and a little magic. ✨",
    "🌸 Welcome to Sizu's world — cute, smart and always ready to help. 💕",
    "⚡ Sizu is active! Stay connected and enjoy the vibe. 🎀",
    "💖 Just Sizu being Sizu — spreading positive energy everywhere. ✨",
    "🌙 A special moment with Sizu — hope this brings a smile to you. 🎀",
    "🤖 Meet Sizu — your friendly Messenger bot with a cute personality. ❤️",
    "✨ Sizu has arrived! Keep smiling and enjoy every moment. 🎀"
];

module.exports = {
    config: {
        name: "sizu",
        aliases: ["sizuinfo", "sizuinfo", "sizu"],
        version: "3.0",
        author: "Ahmed Sumon",
        countDown: 5,
        role: 0,
        description: {
            en: "Show Sizu bot information with a random video"
        },
        category: "info",
        guide: {
            en: "Just say Sizu"
        }
    },

    langs: {
        en: {
            info: `╭━━━〔 🎀 SIZU 〕━━━╮
┃
┃ ✦ Name : Sizuka Minamoto 🎀
┃ ✦ Age : 18
┃ ✦ Study : Inter 1st Year
┃ ✦ Gender : Female
┃ ✦ Relationship : Single 💔
┃ ✦ Status : Active ⚡
┃ ✦ Type : Messenger Bot 🤖
┃ ✦ Developer : Ahmed Sumon
┃
╰━━━━━━━━━━━━━━━━━━╯`,

            error: "❌ Sorry! Sizu video could not be sent."
        }
    },

    onStart: async function ({ api, event, message, getLang }) {
        // This command is intentionally prefix-free.
        // The actual message listener is handled below.
        return;
    },

    onChat: async function ({ api, event, message, getLang }) {

        try {

            const body = String(event.body || "").trim();

            // Prefix ছাড়া শুধু "sizu" ডাকলে কাজ করবে
            if (!/^sizu$/i.test(body)) {
                return;
            }

            // Random video
            const videoURL =
                VIDEOS[Math.floor(Math.random() * VIDEOS.length)];

            // Random caption
            const caption =
                CAPTIONS[Math.floor(Math.random() * CAPTIONS.length)];

            const cacheDir = path.join(__dirname, "cache");

            await fs.ensureDir(cacheDir);

            const filePath = path.join(
                cacheDir,
                `sizu_${Date.now()}.mp4`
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

            await new Promise((resolve, reject) => {
                writer.on("finish", resolve);
                writer.on("error", reject);
            });

            // Send information + random English caption + video
            await message.reply({
                body: `${caption}\n\n${getLang("info")}`,
                attachment: fs.createReadStream(filePath)
            });

            // Delete cached video after sending
            setTimeout(async () => {
                try {
                    if (await fs.pathExists(filePath)) {
                        await fs.remove(filePath);
                    }
                } catch (e) {}
            }, 10000);

        } catch (error) {

            console.error("SIZU ERROR:", error);

            try {
                await message.reply(getLang("error"));
            } catch (e) {
                console.error("SIZU REPLY ERROR:", e);
            }
        }
    }
};
