import React, { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const [step, setStep] = useState(1); // 1 = Form, 2 = Success
  const { clearCart } = useCart();

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setStep(2);
    clearCart();
  };

  if (step === 2) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center fade-up">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-5xl mb-6">✓</div>
        <h1 className="text-5xl font-black text-[#064E3B] tracking-tighter mb-4">Order Placed!</h1>
        <p className="text-gray-500 max-w-md mx-auto leading-relaxed">
          Your premium tech is being prepared for shipment. You will receive a tracking number shortly.
        </p>
        <button onClick={() => window.location.href = "/"} className="mt-10 btn-premium">Return to Shop</button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-16">
      <h1 className="text-4xl font-black text-[#064E3B] tracking-tighter mb-8">Shipping Details.</h1>
      <form onSubmit={handlePlaceOrder} className="bg-white p-10 rounded-[2.5rem] shadow-xl flex flex-col gap-6">
        <input type="text" placeholder="Full Name" className="p-5 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-[#064E3B]" required />
        <input type="text" placeholder="Phone Number" className="p-5 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-[#064E3B]" required />
        <textarea placeholder="Delivery Address / Location" className="p-5 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-[#064E3B] h-32" required />
        <div className="bg-gray-50 p-6 rounded-2xl border border-dashed border-gray-200">
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Payment Method</p>
          <p className="text-[#064E3B] font-bold">Cash on Delivery (Available)</p>
        </div>
        <button className="py-6 bg-[#064E3B] text-white rounded-2xl font-black text-xl">Place Your Order</button>
      </form>
    </div>
  );
}