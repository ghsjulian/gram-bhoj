const User = require("../models/user.model");

const getCustomers = async (req, res) => {
	try {
		let {
			page = 1,
			limit = 10,
			search = "",
			status = "",
			sortBy = "name"
		} = req.query;

		page = Number(page);
		limit = Number(limit);

		// ---- FILTER QUERY ----
		const query = {};

		// SEARCH
		if (search) {
			query.$or = [
				{
					name: {
						$regex: search,
						$options: "i"
					}
				},
				{
					phone: {
						$regex: search,
						$options: "i"
					}
				},
				{
					email: {
						$regex: search,
						$options: "i"
					}
				}
			];
		}
		// STATUS
		if (status) {
			query.status = status;
		}
		// ---- SORTING ----
		let sortOption = {};
		if (sortBy === "orders") {
			sortOption = { orders: -1 };
		} else if (sortBy === "date") {
			sortOption = { createdAt: -1 };
		} else {
			sortOption = { name: 1 };
		}
		// ---- TOTAL ----
		const totalCustomers = await User.countDocuments(query);
		// ---- GET USERS ----
		const customers = await User.find(query)
			.sort(sortOption)
			.skip((page - 1) * limit)
			.limit(limit)
			.select("-password");
		console.log(customers)
		return res.status(200).json({
			success: true,
			customers,
			currentPage: page,
			totalPages: Math.ceil(totalCustomers / limit),
			totalCustomers
		});
	} catch (error) {
		console.log("Error in get-customers.controller.js \n", error);
		return res.status(500).json({
			success: false,
			message: "Failed to fetch customers"
		});
	}
};

module.exports = getCustomers;
