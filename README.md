<div align="center"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.herokuapp.com?font=JetBrains+Mono&weight=700&size=18&duration=3000&pause=800&color=00FFD1&background=00000000&center=true&vCenter=true&width=700&lines=SHIZU+BOT;Facebook+Messenger+Bot;Sizuka+Minamoto;Fast+%E2%80%A2+Smart+%E2%80%A2+Powerful+%E2%80%A2+Customizable" />
  <source media="(prefers-color-scheme: light)" srcset="https://readme-typing-svg.herokuapp.com?font=JetBrains+Mono&weight=700&size=18&duration=3000&pause=800&color=0E7C86&background=00000000&center=true&vCenter=true&width=700&lines=SHIZU+BOT;Facebook+Messenger+Bot;Sizuka+Minamoto;Fast+%E2%80%A2+Smart+%E2%80%A2+Powerful+%E2%80%A2+Customizable" />
  <img src="https://readme-typing-svg.herokuapp.com?font=JetBrains+Mono&weight=700&size=18&duration=3000&pause=800&color=0E7C86&background=00000000&center=true&vCenter=true&width=700&lines=SHIZU+BOT;Facebook+Messenger+Bot;Sizuka+Minamoto;Fast+%E2%80%A2+Smart+%E2%80%A2+Powerful+%E2%80%A2+Customizable" />
