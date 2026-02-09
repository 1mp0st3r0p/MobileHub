import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart } = useCart();
  const navigate = useNavigate();

  // This will show up in your F12 Console so we can debug
  console.log("Current Cart Items:", cart);

  const total = cart.reduce((acc, item) => acc + Number(item.price || 0), 0);

  return (
    <div className="min-h-screen bg-[#FDFBF7] py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <h1 className="text-6xl font-black text-[#064E3B] tracking-tighter">Bag.</h1>
          <p className="text-[#064E3B] font-bold opacity-50 uppercase tracking-widest text-sm">
            {cart.length} Items Selected
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-[3rem] p-20 text-center shadow-xl border border-gray-100">
            <div className="mb-8 text-6xl">🛍️</div>
            <h2 className="text-2xl font-bold text-[#064E3B] mb-4">Your bag is empty</h2>
            <p className="text-gray-400 mb-8">Looks like you haven't added any luxury tech yet.</p>
            <button 
              onClick={() => navigate("/")}
              className="bg-[#064E3B] text-white px-10 py-4 rounded-2xl font-black hover:scale-105 transition-all shadow-lg"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="grid gap-6">
            {/* List of Items */}
            <div className="bg-white rounded-[3rem] p-8 shadow-sm border border-gray-100">
              {cart.map((item, index) => (
                <div key={`${item._id}-${index}`} className="flex items-center justify-between py-6 border-b last:border-0 border-gray-50">
                  <div className="flex items-center gap-6">
                    <div className="w-24 h-24 bg-[#F9F9F9] rounded-[2rem] flex items-center justify-center p-4">
                      <img 
                        src={`http://localhost:5000/${item.image}`} 
                        alt={item.name} 
                        className="max-h-full object-contain" 
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-[#064E3B]">{item.name}</h3>
                      <p className="text-gray-400 text-xs font-black uppercase tracking-widest">{item.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-[#064E3B] mb-2">${item.price}</p>
                    <button 
                      onClick={() => removeFromCart(index)}
                      className="text-red-400 text-xs font-black uppercase hover:text-red-600 transition-colors tracking-tighter"
                    >
                      [ Remove ]
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Total Section */}
            <div className="bg-[#064E3B] rounded-[3rem] p-12 text-white shadow-2xl flex flex-col md:flex-row justify-between items-center mt-6">
              <div className="text-center md:text-left">
                <p className="opacity-50 text-xs font-black uppercase tracking-[0.3em] mb-2">Total Investment</p>
                <h2 className="text-6xl font-black">${total.toFixed(2)}</h2>
              </div>
              <button 
                onClick={() => navigate("/checkout")}
                className="mt-8 md:mt-0 bg-white text-[#064E3B] px-16 py-6 rounded-[2rem] font-black text-2xl hover:scale-105 transition-all active:scale-95 shadow-2xl"
              >
                Checkout Now
              </button>
            </div>
            
            <button 
              onClick={() => navigate("/")}
              className="mt-4 text-center text-[#064E3B] font-bold opacity-40 hover:opacity-100 transition-opacity uppercase text-xs tracking-widest"
            >
              ← Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}