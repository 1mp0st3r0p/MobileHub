import React, { useState, useEffect } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";

export default function Home({ searchResults }) {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products/all");
        setProducts(res.data);
        if (!searchResults) setFilteredProducts(res.data);
      } catch (err) { console.error(err); }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (searchResults) {
      setFilteredProducts(searchResults);
      setCategory("Search Result");
    } else {
      setFilteredProducts(products);
      setCategory("All");
    }
  }, [searchResults, products]);

  const filterCategory = (cat) => {
    setCategory(cat);
    setFilteredProducts(cat === "All" ? products : products.filter(p => p.category === cat));
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] pb-20">
      <div className="bg-[#064E3B] text-[#FDFBF7] py-24 px-10 text-center rounded-b-[4rem] shadow-2xl">
        <h1 className="text-[100px] font-black mb-4 tracking-tighter leading-none">PREMIUM TECH.</h1>
        <p className="text-xl opacity-70 font-medium italic">Elevate your mobile experience.</p>
      </div>

      <div className="flex justify-center gap-6 py-12 overflow-x-auto px-4">
        {["All", "Earphones", "Chargers", "TWS", "Covers"].map((cat) => (
          <button key={cat} onClick={() => filterCategory(cat)} className={`px-10 py-3 rounded-full font-bold transition-all border-2 text-sm uppercase tracking-widest ${category === cat ? "bg-[#064E3B] text-white border-[#064E3B]" : "border-gray-200 text-gray-400"}`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-10">
        {filteredProducts.length > 0 ? filteredProducts.map((product) => (
          <div key={product._id} className="group bg-white rounded-[2.5rem] p-6 shadow-sm border border-gray-100 relative">
            <div onClick={() => setSelectedProduct(product)} className="h-72 bg-gray-50 rounded-[2rem] mb-6 overflow-hidden cursor-pointer">
              <img src={`http://localhost:5000/${product.image}`} alt="" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-extrabold text-xl text-[#064E3B]">{product.name}</h3>
              <p className="text-2xl font-black text-[#064E3B]">${product.price}</p>
            </div>
            <p className="text-gray-400 text-xs font-bold uppercase mb-6">{product.category}</p>
            <button onClick={() => addToCart(product)} className="w-full bg-[#064E3B] text-white py-4 rounded-2xl font-bold">Add to Bag</button>
          </div>
        )) : <div className="col-span-full text-center py-20 text-gray-400 font-bold uppercase">No products found</div>}
      </div>

      {selectedProduct && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-[100] flex items-center justify-center p-6">
          <div className="bg-white max-w-5xl w-full rounded-[50px] overflow-hidden flex flex-col md:grid md:grid-cols-2">
            <div className="bg-gray-50 p-12 flex items-center justify-center">
              <img src={`http://localhost:5000/${selectedProduct.image}`} className="max-h-[450px] object-contain" alt="" />
            </div>
            <div className="p-16 relative flex flex-col justify-center">
              <button onClick={() => setSelectedProduct(null)} className="absolute top-10 right-10 text-4xl">&times;</button>
              <h2 className="text-5xl font-black text-[#064E3B] mb-6">{selectedProduct.name}</h2>
              <p className="text-gray-500 mb-10">{selectedProduct.description || "Luxury mobile accessory."}</p>
              <div className="flex items-center justify-between border-t pt-10">
                <span className="text-5xl font-black text-[#064E3B]">${selectedProduct.price}</span>
                <button onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }} className="bg-[#064E3B] text-white px-12 py-5 rounded-[2rem] font-black">Add to Bag</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}