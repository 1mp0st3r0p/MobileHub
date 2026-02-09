import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import axios from "axios";

export default function Navbar({ onSearch, onClear }) {
  const { cart } = useCart();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/login");
    window.location.reload();
  };

  const handleInputChange = async (e) => {
    const key = e.target.value;
    setSearchTerm(key);
    if (key.trim().length > 0) {
      try {
        const res = await axios.get(`http://localhost:5000/api/products/search/${key}`);
        setSuggestions(res.data);
        setShowSuggestions(true);
      } catch (err) { console.error(err); }
    } else {
      setShowSuggestions(false);
      if (onClear) onClear();
    }
  };

  const handleFinalSearch = async () => {
    if (searchTerm.trim().length === 0) return;
    setShowSuggestions(false);
    try {
      const res = await axios.get(`http://localhost:5000/api/products/search/${searchTerm}`);
      if (onSearch) onSearch(res.data);
      navigate("/"); // Send user to shop to see results
    } catch (err) { console.error(err); }
  };

  const handleSuggestionClick = (product) => {
    setSearchTerm(product.name);
    setShowSuggestions(false);
    if (onSearch) onSearch([product]);
    navigate("/");
  };

  useEffect(() => {
    const handleClick = (e) => { if (searchRef.current && !searchRef.current.contains(e.target)) setShowSuggestions(false); };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <nav className="bg-white border-b border-gray-100 py-6 px-12 sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto flex justify-between items-center gap-8">
        <Link to="/" className="text-2xl font-black text-[#064E3B] tracking-tighter">MOBILE<span className="opacity-30">HUB</span></Link>

        <div className="flex-1 max-w-md relative" ref={searchRef}>
          <div className="relative">
            <input 
              type="text" value={searchTerm} onChange={handleInputChange}
              onKeyDown={(e) => e.key === "Enter" && handleFinalSearch()}
              placeholder="Search products..."
              className="w-full bg-gray-50 border border-transparent focus:border-[#064E3B] focus:bg-white px-6 py-2.5 rounded-full outline-none text-sm font-medium"
            />
            <button onClick={handleFinalSearch} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#064E3B]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
          </div>

          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 w-full bg-white shadow-2xl rounded-2xl mt-2 overflow-hidden border border-gray-100 z-50">
              {suggestions.map((p) => (
                <div key={p._id} onClick={() => handleSuggestionClick(p)} className="px-6 py-3 hover:bg-gray-50 cursor-pointer flex items-center gap-4 border-b border-gray-50 last:border-none">
                  <img src={`http://localhost:5000/${p.image}`} alt="" className="w-10 h-10 object-contain p-1 bg-white rounded-md border border-gray-100" />
                  <div>
                    <p className="text-sm font-bold text-[#064E3B]">{p.name}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">{p.category}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-10 font-bold text-sm uppercase tracking-widest text-gray-500">
          <Link to="/" className="hover:text-[#064E3B]">Shop</Link>
          {user?.role === "admin" && <Link to="/admin" className="text-orange-500">Dashboard</Link>}
          <Link to="/cart" className="relative flex items-center gap-2">Bag {cart.length > 0 && <span className="bg-[#064E3B] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">{cart.length}</span>}</Link>
          {user ? (
            <div className="flex items-center gap-4 border-l pl-8 border-gray-100">
               <span className="text-[10px] text-gray-400 font-black">Hi, {user.name.split(' ')[0]}</span>
               <button onClick={logout} className="text-red-400 lowercase italic">Logout</button>
            </div>
          ) : <Link to="/login" className="bg-[#064E3B] text-white px-8 py-3 rounded-full">Login</Link>}
        </div>
      </div>
    </nav>
  );
}