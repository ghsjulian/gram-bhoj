const userModel = require("../models/user.model");
const { createHash } = require("../functions/password-hashing");
const {
	createJWT,
	decodeJWT,
	setCookie
} = require("../functions/jwt-token-generator");

const resetPassword = async (req, res) => {
	try {
		const { password, token } = req.body;

		if (!password && !token)
			throw new Error("password and token are required");
		const decoded = await decodeJWT(token);
		if (!decoded) throw new Error("Invalid password reset link");
		if (decoded.expireTime < Date.now())
			throw new Error("Password reset link expired");

		const existUser = await userModel.findOne({
			email: decoded.email.trim()
		});
		if (!existUser) throw new Error("Invalid admin information");

		if (existUser.role === "USER")
			throw new Error("You aren't an admin - access denied");

		const user = await userModel.findOne({ email: decoded.email }).select("-password");
		const hash = await createHash(password.trim());
		existUser.password = hash;
		await existUser.save();
		const newToken = await createJWT({
			_id: user._id,
			name: user.name,
			email: user.email
		});
		setCookie(res, newToken);
		return res.status(200).json({
			success: true,
			error: false,
			user,
			token: newToken,
			message: "Password reset successfully"
		});
	} catch (error) {
		return res.status(403).json({
			success: false,
			message: error.message || "Server Error - 403"
		});
	}
};

module.exports = resetPassword;
