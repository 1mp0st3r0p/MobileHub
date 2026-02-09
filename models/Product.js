import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { 
    type: String, 
    required: true, 
    enum: ['Earphones', 'Chargers', 'TWS', 'Covers'] // Categories you wanted
  },
  image: { type: String, required: true }, // This will store the file path
  createdAt: { type: Date, default: Date.now }
});

export const Product = mongoose.model("Product", productSchema);