<div align="center"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.herokuapp.com?font=JetBrains+Mono&weight=700&size=18&duration=3000&pause=800&color=00FFD1&background=00000000&center=true&vCenter=true&width=700&lines=SiZu+Bot;Facebook+Messenger+Bot;Node.js+%E2%80%A2+JavaScript;Fast+%E2%80%A2+Smart+%E2%80%A2+Powerful+%E2%80%A2+Customizable">
  <source media="(prefers-color-scheme: light)" srcset="https://readme-typing-svg.herokuapp.com?font=JetBrains+Mono&weight=700&size=18&duration=3000&pause=800&color=0E7C86&background=00000000&center=true&vCenter=true&width=700&lines=SiZu+Bot;Facebook+Messenger+Bot;Node.js+%E2%80%A2+JavaScript;Fast+%E2%80%A2+Smart+%E2%80%A2+Powerful+%E2%80%A2+Customizable">
  <img src="https://readme-typing-svg.herokuapp.com?font=JetBrains+Mono&weight=700&size=18&duration=3000&pause=800&color=0E7C86&background=00000000&center=true&vCenter=true&width=700&lines=SiZu+Bot;Facebook+Messenger+Bot;Node.js+%E2%80%A2+JavaScript;Fast+%E2%80%A2+Smart+%E2%80%A2+Powerful+%E2%80%A2+Customizable">
</picture><br><br>

[Bot] (https://img.shields.io/badge/Bot-SHIZU-00FFD1?style=for-the-badge&logo=github&logoColor=white)
[Node.js] (https://img.shields.io/badge/Node.js-20.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
"Platform" (https://img.shields.io/badge/Platform-Messenger-0084FF?style=for-the-badge&logo=messenger&logoColor=white)
"Language" (https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
"Owner" (https://img.shields.io/badge/Owner-Ahmed%20Sumon-6E40C9?style=for-the-badge&logo=github&logoColor=white)

<br>""GitHub Repository" (https://img.shields.io/badge/SiZu--BoT-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)" (https://github.com/sumonkhan7263773e-sudo/SiZu-BoT)

</div>---

◈ About

Assalamu Alaikum! SiZu Bot is a customizable Facebook Messenger bot built with Node.js and JavaScript.

The bot is designed for Messenger groups and includes custom commands, utility tools, media features, group tools, entertainment commands and more.

---

◈ Features

Feature| Description
🤖 Messenger Bot| Facebook Messenger group bot
⚡ Custom Commands| Easy command system
🎬 Video Tools| Video search and download commands
🎵 Music Tools| Music-related commands
🖼️ Image Tools| Image and profile utilities
👥 Group Tools| Messenger group utilities
🎨 Custom Replies| Stylish bot responses
🔧 Easy Customization| Add or edit commands easily
🚀 Node.js| JavaScript-based bot

«⚠️ For educational and personal use. Please use the bot responsibly.»

---

◈ Owner

<div align="center">👑 Ahmed Sumon

Owner & Developer of SiZu Bot

📍 Mymensingh, Bangladesh

</div>---

◈ Official Repository

<div align="center">""Open Repository" (https://img.shields.io/badge/OPEN%20REPOSITORY-181717?style=for-the-badge&logo=github&logoColor=white)" (https://github.com/sumonkhan7263773e-sudo/SiZu-BoT)

</div>---

◈ Setup

Clone

git clone https://github.com/sumonkhan7263773e-sudo/SiZu-BoT.git

Enter Directory

cd SiZu-BoT

Install Dependencies

npm install

Start Bot

node index.js

---

◈ Command Structure

Commands are placed inside the bot's command directory.

Example:

module.exports = {
  config: {
    name: "hello",
    version: "1.0.0",
    author: "Ahmed Sumon",
    countDown: 5,
    role: 0,
    shortDescription: "Say hello",
    longDescription: "Simple hello command",
    category: "fun",
    guide: "{prefix}hello"
  },

  onStart: async function ({ message }) {
    return message.reply("Hello! 👋");
  }
};

---

◈ Permission Roles

Role| Access
"0"| Everyone
"1"| Group admins
"2"| Bot admins

---

◈ Example Commands

-video <name>
-intro
-boss
-wlc
-gcimg
-ship
-needgf
-needbf

Available commands depend on the command files installed in the repository.

---

◈ Video Command

Example:

-video song name

or:

-video https://youtube.com/...

The video command can search for the requested video and send the resulting media to Messenger.

---

◈ API Examples

message.reply("Hello!");

api.sendMessage("Hello!", event.threadID);

api.sendMessage(
  {
    body: "Hello!",
    attachment: attachment
  },
  event.threadID
);

api.setMessageReaction(
  "✅",
  event.messageID,
  () => {},
  true
);

---

◈ Adding a Command

Create a JavaScript file inside the command directory.

Example:

hello.js

Then add your command code and restart the bot.

node index.js

---

◈ Updating

git pull

Then:

npm install

Restart:

node index.js

---

◈ Deployment

SiZu Bot can be run on a compatible Node.js server or VPS.

npm install
node index.js

For a long-running process, PM2 can be used:

npm install -g pm2

pm2 start index.js --name sizu-bot

Check:

pm2 status

Logs:

pm2 logs sizu-bot

---

◈ Project Information

Bot Name : SiZu Bot
Owner    : Ahmed Sumon
Platform : Facebook Messenger
Language : JavaScript
Runtime  : Node.js
Location : Mymensingh, Bangladesh

---

◈ Contact

<div align="center">""Facebook" (https://img.shields.io/badge/Facebook-Ahmed%20Sumon-1877F2?style=for-the-badge&logo=facebook&logoColor=white)" (https://facebook.com/Ahmedsumon8790)

""Instagram" (https://img.shields.io/badge/Instagram-sumonahmed7890-E4405F?style=for-the-badge&logo=instagram&logoColor=white)" (https://instagram.com/sumonahmed7890)

""TikTok" (https://img.shields.io/badge/TikTok-ahmed__sumon6749-000000?style=for-the-badge&logo=tiktok&logoColor=white)" (https://www.tiktok.com/@ahmed_sumon6749)

""YouTube" (https://img.shields.io/badge/YouTube-mrsumon6749-FF0000?style=for-the-badge&logo=youtube&logoColor=white)" (https://youtube.com/@mrsumon6749)

""WhatsApp" (https://img.shields.io/badge/WhatsApp-01615197003-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)" (https://wa.me/8801615197003)

</div>---

<div align="center">💙 SiZu Bot

Stay Active • Stay Connected • Enjoy the Community

Made with ❤️ by Ahmed Sumon

⭐ Star the repository if you like SiZu Bot!

""GitHub" (https://img.shields.io/badge/SiZu--BoT-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)" (https://github.com/sumonkhan7263773e-sudo/SiZu-BoT)

<br><sub>© 2026 SiZu Bot • Ahmed Sumon</sub>

</div>
