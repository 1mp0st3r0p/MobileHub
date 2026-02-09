import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Admin from "./pages/Admin";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Profile from "./pages/Profile";

export default function App() {
  const [searchResults, setSearchResults] = useState(null);

  return (
    <Router>
      <div className="min-h-screen bg-[#FDFBF7] flex flex-col font-sans text-[#064E3B]">
        <Navbar 
          onSearch={(results) => setSearchResults(results)} 
          onClear={() => setSearchResults(null)} 
        />
        
        <main className="flex-grow w-full">
          <Routes>
            <Route path="/" element={<Home searchResults={searchResults} />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
          </Routes>
        </main>

        <footer className="py-20 text-center opacity-40 text-[10px] font-black tracking-[0.8em] uppercase">
          &copy; MobileHub Premium 2026 — Excellence in Every Detail
        </footer>
      </div>
    </Router>
  );
}