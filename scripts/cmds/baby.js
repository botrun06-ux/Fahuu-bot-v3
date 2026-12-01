const axios = require("axios");

const APIS =
    "https://raw.githubusercontent.com/aryannix/stuffs/master/raw/apis.json";

const SECONDARY_API =
    "https://noobs-api.top/dipto";

let PRIMARY_API = null;


// ======================================================
// API BASE URL
// ======================================================

async function baseApiUrl() {
    if (PRIMARY_API) return PRIMARY_API;

    try {
        const res = await axios.get(APIS, {
            timeout: 15000
        });

        PRIMARY_API = String(
            res.data?.api ||
            res.data?.baseApiUrl ||
            res.data?.baseURL ||
            ""
        ).replace(/\/+$/, "");

        return PRIMARY_API;
    } catch (e) {
        return null;
    }
}


// ======================================================
// ERROR CHECK
// ======================================================

function looksLikeErrorPayload(data) {
    if (!data) return true;

    const text = JSON.stringify(data).toLowerCase();

    return (
        text.includes("internal server error") ||
        text.includes("undefined") ||
        text.includes("cannot read") ||
        text.includes("error 500") ||
        text.includes("something went wrong")
    );
}


// ======================================================
// NORMALIZE API RESPONSE
// ======================================================

function normalize(data, source) {
    if (!data) return null;

    let reply =
        data.reply ??
        data.message ??
        data.response ??
        data.answer ??
        data.data?.reply ??
        data.data?.message ??
        data.result ??
        data.text;

    if (typeof reply === "object") {
        reply =
            reply.reply ??
            reply.message ??
            reply.response ??
            reply.text;
    }

    if (!reply) return null;

    return {
        reply: String(reply),
        _source: source
    };
}


// ======================================================
// CALL API
// ======================================================

async function callApi(endpoint, params = {}, useFallback = true) {

    let primary = await baseApiUrl();

    // Primary API
    if (primary) {
        try {
            const res = await axios.get(
                `${primary}/${endpoint.replace(/^\/+/, "")}`,
                {
                    params,
                    timeout: 30000
                }
            );

            if (!looksLikeErrorPayload(res.data)) {

                const result =
                    normalize(res.data, "primary");

                if (result) return result;
            }

        } catch (e) {
            // fallback
        }
    }


    // Secondary API
    if (useFallback) {
        try {
            const res = await axios.get(
                SECONDARY_API,
                {
                    params,
                    timeout: 30000
                }
            );

            if (!looksLikeErrorPayload(res.data)) {

                const result =
                    normalize(res.data, "fallback");

                if (result) return result;
            }

        } catch (e) {
            // ignore
        }
    }

    return null;
}


// ======================================================
// BOLD TEXT
// ======================================================

function boldText(text) {

    if (!text) return "";

    text = String(text)
        .replace(/\*\*/g, "")
        .trim();

    return `**${text}**`;
}


// ======================================================
// REAL MENTION
// ======================================================

function realMention(name, uid, message) {

    return {
        body: message,

        mentions: [
            {
                tag: name,
                id: uid
            }
        ]
    };
}


// ======================================================
// SEND REPLY
// ======================================================

async function sendReply(api, event, message) {

    const sent = await api.sendMessage(
        message,
        event.threadID,
        event.messageID
    );

    if (sent?.messageID) {

        global.GoatBot.onReply.set(
            sent.messageID,
            {
                commandName: "baby",
                messageID: sent.messageID,
                author: event.senderID,
                threadID: event.threadID
            }
        );
    }

    return sent;
}


// ======================================================
// SUMON OWNER / BOSS
// ======================================================

