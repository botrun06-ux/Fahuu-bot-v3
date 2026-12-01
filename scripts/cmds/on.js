const fs = require("fs-extra");
const path = require("path");
const axios = require("axios");

const DATA_DIR = path.join(__dirname, "data");
const STATUS_FILE = path.join(DATA_DIR, "botStatus.json");
const CACHE_DIR = path.join(__dirname, "cache");

fs.ensureDirSync(DATA_DIR);
fs.ensureDirSync(CACHE_DIR);

const ON_VIDEO = "https://i.imgur.com/sJkx1b6.mp4";

function getStatus() {
	if (!fs.existsSync(STATUS_FILE)) {
		fs.writeJsonSync(STATUS_FILE, {});
	}
	return fs.readJsonSync(STATUS_FILE);
}

function saveStatus(data) {
	fs.writeJsonSync(STATUS_FILE, data, { spaces: 2 });
}

async function downloadVideo(url, file) {
	const response = await axios.get(url, {
		responseType: "arraybuffer",
		timeout: 60000,
		headers: {
			"User-Agent": "Mozilla/5.0"
		}
	});

	await fs.writeFile(file, response.data);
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
		category: "system",
		guide: {
			en: "{pn}"
		}
	},

	onStart: async function ({ message, event }) {

		const admins = global.GoatBot.config.adminBot || [];

		if (!admins.includes(event.senderID)) {
			return message.reply(
				"❌ | এই কমান্ড শুধুমাত্র Bot Admin ব্যবহার করতে পারবে।"
			);
		}

		const status = getStatus();

		// শুধু এই GC-এর OFF status মুছে যাবে
		delete status[event.threadID];

		saveStatus(status);

		const msg =
			"╭━━━━━━━━━━━━━━━━━━╮\n" +
			"     🟢 𝐁𝐎𝐓 𝐎𝐍\n" +
			"╰━━━━━━━━━━━━━━━━━━╯\n\n" +
			"✅ এই গ্রুপে Bot আবার চালু হয়েছে।\n\n" +
			"⚡ এখন থেকে Bot-এর সব Command কাজ করবে।\n" +
			"🌐 অন্য গ্রুপগুলোর উপর কোনো প্রভাব পড়েনি।";

		try {
			const videoPath = path.join(
				CACHE_DIR,
				`on-${event.threadID}.mp4`
			);

			await downloadVideo(ON_VIDEO, videoPath);

			return message.reply({
				body: msg,
				attachment: fs.createReadStream(videoPath)
			});

		} catch (error) {
			console.log("ON VIDEO ERROR:", error.message);
			return message.reply(msg);
		}
	}
};
