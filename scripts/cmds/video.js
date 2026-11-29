const fs = require("fs-extra");
const path = require("path");
const ytdl = require("@distube/ytdl-core");

module.exports = {
  config: {
    name: "video",
    aliases: ["v"],
    version: "4.0",
    author: "Sumon",
    countDown: 10,
    role: 0,
    description: { en: "Download video from YouTube direct, no API" },
    category: "media",
    guide: { en: "{pn} <name or link>" }
  },
  langs: {
    en: {
      noInput: "× Baby, please provide a video name or link!",
      noResult: "× No results found.",
      success: "✅ Here's your video baby\n\n• Title: %1",
      error: "× Error: %1\n•WhatsApp: 01615197003"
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

      let url = input;
      // Jodi link na diye nam dey, taile search kore link banabo
      const isUrl = input.includes("youtube.com") || input.includes("youtu.be");
      if (!isUrl) {
        // yt-search chara simple search - ytdl diye direct search hoy na, tai yt-search use korbo
        // Jodi yt-search na thake, link hisabe dhore nibo
        try {
          const ytSearch = require("yt-search");
          const r = await ytSearch(input);
          if (!r.videos || !r.videos.length) return message.reply(getLang("noResult"));
          url = r.videos[0].url;
        } catch (e) {
          // yt-search na thakle google search fallback
          return message.reply("× Age eita install kor: npm install yt-search @distube/ytdl-core");
        }
      }

      if (!ytdl.validateURL(url)) return message.reply(getLang("noResult"));

      const info = await ytdl.getInfo(url);
      const title = info.videoDetails.title;

      const cacheDir = path.join(__dirname, "cache");
      if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir, { recursive: true });
      const filePath = path.join(cacheDir, `video_${Date.now()}.mp4`);

      // 360p mp4 - Messenger e boro file jay na, tai choto quality
      const stream = ytdl(url, {
        quality: "18",
        filter: "audioandvideo",
        highWaterMark: 1 << 25
      });

      const writer = fs.createWriteStream(filePath);
      stream.pipe(writer);

      writer.on("finish", () => {
        // File 25MB er beshi hoile Messenger nibe na
        const stats = fs.statSync(filePath);
        if (stats.size > 25 * 1024 * 1024) {
          fs.unlinkSync(filePath);
          return message.reply("× Video ta 25MB er beshi, Messenger e jabe na. Choto video try kor.");
        }
        message.reply({ body: getLang("success", title), attachment: fs.createReadStream(filePath) }, () => {
          api.setMessageReaction("✅", event.messageID, () => {}, true);
          if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        });
      });

      writer.on("error", (err) => { throw err; });
      stream.on("error", (err) => { throw err; });

    } catch (err) {
      console.error(err);
      api.setMessageReaction("❌", event.messageID, () => {}, true);
      return message.reply(getLang("error", err.message || "Download failed!"));
    }
  }
};