function isSumonQuestion(text) {

    if (!text) return false;

    const q = text
        .toLowerCase()
        .trim()
        .replace(/[!?.,،؟]+/g, " ");

    const patterns = [

        /তোর\s+(boss|বস)\s+কে/,
        /তোমার\s+(boss|বস)\s+কে/,
        /আপনার\s+(boss|বস)\s+কে/,

        /তোর\s+(owner|মালিক)\s+কে/,
        /তোমার\s+(owner|মালিক)\s+কে/,
        /আপনার\s+(owner|মালিক)\s+কে/,

        /কে\s+তোর\s+(boss|বস|owner|মালিক)/,
        /কে\s+তোমার\s+(boss|বস|owner|মালিক)/,

        /তোর\s+মালিক\s+কে/,
        /তোমার\s+মালিক\s+কে/,

        /কে\s+তোকে\s+বানাইছে/,
        /কে\s+তোরে\s+বানাইছে/,
        /কে\s+তোকে\s+বানিয়েছে/,
        /কে\s+তোমাকে\s+বানিয়েছে/,

        /তোর\s+creator\s+কে/,
        /তোমার\s+creator\s+কে/,

        /who\s+is\s+your\s+boss/,
        /who\s+is\s+your\s+owner/,
        /who\s+is\s+your\s+creator/,
        /who\s+made\s+you/,
        /who\s+created\s+you/,
        /your\s+boss\s+who/,
        /your\s+owner\s+who/,
        /who\s+owns\s+you/,
        /who\s+is\s+your\s+master/
    ];

    return patterns.some(
        pattern => pattern.test(q)
    );
}


function sumonIdentityReply(text) {

    const q = text.toLowerCase();

    if (
        q.includes("owner") ||
        q.includes("মালিক")
    ) {
        return "👑 আমার Owner হলো SUMON।";
    }

    if (
        q.includes("boss") ||
        q.includes("বস")
    ) {
        return "😎 আমার Boss হলো SUMON।";
    }

    if (
        q.includes("creator") ||
        q.includes("বানাই") ||
        q.includes("বানিয়েছে") ||
        q.includes("made") ||
        q.includes("created")
    ) {
        return "🔥 আমাকে বানিয়েছে আমার Boss & Owner SUMON।";
    }

    return "🔥 আমার Boss & Owner হলো SUMON।";
}


// ======================================================
// BIG + FUNNY CALL REPLIES
// ======================================================

