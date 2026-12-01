const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

const CACHE_DIR = path.join(__dirname, "cache");
fs.ensureDirSync(CACHE_DIR);

const OFF_VIDEO = "https://i.imgur.com/LHUyGN7.mp4";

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
		name: "off",
		version: "1.0",
		author: "SUMON",
		countDown: 3,
		role: 0,
		description: {
			en: "Turn bot OFF in this group"
		},
		category: "box chat",
		guide: {
			en: "{pn}: Turn bot OFF in this group"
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

			data.botDisabled = true;

			await threadsData.set(event.threadID, {
				data: data
			});

			const videoPath = path.join(
				CACHE_DIR,
				`off_${event.threadID}.mp4`
			);

			await downloadVideo(OFF_VIDEO, videoPath);

			const msg =
				"╭━━━━━━━━━━━━━━━━━━╮\n" +
				"     🔴 𝐁𝐎𝐓 𝐎𝐅𝐅\n" +
				"╰━━━━━━━━━━━━━━━━━━╯\n\n" +
				"⚠️ এই গ্রুপে Bot OFF করা হয়েছে।\n\n" +
				"🔒 শুধু এই গ্রুপেই Bot বন্ধ থাকবে।\n" +
				"🌐 অন্য সব গ্রুপে Bot চালু থাকবে।\n\n" +
				"🟢 আবার চালু করতে: on";

			return message.reply({
				body: msg,
				attachment: fs.createReadStream(videoPath)
			});

		} catch (error) {

			console.error("OFF VIDEO ERROR:", error);

			return message.reply(
				"🔴 Bot OFF করা হয়েছে।\n\n" +
				"⚠️ কিন্তু OFF video পাঠানো যায়নি।"
			);
		}
	}
};
