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

		// Existing admin.js এর admin list ব্যবহার করবে
		const admins = global.GoatBot.config.adminBot || [];

		if (!admins.includes(event.senderID)) {
			return message.reply(
				"╭━━━━━━━━━━━━━━━━━━╮\n" +
				"     ❌ 𝐀𝐂𝐂𝐄𝐒𝐒 𝐃𝐄𝐍𝐈𝐄𝐃\n" +
				"╰━━━━━━━━━━━━━━━━━━╯\n\n" +
				"শুধুমাত্র Bot Admin এই কমান্ড ব্যবহার করতে পারবে।"
			);
		}

		// Current group-এর data
		const threadData = await threadsData.get(event.threadID);

		const data = threadData?.data || {};

		// শুধু এই group-এর জন্য ON
		data.botDisabled = false;

		await threadsData.set(event.threadID, {
			data: data
		});

		const ON_VIDEO =
			"https://i.imgur.com/sJkx1b6.mp4";

		const msg =
			"╭━━━━━━━━━━━━━━━━━━╮\n" +
			"     🟢 𝐁𝐎𝐓 𝐎𝐍\n" +
			"╰━━━━━━━━━━━━━━━━━━╯\n\n" +
			"✅ এই গ্রুপে Bot আবার চালু হয়েছে।\n\n" +
			"⚡ এখন থেকে Bot-এর সব Command কাজ করবে।\n" +
			"🌐 অন্য গ্রুপগুলোর উপর কোনো প্রভাব পড়েনি।";

		try {
			const video =
				await global.utils.getStreamFromURL(ON_VIDEO);

			return message.reply({
				body: msg,
				attachment: video
			});
		}
		catch (error) {
			return message.reply(msg);
		}
	}
};
