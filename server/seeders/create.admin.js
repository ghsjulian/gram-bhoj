const bcrypt = require("bcryptjs");
const User = require("../models/user.model");

const createAdmin = async()=>{
    try {
        const hashedPassword = await bcrypt.hash("ghsjulian&#80", 10);
        const admin = {
            name: "Ghs Julian",
            email: "ghsjulian@gmail.com",
            phone: "01302661227",
            password: hashedPassword,
            role: "ADMIN",
        }
        await User.insertOne(admin)
        console.log("\n[+] Admin Created Successfully\n")
    } catch (error) {
        console.log("\nError while creating admin - ,", error.message)
    }
}

module.exports = createAdmin