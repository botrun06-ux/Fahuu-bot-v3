const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

module.exports = {
  config: {
    name: "video",
    aliases: ["v"],
    version: "3.0",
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
      error: "× API error: %1\nTry again, sob API try korsi.\n•WhatsApp: 01615197003"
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

      // 1. Video ID ber kora
      const checkurl = /^(?:https?:\/\/)?(?:m\.|www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))((\w|-){11})(?:\S+)?$/;
      let videoID, title = "YouTube Video";
      let searchUrl = input;

      if (checkurl.test(input)) {
        videoID = input.match(checkurl)[1];
        searchUrl = `https://www.youtube.com/watch?v=${videoID}`;
      } else {
        // Search diye ID newa - YouTube search page theke
        try {
          const s = await axios.get(`https://www.youtube.com/results?search_query=${encodeURIComponent(input)}`, { headers: { "User-Agent": "Mozilla/5.0" } });
          const m = s.data.match(/"videoId":"([a-zA-Z0-9_-]{11})"/);
          if (m) { videoID = m[1]; searchUrl = `https://www.youtube.com/watch?v=${videoID}`; }
          const t = s.data.match(/"title":{"simpleText":"(.*?)"/);
          if (t) title = t[1];
        } catch(e) {}
      }
      if (!videoID) return message.reply(getLang("noResult"));

      const cacheDir = path.join(__dirname, "cache");
      if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir, { recursive: true });
      const filePath = path.join(cacheDir, `video_${Date.now()}.mp4`);

      // 2. 3 ta API try korbo ek ek kore
      const apis = [
        // API 1 - ager ta
        async () => {
          const base = await axios.get(`https://raw.githubusercontent.com/aura-mahmud/HINATA/main/baseApiUrl.json`);
          const apiUrl = base.data.mahmud;
          const res = await axios.get(`${apiUrl}/api/ytb/get?id=${videoID}&type=video`);
          return { title: res.data.data.title, link: res.data.data.downloadLink };
        },
        // API 2 - backup
        async () => {
          const res = await axios.get(`https://api.vreden.my.id/api/ytmp4?url=${encodeURIComponent(searchUrl)}`);
          const d = res.data.result || res.data;
          return { title: d.title || title, link: d.download?.url || d.url || d.downloadLink };
        },
        // API 3 - backup 2
        async () => {
          const res = await axios.get(`https://ytdl-api.zyro.site/api/download?url=${encodeURIComponent(searchUrl)}`);
          return { title: res.data.title || title, link: res.data.download_url || res.data.url };
        }
      ];

      let downloadLink = null;
      let finalTitle = title;
      let lastErr = null;

      for (let fn of apis) {
        try {
          const r = await fn();
          if (r && r.link) { downloadLink = r.link; finalTitle = r.title || title; break; }
        } catch (e) { lastErr = e; console.log("API fail:", e.message); }
      }

      if (!downloadLink) throw new Error(lastErr?.message || "Sob API down!");

      // 3. Download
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
