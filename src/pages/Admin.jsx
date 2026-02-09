import React, { useState } from "react";
import axios from "axios";

export default function Admin() {
  const [product, setProduct] = useState({ name: "", price: "", category: "Earphones", description: "" });
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", product.name);
    formData.append("price", product.price);
    formData.append("category", product.category);
    formData.append("description", product.description);
    formData.append("image", image);

    try {
      await axios.post("http://localhost:5000/api/products/add", formData);
      alert("✅ Success: Product added to World-Class Store!");
      window.location.reload(); // Refresh to clear form
    } catch (err) {
      alert("❌ Error: Could not add product.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-5xl font-black text-[#064E3B] tracking-tighter">Inventory Control</h1>
          <p className="text-gray-400 mt-2 font-medium">Manage your premium mobile collection from this PC dashboard.</p>
        </div>
        <div className="bg-[#064E3B] text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
          Admin Mode Active
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-[3rem] p-12 shadow-2xl grid grid-cols-2 gap-10 border border-gray-50">
        <div className="flex flex-col gap-3">
          <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-2">Product Title</label>
          <input 
            type="text" 
            placeholder="e.g. Ultra-Fast Charger 65W" 
            className="w-full p-5 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-[#064E3B] transition-all"
            onChange={(e) => setProduct({...product, name: e.target.value})} 
            required
          />
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-2">Price (USD)</label>
          <input 
            type="number" 
            placeholder="49.99" 
            className="w-full p-5 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-[#064E3B] transition-all"
            onChange={(e) => setProduct({...product, price: e.target.value})} 
            required
          />
        </div>

        <div className="flex flex-col gap-3 col-span-2">
          <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-2">Description</label>
          <textarea 
            placeholder="Explain why this product is world-class..." 
            className="w-full p-5 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-[#064E3B] transition-all h-32"
            onChange={(e) => setProduct({...product, description: e.target.value})} 
            required
          />
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-2">Category</label>
          <select 
            className="w-full p-5 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-[#064E3B] appearance-none"
            onChange={(e) => setProduct({...product, category: e.target.value})}
          >
            <option>Earphones</option>
            <option>Chargers</option>
            <option>TWS</option>
            <option>Covers</option>
          </select>
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-2">Upload High-Res Image</label>
          <input 
            type="file" 
            className="p-4 text-sm text-gray-500 file:mr-4 file:py-2 file:px-6 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-[#064E3B] file:text-white hover:file:bg-opacity-80"
            onChange={(e) => setImage(e.target.files[0])} 
            required
          />
        </div>

        <button type="submit" className="col-span-2 py-6 bg-[#064E3B] text-white rounded-2xl font-black text-xl hover:shadow-[0_20px_50px_rgba(6,78,59,0.3)] transition-all transform hover:-translate-y-1">
          Publish Product to Storefront
        </button>
      </form>
    </div>
  );
}