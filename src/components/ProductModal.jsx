import { useState } from 'react';
import { X, Plus, Minus } from 'lucide-react';

export default function ProductModal({ isOpen, onClose, product, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState({});

  if (!isOpen || !product) return null;

  const handleOptionChange = (optionKey, value) => {
    setSelectedOptions(prev => ({ ...prev, [optionKey]: value }));
  };

  const handleAddToCart = () => {
    const defaultOptions = {};
    Object.keys(product.options || {}).forEach(key => {
      defaultOptions[key] = product.options[key][0];
    });
    
    const finalOptions = { ...defaultOptions, ...selectedOptions };
    const optionsText = Object.entries(finalOptions)
      .map(([key, value]) => `${key === 'sugar' ? '甜度' : key === 'ice' ? '温度' : key === 'flavor' ? '口味' : key}: ${value}`)
      .join(', ');

    onAddToCart(product, quantity, optionsText);
    setQuantity(1);
    setSelectedOptions({});
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 hover:bg-gray-100 rounded-full shadow-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover rounded-t-2xl"
        />
        
        <div className="p-4">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-800">{product.name}</h2>
              <p className="text-gray-500 text-sm mt-1">{product.description}</p>
            </div>
            <span className="text-2xl font-bold text-primary">¥{product.price}</span>
          </div>
          
          {product.options && Object.keys(product.options).map((optionKey) => (
            <div key={optionKey} className="mb-4">
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                {optionKey === 'sugar' ? '甜度' : optionKey === 'ice' ? '温度' : optionKey === 'flavor' ? '口味' : optionKey}
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.options[optionKey].map((option) => (
                  <button
                    key={option}
                    onClick={() => handleOptionChange(optionKey, option)}
                    className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                      selectedOptions[optionKey] === option
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}
          
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm font-medium text-gray-700">数量</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-bold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-full hover:bg-red-500 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <button
            onClick={handleAddToCart}
            className="w-full bg-gradient-to-r from-primary to-red-400 text-white py-3 rounded-xl font-medium hover:from-red-500 hover:to-red-400 transition-all duration-300 transform hover:scale-[1.02]"
          >
            加入购物车 ¥{product.price * quantity}
          </button>
        </div>
      </div>
    </div>
  );
}
