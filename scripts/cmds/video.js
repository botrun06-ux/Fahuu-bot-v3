const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

const baseApiUrl = async () => {
  const res = await axios.get(
    "https://raw.githubusercontent.com/aura-mahmud/HINATA/main/baseApiUrl.json"
  );
  return res.data.mahmud;
};

module.exports = {
  config: {
    name: "video",
    aliases: ["v", "yt", "youtube"],
    version: "2.7",
    author: "Sumon",
    countDown: 10,
    role: 0,

    description: {
      en: "Download video from YouTube by name or link"
    },

    category: "media",

    guide: {
      en: "{pn} <video name or YouTube link>"
    }
  },

  langs: {
    en: {
      noInput:
        "❌ Please provide a video name or YouTube link.",

      noResult:
        "❌ No video found.",

      searching:
        "🔎 Searching for your video...",

      downloading:
        "⏳ Downloading video, please wait...",

      success:
        "✅ 𝐕𝐢𝐝𝐞𝐨 𝐃𝐨𝐰𝐧𝐥𝐨𝐚𝐝𝐞𝐝\n\n" +
        "🎬 𝐓𝐢𝐭𝐥𝐞: %1\n\n" +
        "👑 𝐁𝐲: 𝐒𝐮𝐦𝐨𝐧",

      error:
        "❌ Video download failed.\n\n" +
        "Error: %1"
    }
  },

  onStart: async function ({
    api,
    event,
    args,
    message,
    getLang
  }) {

    const input = args.join(" ").trim();

    if (!input) {
      return message.reply(getLang("noInput"));
    }

    let filePath = null;

    try {

      api.setMessageReaction(
        "🔎",
        event.messageID,
        () => {},
        true
      );

      const apiUrl = await baseApiUrl();

      /*
       * YouTube URL checker
       */
      const youtubeRegex =
        /^(?:https?:\/\/)?(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|v\/)|youtu\.be\/)([\w-]{11})(?:[^\s]*)?$/i;

      let videoID;

      /*
       * If user gives YouTube link
       */
      if (youtubeRegex.test(input)) {

        const match = input.match(youtubeRegex);

        if (!match || !match[1]) {
          return message.reply(getLang("noResult"));
        }

        videoID = match[1];

      }

      /*
       * If user gives video name
       */
      else {

        api.setMessageReaction(
          "🔎",
          event.messageID,
          () => {},
          true
        );

        const searchURL =
          `${apiUrl}/api/ytb/search?q=${encodeURIComponent(input)}`;

        const searchRes = await axios.get(searchURL, {
          timeout: 30000
        });

        const results = searchRes.data?.results;

        if (!Array.isArray(results) || results.length === 0) {
          api.setMessageReaction(
            "🥹",
            event.messageID,
            () => {},
            true
          );

          return message.reply(getLang("noResult"));
        }

        videoID =
          results[0].id ||
          results[0].videoId;

        if (!videoID) {
          return message.reply(getLang("noResult"));
        }
      }

      /*
       * Get video information
       */
      api.setMessageReaction(
        "⏳",
        event.messageID,
        () => {},
        true
      );

      const videoURL =
        `${apiUrl}/api/ytb/get?id=${encodeURIComponent(videoID)}&type=video`;

      const videoRes = await axios.get(videoURL, {
        timeout: 60000
      });

      const data = videoRes.data?.data;

      if (!data) {
        throw new Error("Video information not found.");
      }

      const title =
        data.title || "YouTube Video";

      const downloadLink =
        data.downloadLink ||
        data.url ||
        data.download_url;

      if (!downloadLink) {
        throw new Error("Download link was not provided by API.");
      }

      /*
       * Cache directory
       */
      const cacheDir =
        path.join(__dirname, "cache");

      await fs.ensureDir(cacheDir);

      /*
       * Temporary filename
       */
      const safeName =
        title
          .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
          .substring(0, 50);

      filePath =
        path.join(
          cacheDir,
          `video_${Date.now()}_${safeName || "download"}.mp4`
        );

      /*
       * Download video
       */
      const response = await axios({
        method: "GET",
        url: downloadLink,
        responseType: "stream",
        timeout: 180000,
        maxContentLength: Infinity,
        maxBodyLength: Infinity
      });

      const writer =
        fs.createWriteStream(filePath);

      response.data.pipe(writer);

      await new Promise((resolve, reject) => {

        writer.on("finish", resolve);

        writer.on("error", reject);

        response.data.on("error", reject);

      });

      /*
       * Send video
       */
      await message.reply({
        body: getLang("success", title),
        attachment: fs.createReadStream(filePath)
      });

      api.setMessageReaction(
        "✅",
        event.messageID,
        () => {},
        true
      );

      /*
       * Delete cache after sending
       */
      setTimeout(async () => {
        try {
          if (filePath && await fs.pathExists(filePath)) {
            await fs.remove(filePath);
          }
        } catch (e) {
          console.error("Cache delete error:", e.message);
        }
      }, 5000);

    }

    catch (err) {

      console.error(
        "[VIDEO COMMAND ERROR]",
        err
      );

      api.setMessageReaction(
        "❌",
        event.messageID,
        () => {},
        true
      );

      /*
       * Remove broken/partial file
       */
      try {
        if (filePath && await fs.pathExists(filePath)) {
          await fs.remove(filePath);
        }
      } catch (e) {}

      return message.reply(
        getLang(
          "error",
          err.response?.data?.message ||
          err.message ||
          "Unknown error"
        )
      );
    }
  }
};
