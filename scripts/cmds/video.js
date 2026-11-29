const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

module.exports = {
  config: {
    name: "video",
    aliases: ["v"],
    version: "5.0",
    author: "Sumon",
    countDown: 10,
    role: 0,
    description: { en: "Video by name - Piped, no 429" },
    category: "media",
    guide: { en: "{pn} <video name>" }
  },
  langs: {
    en: {
      noInput: "× Baby, video er nam de!",
      noResult: "× Pai nai, arekta nam de.",
      success: "✅ Here's your video baby\n\n• Title: %1",
      error: "× Error: %1"
    }
  },
  onStart: async function ({ api, event, args, message, getLang }) {
    if (this.config.author !== "Sumon") return api.sendMessage("Author change kora jabe na.", event.threadID, event.messageID);
    const input = args.join(" ");
    if (!input) return message.reply(getLang("noInput"));
    try {
      api.setMessageReaction("🐤", event.messageID, () => {}, true);

      // Piped server list - ekta na cholle arekta
      const pipeds = ["https://piped.video", "https://pipedapi.kavin.rocks", "https://pipedapi-libre.kavin.rocks"];
      let videoId = null, title = "Video";
      let searchUrl = input;

      // Link dile ID ber korbo, nam dile search korbo
      const m = input.match(/(?:v=|youtu\.be\/|shorts\/)([a-zA-Z0-9_-]{11})/);
      if (m) {
        videoId = m[1];
      } else {
        let found = false;
        for (let base of pipeds) {
          try {
            const s = await axios.get(`${base}/api/search`, { params: { q: input, filter: "videos" }, timeout: 15000 });
            const items = s.data?.items || s.data;
            if (items && items.length) {
              videoId = items[0].url?.split("v=")[1] || items[0].id;
              title = items[0].title || title;
              found = true; break;
            }
          } catch(e) { console.log("search fail", base, e.message); }
        }
        if (!found) return message.reply(getLang("noResult"));
      }

      // Video stream ana
      let downloadLink = null;
      for (let base of pipeds) {
        try {
          const r = await axios.get(`${base}/api/streams/${videoId}`, { timeout: 20000 });
          title = r.data.title || title;
          // 360p mp4 khujbo, na paile jekono mp4
          const streams = r.data.videoStreams || [];
          let v = streams.find(x => x.quality === "360p" && x.mimeType?.includes("mp4")) || streams.find(x => x.mimeType?.includes("mp4")) || streams[0];
          if (v?.url) { downloadLink = v.url; break; }
        } catch(e) { console.log("streams fail", base, e.message); }
      }
      if (!downloadLink) throw new Error("Piped theke video pai nai, 1 min por try kor");

      const cacheDir = path.join(__dirname, "cache");
      if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir, { recursive: true });
      const filePath = path.join(cacheDir, `video_${Date.now()}.mp4`);

      const res = await axios({ url: downloadLink, method: "GET", responseType: "stream", headers: { "User-Agent": "Mozilla/5.0" } });
      const writer = fs.createWriteStream(filePath);
      res.data.pipe(writer);

      writer.on("finish", () => {
        message.reply({ body: getLang("success", title), attachment: fs.createReadStream(filePath) }, () => {
          api.setMessageReaction("✅", event.messageID, () => {}, true);
          if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        });
      });
      writer.on("error", (e) => { throw e; });

    } catch (err) {
      console.error(err);
      api.setMessageReaction("❌", event.messageID, () => {}, true);
      return message.reply(getLang("error", err.message));
    }
  }
};