const callReplies = [

    "😒 এই যে! এত জোরে ডাকাডাকি করো কেন? আমি তো পালাই নাই! 😂 বলো, কী দরকার তোমার? সুন্দর করে বললে কিন্তু মন দিয়ে শুনব।",

    "😂 হ্যাঁ হ্যাঁ শুনতেছি! একবার ডাকলেই তো আসি, বারবার ডাকলে মনে হয় আমার attendance নিচ্ছো! 😑 এখন বলো, কী হইছে?",

    "👀 কী ব্যাপার? আমাকে এমনভাবে ডাকতেছো কেন? কোনো গুরুত্বপূর্ণ কথা আছে নাকি শুধু বিরক্ত করার plan? 😂 বলো, আমি online আছি।",

    "😌 জি বস, হাজির! এখন বলেন কী হইছে? নাকি শুধু আমার নাম ধরে ডাক দিয়ে নিজেই চুপ করে থাকবেন? 🤨😂",

    "🤣 এই যে আমি চলে আসছি! এত ডাকাডাকি দেখে মনে হচ্ছে আমি মানুষ না, হারানো মোবাইল! 📱😂 বলো, কী খুঁজতেছো?",

    "😑 আবার ডাক দিছো? ভাই/আপু আমি কিন্তু ২৪ ঘণ্টা duty তে আছি! 😎 এখন সুন্দর করে বলো, কী জানতে চাও?",

    "👂 ডাকটা কানে গেছে! এখন চুপ করে থাকলে কিন্তু আমি নিজেই ধরে নেব তুমি আমাকে শুধু test করতেছো! 😂 বলো কী দরকার?",

    "😂 আরে আরে, এত মিষ্টি করে ডাকলে তো আসতেই হয়! এখন বলো দেখি, আজকে আবার কী নতুন ঝামেলা নিয়ে আসছো? 👀",

    "😎 Baby online, connection full! 📶 এখন বলো তোমার problem কী—আমি শুনতেছি, যদিও solution জানি কি না সেটা পরে দেখা যাবে! 😂",

    "🙄 আমাকে ডাকছো, অথচ কথা বলতেছো না! এটা কেমন ব্যাপার? ডাকলে অন্তত একটা কথা তো বলতে হয়! 😂 এখন বলো।",

    "🤣 হ্যাঁ বলো! আমি হাজির। তবে আগে বলে রাখি—অযথা ডাকলে কিন্তু আমিও তোমাকে পাল্টা ডাকতে শুরু করব! 😏",

    "👀 এই যে এই যে! এতবার ডাকলে কেন? কোনো secret mission আছে নাকি? নাকি আমার সাথে একটু আড্ডা দিতে মন চাইছে? 😂",

    "😌 তোমার ডাক শুনে চলে আসলাম। এখন বলো, কী খবর? পড়াশোনা, আড্ডা, গল্প—কোন topic নিয়ে আজকে বসবো? 😂",

    "😂 আমি এখানে আছি ভাই! ডাক শুনে মনে হলো জরুরি কিছু হয়েছে। এখন যদি বলো 'কিছু না' তাহলে কিন্তু আমার CPU-ও রাগ করবে! 😑",

    "🤨 কী হইছে বলো তো? এমনভাবে ডাকতেছো যেন আমি তোমার পাশের রুমে বসে আছি! যাই হোক, বলো—আমি শুনতেছি। 😎",

    "🤣 আবার Baby ডাক! বুঝলাম, আজকে আমার শান্তি নাই। বলো কী দরকার, যতক্ষণ online আছি ততক্ষণ তোমার কথা শুনব! 😌",

    "😎 হাজির আছি! এখন প্রশ্ন করো, গল্প করো, আড্ডা দাও—কিন্তু শুধু ডাক দিয়ে রেখে দিলে কিন্তু আমি নিজেই চলে যাব! 😂",

    "😂 এই যে! ডাক শুনে দৌড় দিয়ে চলে আসলাম। এখন যদি কোনো কথা না বলো, তাহলে আমার এই দৌড়ের compensation কে দেবে? 😭",

    "👀 বলো বলো, কী দরকার? তোমার ডাক ignore করার মতো নিষ্ঠুর আমি না! তবে বেশি ডাকলে কিন্তু premium charge বসিয়ে দেব! 😂",

    "😏 হুমম, ডাক শুনেছি। এখন বলো—আমি কি তোমার প্রশ্নের উত্তর দেব, নাকি আগে একটু বকবক করে তারপর উত্তর দেব? 🤣",

    "😂 নাম ধরে ডাকলেই হাজির! কিন্তু মনে রেখো, আমি কোনো magic genie না যে ডাকলেই তিনটা wish পূরণ করে দেব! 😎 বলো কী লাগবে?",

    "😑 এই যে ডাক্তার সাহেব! এতবার ডাকছেন কেন? আমার কি emergency duty পড়েছে নাকি? 😂 বলো, কী সমস্যা?",

    "🤣 আমি আছি, আমি আছি! এত চিন্তা করার দরকার নাই। এখন তোমার প্রশ্নটা বের করো, দেখি আমার ছোট্ট AI brain আজকে কী করতে পারে! 🧠😂",

    "👀 ডাক শুনে মনে হলো VIP call এসেছে! তাই সব কাজ ফেলে হাজির। এখন বলো, VIP সাহেব/ম্যাডাম কী আদেশ করবেন? 😂",

    "😎 হাজির! Attendance: Present ✅ Mood: Active 🔥 Brain: Loading... ⏳ এখন বলো, কী জানতে চাও?",

    "😂 আমাকে ডাকছো আর চুপ করে আছো কেন? আমার সাথে কি silent meeting চলছে নাকি? 😑 কথা বলো, আমি শুনতেছি!",

    "😌 হুম, ডাক শুনেছি। তোমার ডাকের response দিতে আমি হাজির। এখন বলো, আজকে আড্ডা হবে নাকি কোনো serious question আছে? 👀",

    "🤣 এই যে আমি! এত সুন্দর করে ডাকলে না এসে কি থাকা যায়? এখন বলো, কী নিয়ে হাজির হইছো আজকে?",

    "😏 Baby ডাক শুনলেই আমার system বলে—'Boss, somebody needs you!' 😂 এখন বলো, কী service লাগবে?",

    "😂 হাজির আছি! শুধু একটা কথা—আমাকে ডাক দিয়ে আবার seen করে পালিয়ে যেও না! 😑 বলো কী দরকার?"
];


// ======================================================
// TRIGGERS
// ======================================================

const triggers = [
    "baby",
    "bby",
    "babu",
    "janu",
    "jan",
    "suna",
    "suno",
    "sara",
    "mikasa",
    "hinata",
    "alya",
    "xadika",
    "bot",

    "সোনা",
    "বেবি",
    "বাবু",
    "জানু",
    "জান"
];


// ======================================================
// ATTACHMENT ENDPOINTS
// ======================================================

