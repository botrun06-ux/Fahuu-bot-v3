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

Assalamu Alaikum! SiZu Bot is a customizable Facebook Messenger bot built with Node.js and JavaScript.

The bot is designed for Messenger groups and includes custom commands, utility tools, media features, AI-related commands and more.

Feature| Description
🤖 Messenger Bot| Facebook Messenger group automation
⚡ Custom Commands| Create and manage custom commands
🎵 Media Tools| Music and video related commands
🧠 Smart Features| AI and utility-based commands
🎨 Custom UI| Stylish and formatted bot replies
🌐 Language Support| Customizable language system
🔧 Easy Setup| Node.js based setup

«⚠️ For educational and personal use. Please use the bot responsibly and follow applicable platform rules.»

---

◈ Owner

<div align="center">👑 Ahmed Sumon

Owner & Developer of SiZu Bot

📍 Mymensingh, Bangladesh

</div>---

◈ Repository

<div align="center">""GitHub" (https://img.shields.io/badge/SiZu--BoT-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)" (https://github.com/sumonkhan7263773e-sudo/SiZu-BoT)

</div>Official Repository

https://github.com/sumonkhan7263773e-sudo/SiZu-BoT

---

◈ Support & Contact

<div align="center">""Facebook" (https://img.shields.io/badge/Facebook-Ahmed%20Sumon-1877F2?style=for-the-badge&logo=facebook&logoColor=white)" (https://facebook.com/Ahmedsumon8790)

""Instagram" (https://img.shields.io/badge/Instagram-sumonahmed7890-E4405F?style=for-the-badge&logo=instagram&logoColor=white)" (https://instagram.com/sumonahmed7890)

""TikTok" (https://img.shields.io/badge/TikTok-ahmed__sumon6749-000000?style=for-the-badge&logo=tiktok&logoColor=white)" (https://www.tiktok.com/@ahmed_sumon6749)

""YouTube" (https://img.shields.io/badge/YouTube-mrsumon6749-FF0000?style=for-the-badge&logo=youtube&logoColor=white)" (https://youtube.com/@mrsumon6749)

""WhatsApp" (https://img.shields.io/badge/WhatsApp-01615197003-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)" (https://wa.me/8801615197003)

</div>---

◈ Setup

Clone Repository

git clone https://github.com/sumonkhan7263773e-sudo/SiZu-BoT.git
cd SiZu-BoT

Install Dependencies

npm install

Start Bot

node index.js

---

◈ Configuration

Before starting the bot, configure the required account/session information according to the files included in the repository.

Make sure all required dependencies are installed:

npm install

Then start the bot:

node index.js

---

◈ Command Structure

Commands are stored inside the command directory.

scripts/
└── cmds/
    ├── intro.js
    ├── video.js
    ├── music.js
    ├── help.js
    └── ...

A basic command example:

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

api.sendMessage(
  "Hello",
  event.threadID
);

api.setMessageReaction(
  "✅",
  event.messageID,
  () => {},
  true
);

api.unsendMessage(messageID);

await api.getThreadInfo(
  event.threadID
);

await api.getUserInfo(
  userID
);

---

◈ Custom Commands

You can create your own commands by adding a JavaScript file inside:

scripts/cmds/

Example:

module.exports = {
  config: {
    name: "test",
    version: "1.0",
    author: "Ahmed Sumon",
    countDown: 5,
    role: 0,
    shortDescription: "Test command",
    longDescription: "Simple test command",
    category: "utility",
    guide: "{pn}test"
  },

  onStart: async function ({ message }) {
    return message.reply(
      "✅ SiZu Bot is working!"
    );
  }
};

---

◈ Media Commands

SiZu Bot can be extended with media commands such as:

video
music
play
download

Custom media APIs can be connected to individual commands according to the command implementation.

---

◈ Bot Information

╔════════════════════════════╗
║        SiZu Bot            ║
╠════════════════════════════╣
║ Bot      : SiZu Bot        ║
║ Platform : Messenger       ║
║ Runtime  : Node.js         ║
║ Language : JavaScript      ║
║ Owner    : Ahmed Sumon     ║
║ Location : Mymensingh      ║
╚════════════════════════════╝

---

◈ Social Information

Facebook : Ahmed Sumon
Instagram: sumonahmed7890
TikTok   : ahmed_sumon6749
YouTube  : mrsumon6749
WhatsApp : 01615197003

---

◈ Project Repository

<div align="center">""View Source Code" (https://img.shields.io/badge/View%20Source%20Code-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)" (https://github.com/sumonkhan7263773e-sudo/SiZu-BoT)

""GitHub Stars" (https://img.shields.io/github/stars/sumonkhan7263773e-sudo/SiZu-BoT?style=for-the-badge&logo=github)" (https://github.com/sumonkhan7263773e-sudo/SiZu-BoT)

""GitHub Forks" (https://img.shields.io/github/forks/sumonkhan7263773e-sudo/SiZu-BoT?style=for-the-badge&logo=github)" (https://github.com/sumonkhan7263773e-sudo/SiZu-BoT)

</div>---

◈ Disclaimer

This project is provided for educational and personal purposes.

The developer is not responsible for misuse of the software, account restrictions, or violations caused by improper use.

Use the project responsibly.

---

<div align="center">💙 SiZu Bot

Stay Active • Stay Connected • Enjoy the Community

<br/>Made with ❤️ by Ahmed Sumon

<br/><sub>© 2026 SiZu Bot • All Rights Reserved</sub>

</div>
