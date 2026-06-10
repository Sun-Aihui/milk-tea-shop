import { ShoppingCart, Coffee } from 'lucide-react';

export default function Header({ cartCount, onCartClick, bounce }) {
  return (
    <header className="bg-gradient-to-r from-primary to-red-400 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-full">
              <Coffee className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">茶语时光</h1>
              <p className="text-sm text-white/80">用心调制每一杯</p>
            </div>
          </div>
          <button 
            onClick={onCartClick}
            className={`relative bg-white/20 hover:bg-white/30 p-3 rounded-full transition-all duration-300 transform hover:scale-105 ${bounce ? 'animate-bounce-once' : ''}`}
          >
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className={`absolute -top-1 -right-1 bg-yellow-400 text-red-600 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center transition-transform ${bounce ? 'animate-scale-up' : ''}`}>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
