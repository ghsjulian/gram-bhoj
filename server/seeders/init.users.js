const User = require("../models/user.model");
const createUsersSeeder = require("./seed.users");

const insertUsers = async () => {
    try {
        // create users data
        const users = await createUsersSeeder();
        // insert users
        await User.insertMany(users);
        console.log("\n✅ 10 Users Inserted Successfully");
        process.exit(0);
    } catch (error) {
        console.error("❌ Seeder Error:", error.message);
        process.exit(1);
    }
};

module.exports = insertUsers;