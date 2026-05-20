const nodemailer = require("nodemailer");

const sendMail = async (toEmail, template) => {
	try {
		let transporter = nodemailer.createTransport({
			service: "gmail",
			auth: {
				user: process.env.EMAIL_ADDRESS,
				pass: process.env.EMAIL_PASSWORD
			}
		});
		let mailOptions = {
			from: `GramBhoj Server'${process.env.EMAIL_ADDRESS}'`,
			to: toEmail,
			subject: "Reset admin password",
			text: "",
			html: template
		};
		await transporter.sendMail(mailOptions);
		return true;
	} catch (error) {
		console.log(`\n[!] Error While Sending Mail To ${toEmail} - `, error);
		return false;
	}
};

module.exports = sendMail;
