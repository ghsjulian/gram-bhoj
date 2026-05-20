const express = require("express");
const router = express.Router();
const isAdmin = require("../middlewares/is.admin");
const loginController = require("../auth-controllers/login.controller");
const signupController = require("../auth-controllers/signup.controller");
const validateEmail = require("../auth-controllers/validate-email.controller");
const resetPassword = require("../auth-controllers/reset-password.controller");

router.post("/is-admin", isAdmin, (req, res) => {
	return res.status(200).json({
		admin: req.admin,
		success: true,
		message: "Yes, it's admin"
	});
});
router.post("/login", loginController);
router.post("/signup", signupController);
router.post("/admin-validate-email", validateEmail);
router.put("/admin-reset-password", resetPassword);

module.exports = router;
