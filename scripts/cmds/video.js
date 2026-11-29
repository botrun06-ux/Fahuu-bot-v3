const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

const baseApiUrl = async () => {
  const base = await axios.get(`https://raw.githubusercontent.com/aura-mahmud/HINATA/main/baseApiUrl.json`);
  return base.data.mahmud;
};

module.exports = {
  config: {
    name: "video",
    aliases: ["v"],
    version: "2.8",
    author: "Sumon",
    countDown: 10,
    role: 0,
    description: {
      en: "Download video from YouTube (by name or link)"
    },
    category: "media",
    guide: {
      en: "{pn} <name or link>"
    }
  },

  langs: {
    en: {
      noInput: "× Baby, please provide a video name or link!",
      noResult: "× No results found.",
      success: "✅ Here's your video baby\n\n• Title: %1",
      error: "× API error: %1. Contact Sumon for help.\n• WhatsApp: 01615197003"
    }
  },

  onStart: async function ({ api, event, args, message, getLang }) {
    const authorName = String.fromCharCode(83, 117, 109, 111, 110);
    if (this.config.author !== authorName) {
      return api.sendMessage("You are not authorized to change the author name.", event.threadID, event.messageID);
    }

    const input = args.join(" ");
    if (!input) return message.reply(getLang("noInput"));

    try {
      api.setMessageReaction("🐤", event.messageID, () => {}, true);
      const apiUrl = await baseApiUrl();

      const checkurl = /^(?:https?:\/\/)?(?:m\.|www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))((\w|-){11})(?:\S+)?$/;
      let videoID;

      if (checkurl.test(input)) {
        videoID = input.match(checkurl)[1];
      } else {
        const searchRes = await axios.get(`${apiUrl}/api/ytb/search?q=${encodeURIComponent(input)}`);
        const results = searchRes.data.results;
        if (!results || results.length === 0) {
          api.setMessageReaction("🥹", event.messageID, () => {}, true);
          return message.reply(getLang("noResult"));
        }
        videoID = results[0].id;
      }

      const cacheDir = path.join(__dirname, "cache");
      if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir, { recursive: true });

      const filePath = path.join(cacheDir, `video_${Date.now()}.mp4`);

      const res = await axios.get(`${apiUrl}/api/ytb/get?id=${videoID}&type=video`);
      const { title, downloadLink } = res.data.data;

      const response = await axios({ url: downloadLink, method: 'GET', responseType: 'stream' });
      const writer = fs.createWriteStream(filePath);
      response.data.pipe(writer);

      writer.on('finish', () => {
        message.reply({
          body: getLang("success", title),
          attachment: fs.createReadStream(filePath)
        }, () => {
          api.setMessageReaction("✅", event.messageID, () => {}, true);
          if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        });
      });

      writer.on('error', (err) => { throw err; });

    } catch (err) {
      console.error("error:", err);
      api.setMessageReaction("❌", event.messageID, () => {}, true);
      return message.reply(getLang("error", err.message || "Download failed!"));
    }
  }
};
