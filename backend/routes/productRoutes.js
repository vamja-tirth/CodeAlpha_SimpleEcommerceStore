const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

// Fetch all products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Fetch single product by id
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findOne({ id: req.params.id });
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create a new product (admin route simplified for this setup)
router.post('/', async (req, res) => {
    try {
        const { id, name, price, image, description } = req.body;
        
        const productExists = await Product.findOne({ id });
        if (productExists) {
            return res.status(400).json({ message: 'Product with this ID already exists' });
        }

        const product = new Product({
            id,
            name,
            price,
            image,
            description
        });

        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
