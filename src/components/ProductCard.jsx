import { useState } from 'react';
import { Plus, Check, Eye } from 'lucide-react';

export default function ProductCard({ product, onAddToCart, onClick }) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    setIsAnimating(true);
    
    setTimeout(() => {
      onAddToCart(product);
      setIsAnimating(false);
    }, 200);
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
      <div 
        className="relative overflow-hidden cursor-pointer"
        onClick={onClick}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-primary text-white px-2 py-1 rounded-full text-sm font-medium">
          ¥{product.price}
        </div>
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="bg-white/90 p-3 rounded-full">
            <Eye className="w-5 h-5 text-gray-800" />
          </div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-800 mb-1 truncate">{product.name}</h3>
        <p className="text-gray-500 text-sm mb-3 line-clamp-2">{product.description}</p>
        <button
          onClick={handleAddToCart}
          disabled={isAnimating}
          className={`w-full py-2 rounded-lg flex items-center justify-center gap-2 font-medium transition-all duration-300 ${
            isAnimating
              ? 'bg-green-500 text-white scale-95'
              : 'bg-gradient-to-r from-primary to-red-400 text-white hover:from-red-500 hover:to-red-400 transform hover:scale-105'
          }`}
        >
          {isAnimating ? (
            <>
              <Check className="w-4 h-4" />
              已添加
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              加入购物车
            </>
          )}
        </button>
      </div>
    </div>
  );
}
