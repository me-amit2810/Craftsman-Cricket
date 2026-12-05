import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Truck } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) {
  const [promoInput, setPromoInput] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeShippingThreshold = 1999;
  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const discountAmount = (subtotal * appliedDiscount) / 100;
  const shippingCost = subtotal >= freeShippingThreshold ? 0 : 199;
  const finalTotal = subtotal - discountAmount + shippingCost;

  const handleApplyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'CRAFTSMAN10' || promoInput.trim().toUpperCase() === 'FREEOIL') {
      setAppliedDiscount(10);
    } else {
      alert('Invalid promo code. Try "CRAFTSMAN10"');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs animate-in fade-in">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FDFBF7] border-l border-[#E8DFD3] text-[#2C1810] shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-6 border-b border-[#E8DFD3] flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#8A5A16]" />
              <h2 className="font-serif-luxury text-xl font-bold" style={{ color: '#2C1810' }}>YOUR SHOPPING CART</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#5C4A3A] hover:text-[#2C1810] rounded-full hover:bg-[#F5F0E8]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="px-6 py-3 bg-[#F5F0E8] border-b border-[#E8DFD3]">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="flex items-center gap-1.5" style={{ color: '#5C4A3A' }}>
                <Truck className="w-4 h-4 text-[#8A5A16]" />
                {subtotal >= freeShippingThreshold ? (
                  <span className="text-emerald-700 font-semibold">You qualify for FREE Express Worldwide Shipping! 🌍</span>
                ) : (
                  <span>Add <strong className="text-[#8A5A16]">₹{(freeShippingThreshold - subtotal).toLocaleString('en-IN')}</strong> for Free Shipping</span>
                )}
              </span>
            </div>
            <div className="w-full h-1.5 bg-white rounded-full overflow-hidden border border-[#E8DFD3]">
              <div
                className="h-full gold-bg-gradient transition-all duration-500"
                style={{ width: `${progressToFreeShipping}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <ShoppingBag className="w-12 h-12 text-[#9B8B7A] mx-auto" />
                <p className="font-serif-luxury text-lg text-[#5C4A3A]">Your cart is currently empty.</p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl border border-[#C8963E] text-[#8A5A16] text-xs uppercase font-bold tracking-wider hover:bg-[#F5F0E8]"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-4 rounded-xl border border-[#E8DFD3] flex gap-4 relative group shadow-xs"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded-lg bg-[#F5F0E8] flex-shrink-0"
                  />

                  <div className="flex-1 space-y-1">
                    <h3 className="font-serif-luxury text-sm font-bold line-clamp-1" style={{ color: '#2C1810' }}>
                      {item.title}
                    </h3>
                    
                    <span className="text-xs font-bold block" style={{ color: '#8A5A16' }}>
                      ₹{item.price.toLocaleString('en-IN')}
                    </span>

                    {/* Specifications List */}
                    {item.specs && item.specs.length > 0 && (
                      <div className="text-[10px] space-y-0.5 pt-1" style={{ color: '#5C4A3A' }}>
                        {item.specs.slice(0, 3).map((spec, i) => (
                          <div key={i} className="line-clamp-1">• {spec}</div>
                        ))}
                      </div>
                    )}

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-[#E8DFD3] rounded-lg bg-[#F5F0E8]">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="p-1 text-[#5C4A3A] hover:text-[#2C1810]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold" style={{ color: '#2C1810' }}>{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="p-1 text-[#5C4A3A] hover:text-[#2C1810]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-[#9B8B7A] hover:text-red-600 p-1"
                        title="Remove Item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-[#E8DFD3] bg-white space-y-4">
              <div className="space-y-2 text-sm">
                {/* Coupon Code Input */}
                <div className="flex gap-2 pb-2">
                  <input
                    type="text"
                    placeholder="Promo code (e.g. CRAFTSMAN10)"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    className="flex-1 px-3 py-1.5 rounded-lg bg-[#FDFBF7] border border-[#E8DFD3] text-xs text-[#2C1810] placeholder-[#9B8B7A] focus:outline-none focus:border-[#C8963E]"
                  />
                  <button
                    onClick={handleApplyPromo}
                    className="px-3 py-1.5 rounded-lg bg-[#F5F0E8] border border-[#C8963E] text-[#8A5A16] text-xs font-bold hover:bg-[#C8963E] hover:text-white transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-xs text-emerald-700 font-semibold">
                    <span>Promo Discount (10% Off)</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between" style={{ color: '#5C4A3A' }}>
                  <span>Subtotal</span>
                  <span className="font-semibold" style={{ color: '#2C1810' }}>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between" style={{ color: '#5C4A3A' }}>
                  <span>Express Insured Shipping</span>
                  <span className="text-emerald-700 font-semibold">
                    {subtotal >= freeShippingThreshold ? 'FREE' : '₹199'}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold pt-2 border-t border-[#E8DFD3]">
                  <span style={{ color: '#2C1810' }}>Total Amount</span>
                  <span className="font-serif-luxury text-xl" style={{ color: '#8A5A16' }}>
                    ₹{finalTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <button
                onClick={onProceedToCheckout}
                className="w-full py-4 rounded-xl gold-bg-gradient text-white font-bold text-sm uppercase tracking-widest hover:brightness-110 shadow-lg flex items-center justify-center gap-2 cursor-pointer gold-glow"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest" style={{ color: '#9B8B7A' }}>
                <ShieldCheck className="w-3.5 h-3.5 text-[#8A5A16]" />
                Encrypted & Insured Craftsman Delivery
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
