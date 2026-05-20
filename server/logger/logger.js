const logger = (req, res, next) => {
	const start = Date.now();
	// REQUEST START TIME
	const requestTime = new Date().toLocaleString();
	// AFTER RESPONSE FINISHED
	res.on("finish", () => {
		const duration = Date.now() - start;
		const log = `
┌───────────────────────────────────────
│ 🚀 REQUEST LOG
├───────────────────────────────────────
│ METHOD     : ${req.method}
│ URL        : ${req.originalUrl}
│ STATUS     : ${res.statusCode}
│ IP ADDRESS : ${req.ip}
│ USER AGENT : ${req.get("user-agent")}
│ TIME       : ${requestTime}
│ DURATION   : ${duration}ms
└───────────────────────────────────────
\n`;
		console.log(log);
	});
	next();
};

module.exports = logger;
