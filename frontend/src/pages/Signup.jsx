import React, { useState,useRef } from "react";
import "../styles/login.css";
import { RiLockPasswordLine } from "react-icons/ri";
import { MdOutlineLocalPhone } from "react-icons/md";
import { AiOutlineMail } from "react-icons/ai";
import { FaRegUser } from "react-icons/fa6";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import useAuth from "../store/useAuth";

const Signup = () => {
	const navigate = useNavigate();
	const { createUser, isSigningIn } = useAuth();
	const msgRef = useRef(null)
	const [formData, setFormData] = useState({
		fullName: "",
		email: "",
		phone: "",
		password: "",
		confirmPassword: ""
	});

	const [errors, setErrors] = useState({});
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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

		// Full Name
		if (!formData.fullName.trim()) {
			newErrors.fullName = "Full name is required";
		} else if (formData.fullName.length < 3) {
			newErrors.fullName = "Minimum 3 characters required";
		}

		// Email
		const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

		if (!formData.email.trim()) {
			newErrors.email = "Email is required";
		} else if (!emailRegex.test(formData.email)) {
			newErrors.email = "Invalid email address";
		}

		// Phone
		const phoneRegex = /^(?:\+8801|01)[3-9]\d{8}$/;

		if (!formData.phone.trim()) {
			newErrors.phone = "Phone number is required";
		} else if (!phoneRegex.test(formData.phone)) {
			newErrors.phone = "Invalid Bangladeshi phone number";
		}

		// Password
		if (!formData.password) {
			newErrors.password = "Password is required";
		} else if (formData.password.length < 8) {
			newErrors.password = "Minimum 8 characters required";
		} else if (
			!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/.test(
				formData.password
			)
		) {
			newErrors.password =
				"Use uppercase, lowercase, number & special character";
		}

		// Confirm Password
		if (!formData.confirmPassword) {
			newErrors.confirmPassword = "Please confirm password";
		} else if (formData.password !== formData.confirmPassword) {
			newErrors.confirmPassword = "Passwords do not match";
		}

		setErrors(newErrors);

		return Object.keys(newErrors).length === 0;
	};

	// Submit
	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!validateForm()) return;
		
		await createUser(formData, msgRef.current, navigate);
	};

	// Password Strength
	const getPasswordStrength = () => {
		const password = formData.password;

		if (password.length < 4) return "Weak";
		if (password.length < 8) return "Medium";

		if (/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/.test(password)) {
			return "Strong";
		}

		return "Medium";
	};

	return (
		<div className='login-container'>
			<div className='header'>
				<h1 className='logo'>Music Studio</h1>
				<p className='subtitle'>
					Create your account and explore music
				</p>
				<div ref={msgRef}></div>
			</div>

			<div className='form-container'>
				<form onSubmit={handleSubmit}>
					{/* Full Name */}
					<div className='form-group'>
						<label>Full Name</label>

						<div
							className={`input-wrapper ${
								errors.fullName ? "error-input" : ""
							}`}>
							<i>
								<FaRegUser size={20} />
							</i>

							<input
								type='text'
								name='fullName'
								placeholder='Alex Smith'
								value={formData.fullName}
								onChange={handleChange}
							/>
						</div>

						{errors.fullName && (
							<p className='error-text'>{errors.fullName}</p>
						)}
					</div>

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

					{/* Phone */}
					<div className='form-group'>
						<label>Phone Number</label>

						<div
							className={`input-wrapper ${
								errors.phone ? "error-input" : ""
							}`}>
							<i>
								<MdOutlineLocalPhone
									size={20}
									style={{ marginTop: "7px" }}
								/>
							</i>

							<input
								type='tel'
								name='phone'
								placeholder='+8801XXXXXXXXX'
								value={formData.phone}
								onChange={handleChange}
							/>
						</div>

						{errors.phone && (
							<p className='error-text'>{errors.phone}</p>
						)}
					</div>

					{/* Password */}
					<div className='form-group'>
						<label>Password</label>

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
								placeholder='Create password'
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

						{/* Password Strength */}
						{formData.password && (
							<div className='password-strength'>
								Strength:
								<span
									className={`strength ${getPasswordStrength().toLowerCase()}`}>
									{getPasswordStrength()}
								</span>
							</div>
						)}

						{errors.password && (
							<p className='error-text'>{errors.password}</p>
						)}
					</div>

					{/* Confirm Password */}
					<div className='form-group'>
						<label>Confirm Password</label>

						<div
							className={`input-wrapper password-wrapper ${
								errors.confirmPassword ? "error-input" : ""
							}`}>
							<i>
								<RiLockPasswordLine size={20} />
							</i>

							<input
								type={showConfirmPassword ? "text" : "password"}
								name='confirmPassword'
								placeholder='Confirm password'
								value={formData.confirmPassword}
								onChange={handleChange}
							/>

							<span
								className='toggle-password'
								onClick={() =>
									setShowConfirmPassword(!showConfirmPassword)
								}>
								{showConfirmPassword ? (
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

						{errors.confirmPassword && (
							<p className='error-text'>
								{errors.confirmPassword}
							</p>
						)}
					</div>

					<button
						type='submit'
						className={`login-btn ${isSigningIn ? "loading-btn" : ""}`}
						disabled={isSigningIn}>
						{isSigningIn ? "Creating Account..." : "Create Account"}
					</button>
				</form>

				<p
					className='signin-link'
					style={{ marginTop: "20px", fontSize: "15px" }}>
					Already have an account? <a href='/login'>Sign in</a>
				</p>
			</div>

			<div className='footer'>
				© 2026 Music Studio • All Rights Reserved
			</div>
		</div>
	);
};

export default Signup;
