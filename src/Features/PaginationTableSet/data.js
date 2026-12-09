const dataFeed = [
 {
    id: 1,
    user: {
      name: "Aarav Sharma",
      email: "aarav.sharma@example.com",
      role: "Admin"
    },
    status: "Active",
    createdAt: "2025-01-12",
    profile: {
      age: 28,
      gender: "Male",
      address: {
        city: "Bangalore",
        state: "Karnataka",
        zip: "560001"
      }
    },
    orders: [
      { orderId: "ORD-1001", amount: 2500, items: 3 },
      { orderId: "ORD-1002", amount: 1200, items: 1 }
    ]
  },
  {
    id: 2,
    user: {
      name: "Priya Nair",
      email: "priya.nair@example.com",
      role: "User"
    },
    status: "Inactive",
    createdAt: "2025-02-05",
    profile: {
      age: 32,
      gender: "Female",
      address: {
        city: "Kochi",
        state: "Kerala",
        zip: "682001"
      }
    },
    orders: [
      { orderId: "ORD-1003", amount: 800, items: 2 }
    ]
  },
  {
    id: 3,
    user: {
      name: "Rohan Verma",
      email: "rohan.verma@example.com",
      role: "Editor"
    },
    status: "Active",
    createdAt: "2025-03-10",
    profile: {
      age: 26,
      gender: "Male",
      address: {
        city: "Delhi",
        state: "Delhi",
        zip: "110001"
      }
    },
    orders: [
      { orderId: "ORD-1004", amount: 3200, items: 5 },
      { orderId: "ORD-1005", amount: 1500, items: 2 }
    ]
  },
  {
    id: 4,
    user: {
      name: "Sneha Iyer",
      email: "sneha.iyer@example.com",
      role: "User"
    },
    status: "Pending",
    createdAt: "2025-03-18",
    profile: {
      age: 29,
      gender: "Female",
      address: {
        city: "Chennai",
        state: "Tamil Nadu",
        zip: "600001"
      }
    },
    orders: []
  },
  {
    id: 5,
    user: {
      name: "Karan Mehta",
      email: "karan.mehta@example.com",
      role: "Admin"
    },
    status: "Active",
    createdAt: "2025-04-01",
    profile: {
      age: 35,
      gender: "Male",
      address: {
        city: "Mumbai",
        state: "Maharashtra",
        zip: "400001"
      }
    },
    orders: [
      { orderId: "ORD-1006", amount: 5000, items: 6 }
    ]
  }

]

const moreData = Array.from({ length: 25 }, (_, i) => ({
  id: i + 6,
  user: {
    name: `User ${i + 6}`,
    email: `user${i + 6}@example.com`,
    role: ["Admin", "User", "Editor"][i % 3]
  },
  status: ["Active", "Inactive", "Pending"][i % 3],
  createdAt: `2025-05-${String((i % 28) + 1).padStart(2, "0")}`,
  profile: {
    age: 22 + (i % 18),
    gender: i % 2 === 0 ? "Male" : "Female",
    address: {
      city: ["Pune", "Ahmedabad", "Jaipur", "Lucknow", "Indore"][i % 5],
      state: ["Maharashtra", "Gujarat", "Rajasthan", "Uttar Pradesh", "Madhya Pradesh"][i % 5],
      zip: `400${i + 10}`
    }
  },
  orders: Array.from({ length: (i % 4) + 1 }, (_, j) => ({
    orderId: `ORD-${3000 + i * 10 + j}`,
    amount: Math.floor(Math.random() * 7000) + 300,
    items: Math.floor(Math.random() * 6) + 1,
    status: ["Delivered", "Shipped", "Processing", "Cancelled"][j % 4]
  })),
  activity: {
    lastLogin: `2025-05-${String((i % 28) + 1).padStart(2, "0")}T10:${String(i % 60).padStart(2, "0")}:00Z`,
    isVerified: i % 2 === 0,
    loginCount: Math.floor(Math.random() * 50)
  }
}));


 const finalDataFeed = [...dataFeed,...moreData]

 export default finalDataFeed;