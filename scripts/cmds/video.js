const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

module.exports = {
  config: {
    name: "video",
    aliases: ["v"],
    version: "3.1",
    author: "Sumon",
    countDown: 10,
    role: 0,
    description: { en: "Download video from YouTube (by name or link)" },
    category: "media",
    guide: { en: "{pn} <name or link>" }
  },
  langs: {
    en: {
      noInput: "× Baby, please provide a video name or link!",
      noResult: "× No results found.",
      success: "✅ Here's your video baby\n\n• Title: %1",
      error: "× API error: %1\n•WhatsApp: 01615197003"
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

      const checkurl = /^(?:https?:\/\/)?(?:m\.|www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))((\w|-){11})(?:\S+)?$/;
      let videoID;
      let searchUrl = input;

      if (checkurl.test(input)) {
        videoID = input.match(checkurl)[1];
        searchUrl = `https://www.youtube.com/watch?v=${videoID}`;
      } else {
        // ager API diye search korbo
        const base = await axios.get(`https://raw.githubusercontent.com/aura-mahmud/HINATA/main/baseApiUrl.json`);
        const apiUrl = base.data.mahmud;
        const s = await axios.get(`${apiUrl}/api/ytb/search?q=${encodeURIComponent(input)}`);
        const results = s.data.results;
        if (!results || results.length === 0) return message.reply(getLang("noResult"));
        videoID = results[0].id;
        searchUrl = `https://www.youtube.com/watch?v=${videoID}`;
      }

      const cacheDir = path.join(__dirname, "cache");
      if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir, { recursive: true });
      const filePath = path.join(cacheDir, `video_${Date.now()}.mp4`);

      let downloadLink = null;
      let finalTitle = "YouTube Video";
      let lastErr = null;

      // API 1 - ager ta
      try {
        const base = await axios.get(`https://raw.githubusercontent.com/aura-mahmud/HINATA/main/baseApiUrl.json`);
        const apiUrl = base.data.mahmud;
        const res = await axios.get(`${apiUrl}/api/ytb/get?id=${videoID}&type=video`, { timeout: 20000 });
        if (res.data?.data?.downloadLink) {
          downloadLink = res.data.data.downloadLink;
          finalTitle = res.data.data.title || finalTitle;
        }
      } catch (e) { lastErr = e; console.log("API1 fail:", e.message); }

      // API 2 - backup, vreden - eita real
      if (!downloadLink) {
        try {
          const res = await axios.get(`https://api.vreden.my.id/api/ytmp4?url=${encodeURIComponent(searchUrl)}`, { timeout: 20000 });
          const d = res.data.result || res.data;
          const link = d.download?.url || d.url || d.downloadLink;
          if (link) { downloadLink = link; finalTitle = d.title || finalTitle; }
        } catch (e) { lastErr = e; console.log("API2 fail:", e.message); }
      }

      // API 3 - backup, savetube style
      if (!downloadLink) {
        try {
          const res = await axios.get(`https://api.ryzumi.vip/api/downloader/ytmp4?url=${encodeURIComponent(searchUrl)}`, { timeout: 20000 });
          const link = res.data?.url || res.data?.result?.url || res.data?.download;
          if (link) { downloadLink = link; finalTitle = res.data?.title || finalTitle; }
        } catch (e) { lastErr = e; console.log("API3 fail:", e.message); }
      }

      if (!downloadLink) throw new Error(lastErr?.message || "Sob API down!");

      const response = await axios({ url: downloadLink, method: 'GET', responseType: 'stream', headers: { "User-Agent": "Mozilla/5.0" } });
      const writer = fs.createWriteStream(filePath);
      response.data.pipe(writer);

      writer.on('finish', () => {
        message.reply({ body: getLang("success", finalTitle), attachment: fs.createReadStream(filePath) }, () => {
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
