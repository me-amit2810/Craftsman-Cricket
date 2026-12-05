import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import KnockingServiceModal from './components/KnockingServiceModal';
import QuickViewModal from './components/QuickViewModal';
import SearchModal from './components/SearchModal';
import ManufacturerConnectModal from './components/ManufacturerConnectModal';

// Pages
import HomePage from './pages/HomePage';
import BatsPage from './pages/BatsPage';
import JerseysPage from './pages/JerseysPage';
import FittingQuizPage from './pages/FittingQuizPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

import { Check, MessageCircle } from 'lucide-react';

// Official WhatsApp SVG icon for floating widget
const WhatsAppIcon = ({ className = "w-7 h-7" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isKnockingModalOpen, setIsKnockingModalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isManufacturerModalOpen, setIsManufacturerModalOpen] = useState(false);
  const [manufacturerType, setManufacturerType] = useState('bat');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const handleOpenManufacturerModal = (type = 'bat') => {
    setManufacturerType(type);
    setIsManufacturerModalOpen(true);
  };

  // Load cart from localStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('craftsman_cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    } catch (e) {
      console.warn('Could not load cart:', e);
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('craftsman_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.warn('Could not save cart:', e);
    }
  }, [cartItems]);

  const handleNavigate = (pageId) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => item.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
    showToast(`Added ${product.title} to cart`);
  };

  const handleUpdateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
    showToast('Item removed from cart');
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Dynamic Page Renderer
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'bats':
        return (
          <BatsPage
            onAddToCart={handleAddToCart}
            onOpenKnockingModal={() => setIsKnockingModalOpen(true)}
            onOpenQuickView={(product) => setQuickViewProduct(product)}
            onOpenManufacturerModal={handleOpenManufacturerModal}
          />
        );
      case 'jerseys':
        return (
          <JerseysPage
            onAddToCart={handleAddToCart}
            onNavigate={handleNavigate}
            onOpenQuickView={(product) => setQuickViewProduct(product)}
            onOpenManufacturerModal={handleOpenManufacturerModal}
          />
        );
      case 'quiz':
        return <FittingQuizPage onNavigate={handleNavigate} onOpenManufacturerModal={handleOpenManufacturerModal} />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage onShowToast={showToast} />;
      case 'home':
      default:
        return (
          <HomePage
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onOpenKnockingModal={() => setIsKnockingModalOpen(true)}
            onOpenQuickView={(product) => setQuickViewProduct(product)}
            onShowToast={showToast}
            onOpenManufacturerModal={handleOpenManufacturerModal}
          />
        );
    }
  };

  return (
    <div className="min-h-screen relative font-outfit" style={{ backgroundColor: '#FDFBF7', color: '#2C1810' }}>
      
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 bg-white border border-[#C8963E] text-[#2C1810] px-5 py-3 rounded-xl shadow-lg flex items-center gap-3 animate-in slide-in-from-bottom-5" style={{ boxShadow: '0 8px 30px rgba(200,150,62,0.15)' }}>
          <div className="w-6 h-6 rounded-full gold-bg-gradient text-white flex items-center justify-center font-bold">
            <Check className="w-4 h-4" />
          </div>
          <span className="text-xs uppercase tracking-wider font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header Navbar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenManufacturerModal={handleOpenManufacturerModal}
      />

      {/* Main Page View */}
      <main className="min-h-[70vh]">
        {renderCurrentPage()}
      </main>

      {/* Footer */}
      <Footer onShowToast={showToast} onNavigate={handleNavigate} onOpenManufacturerModal={handleOpenManufacturerModal} />

      {/* Premium Floating WhatsApp Widget */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center group">
        <a
          href="https://wa.me/919155190406?text=Hi%20Craftsman%20Cricket!%20I%27m%20interested%20in%20your%20custom%20cricket%20bats."
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center gap-2.5 px-4 py-3 sm:px-5 sm:py-3.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 animate-whatsapp cursor-pointer text-white overflow-hidden font-bold text-xs uppercase tracking-wider"
          style={{ background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)' }}
          title="Chat with us on WhatsApp"
          aria-label="Chat on WhatsApp"
        >
          <div className="relative flex items-center justify-center">
            <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#25D366] border-2 border-white animate-pulse"></span>
          </div>
          <span className="font-semibold tracking-wide">Chat on WhatsApp</span>
        </a>
      </div>

      {/* Knocking Service Information Modal */}
      <KnockingServiceModal
        isOpen={isKnockingModalOpen}
        onClose={() => setIsKnockingModalOpen(false)}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(product) => setQuickViewProduct(product)}
        onNavigate={handleNavigate}
      />

      {/* Quick View Product Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onShowToast={showToast}
      />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={handleClearCart}
        onShowToast={showToast}
      />

      {/* Direct Manufacturer Connect Modal for Custom Designs */}
      <ManufacturerConnectModal
        isOpen={isManufacturerModalOpen}
        onClose={() => setIsManufacturerModalOpen(false)}
        initialType={manufacturerType}
        onShowToast={showToast}
      />

    </div>
  );
}
