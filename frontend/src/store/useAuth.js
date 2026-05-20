import { create } from "zustand";
import axios from "../libs/axiosConfig";

const useAuth = create((set, get) => ({
	user: JSON.parse(localStorage.getItem("user")) || null,
	isSigningIn: false,
	isChecking: true,

	loginNow: async (data, navigate) => {
		try {
			set({ isSigningIn: true });
			const res = await axios.post("/auth/login", data);
			if (!res?.data.success) {
				showMessage(res?.data?.message, false);
				return;
			}
			localStorage.setItem("ecom-admin", JSON.stringify(res?.data?.user));
			showMessage(res?.data?.message, true);
			setTimeout(() => {
				navigate("/");
				set({ admin: res?.data?.user });
			}, 1500);
		} catch (error) {
			showMessage(error?.response?.data?.message, false);
		} finally {
			set({ isSigningIn: false });
		}
	},
	createUser: async (data, msgRef, navigate) => {
		try {
			set({ isSigningIn: true });
			const res = await axios.post("/auth/signup", data);
			if (!res?.data.success) {
				msgRef.textContent = res?.data?.message;
				if (msgRef.classList.contains("success-msg")) {
					msgRef.classList.remove("success-msg");
					msgRef.classList.add("error-msg");
				}
				msgRef.classList.add("error-msg");
				return;
			}
			localStorage.setItem("user", JSON.stringify(res?.data?.user));
			msgRef.textContent = res?.data?.message;
			if (msgRef.classList.contains("error-msg")) {
				msgRef.classList.remove("error-msg");
				msgRef.classList.add("success-msg");
			}
			msgRef.classList.add("success-msg");
			setTimeout(() => {
				navigate("/");
				set({ user: res?.data?.user });
			}, 1500);
		} catch (error) {
			msgRef.textContent = error?.response?.data?.message;
			if (msgRef.classList.contains("success-msg")) {
				msgRef.classList.remove("success-msg");
				msgRef.classList.add("error-msg");
			}
			msgRef.classList.add("error-msg");
		} finally {
			set({ isSigningIn: false });
		}
	},
	isAuth: async () => {
		try {
			const res = axios.get("/auth/is-admin");
			if (res?.data?.success) {
				set({ isAdmin: true });
			}
		} catch (error) {
			set({ isAdmin: false });
		} finally {
			set({ isChecking: false });
		}
	},
	adminLogout: async () => {
		try {
			const res = await axios.post("/auth/admin-logout");
			if (res?.data?.success) {
				localStorage.removeItem("ecom-admin");
				set({ admin: null });
			}
		} catch (error) {
			console.log(error);
		}
	}
}));

export default useAuth;
