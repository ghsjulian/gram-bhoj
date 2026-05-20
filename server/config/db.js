const mongoose = require("mongoose")

const connectDB = async () => {
	try {
		const conn = await mongoose.connect(process.env.MONGO_URI,{dbName : process.env.DB_NAME})
		console.log(`
========================================\n
✅  MongoDB Connected Successfully\n
🗄️  DATABASE  : ${conn.connection.name}\n
🌍  HOST      : ${conn.connection.host}\n
========================================`);
	} catch (error) {
		console.log(`
========================================
❌  MongoDB Connection Failed\n
${error.message}
========================================
		`);
		process.exit(1);
	}
};

module.exports = connectDB;