/**
 * @author NTKhang
 * ! Official source code: https://github.com/ntkhang03/Goat-Bot-V2
 */

const { spawn } = require("child_process");
const log = require("./logger/log.js");
const express = require("express");

function startProject() {
	const child = spawn(
		process.execPath,
		["--max-old-space-size=512", "EryXenX.js"],
		{
			cwd: __dirname,
			stdio: "inherit"
		}
	);

	child.on("close", (code) => {
		if (code == 2) {
			log.info("Restarting Project...");
			startProject();
		} else {
			log.warn("BOT", `EryXenX.js stopped with code: ${code}`);
		}
	});
}

startProject();

const app = express();

app.get("/", (req, res) => {
	res.send("Bot is running!");
});

const PORT = process.env.PORT || 3000;

const uptimeServer = app.listen(PORT, "0.0.0.0", () => {
	log.info("UPTIME", `Uptime server running on port ${PORT}`);
});

uptimeServer.on("error", (err) => {
	if (err.code === "EADDRINUSE") {
		log.warn(
			"UPTIME",
			`Port ${PORT} is already in use — uptime server disabled`
		);
	} else {
		log.err("UPTIME", "Uptime server error", err);
	}
});