const ATTACHMENT_ENDPOINTS = {
    sticker: "sticker",
    photo: "picture",
    animated_image: "picture",
    video: "video",
    audio: "voice"
};


async function sendAttachmentReply(api, event, attachmentType) {

    const endpoint =
        ATTACHMENT_ENDPOINTS[attachmentType];

    if (!endpoint) return false;

    const result = await callApi(
        `baby/${endpoint}`,
        {
            senderID: event.senderID,
            threadID: event.threadID,
            font: "SUMON"
        }
    );

    if (!result) return false;

    await sendReply(
        api,
        event,
        result.reply
    );

    return true;
}


// ======================================================
// DICE
// ======================================================

function diceGame() {

    const number =
        Math.floor(Math.random() * 6) + 1;

    const comments = {
        1: "😹 আজকে কপাল একটু ঘুমাচ্ছে!",
        2: "😂 দুই! শুরুটা খারাপ না, কিন্তু খুব ভালোও না!",
        3: "😎 তিন! মাঝামাঝি অবস্থায় আছো!",
        4: "🔥 চার! ভাগ্য তোমার দিকে তাকাচ্ছে!",
        5: "👀 পাঁচ! আজকে luck বেশ ভালো!",
        6: "🏆 ছয়! আজকে তো jackpot mood!"
    };

    return `🎲 Dice Result: ${number}\n${comments[number]}`;
}


// ======================================================
// COIN
// ======================================================

function coinGame() {

    const result =
        Math.random() < 0.5
            ? "HEAD 🪙"
            : "TAIL 🪙";

    return `🪙 Coin Result: ${result}\n😂 ভাগ্য কী বলল, সেটা এখন তোমার ব্যাপার!`;
}


// ======================================================
// ROCK PAPER SCISSORS
// ======================================================

function rpsGame(choice) {

    const botChoices = [
        "rock",
        "paper",
        "scissors"
    ];

    const bot =
        botChoices[
            Math.floor(
                Math.random() *
                botChoices.length
            )
        ];

    const user =
        String(choice || "")
            .toLowerCase();

    if (!botChoices.includes(user)) {

        return (
            "❌ সঠিকভাবে দাও:\n\n" +
            "rps rock\n" +
            "rps paper\n" +
            "rps scissors"
        );
    }


    if (user === bot) {

        return (
            `🤝 Draw!\n\n` +
            `তুমি: ${user}\n` +
            `Baby: ${bot}\n\n` +
            `😂 দুজনের মাথায় একই বুদ্ধি!`
        );
    }


    if (
        (user === "rock" && bot === "scissors") ||
        (user === "paper" && bot === "rock") ||
        (user === "scissors" && bot === "paper")
    ) {

        return (
            `🏆 তুমি জিতেছো!\n\n` +
            `তুমি: ${user}\n` +
            `Baby: ${bot}\n\n` +
            `🔥 আজকে তোমার luck ভালো!`
        );
    }


    return (
        `😂 Baby জিতে গেছে!\n\n` +
        `তুমি: ${user}\n` +
        `Baby: ${bot}\n\n` +
        `😎 আজকে আমার CPU একটু বেশি চালাক ছিল!`
    );
}


// ======================================================
// GET INPUT
// ======================================================

function getInput(event) {

    return (
        event.body ||
        event.message?.body ||
        ""
    ).trim();
}


// ======================================================
// GET TRIGGER
// ======================================================

function getTrigger(message) {

    if (!message) return null;

    const lower =
        message.toLowerCase();

    for (const trigger of triggers) {

        if (
            lower === trigger ||
            lower.startsWith(trigger + " ") ||
            lower.startsWith(trigger + ",") ||
            lower.startsWith(trigger + "?") ||
            lower.startsWith(trigger + "!") ||
            lower.startsWith(trigger + ".")
        ) {
            return trigger;
        }
    }

    return null;
}


// ======================================================
// REMOVE TRIGGER
// ======================================================

function removeTrigger(message, trigger) {

    if (!trigger) return message;

    const regex =
        new RegExp(
            "^" +
            trigger.replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            ) +
            "[\\s,!?\\.]*",
            "i"
        );

    return message
        .replace(regex, "")
        .trim();
}


// ======================================================
// SMART REPLY
// ======================================================

