const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

const CACHE_DIR = path.join(__dirname, "cache");
fs.ensureDirSync(CACHE_DIR);

const ON_VIDEO = "https://i.imgur.com/sJkx1b6.mp4";

async function downloadVideo(url, filePath) {
	const response = await axios.get(url, {
		responseType: "arraybuffer",
		timeout: 60000,
		headers: {
			"User-Agent": "Mozilla/5.0"
		}
	});

	await fs.writeFile(filePath, response.data);
	return filePath;
}

module.exports = {
	config: {
		name: "on",
		version: "1.0",
		author: "SUMON",
		countDown: 3,
		role: 0,
		description: {
			en: "Turn bot ON in this group"
		},
		category: "box chat",
		guide: {
			en: "{pn}: Turn bot ON in this group"
		}
	},

	onStart: async function ({ message, event, threadsData }) {

		const admins = global.GoatBot.config.adminBot || [];

		if (!admins.includes(event.senderID)) {
			return message.reply(
				"╭━━━━━━━━━━━━━━━━━━╮\n" +
				"     ❌ 𝐀𝐂𝐂𝐄𝐒𝐒 𝐃𝐄𝐍𝐈𝐄𝐃\n" +
				"╰━━━━━━━━━━━━━━━━━━╯\n\n" +
				"শুধুমাত্র Bot Admin এই কমান্ড ব্যবহার করতে পারবে।"
			);
		}

		try {
			const threadData = await threadsData.get(event.threadID);
			const data = threadData?.data || {};

			data.botDisabled = false;

			await threadsData.set(event.threadID, {
				data: data
			});

			const videoPath = path.join(
				CACHE_DIR,
				`on_${event.threadID}.mp4`
			);

			await downloadVideo(ON_VIDEO, videoPath);

			const msg =
				"╭━━━━━━━━━━━━━━━━━━╮\n" +
				"     🟢 𝐁𝐎𝐓 𝐎𝐍\n" +
				"╰━━━━━━━━━━━━━━━━━━╯\n\n" +
				"✅ এই গ্রুপে Bot আবার চালু হয়েছে।\n\n" +
				"⚡ এখন থেকে Bot-এর সব Command কাজ করবে।\n" +
				"🌐 অন্য গ্রুপগুলোর উপর কোনো প্রভাব পড়েনি।";

			return message.reply({
				body: msg,
				attachment: fs.createReadStream(videoPath)
			});

		} catch (error) {

			console.error("ON VIDEO ERROR:", error);

			return message.reply(
				"🟢 Bot ON করা হয়েছে।\n\n" +
				"⚠️ কিন্তু ON video পাঠানো যায়নি।"
			);
		}
	}
};
