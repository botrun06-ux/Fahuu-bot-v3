<div align="center"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.herokuapp.com?font=JetBrains+Mono&weight=700&size=18&duration=3000&pause=800&color=00FFD1&background=00000000&center=true&vCenter=true&width=700&lines=SiZu+Bot;Facebook+Messenger+Bot;Powered+by+Node.js;Fast+%E2%80%A2+Smart+%E2%80%A2+Powerful+%E2%80%A2+Customizable" />
  <source media="(prefers-color-scheme: light)" srcset="https://readme-typing-svg.herokuapp.com?font=JetBrains+Mono&weight=700&size=18&duration=3000&pause=800&color=0E7C86&background=00000000&center=true&vCenter=true&width=700&lines=SiZu+Bot;Facebook+Messenger+Bot;Powered+by+Node.js;Fast+%E2%80%A2+Smart+%E2%80%A2+Powerful+%E2%80%A2+Customizable" />
  <img src="https://readme-typing-svg.herokuapp.com?font=JetBrains+Mono&weight=700&size=18&duration=3000&pause=800&color=0E7C86&background=00000000&center=true&vCenter=true&width=700&lines=SiZu+Bot;Facebook+Messenger+Bot;Powered+by+Node.js;Fast+%E2%80%A2+Smart+%E2%80%A2+Powerful+%E2%80%A2+Customizable" />
</picture><br/>"Bot" (https://img.shields.io/badge/Bot-SHIZU-00FFD1?style=for-the-badge&logo=github&logoColor=white)
"Node" (https://img.shields.io/badge/Node.js-20.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
"Platform" (https://img.shields.io/badge/Platform-Messenger-0084FF?style=for-the-badge&logo=messenger&logoColor=white)
"Language" (https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
"Owner" (https://img.shields.io/badge/Owner-Ahmed%20Sumon-6E40C9?style=for-the-badge&logo=github&logoColor=white)

</div>---

◈ About

Assalamu Alaikum! SiZu Bot is a customizable Facebook Messenger bot built with Node.js & JavaScript.

The bot is designed for Messenger groups and includes custom commands, utility features, media tools, AI-related commands and more.

✨ Features

Feature| Description
🤖 Messenger Bot| Facebook Messenger group automation
⚡ Custom Commands| Add and manage your own commands
🎵 Media Commands| Music & video related commands
🧠 Smart Features| AI and utility-based commands
🎨 Custom UI| Stylish replies and formatted messages
🌐 Multi-Language| Supports customizable language files
🔧 Easy Setup| Simple Node.js based setup

«⚠️ For educational and personal use. Use the bot responsibly and follow Facebook's terms and policies.»

---

◈ Owner

<div align="center">👑 Ahmed Sumon

Owner & Developer of SiZu Bot

📍 Mymensingh, Bangladesh

</div>---

◈ Official Repository

<div align="center">""GitHub Repository" (https://img.shields.io/badge/SiZu--BoT-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)" (https://github.com/sumonkhan7263773e-sudo/SiZu-BoT)

</div>Repository:
"https://github.com/sumonkhan7263773e-sudo/SiZu-BoT"

---

◈ Support & Contact

<div align="center">""Facebook" (https://img.shields.io/badge/Facebook-Ahmed%20Sumon-1877F2?style=for-the-badge&logo=facebook&logoColor=white)" (https://facebook.com/Ahmedsumon8790)

""Instagram" (https://img.shields.io/badge/Instagram-sumonahmed7890-E4405F?style=for-the-badge&logo=instagram&logoColor=white)" (https://instagram.com/sumonahmed7890)

""TikTok" (https://img.shields.io/badge/TikTok-ahmed__sumon6749-000000?style=for-the-badge&logo=tiktok&logoColor=white)" (https://www.tiktok.com/@ahmed_sumon6749)

""YouTube" (https://img.shields.io/badge/YouTube-mrsumon6749-FF0000?style=for-the-badge&logo=youtube&logoColor=white)" (https://youtube.com/@mrsumon6749)

""WhatsApp" (https://img.shields.io/badge/WhatsApp-01615197003-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)" (https://wa.me/8801615197003)

</div>---

◈ Setup

git clone https://github.com/sumonkhan7263773e-sudo/SiZu-BoT.git
cd SiZu-BoT
npm install
node index.js

Configure your required bot settings and Facebook login/session information according to the project files.

---

◈ Commands

Commands are located inside the bot's command directory.

Example:

scripts/cmds/

To create a custom command, add a JavaScript file inside the command directory and follow the existing command structure.

Example:

module.exports = {
  config: {
    name: "hello",
    version: "1.0",
    author: "Ahmed Sumon",
    countDown: 5,
    role: 0,
    shortDescription: "Hello command",
    longDescription: "Replies with a hello message",
    category: "fun",
    guide: "{pn}hello"
  },

  onStart: async function ({ message }) {
    return message.reply("Hello! 👋");
  }
};

---

◈ Permission Roles

Role| Access
"0"| Everyone
"1"| Group Admin
"2"| Bot Admin

---

◈ Useful API

message.reply("Hello");

api.sendMessage("Hello", event.threadID);

api.setMessageReaction(
  "✅",
  event.messageID,
  () => {},
  true
);

api.unsendMessage(messageID);

await api.getThreadInfo(event.threadID);

await api.getUserInfo(userID);

---

◈ Project Information

Bot Name     : SiZu Bot
Platform     : Facebook Messenger
Language     : JavaScript
Runtime      : Node.js
Owner        : Ahmed Sumon
Repository   : SiZu-BoT

---

<div align="center">🚀 SiZu Bot

Stay Active • Stay Connected • Enjoy the Community

<br/><sub>Built with ❤️ by <b>Ahmed Sumon</b></sub>

<br/><sub>© 2026 SiZu Bot — All Rights Reserved</sub>

</div>
