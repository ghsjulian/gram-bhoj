const foodModel = require("../models/food.model");
const { Uploader, Destroyer } = require("../config/cloudinary.config");

const useUpdateFood = async (req, res) => {
	try {
		const {
			id,
			foodName,
			price,
			category,
			prepTime,
			description,
			ingredients,
			images
		} = req.body;
		if (
			!id ||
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
		const existingFood = await foodModel.findById(id);
		if (!existingFood) {
			return res.status(404).json({
				success: false,
				message: "Food items not found"
			});
		}
		const finalImages = [];
		const keptPublicIds = [];
		const oldPublicIds = existingFood?.images?.map((img) => img.public_id);

		for (const image of images) {
			if (typeof image === "string" && image.startsWith("https://")) {
				finalImages.push({
					url: image,
					public_id: image
				});
				keptPublicIds.push(image.public_id);
			} else if (
				typeof image === "string" &&
				image.startsWith("data:image")
			) {
				const uploaded = await Uploader(image);
				finalImages.push({
					url: uploaded.secure_url,
					public_id: uploaded.public_id
				});
				keptPublicIds.push(uploaded.public_id);
			} else {
				return res.status(400).json({
					success: false,
					message: "Invalid image format"
				});
			}
		}

		const imagesToDelete = oldPublicIds.filter(
			(public_id) => !keptPublicIds.includes(public_id)
		);
		for (const public_id of imagesToDelete) {
			await Destroyer(public_id);
		}

		existingFood.foodName = foodName.trim();
		existingFood.price = Number(price);
		existingFood.category = category.trim();
		existingFood.prepTime = prepTime.trim();
		existingFood.description = description.trim();
		existingFood.ingredients = ingredients;
		existingFood.images = finalImages;
		await existingFood.save();
		return res.status(200).json({
			success: true,
			message: "Food updated successfully",
			data: existingFood
		});
	} catch (error) {
		console.log(error);
		return res.status(500).json({
			success: false,
			message: error.message || "Unexpected server error"
		});
	}
};

module.exports = useUpdateFood;