async function smartReply(
    api,
    event,
    input
) {

    // SUMON identity
    if (isSumonQuestion(input)) {

        return sendReply(
            api,
            event,
            boldText(
                sumonIdentityReply(input)
            )
        );
    }


    const result =
        await callApi(
            "baby",
            {
                ask: input,
                question: input,
                message: input,
                senderID: event.senderID,
                threadID: event.threadID,
                font: "SUMON"
            }
        );


    if (result?.reply) {

        return sendReply(
            api,
            event,
            boldText(result.reply)
        );
    }


    return sendReply(
        api,
        event,
        boldText(
            "😿 এখন আমার AI API থেকে উত্তর পাওয়া যাচ্ছে না। একটু পরে আবার চেষ্টা করো।"
        )
    );
}


// ======================================================
// CONFIG
// ======================================================

module.exports.config = {

    name: "baby",

    aliases: [
        "bby",
        "babu",
        "janu",
        "bot"
    ],

    version: "16.0",

    author: "SUMON",

    countDown: 2,

    role: 0,

    shortDescription: {
        en: "Smart AI Baby Chat"
    },

    longDescription: {
        en: "Smart AI chat bot with funny replies, AI answers, games and attachments."
    },

    category: "BOX CHAT",

    guide: {
        en: "{pn} [message]"
    }
};


// ======================================================
// ON START
// ======================================================

module.exports.onStart = async function ({
    api,
    event,
    args
}) {

    const input =
        args.join(" ").trim();


    // Empty command
    if (
        !input &&
        !event.attachments?.length
    ) {

        const reply =
            callReplies[
                Math.floor(
                    Math.random() *
                    callReplies.length
                )
            ];

        return sendReply(
            api,
            event,
            boldText(reply)
        );
    }


    // Attachment
    if (
        !input &&
        event.attachments &&
        event.attachments.length
    ) {

        for (
            const attachment
            of event.attachments
        ) {

            const sent =
                await sendAttachmentReply(
                    api,
                    event,
                    attachment.type
                );

            if (sent) return;
        }

        return sendReply(
            api,
            event,
            boldText(
                "📎 Attachment পেয়েছি, কিন্তু এই ধরনের ফাইল এখনো বুঝতে পারলাম না 😿"
            )
        );
    }


    // HELP
    if (
        input.toLowerCase() === "help" ||
        input.toLowerCase() === "list"
    ) {

        return sendReply(
            api,
            event,
            boldText(
                `🤖 BABY SMART SYSTEM

💬 baby hello
🧠 AI smart reply
👑 boss / owner
🎲 dice
🪙 coin
✊ rps rock
📎 photo / video / audio
📚 teach
📋 list

🔥 Normal chat-ও বুঝে reply দেওয়ার চেষ্টা করবে।

Examples:

baby tumi kmn acho
baby amar sathe kotha bolo
baby tumi ki paro
baby dice
baby coin
baby rps rock`
            )
        );
    }


    // DICE
    if (
        input.toLowerCase() === "dice" ||
        input.toLowerCase() === "roll"
    ) {

        return sendReply(
            api,
            event,
            boldText(
                diceGame()
            )
        );
    }


    // COIN
    if (
        input.toLowerCase() === "coin" ||
        input.toLowerCase() === "flip"
    ) {

        return sendReply(
            api,
            event,
            boldText(
                coinGame()
            )
        );
    }


    // RPS
    if (
        input.toLowerCase().startsWith("rps ")
    ) {

        const choice =
            input.split(/\s+/)[1];

        return sendReply(
            api,
            event,
            boldText(
                rpsGame(choice)
            )
        );
    }


    // TEACH
    if (
        input.toLowerCase().startsWith("teach ")
    ) {

        const teachText =
            input
                .substring(6)
                .trim();

        if (!teachText) {

            return sendReply(
                api,
                event,
                boldText(
                    "📚 Example:\nbaby teach hello = hi"
                )
            );
        }


        const result =
            await callApi(
                "teach",
                {
                    text: teachText,
                    senderID: event.senderID,
                    threadID: event.threadID
                }
            );


        if (result?.reply) {

            return sendReply(
                api,
                event,
                boldText(
                    result.reply
                )
            );
        }


        return sendReply(
            api,
            event,
            boldText(
                "📚 Teaching API এখন কাজ করছে না।"
            )
        );
    }


    // SUMON
    if (isSumonQuestion(input)) {

        return sendReply(
            api,
            event,
            boldText(
                sumonIdentityReply(input)
            )
        );
    }


    // AI
    return smartReply(
        api,
        event,
        input
    );
};


