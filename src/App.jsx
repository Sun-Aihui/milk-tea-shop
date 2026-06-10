import { useState, useMemo } from 'react';
import Header from './components/Header';
import Category from './components/Category';
import ProductList from './components/ProductList';
import CartModal from './components/CartModal';
import ProductModal from './components/ProductModal';
import Toast from './components/Toast';
import { categories, products } from './data/mockData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [toast, setToast] = useState({ message: '', type: 'success', isVisible: false });
  const [cartBounce, setCartBounce] = useState(false);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const cartCount = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  const handleAddToCart = (product, quantity = 1, selectedOptions = '') => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(
        item => item.id === product.id && item.selectedOptions === selectedOptions
      );
      
      if (existingIndex >= 0) {
        const newItems = [...prev];
        newItems[existingIndex].quantity += quantity;
        return newItems;
      }
      
      return [
        ...prev,
        {
          ...product,
          cartId: `${product.id}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          quantity,
          selectedOptions: selectedOptions || '默认配置',
        }
      ];
    });
    
    setToast({
      message: `已添加 ${product.name} 到购物车`,
      type: 'success',
      isVisible: true,
    });
    setCartBounce(true);
    setTimeout(() => setCartBounce(false), 500);
    setTimeout(() => setToast(prev => ({ ...prev, isVisible: false })), 2000);
  };

  const handleUpdateQuantity = (cartId, quantity) => {
    if (quantity <= 0) {
      handleRemoveItem(cartId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.cartId === cartId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (cartId) => {
    setCartItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  const handleCheckout = () => {
    alert('订单已提交！感谢您的购买~');
    setCartItems([]);
    setIsCartOpen(false);
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const handleQuickAddToCart = (product) => {
    const defaultOptions = {};
    Object.keys(product.options || {}).forEach(key => {
      defaultOptions[key] = product.options[key][0];
    });
    const optionsText = Object.entries(defaultOptions)
      .map(([key, value]) => `${key === 'sugar' ? '甜度' : key === 'ice' ? '温度' : key === 'flavor' ? '口味' : key}: ${value}`)
      .join(', ');
    handleAddToCart(product, 1, optionsText);
  };

  return (
    <div className="min-h-screen bg-milk">
      <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} bounce={cartBounce} />
      <Category
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-800">
            {categories.find(c => c.id === activeCategory)?.name || '全部'}
            <span className="text-gray-500 font-normal ml-2">({filteredProducts.length}款)</span>
          </h2>
        </div>
        
        <ProductList
          products={filteredProducts}
          onAddToCart={handleQuickAddToCart}
          onProductClick={handleProductClick}
        />
      </main>
      
      <footer className="bg-white border-t mt-8 py-4">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>茶语时光 · 用心调制每一杯</p>
        </div>
      </footer>

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      <ProductModal
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        product={selectedProduct}
        onAddToCart={handleAddToCart}
      />

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={() => setToast(prev => ({ ...prev, isVisible: false }))}
      />
    </div>
  );
}
