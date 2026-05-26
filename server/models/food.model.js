const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
	{
		foodName: {
			type: String,
			required: true
		},
		images : {
		    type : Array,
		    default : []
		},
		price: {
			type: String,
			required: true
		},
		category: {
			type: String,
			required: true
		},
		prepTime: {
			type: String,
			required: true
		},
		description : {
			type: String,
			required: true
		},
		ingredients: {
			type: String,
			required: true
		},
		uploader: {
			type: String,
			default: "ADMIN"
		}
	},
	{
		timestamps: true
	}
);

const Food = mongoose.model("Food", foodSchema);
module.exports = Food;
