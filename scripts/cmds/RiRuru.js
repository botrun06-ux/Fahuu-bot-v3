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
    name: "botinfo",
    aliases: ["info", "ruru", "about"],
    version: "1.0.0",
    author: "Sumon",
    shortDescription: "Ri Ruru Bot Information",
    longDescription: "Shows Ri Ruru bot information when mentioned",
    category: "info",
    guide: {
      en: "{pn}"
    }
  },

  onStart: async function ({ api, event }) {
    const botID = api.getCurrentUserID();

    // শুধু Ri Ruru-কে mention করলে কাজ করবে
    if (!event.mentions || !event.mentions[botID]) {
      return;
    }

    const info = `
╭━━━〔 🤖 RI RURU 〕━━━╮
┃
┃ ✦ Name : Ri Ruru
┃ ✦ Age : hidden
┃ ✦ Status : Active ⚡
┃ ✦ Type : Messenger Bot
┃ ✦ Developer : Ahmed Sumon
┃ amk Bot,Baby,Jan,bby bole dak deo 😗🔪
╰━━━━━━━━━━━━━━━━━━╯
`;

    const cacheDir = path.join(__dirname, "cache");

    try {
      await fs.ensureDir(cacheDir);

      // প্রতিবার random video
      const videoURL =
        VIDEO_URLS[Math.floor(Math.random() * VIDEO_URLS.length)];

      const videoPath = path.join(
        cacheDir,
        `ruru_${Date.now()}.mp4`
      );

      const response = await axios({
        method: "GET",
        url: videoURL,
        responseType: "arraybuffer",
        timeout: 30000
      });

      await fs.writeFile(videoPath, response.data);

      await api.sendMessage(
        {
          body: info,
          attachment: fs.createReadStream(videoPath)
        },
        event.threadID,
        async () => {
          try {
            await fs.remove(videoPath);
          } catch (e) {}
        },
        event.messageID
      );

    } catch (error) {
      console.error("RI RURU VIDEO ERROR:", error);

      await api.sendMessage(
        info,
        event.threadID,
        event.messageID
      );
    }
  }
};
