// REQUIRE MODULES
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const path = require("path");
const cookieParser = require("cookie-parser");
const PORT = process.env.PORT || 3000;
const connectDB = require("./config/db");
const logger = require("./logger/logger");
const insertUsers = require("./seeders/init.users");
const createAdmin = require("./seeders/create.admin");
// DATABASE CONNECTION
connectDB();
// SET MIDDLEARES
app.use(
	cors({
		origin: "http://localhost:5001",
		methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE"],
		allowedHeaders: ["Content-Type", "Authorization"],
		credentials: true,
		maxAge: 86400
	})
);
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));
app.use(cookieParser());
// app.use(logger);
// HEALTH CHECK
app.get("/", (req, res) => {
	return res.status(200).json({
		code: 200,
		success: true,
		message: "Server is running successfully 🚀"
	});
});
// API ROUTES
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/admin", require("./routes/admin.routes"));
// GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {
	console.error("GLOBAL ERROR:", err);
	return res.status(500).json({
		success: false,
		message: "Internal server error"
	});
});
// START SERVER
app.listen(PORT, () => {
	// INIT SEED USERS
	// insertUsers();
	// createAdmin()
	console.log(`\n
========================================\n
🚀  Server Running Successfully\n
🌍  PORT    : ${PORT}\n
🌐  MODE    : ${process.env.NODE_ENV}\n
⏰  STARTED : ${new Date().toLocaleString()}\n
========================================`);
});
