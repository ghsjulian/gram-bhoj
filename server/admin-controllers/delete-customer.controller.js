const User = require("../models/user.model");


const deleteCustomer = async(req,res)=>{
    try {
        let {customerId} = req.query;
        const user = await User.findByIdAndDelete(customerId)
        if(!user){
            return res.status(404).json({
                success : false,
                message : "Customer not found"
            })
        }
        console.log(user)
        return res.status(200).json({
            success: true,
            message : "Customer deleted successfully"
        })
    } catch (error) {
        console.log("Error in delete-customer.controller.js - ",error.message)
    }
}


module.exports = deleteCustomer