<div align="center"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.herokuapp.com?font=JetBrains+Mono&weight=700&size=18&duration=3000&pause=800&color=00FFD1&background=00000000&center=true&vCenter=true&width=700&lines=SiZu+Bot;Facebook+Messenger+Bot;Node.js+%E2%80%A2+JavaScript;Fast+%E2%80%A2+Smart+%E2%80%A2+Powerful+%E2%80%A2+Customizable">
  <source media="(prefers-color-scheme: light)" srcset="https://readme-typing-svg.herokuapp.com?font=JetBrains+Mono&weight=700&size=18&duration=3000&pause=800&color=0E7C86&background=00000000&center=true&vCenter=true&width=700&lines=SiZu+Bot;Facebook+Messenger+Bot;Node.js+%E2%80%A2+JavaScript;Fast+%E2%80%A2+Smart+%E2%80%A2+Powerful+%E2%80%A2+Customizable">
  <img src="https://readme-typing-svg.herokuapp.com?font=JetBrains+Mono&weight=700&size=18&duration=3000&pause=800&color=0E7C86&background=00000000&center=true&vCenter=true&width=700&lines=SiZu+Bot;Facebook+Messenger+Bot;Node.js+%E2%80%A2+JavaScript;Fast+%E2%80%A2+Smart+%E2%80%A2+Powerful+%E2%80%A2+Customizable">
</picture><br/><br/>

