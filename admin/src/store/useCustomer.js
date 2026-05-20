import { create } from "zustand";
import axios from "../libs/axiosConfig";

const useCustomer = create((set, get) => ({
	customers: [],
	loading: false,
	isDeleting: false,
	error: null,
	currentPage: 1,
	totalPages: 1,
	totalCustomers: 0,
	limit: 10,
	search: "",
	status: "",
	sortBy: "name",
	// ---- Fetch Customers ----
	getCustomers: async ({
		page = 1,
		search = "",
		status = "",
		sortBy = "name"
	} = {}) => {
		try {
			set({ loading: true, error: null });
			const query = new URLSearchParams({
				page,
				limit: 10,
				search,
				status,
				sortBy
			});
			const { data } = await axios.get(
				`/admin/get-customers?${query.toString()}`
			);
			set({
				customers: data.customers || [],
				totalPages: data.totalPages || 1,
				totalCustomers: data.totalCustomers || 0,
				currentPage: data.currentPage || 1,
				search,
				status,
				sortBy,
				loading: false
			});
		} catch (error) {
			set({
				error:
					error?.response?.data?.message ||
					"Failed to fetch customers",
				loading: false
			});
		}
	},
	deleteCustomer: async (customerId, target) => {
		try {
			set({ isDeleting: true });
			const targetEl = document.querySelector(target);
			const { data } = await axios.delete(
				`/admin/delete-customers?customerId=${customerId}`
			);
			set({isDeleting:false})
			targetEl.remove();
			await get().getCustomers()
		} catch (error) {
			console.log(
				"Error deleting customer - client side, ",
				error.message
			);
			set({
				isDeleting: false
			});
		}
	}
}));

export default useCustomer;
