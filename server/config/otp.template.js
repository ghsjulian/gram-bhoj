const otpTemplate = (token) => {
	return `<!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Reset Admin Password</title>
                </head>
                <body style="margin:0; padding:0; background-color:#f4f7f6; font-family: Arial, Helvetica, sans-serif;">
                    <!-- Main Table -->
                    <table role="presentation" width="100%" bgcolor="#f4f7f6" cellpadding="0" cellspacing="0" style="width:100%; background-color:#f4f7f6;">
                        <tr>
                            <td align="center">
                                <!-- Container -->
                                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto;">
                                    <!-- Header -->
                                    <tr>
                                        <td bgcolor="#2e7d32" style="padding: 30px 20px; text-align: center;">
                                            <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: bold; letter-spacing: 1px;">
                                                GramBhoj
                                            </h1>
                                            <p style="color: #c8e6c9; margin: 8px 0 0 0; font-size: 14px;">Admin Portal</p>
                                        </td>
                                    </tr>
                                    <!-- Content -->
                                    <tr>
                                        <td bgcolor="#ffffff" style="padding: 40px 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
                                            <!-- Greeting -->
                                            <p style="font-size: 18px; color: #2c3e50; margin: 0 0 20px 0; font-weight: bold;">
                                                Hello Admin,
                                            </p>
                                            <!-- Message -->
                                            <p style="font-size: 16px; line-height: 1.6; color: #34495e; margin: 0 0 30px 0;">
                                                We received a request to reset your password for your <strong>GramBhoj</strong> admin account. 
                                                Click the button below to set a new password.
                                            </p>
                                            <!-- Button -->
                                            <table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin: 30px auto;">
                                                <tr>
                                                    <td align="center" bgcolor="#2e7d32" style="border-radius: 6px; padding: 4px;">
                                                        <a href="http://localhost:5000/reset-new-password?token=${token}" 
                                                           target="_blank"
                                                           style="display: inline-block; padding: 16px 40px; font-size: 17px; 
                                                                  font-weight: bold; color: #ffffff; text-decoration: none; 
                                                                  border-radius: 6px; background-color: #2e7d32;">
                                                            Reset Password
                                                        </a>
                                                    </td>
                                                </tr>
                                            </table>
                                            <!-- Expiry note -->
                                            <p style="font-size: 14px; color: #e74c3c; text-align: center; margin: 25px 0 0 0; font-weight: 500;">
                                                This link will expire in 60 minutes.
                                            </p>
                                            <!-- Divider -->
                                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin: 35px 0;">
                                                <tr>
                                                    <td style="border-top: 1px solid #eeeeee;"></td>
                                                </tr>
                                            </table>
                                            <!-- Additional info -->
                                            <p style="font-size: 15px; line-height: 1.5; color: #7f8c8d; margin: 0;">
                                                If you didn't request this password reset, please ignore this email or contact support if you have concerns.
                                            </p>
                                            <p style="font-size: 15px; line-height: 1.5; color: #7f8c8d; margin: 20px 0 0 0;">
                                                Best regards,<br>
                                                <strong>The GramBhoj Team</strong>
                                            </p>
                                        </td>
                                    </tr>
                                    <!-- Footer -->
                                    <tr>
                                        <td style="padding: 30px 20px; text-align: center; background-color: #f4f7f6;">
                                            <p style="font-size: 12px; color: #95a5a6; margin: 0 0 8px 0; line-height: 1.4;">
                                                © 2026 GramBhoj. All rights reserved.<br>
                                                This email was sent to you because you requested a password reset.
                                            </p>
                                            <!-- Social / Links (optional) -->
                                            <p style="margin: 15px 0 0 0;">
                                                <a href="https://yourdomain.com" style="color: #2e7d32; text-decoration: none; font-size: 13px;">Visit GramBhoj</a>
                                            </p>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                </body>
            </html>`;
};

module.exports = otpTemplate;