"Bot" (https://img.shields.io/badge/Bot-SHIZU-00FFD1?style=for-the-badge&logo=github&logoColor=white)
"Node.js" (https://img.shields.io/badge/Node.js-20.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
"Platform" (https://img.shields.io/badge/Platform-Messenger-0084FF?style=for-the-badge&logo=messenger&logoColor=white)
"Language" (https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
"Owner" (https://img.shields.io/badge/Owner-Ahmed%20Sumon-6E40C9?style=for-the-badge&logo=github&logoColor=white)

<br/>""GitHub Repository" (https://img.shields.io/badge/Repository-SiZu--BoT-181717?style=for-the-badge&logo=github&logoColor=white)" (https://github.com/sumonkhan7263773e-sudo/SiZu-BoT)

</div>---

◈ SiZu Bot

SiZu Bot is a customizable Facebook Messenger bot built with Node.js and JavaScript.

It is designed for Messenger groups and can be extended with custom commands, media tools, utility features, group-management functions and many other command-based features.

The project is maintained and customized by Ahmed Sumon.

---

◈ About

Assalamu Alaikum! 👋

Welcome to SiZu Bot — a customizable Messenger bot project made for Facebook Messenger groups.

SiZu Bot is designed to provide useful commands, entertainment features, media tools, group utilities and customizable bot functions from a single Messenger bot.

The project uses a command-based structure, making it easier to add, edit and manage commands.

✨ Main Highlights

Feature| Description
🤖 Messenger Bot| Facebook Messenger automation
⚡ Custom Commands| Add your own commands
🎵 Music Tools| Music-related commands
🎬 Video Tools| Video search/download features
🖼️ Image Tools| Image and profile-related utilities
👥 Group Tools| Messenger group utilities
🧠 Smart Commands| Multiple utility and information commands
🎨 Custom Replies| Stylish bot messages
🔧 Easy Customization| Commands can be modified easily
📦 Node.js Based| Runs using Node.js

«⚠️ This project is intended for educational, testing and personal use. Please use it responsibly and follow Facebook/Meta's terms and applicable laws.»

---

◈ Owner

<div align="center">👑 Ahmed Sumon

Owner & Developer of SiZu Bot

📍 Mymensingh, Bangladesh

</div>Social Profiles

- Facebook: Ahmed Sumon
- Instagram: "sumonahmed7890"
- TikTok: "@ahmed_sumon6749"
- YouTube: "@mrsumon6749"
- WhatsApp: "01615197003"

---

◈ Official Repository

<div align="center">🚀 SiZu-BoT

""GitHub" (https://img.shields.io/badge/OPEN%20REPOSITORY-181717?style=for-the-badge&logo=github&logoColor=white)" (https://github.com/sumonkhan7263773e-sudo/SiZu-BoT)

</div>Repository:
https://github.com/sumonkhan7263773e-sudo/SiZu-BoT

---

◈ Installation

Before starting SiZu Bot, make sure Node.js is installed on your device or server.

Requirements

- Node.js 18+
- npm
- Git
- Facebook account/session
- Internet connection

Clone Repository

git clone https://github.com/sumonkhan7263773e-sudo/SiZu-BoT.git

Enter Project Directory

cd SiZu-BoT

Install Dependencies

npm install

Start Bot

node index.js

---

◈ Basic Setup

After cloning the repository:

1. Install packages

npm install

2. Configure your bot

Check the project's configuration files and set the required information.

3. Add your Facebook session/account information

Use the session/account format required by the bot framework used in this repository.

4. Start the bot

node index.js

If everything is configured correctly, the bot should start and connect.

---

◈ Command System

SiZu Bot uses a command-based system.

Commands can be placed inside the bot's command directory.

Example command structure:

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

◈ Command Roles

Role| Permission
"0"| Everyone
"1"| Group administrators
"2"| Bot administrators

The exact permission behavior may depend on the bot framework and configuration used by the project.

---

◈ Media Commands

SiZu Bot can be extended with media commands such as:

- 🎵 Music search
- 🎧 Music download
- 🎬 Video search
- 📹 Video download
- 🖼️ Image search
- 📸 Profile image tools
- 🎞️ Media attachment commands

Example:

-video <video name>

The bot can search for the requested video and process the result according to the installed command/API.

---

◈ Video Command

Example usage:

-video song name

or:

-video https://youtube.com/...

The command can be configured to search for a video and send the resulting media directly to the Messenger conversation.

---

◈ Group Utilities

SiZu Bot can contain different Messenger group utilities.

Examples include:

-gcimg
-wlc
-intro
-ship
-needgf
-needbf
-boss

Available commands depend on the command files installed in your current repository.

---

◈ Custom Command Development

To create a new command, create a JavaScript file inside the project's command directory.

Example:

module.exports = {
  config: {
    name: "test",
    aliases: ["t"],
    version: "1.0.0",
    author: "Ahmed Sumon",
    countDown: 5,
    role: 0,
    description: {
      en: "Test command"
    },
    category: "utility",
    guide: {
      en: "{pn}"
    }
  },

  onStart: async function ({ message }) {
    return message.reply("SiZu Bot is working! ✅");
  }
};

---

◈ API Examples

Common bot API functions may include:

message.reply("Hello!");

api.sendMessage("Hello!", event.threadID);

api.sendMessage(
  {
    body: "Hello!",
    attachment: attachment
  },
  event.threadID
);

Reaction example:

api.setMessageReaction(
  "✅",
  event.messageID,
  () => {},
  true
);

---

◈ Event Handling

Commands can also react to Messenger events.

Example:

onEvent: async function ({ api, event, message }) {

  if (event.logMessageType === "log:subscribe") {
    return message.reply("Welcome to the group! 👋");
  }

}

---

◈ Reply System

Commands can use reply-based interactions.

Example:

const sent = await message.reply("What is your name?");

global.GoatBot.onReply.set(sent.messageID, {
  commandName: "test",
  messageID: sent.messageID,
  author: event.senderID,
  step: 1
});

Then handle the reply:

onReply: async function ({ event, Reply, message }) {

  if (event.senderID !== Reply.author)
    return;

  return message.reply(`Hello, ${event.body}!`);

}

---

◈ Configuration

Bot configuration depends on the configuration files included in the repository.

Typical settings may include:

{
  "prefix": "-",
  "adminBot": [
    "YOUR_FACEBOOK_UID"
  ]
}

Change the values according to your own setup.

---

◈ Prefix

The bot can use a command prefix.

Example:

-prefix command

If your prefix is:

-

then:

-help
-video
-intro
-boss

can be used as commands.

---

◈ Adding New Commands

To add a new command:

Step 1

Create a JavaScript file.

Example:

hello.js

Step 2

Place it in the command directory.

Step 3

Add your command code.

Step 4

Restart the bot.

Example:

node index.js

---

◈ Updating the Bot

To update your local repository:

git pull

Then install any new dependencies:

npm install

Finally restart:

node index.js

---

◈ Troubleshooting

Bot does not start

Try:

npm install

Then:

node index.js

Check the terminal for the exact error message.

---

Command does not work

Check:

- Command filename
- Command configuration
- Prefix
- Command syntax
- Required API
- Node.js version
- Console errors

---

API error

If a command uses an external API, make sure:

- API URL is working
- Required parameters are correct
- Internet connection is active
- API has not reached its limit

---

◈ Deployment

SiZu Bot can be run on a compatible Node.js server or VPS.

Basic command:

npm install
node index.js

For long-running processes, a process manager such as PM2 can be used:

npm install -g pm2

Then:

pm2 start index.js --name sizu-bot

Check status:

pm2 status

View logs:

pm2 logs sizu-bot

---

◈ Project Structure

A typical project structure may look like:

SiZu-BoT/
│
├── scripts/
│   └── cmds/
│       ├── intro.js
│       ├── video.js
│       ├── boss.js
│       ├── wlc.js
│       └── ...
│
├── languages/
│
├── logger/
│
├── config.json
├── account.txt
├── index.js
├── package.json
├── README.md
└── ...

The exact structure may vary depending on the current repository version.

---

◈ Useful Commands

npm install

node index.js

git pull

npm update

For PM2:

pm2 start index.js --name sizu-bot

pm2 restart sizu-bot

pm2 logs sizu-bot

---

◈ Developer Information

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

◈ Repository

<div align="center">SiZu Bot — Official GitHub Repository

""Open GitHub" (https://img.shields.io/badge/OPEN%20SI%C5%BDU--BOT%20ON%20GITHUB-181717?style=for-the-badge&logo=github&logoColor=white)" (https://github.com/sumonkhan7263773e-sudo/SiZu-BoT)

</div>---

◈ Credits

SiZu Bot is based on open-source Messenger bot technologies and community-developed projects.

Please respect the original developers and licenses of any libraries, frameworks or source code used by this project.

---

◈ Disclaimer

This project is provided for educational and personal purposes.

The owner/developer is not responsible for misuse of the bot, violation of third-party platform policies, spam, abuse, or any other unlawful activity.

Use the software responsibly.

---

<div align="center">💙 SiZu Bot

Stay Active • Stay Connected • Enjoy the Community

Made with ❤️ by Ahmed Sumon

<br/>⭐ Star the repository if you like the project!

""GitHub" (https://img.shields.io/badge/GitHub-SiZu--BoT-181717?style=for-the-badge&logo=github&logoColor=white)" (https://github.com/sumonkhan7263773e-sudo/SiZu-BoT)

<br/><sub>© 2026 SiZu Bot • Ahmed Sumon</sub>

</div>
