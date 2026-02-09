import React from 'react';

export default function ProductCard({ product, onClick }) {
  return (
    <div 
      onClick={() => onClick(product)}
      className="group relative bg-white rounded-[2rem] p-3 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-100 flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative h-72 w-full bg-[#f9f9f9] rounded-[1.5rem] overflow-hidden flex items-center justify-center p-6">
        <img 
          src={`http://localhost:5000/${product.image}`} 
          alt={product.name}
          className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />
        {/* Floating Price Tag */}
        <div className="absolute bottom-4 right-4 backdrop-blur-md bg-white/70 px-4 py-2 rounded-2xl shadow-sm border border-white/50">
          <span className="text-luxuryGreen font-black text-lg">${product.price}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-1">
          {product.category}
        </span>
        <h3 className="font-extrabold text-xl text-luxuryGreen leading-tight mb-2 group-hover:text-green-800 transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-grow">
          {product.description}
        </p>
        
        <button className="w-full py-3 bg-luxuryGreen text-luxuryCream rounded-xl font-bold text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          View Details
        </button>
      </div>
    </div>
  );
}