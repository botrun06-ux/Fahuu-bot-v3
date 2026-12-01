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

		// শুধু এই group-এর জন্য OFF
		data.botDisabled = true;

		await threadsData.set(event.threadID, {
			data: data
		});

		const OFF_VIDEO =
			"https://i.imgur.com/LHUyGN7.mp4";

		const msg =
			"╭━━━━━━━━━━━━━━━━━━╮\n" +
			"     🔴 𝐁𝐎𝐓 𝐎𝐅𝐅\n" +
			"╰━━━━━━━━━━━━━━━━━━╯\n\n" +
			"⚠️ এই গ্রুপে Bot OFF করা হয়েছে।\n\n" +
			"🔒 শুধু এই গ্রুপেই Bot বন্ধ থাকবে।\n" +
			"🌐 অন্য সব গ্রুপে Bot চালু থাকবে।\n\n" +
			"🟢 Bot আবার চালু করতে:\n" +
			"➜ on";

		try {
			const video =
				await global.utils.getStreamFromURL(OFF_VIDEO);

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
