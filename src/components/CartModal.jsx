import { X, Minus, Plus, ShoppingBag } from 'lucide-react';

export default function CartModal({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onCheckout }) {
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end md:items-center justify-center z-50">
      <div className="bg-white w-full md:w-[480px] md:rounded-2xl rounded-t-3xl max-h-[80vh] flex flex-col animate-slide-up">
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold">购物车</h2>
            <span className="text-sm text-gray-500">({totalQuantity}件)</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <ShoppingBag className="w-16 h-16 mb-4" />
              <p>购物车是空的</p>
              <p className="text-sm">快去挑选美味吧~</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.cartId} className="flex gap-3 bg-gray-50 rounded-xl p-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-800 truncate">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.selectedOptions}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-primary font-bold">¥{item.price}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onUpdateQuantity(item.cartId, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center bg-white border rounded-full hover:bg-gray-100 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-6 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.cartId, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center bg-primary text-white rounded-full hover:bg-red-500 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.cartId)}
                    className="text-gray-400 hover:text-red-500 transition-colors self-start"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {cartItems.length > 0 && (
          <div className="p-4 border-t bg-white">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600">合计</span>
              <span className="text-2xl font-bold text-primary">¥{totalPrice}</span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full bg-gradient-to-r from-primary to-red-400 text-white py-3 rounded-xl font-medium hover:from-red-500 hover:to-red-400 transition-all duration-300 transform hover:scale-[1.02]"
            >
              去结算
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
