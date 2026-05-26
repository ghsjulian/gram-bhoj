const bcrypt = require("bcryptjs");

const createUsersSeeder = async () => {
    const hashedPassword = await bcrypt.hash("12345678", 10);
    return [
        {
            name: "John Doe",
            email: "john@example.com",
            phone: "01710000001",
            password: hashedPassword,
            role: "USER",
        },
        {
            name: "Sarah Smith",
            email: "sarah@example.com",
            phone: "01710000002",
            password: hashedPassword,
            role: "USER",
        },
        {
            name: "Michael Johnson",
            email: "michael@example.com",
            phone: "01710000003",
            password: hashedPassword,
            role: "USER",
        },
        {
            name: "Emily Brown",
            email: "emily@example.com",
            phone: "01710000004",
            password: hashedPassword,
            role: "USER",
        },
        {
            name: "David Wilson",
            email: "david@example.com",
            phone: "01710000005",
            password: hashedPassword,
            role: "USER",
        },
        {
            name: "Olivia Taylor",
            email: "olivia@example.com",
            phone: "01710000006",
            password: hashedPassword,
            role: "USER",
        },
        {
            name: "James Anderson",
            email: "james@example.com",
            phone: "01710000007",
            password: hashedPassword,
            role: "ADMIN",
        },
        {
            name: "Sophia Thomas",
            email: "sophia@example.com",
            phone: "01710000008",
            password: hashedPassword,
            role: "USER",
        },
        {
            name: "Daniel Martinez",
            email: "daniel@example.com",
            phone: "01710000009",
            password: hashedPassword,
            role: "USER",
        },
        {
            name: "Isabella Garcia",
            email: "isabella@example.com",
            phone: "01710000010",
            password: hashedPassword,
            role: "USER",
        },
    {
        name: "Priya Sharma",
        email: "priya@example.com",
        phone: "01710000012",
        password: hashedPassword,
        role: "USER",
    },
    {
        name: "Ananya Verma",
        email: "ananya@example.com",
        phone: "01710000013",
        password: hashedPassword,
        role: "USER",
    },
    {
        name: "Sneha Patel",
        email: "sneha@example.com",
        phone: "01710000014",
        password: hashedPassword,
        role: "USER",
    },
    {
        name: "Kavya Reddy",
        email: "kavya@example.com",
        phone: "01710000015",
        password: hashedPassword,
        role: "USER",
    },
    {
        name: "Pooja Singh",
        email: "pooja@example.com",
        phone: "01710000016",
        password: hashedPassword,
        role: "USER",
    },
    {
        name: "Riya Das",
        email: "riya@example.com",
        phone: "01710000017",
        password: hashedPassword,
        role: "USER",
    },
    {
        name: "Neha Gupta",
        email: "neha@example.com",
        phone: "01710000018",
        password: hashedPassword,
        role: "USER",
    },
    {
        name: "Aditi Mishra",
        email: "aditi@example.com",
        phone: "01710000019",
        password: hashedPassword,
        role: "USER",
    },
    {
        name: "Ishita Roy",
        email: "ishita@example.com",
        phone: "01710000020",
        password: hashedPassword,
        role: "USER",
    },
    {
        name: "Meera Joshi",
        email: "meera@example.com",
        phone: "01710000021",
        password: hashedPassword,
        role: "USER",
    }
    ];
};

module.exports = createUsersSeeder;