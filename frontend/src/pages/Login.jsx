import React, { useState } from "react";
import "../styles/login.css";
import { RiLockPasswordLine } from "react-icons/ri";
import { MdOutlineLocalPhone } from "react-icons/md";
import { AiOutlineMail } from "react-icons/ai";
import { FaRegUser } from "react-icons/fa6";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";

const Login = () => {
	const [formData, setFormData] = useState({
		email: "",
		password: ""
	});

	const [errors, setErrors] = useState({});
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [loading, setLoading] = useState(false);

	// Handle Input Change
	const handleChange = (e) => {
		const { name, value } = e.target;

		setFormData((prev) => ({
			...prev,
			[name]: value
		}));

		// Remove error while typing
		setErrors((prev) => ({
			...prev,
			[name]: ""
		}));
	};

	// Validation
	const validateForm = () => {
		let newErrors = {};
		// Email
		const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

		if (!formData.email.trim()) {
			newErrors.email = "Email is required";
		} else if (!emailRegex.test(formData.email)) {
			newErrors.email = "Invalid email address";
		}

		// Password
		if (!formData.password) {
			newErrors.password = "Password is required";
		}
		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	// Submit
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!validateForm()) return;
		try {
			setLoading(true);
			// API CALL HERE
			console.log(formData);
			setTimeout(() => {
				alert("Account Created Successfully 🚀");
				setLoading(false);
			}, 1500);
		} catch (error) {
			console.log(error);
			setLoading(false);
		}
	};

	return (
		<div className='login-container'>
			<div className='header'>
				<h1 className='logo'>Login Now</h1>
				<p className='subtitle'>Login to account and explore music</p>
			</div>

			<div className='form-container'>
				<form onSubmit={handleSubmit}>
					{/* Email */}
					<div className='form-group'>
						<label>Email Address</label>
						<div
							className={`input-wrapper ${
								errors.email ? "error-input" : ""
							}`}>
							<i>
								<AiOutlineMail
									size={20}
									style={{ marginTop: "7px" }}
								/>
							</i>
							<input
								type='email'
								name='email'
								placeholder='you@example.com'
								value={formData.email}
								onChange={handleChange}
							/>
						</div>
						{errors.email && (
							<p className='error-text'>{errors.email}</p>
						)}
					</div>
					{/* Password */}
					<div className='form-group'>
						<label>Enter Password</label>
						<div
							className={`input-wrapper password-wrapper ${
								errors.password ? "error-input" : ""
							}`}>
							<i>
								<RiLockPasswordLine size={20} />
							</i>
							<input
								type={showPassword ? "text" : "password"}
								name='password'
								placeholder='Enter password'
								value={formData.password}
								onChange={handleChange}
							/>
							<span
								className='toggle-password'
								onClick={() => setShowPassword(!showPassword)}>
								{showPassword ? (
									<IoEyeOffOutline
										size={22}
										style={{ marginTop: "7px" }}
									/>
								) : (
									<IoEyeOutline
										size={22}
										style={{ marginTop: "7px" }}
									/>
								)}
							</span>
						</div>
						{errors.password && (
							<p className='error-text'>{errors.password}</p>
						)}
					</div>
					<button
						type='submit'
						className={`login-btn ${loading ? "loading-btn" : ""}`}
						disabled={loading}>
						{loading ? "Processing..." : "Login Now"}
					</button>
				</form>
				<p
					className='signin-link'
					style={{ marginTop: "20px", fontSize: "15px" }}>
					Don't have an account? <a href='/signup'>Signup</a>
				</p>
			</div>
			<div className='footer'>
				© 2026 Music Studio • All Rights Reserved
			</div>
		</div>
	);
};

export default Login;
