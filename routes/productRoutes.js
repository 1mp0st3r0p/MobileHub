import express from "express";
import multer from "multer";
import path from "path";
import { Product } from "../models/Product.js";

const router = express.Router();

// 1. Multer Setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => { cb(null, "uploads/"); },
  filename: (req, file, cb) => { cb(null, Date.now() + "-" + file.originalname); },
});
const upload = multer({ storage: storage });

// 2. POST Route: Add product
router.post("/add", upload.single("image"), async (req, res) => {
  try {
    const { name, description, price, category } = req.body;
    const newProduct = new Product({
      name, description, price, category,
      image: req.file ? req.file.path : "", 
    });
    await newProduct.save();
    res.status(201).json({ message: "Product added successfully!", product: newProduct });
  } catch (error) {
    res.status(500).json({ message: "Error adding product", error: error.message });
  }
});

// 3. GET Route: All products
router.get("/all", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 4. SEARCH Route
router.get("/search/:key", async (req, res) => {
  try {
    const data = await Product.find({
      "$or": [
        { name: { $regex: req.params.key, $options: 'i' } },
        { category: { $regex: req.params.key, $options: 'i' } }
      ]
    });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Search failed", error: err.message });
  }
});

export default router;