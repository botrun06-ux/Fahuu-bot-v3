/**
 * @author NTKhang
 * ! The source code is written by NTKhang, please don't change the author's name everywhere. Thank you for using
 * ! Official source code: https://github.com/ntkhang03/Goat-Bot-V2
 * ! If you do not download the source code from the above address, you are using an unknown version and at risk of having your account hacked
 *
 * English:
 * ! Please do not change the below code, it is very important for the project.
 * It is my motivation to maintain and develop the project for free.
 * ! If you change it, you will be banned forever
 * Thank you for using
 *
 * Vietnamese:
 * ! Vui lòng không thay đổi mã bên dưới, nó rất quan trọng đối với dự án.
 * Nó là động lực để tôi duy trì và phát triển dự án miễn phí.
 * ! Nếu thay đổi nó, bạn sẽ bị cấm vĩnh viễn
 * Cảm ơn bạn đã sử dụng
 */

const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");
const log = require("./logger/log.js");

// Two live instances share one Facebook session, so both receive every message
// and the bot answers twice. That happens easily on a host that restarts the
// process while the old one is still attached to the socket. Keep a pid lock in
// the project root and refuse to start when the recorded pid is still alive.
const LOCK_FILE = path.join(__dirname, ".bot.pid");

function readLivePid() {
	try {
		const pid = parseInt(fs.readFileSync(LOCK_FILE, "utf8").trim(), 10);

		if (!Number.isFinite(pid) || pid <= 0)
			return null;

		process.kill(pid, 0);
		return pid;
	}
	catch {
		return null;
	}
}

function acquireLock() {
	const live = readLivePid();

	if (live && live !== process.pid) {
		log.err(
			"STARTUP",
			`Another instance is already running (pid ${live}). Stop it first: kill ${live}`
		);
		return false;
	}

	try {
		fs.writeFileSync(LOCK_FILE, String(process.pid));
	}
	catch {
		// A read-only filesystem is not a reason to refuse to boot.
		return true;
	}

	const release = () => {
		try {
			const currentPid = parseInt(
				fs.readFileSync(LOCK_FILE, "utf8").trim(),
				10
			);

			if (currentPid === process.pid)
				fs.unlinkSync(LOCK_FILE);
		}
		catch {
			// Already gone.
		}
	};

	process.on("exit", release);

	process.on("SIGINT", () => {
		process.exit(0);
	});

	process.on("SIGTERM", () => {
		process.exit(0);
	});

	return true;
}

if (!acquireLock())
	process.exit(1);


// Exit code 2 means "restart me" (listen error / session problem).
// Restart with a backoff instead of restarting continuously.
const RESTART_WINDOW_MS = 10 * 60 * 1000;
const MAX_RESTARTS_PER_WINDOW = 5;
const BASE_BACKOFF_MS = 5000;
const MAX_BACKOFF_MS = 5 * 60 * 1000;

let restartTimes = [];

function startProject() {
	const child = spawn(process.execPath, ["EryXenX.js"], {
		cwd: __dirname,
		stdio: "inherit"
	});

	let childExited = false;

	child.on("exit", () => {
		childExited = true;
	});

	const killChild = () => {
		if (childExited || !child.pid)
			return;

		try {
			child.kill("SIGTERM");
		}
		catch {
			// Already gone.
		}
	};

	for (const signal of ["exit", "SIGINT", "SIGTERM"]) {
		process.on(signal, () => {
			killChild();

			if (signal !== "exit")
				process.exit(0);
		});
	}

	child.on("close", (code) => {
		if (code != 2)
			return;

		const now = Date.now();

		restartTimes = restartTimes.filter(
			t => now - t < RESTART_WINDOW_MS
		);

		if (restartTimes.length >= MAX_RESTARTS_PER_WINDOW) {
			log.err(
				"RESTART",
				`Refusing to restart: ${restartTimes.length} restarts in the last ` +
				`${RESTART_WINDOW_MS / 60000} min.`
			);

			return;
		}

		const backoff = Math.min(
			BASE_BACKOFF_MS * Math.pow(2, restartTimes.length),
			MAX_BACKOFF_MS
		);

		restartTimes.push(now);

		log.info(
			"RESTART",
			`Restarting Project... (attempt ${restartTimes.length}, waiting ${Math.round(backoff / 1000)}s)`
		);

		setTimeout(startProject, backoff);
	});
}

startProject();


// ======================================================
// UPTIME SERVER
// ======================================================

const express = require("express");

const app = express();

app.get("/", (req, res) => {
	res.send("Bot is running!");
});


// Health endpoint
const healthPayload = (req, res) => {
	res.status(200).json({
		status: "ok",
		uptime: process.uptime(),
		timestamp: Date.now()
	});
};

app.get("/health", healthPayload);
app.get("/uptime", healthPayload);


const PORT = process.env.PORT || 3000;

const uptimeServer = app.listen(
	PORT,
	"0.0.0.0",
	() => {
		log.info(
			"UPTIME",
			`Uptime server running on port ${PORT}`
		);
	}
);


// Port error handling
uptimeServer.on("error", (err) => {
	if (err.code === "EADDRINUSE") {
		log.warn(
			"UPTIME",
			`Port ${PORT} is already in use — uptime server disabled`
		);
	}
	else {
		log.err(
			"UPTIME",
			"Uptime server error",
			err
		);
	}
});


// ======================================================
// KEEP ALIVE
