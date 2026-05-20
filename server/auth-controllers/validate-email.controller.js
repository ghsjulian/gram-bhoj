const userModel = require("../models/user.model");
const { createHash, compareHashed } = require("../functions/password-hashing");
const { createJWT, setCookie } = require("../functions/jwt-token-generator");
const sendMail = require("../functions/mailer.config")
const otpTemplate = require("../config/otp.template")


const validateEmail = async (req, res) => {
	try {
		const { email } = req?.body;
		if (!email || email === "") throw new Error("Email Address Required");
		const isEmailExist = await userModel.findOne({ email });
		if (!isEmailExist) throw new Error("Wrong admin email address");
		if (isEmailExist.role === "USER")
			throw new Error("Wrong admin email address");
		const token = await createJWT({
			email,
			expireTime: Date.now() + 60 * 60 * 1000 // 1 hour
		});
		// Send verification link through email
		const template = otpTemplate(token)
		await sendMail(email,template)
		return res.status(200).json({
			token,
			success: true,
			message:
				"Thanks! a verification link has been sent your email account! please check your email inbox"
		});
	} catch (error) {
		console.log("Error in validate-email.controller.js - ,", error.message);
		return res.status(403).json({
			success: false,
			error: true,
			message: error.message || "Unexpected Server Error"
		});
	}
};

module.exports = validateEmail;
