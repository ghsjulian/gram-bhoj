const foodModel = require("../models/food.model");
const { Uploader } = require("../config/cloudinary.config");

const addFood = async (req, res) => {
	try {
		const {
			foodName,
			price,
			category,
			prepTime,
			description,
			ingredients,
			images
		} = req.body;
		if (
			!foodName ||
			!price ||
			!category ||
			!prepTime ||
			!description ||
			!ingredients ||
			!images
		) {
			return res.status(400).json({
				success: false,
				message: "All fields are required"
			});
		}
		if (typeof foodName !== "string" || foodName.trim().length < 2) {
			return res.status(400).json({
				success: false,
				message: "Invalid food name"
			});
		}
		if (isNaN(price) || Number(price) <= 0) {
			return res.status(400).json({
				success: false,
				message: "Price must be a valid positive number"
			});
		}
		if (!Array.isArray(images) || images.length === 0) {
			return res.status(400).json({
				success: false,
				message: "Images must be a non-empty array"
			});
		}
		const uploadedImages = [];
		for (const base64Image of images) {
			if (
				typeof base64Image !== "string" ||
				!base64Image.startsWith("data:image")
			) {
				return res.status(400).json({
					success: false,
					message: "Invalid base64 image format"
				});
			}
			const uploaded = await Uploader(base64Image)
			uploadedImages.push({
				url: uploaded.secure_url,
				public_id: uploaded.public_id
			});
		}
		const newFood = new foodModel({
			foodName: foodName.trim(),
			price: Number(price),
			category: category.trim(),
			prepTime: prepTime.trim(),
			description: description.trim(),
			ingredients,
			images: uploadedImages
		});
		await newFood.save()

		return res.status(201).json({
			success: true,
			message: "Food added successfully",
			data: newFood
		});
	} catch (error) {
		console.log(error);

		return res.status(500).json({
			success: false,
			message: error.message || "Unexpected server error"
		});
	}
};

module.exports = addFood;