</picture><br/>"Bot" (https://img.shields.io/badge/SHIZU-BOT-00FFD1?style=for-the-badge&logo=github&logoColor=white)
"Node" (https://img.shields.io/badge/Node.js-20.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
"Platform" (https://img.shields.io/badge/Platform-Messenger-0084FF?style=for-the-badge&logo=messenger&logoColor=white)
"Language" (https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
"Owner" (https://img.shields.io/badge/Owner-Ahmed%20Sumon-6E40C9?style=for-the-badge&logo=github&logoColor=white)

</div>---

◈ About

Assalamu Alaikum! Shizu Bot is a customizable Facebook Messenger bot built with Node.js and JavaScript.

The bot is designed for Messenger groups with entertainment, media downloading, AI, utility, group-management and custom commands.

Feature| Description
🤖 Messenger Bot| Powerful Facebook Messenger automation
🎬 Video Downloader| Search YouTube by name and download videos
🎵 Media Commands| Music and media-related commands
🤖 AI System| AI-powered custom commands
👥 Group Tools| Group information and member utilities
🖼️ Image Tools| Image and profile-picture commands
💕 Fun Commands| Ship, NeedGF, NeedBF and more
⚙️ Custom Commands| Easy JavaScript command system
🌐 API Support| External API integration
🌸 Custom Identity| Sizuka Minamoto bot identity

«⚠️ This project is intended for educational and personal use. Users are responsible for how they use the bot and third-party services.»

---

◈ Owner

<div align="center">𝙎𝙐𝙈𝙊𝙉 • سُمون

Ahmed Sumon

Bot Owner & Developer

</div>Information| Details
👑 Name| Ahmed Sumon
🎯 Nickname| Sumon / Prime
📍 Hometown| Mymensingh, Bangladesh
🤖 Project| Shizu Bot
👑 Role| Owner / Developer

---

◈ Contact

<div align="center">""Facebook" (https://img.shields.io/badge/Facebook-Ahmed%20Sumon-1877F2?style=for-the-badge&logo=facebook&logoColor=white)" (https://facebook.com/Ahmedsumon8790)

""Instagram" (https://img.shields.io/badge/Instagram-sumonahmed7890-E4405F?style=for-the-badge&logo=instagram&logoColor=white)" (https://instagram.com/sumonahmed7890)

""TikTok" (https://img.shields.io/badge/TikTok-ahmed__sumon6749-000000?style=for-the-badge&logo=tiktok&logoColor=white)" (https://www.tiktok.com/@ahmed_sumon6749)

""YouTube" (https://img.shields.io/badge/YouTube-mrsumon6749-FF0000?style=for-the-badge&logo=youtube&logoColor=white)" (https://youtube.com/@mrsumon6749)

""WhatsApp" (https://img.shields.io/badge/WhatsApp-01615197003-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)" (https://wa.me/8801615197003)

</div>---

◈ Bot Information

Property| Information
🌸 Bot Name| Sizuka Minamoto
🤖 Project Name| Shizu Bot
💻 Language| JavaScript
🟢 Runtime| Node.js
📱 Platform| Facebook Messenger
🔰 Prefix| "-"
👑 Owner| Ahmed Sumon
🌐 Repository| Shizu Bot GitHub Repository

---

◈ Features

🎬 Media

- YouTube video search
- YouTube video download
- Video attachment sending
- Music/media commands
- Direct media processing

👥 Group

- Group information
- Member information
- Group image tools
- Welcome system
- Group utilities
- Leaderboard
- Join-time information

❤️ Fun

-ship
-needgf
-needbf

🤖 AI & Utility

-ai
-weather
-webinfo
-age
-prompt

🛠️ Custom

-intro
-boss
-gcimg
-wlc
-video

---

◈ Video Downloader

Shizu Bot can search YouTube by video name and download the first result.

Search by name

-video Despacito

YouTube link

-video https://youtu.be/XXXXXXXXXXX

Alias

-v Despacito

The bot searches the requested video, downloads it and sends the video as a Messenger attachment.

---

◈ Setup

Clone the repository:

git clone YOUR_GITHUB_REPOSITORY_LINK
cd YOUR_BOT_FOLDER

Install dependencies:

npm install

Start the bot:

node index.js

Or:

npm start

---

◈ Configuration

Before running the bot, configure the required files.

Typical configuration includes:

config.json
account.txt
appstate.json

Depending on your bot version, the required login/configuration method may be different.

Never publish private login credentials, cookies or AppState files publicly.

---

◈ Command Structure

Commands are stored inside the command directory.

Example:

scripts/
└── cmds/
    ├── intro.js
    ├── video.js
    ├── boss.js
    ├── gcimg.js
    ├── ship.js
    ├── needgf.js
    └── needbf.js

A basic command:

module.exports = {
  config: {
    name: "hello",
    version: "1.0",
    author: "Sumon",
    countDown: 5,
    role: 0,
    description: "Simple hello command",
    category: "fun",
    guide: "{pn}"
  },

  onStart: async function ({ message }) {
    message.reply("Hello from Shizu Bot! 🌸");
  }
};

---

◈ Permission Roles

Role| Permission
"0"| Everyone
"1"| Group Admin
"2"| Bot Admin

---

◈ Common API

message.reply("Hello!");

api.sendMessage(
  "Hello!",
  event.threadID
);

api.setMessageReaction(
  "✅",
  event.messageID,
  () => {},
  true
);

api.unsendMessage(messageID);

api.getCurrentUserID();

await api.getThreadInfo(
  event.threadID
);

await api.getUserInfo(
  event.senderID
);

---

◈ Example Command

module.exports = {
  config: {
    name: "ping",
    version: "1.0",
    author: "Sumon",
    countDown: 5,
    role: 0,
    description: "Check bot response",
    category: "system",
    guide: "{pn}"
  },

  onStart: async function ({ message }) {
    return message.reply(
      "🏓 𝙋𝙤𝙣𝙜!\n\n" +
      "🌸 𝙎𝙝𝙞𝙯𝙪 𝘽𝙤𝙩 𝙞𝙨 𝙊𝙣𝙡𝙞𝙣𝙚!"
    );
  }
};

---

◈ Project Identity

<div align="center">╔══════════════════════════════════╗
║          🌸 SHIZU BOT 🌸         ║
║                                  ║
║      Sizuka Minamoto Bot         ║
║                                  ║
║     Developed by Ahmed Sumon     ║
╚══════════════════════════════════╝

𝙎𝙐𝙈𝙊𝙉 • سُمون

OWNER • DEVELOPER • MAINTAINER

</div>---

◈ Credits

<div align="center">Shizu Bot

Developed and maintained by:

👑 Ahmed Sumon

«Respect the original developers and open-source contributors whose work makes this project possible.»

</div>---

◈ Disclaimer

This project is provided for educational and personal purposes.

Do not use the bot for spam, abuse, unauthorized access, impersonation, or other activities that violate Facebook/Meta rules or applicable laws.

The project owner is not responsible for misuse of the software.

---

<div align="center">🌸 SHIZU BOT

Fast • Smart • Powerful • Customizable

Made with ❤️ by 𝙎𝙐𝙈𝙊𝙉 • سُمون

<br/>"Profile Views" (https://komarev.com/ghpvc/?username=sumonkhan7263773e-sudo&label=Profile%20Views&color=0E7C86&style=for-the-badge)

</div>
