const router = require("express").Router()
const getCustomers = require("../admin-controllers/get-customers.controller")
const deleteCustomer = require("../admin-controllers/delete-customer.controller")

router.get("/get-customers",getCustomers)
router.delete("/delete-customers",deleteCustomer)

module.exports = router