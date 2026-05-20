	const customers = [
		{
			id: 1,
			name: "Rahim Khan",
			phone: "+880 1711-234567",
			location: "Sylhet",
			orders: 24,
			joinDate: "2025-01-15",
			status: "active"
		},
		{
			id: 2,
			name: "Priya Das",
			phone: "+880 1812-987654",
			location: "Dhaka",
			orders: 18,
			joinDate: "2025-02-03",
			status: "active"
		},
		{
			id: 3,
			name: "Arjun Roy",
			phone: "+880 1913-456789",
			location: "Chittagong",
			orders: 9,
			joinDate: "2024-12-20",
			status: "inactive"
		},
		{
			id: 4,
			name: "Nadia Ahmed",
			phone: "+880 1614-112233",
			location: "Sylhet",
			orders: 32,
			joinDate: "2025-03-10",
			status: "active"
		},
		{
			id: 5,
			name: "Sabbir Hossain",
			phone: "+880 1515-998877",
			location: "Dhaka",
			orders: 15,
			joinDate: "2025-01-28",
			status: "active"
		},
		{
			id: 6,
			name: "Farzana Akter",
			phone: "+880 1712-111111",
			location: "Rajshahi",
			orders: 11,
			joinDate: "2025-04-02",
			status: "inactive"
		},
		{
			id: 7,
			name: "Tanvir Islam",
			phone: "+880 1812-222222",
			location: "Khulna",
			orders: 28,
			joinDate: "2025-02-18",
			status: "active"
		},
		{
			id: 8,
			name: "Mim Chowdhury",
			phone: "+880 1912-333333",
			location: "Sylhet",
			orders: 7,
			joinDate: "2025-03-25",
			status: "inactive"
		},
		{
			id: 9,
			name: "Rifat Karim",
			phone: "+880 1612-444444",
			location: "Dhaka",
			orders: 45,
			joinDate: "2024-11-12",
			status: "active"
		},
		{
			id: 10,
			name: "Jannat Noor",
			phone: "+880 1512-555555",
			location: "Cumilla",
			orders: 13,
			joinDate: "2025-01-06",
			status: "active"
		},
		{
			id: 11,
			name: "Shakib Hasan",
			phone: "+880 1713-666666",
			location: "Barisal",
			orders: 17,
			joinDate: "2025-04-11",
			status: "active"
		},
		{
			id: 12,
			name: "Tasnia Rahman",
			phone: "+880 1813-777777",
			location: "Dhaka",
			orders: 22,
			joinDate: "2025-02-15",
			status: "inactive"
		},
		{
			id: 13,
			name: "Fahim Ahmed",
			phone: "+880 1913-888888",
			location: "Sylhet",
			orders: 19,
			joinDate: "2025-01-19",
			status: "active"
		},
		{
			id: 14,
			name: "Raisa Islam",
			phone: "+880 1613-999999",
			location: "Khulna",
			orders: 8,
			joinDate: "2024-10-30",
			status: "inactive"
		},
		{
			id: 15,
			name: "Mahin Chowdhury",
			phone: "+880 1513-101010",
			location: "Dhaka",
			orders: 37,
			joinDate: "2025-03-07",
			status: "active"
		},
		{
			id: 16,
			name: "Ayesha Siddika",
			phone: "+880 1714-202020",
			location: "Mymensingh",
			orders: 16,
			joinDate: "2025-02-22",
			status: "active"
		},
		{
			id: 17,
			name: "Nabil Hasan",
			phone: "+880 1814-303030",
			location: "Rangpur",
			orders: 5,
			joinDate: "2025-04-01",
			status: "inactive"
		},
		{
			id: 18,
			name: "Sadia Khan",
			phone: "+880 1914-404040",
			location: "Dhaka",
			orders: 29,
			joinDate: "2025-03-29",
			status: "active"
		},
		{
			id: 19,
			name: "Imran Hossain",
			phone: "+880 1614-505050",
			location: "Sylhet",
			orders: 12,
			joinDate: "2025-02-01",
			status: "inactive"
		},
		{
			id: 20,
			name: "Nusrat Jahan",
			phone: "+880 1514-606060",
			location: "Chittagong",
			orders: 40,
			joinDate: "2024-09-17",
			status: "active"
		},
		{
			id: 21,
			name: "Hasib Karim",
			phone: "+880 1715-707070",
			location: "Cumilla",
			orders: 14,
			joinDate: "2025-01-25",
			status: "active"
		},
		{
			id: 22,
			name: "Ritu Akter",
			phone: "+880 1815-808080",
			location: "Sylhet",
			orders: 6,
			joinDate: "2025-04-08",
			status: "inactive"
		},
		{
			id: 23,
			name: "Nayeem Islam",
			phone: "+880 1915-909090",
			location: "Dhaka",
			orders: 20,
			joinDate: "2025-03-13",
			status: "active"
		},
		{
			id: 24,
			name: "Puja Rani",
			phone: "+880 1615-111222",
			location: "Khulna",
			orders: 9,
			joinDate: "2025-02-10",
			status: "inactive"
		},
		{
			id: 25,
			name: "Rakibul Hasan",
			phone: "+880 1515-222333",
			location: "Rajshahi",
			orders: 31,
			joinDate: "2025-01-02",
			status: "active"
		},
		{
			id: 26,
			name: "Laboni Akter",
			phone: "+880 1716-333444",
			location: "Sylhet",
			orders: 23,
			joinDate: "2025-03-18",
			status: "active"
		},
		{
			id: 27,
			name: "Tarek Mahmud",
			phone: "+880 1816-444555",
			location: "Dhaka",
			orders: 4,
			joinDate: "2025-04-12",
			status: "inactive"
		},
		{
			id: 28,
			name: "Mahiya Islam",
			phone: "+880 1916-555666",
			location: "Barisal",
			orders: 26,
			joinDate: "2025-02-27",
			status: "active"
		},
		{
			id: 29,
			name: "Sakib Ahmed",
			phone: "+880 1616-666777",
			location: "Dhaka",
			orders: 35,
			joinDate: "2024-12-09",
			status: "active"
		},
		{
			id: 30,
			name: "Tonmoy Das",
			phone: "+880 1516-777888",
			location: "Sylhet",
			orders: 10,
			joinDate: "2025-03-04",
			status: "inactive"
		}
	];

export default customers