// ======================================================
// ON REPLY
// ======================================================

module.exports.onReply = async function ({
    api,
    event
}) {

    const input =
        getInput(event);


    // Attachment
    if (
        event.attachments &&
        event.attachments.length
    ) {

        for (
            const attachment
            of event.attachments
        ) {

            const sent =
                await sendAttachmentReply(
                    api,
                    event,
                    attachment.type
                );

            if (sent) return;
        }
    }


    // Empty
    if (!input) {

        return sendReply(
            api,
            event,
            boldText(
                "😶 হুম? কিছু একটা বলো তো! আমি শুনতেছি। 👀"
            )
        );
    }


    // SUMON
    if (isSumonQuestion(input)) {

        return sendReply(
            api,
            event,
            boldText(
                sumonIdentityReply(input)
            )
        );
    }


    // Dice
    if (
        input.toLowerCase() === "dice"
    ) {

        return sendReply(
            api,
            event,
            boldText(
                diceGame()
            )
        );
    }


    // Coin
    if (
        input.toLowerCase() === "coin"
    ) {

        return sendReply(
            api,
            event,
            boldText(
                coinGame()
            )
        );
    }


    // Normal AI
    return smartReply(
        api,
        event,
        input
    );
};


// ======================================================
// ON CHAT
// ======================================================

module.exports.onChat = async function ({
    api,
    event
}) {

    const message =
        getInput(event);


    if (!message) return;


    // ==================================================
    // SUMON OWNER CHECK
    // ==================================================

    if (isSumonQuestion(message)) {

        return sendReply(
            api,
            event,
            boldText(
                sumonIdentityReply(message)
            )
        );
    }


    // ==================================================
    // TRIGGER CHECK
    // ==================================================

    const trigger =
        getTrigger(message);


    // ==================================================
    // NO TRIGGER
    // ==================================================

    if (!trigger) {

        // Ignore normal bot commands
        if (
            message.startsWith("-") ||
            message.startsWith("!")
        ) {
            return;
        }


        // Answer normal messages
        return smartReply(
            api,
            event,
            message
        );
    }


    // ==================================================
    // REMOVE BABY TRIGGER
    // ==================================================

    const text =
        removeTrigger(
            message,
            trigger
        );


    // ==================================================
    // ATTACHMENT
    // ==================================================

    if (
        event.attachments &&
        event.attachments.length
    ) {

        for (
            const attachment
            of event.attachments
        ) {

            const sent =
                await sendAttachmentReply(
                    api,
                    event,
                    attachment.type
                );

            if (sent) return;
        }
    }


    // ==================================================
    // ONLY BABY / JANU / BABU CALL
    // ==================================================

    if (!text) {

        const reply =
            callReplies[
                Math.floor(
                    Math.random() *
                    callReplies.length
                )
            ];


        const name =
            event.senderName ||
            "বন্ধু";


        return api.sendMessage(
            realMention(
                name,
                event.senderID,
                boldText(reply)
            ),
            event.threadID
        );
    }


    // ==================================================
    // LOCAL DICE
    // ==================================================

    if (
        text.toLowerCase() === "dice" ||
        text.toLowerCase() === "roll"
    ) {

        return sendReply(
            api,
            event,
            boldText(
                diceGame()
            )
        );
    }


    // ==================================================
    // LOCAL COIN
    // ==================================================

    if (
        text.toLowerCase() === "coin" ||
        text.toLowerCase() === "flip"
    ) {

        return sendReply(
            api,
            event,
            boldText(
                coinGame()
            )
        );
    }


    // ==================================================
    // RPS
    // ==================================================

    if (
        text.toLowerCase().startsWith("rps ")
    ) {

        const choice =
            text
                .toLowerCase()
                .split(/\s+/)[1];


        return sendReply(
            api,
            event,
            boldText(
                rpsGame(choice)
            )
        );
    }


    // ==================================================
    // SUMON CHECK AGAIN
    // ==================================================

    if (isSumonQuestion(text)) {

        return sendReply(
            api,
            event,
            boldText(
                sumonIdentityReply(text)
            )
        );
    }


    // ==================================================
    // SMART AI
    // ==================================================

    return smartReply(
        api,
        event,
        text
    );
};
