require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');

const products = [
    {
        id: 1,
        name: "Laptop",
        price: 70000,
        image: "img/laptop.png",
        description: "Intel Core i5, 8GB RAM, 512GB SSD"
    },
    {
        id: 2,
        name: "Smart Phone",
        price: 25000,
        image: "img/smartphone.png",
        description: "6GB RAM, 128GB Storage"
    },
    {
        id: 3,
        name: "Headphones",
        price: 2000,
        image: "img/headphones.png",
        description: "Wireless Bluetooth Headphones"
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 5000,
        image: "img/smartwatch.png",
        description: "Heart rate monitor, waterproof, 7-day battery"
    },
    {
        id: 5,
        name: "Wireless Mouse",
        price: 1500,
        image: "img/wireless_mouse.png",
        description: "Ergonomic design, adjustable DPI, 6 buttons"
    },
    {
        id: 6,
        name: "4K Monitor",
        price: 35000,
        image: "img/monitor.png",
        description: "27-inch IPS display, ultra-thin bezels, HDR support"
    }
];

const importData = async () => {
    try {
        await connectDB();
        await Product.deleteMany(); // Clear existing products
        await Product.insertMany(products);
        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

importData();
