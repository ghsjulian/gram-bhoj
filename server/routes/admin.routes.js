const router = require("express").Router()
const getCustomers = require("../admin-controllers/get-customers.controller")
const getFoods = require("../admin-controllers/get-foods.controller")
const deleteCustomer = require("../admin-controllers/delete-customer.controller")
const deleteFood = require("../admin-controllers/delete-food.controller")
const addFood = require("../admin-controllers/add-food.controller")
const updateFood = require("../admin-controllers/update-food.controller")
const isAdmin = require("../middlewares/is.admin")


router.get("/get-customers",isAdmin,getCustomers)
router.get("/get-foods",isAdmin,getFoods)
router.delete("/delete-customers",isAdmin,deleteCustomer)
router.delete("/delete-foods",isAdmin,deleteFood)
router.post("/add-food",isAdmin,addFood)
router.put("/update-food",isAdmin,updateFood)

module.exports = router