const foodModel = require("../models/food.model");
const { Destroyer } = require("../config/cloudinary.config");

const deleteFood = async (req, res) => {
	try {
		let { foodId } = req.query;
		const existFood = await foodModel.findById(foodId);
		if (!existFood) {
			return res.status(404).json({
				success: false,
				message: "Food items not found"
			});
		}
		if(existFood?.images?.length > 0 ){
		    existFood?.images?.forEach(async(food)=>{
		        await Destroyer(food?.public_id)
		    })
		}
		const food = await foodModel.findByIdAndDelete(foodId);
		return res.status(200).json({
			success: true,
			message: "Food items deleted successfully"
		});
	} catch (error) {
		console.log("Error in delete-customer.controller.js - ", error.message);
		return res.status(500).json({
			success: false,
			message: "InternalError"
		});
	}
};

module.exports = deleteFood;
