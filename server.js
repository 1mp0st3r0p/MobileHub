import dns from 'node:dns';
dns.setDefaultResultOrder('ipv4first');

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import { fileURLToPath } from 'url';
import fs from 'fs';

// Route Imports
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// 1. MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2. STATIC FOLDER FOR IMAGES
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}
app.use("/uploads", express.static(uploadDir));

// 3. DATABASE CONNECTION
const dbURI = "mongodb://ribashraut033_db_user:ribashraut033@ac-9liq2ts-shard-00-00.ojj76pj.mongodb.net:27017,ac-9liq2ts-shard-00-01.ojj76pj.mongodb.net:27017,ac-9liq2ts-shard-00-02.ojj76pj.mongodb.net:27017/mobilehub?ssl=true&replicaSet=atlas-dhz5l6-shard-0&authSource=admin&retryWrites=true&w=majority";

mongoose.connect(dbURI, {
  family: 4,
  serverSelectionTimeoutMS: 5000,
})
.then(() => console.log("✅ MONGODB CONNECTED: MobileHub Database is Live"))
.catch(err => {
  console.log("❌ CONNECTION FAILED:", err.message);
});

// 4. API ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

// 5. GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong on the server!", error: err.message });
});

// 6. SERVER START
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 SERVER RUNNING ON PORT: ${PORT}`);
});