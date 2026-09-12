import React, { useState } from 'react';
import { X, CheckCircle2, CreditCard, Truck, Send } from 'lucide-react';

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onClearCart,
  onShowToast
}) {
  if (!isOpen) return null;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postcode, setPostcode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState(null);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingCost = subtotal >= 1999 ? 0 : 199;
  const totalAmount = subtotal + shippingCost;

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (!name || !email || !phone || !address || !city || !postcode) {
      alert('Please complete all shipping address fields.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shippingDetails: { name, email, phone, address, city, postcode },
          items: cartItems,
          totalAmount
        })
      });
      const data = await response.json();
      if (data.success) {
        setOrderResult(data);
        onClearCart();
        if (onShowToast) onShowToast(data.message || 'Order placed successfully!');
      } else {
        alert(data.message || 'Error processing order');
      }
    } catch (err) {
      console.warn('API error during order, placing order in simulated mode:', err);
      const fakeOrderNum = `CRFT-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderResult({
        success: true,
        orderNumber: fakeOrderNum,
        message: `Order #${fakeOrderNum} placed successfully! (Simulated Mode)`
      });
      onClearCart();
      if (onShowToast) onShowToast('Order placed! (Simulated Mode)');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white max-w-2xl w-full rounded-2xl border border-[#E8DFD3] shadow-2xl overflow-hidden relative max-h-[90vh] flex flex-col text-[#2C1810]">
        
        {/* Header */}
        <div className="p-6 border-b border-[#E8DFD3] flex items-center justify-between bg-[#FDFBF7]">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold block" style={{ color: '#8A5A16' }}>
              Express Checkout • Free Delivery in India 🇮🇳
            </span>
            <h2 className="font-serif-luxury text-xl font-bold" style={{ color: '#2C1810' }}>
              CRAFTSMAN BESPOKE CHECKOUT
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#5C4A3A] hover:text-[#2C1810] rounded-full hover:bg-[#F5F0E8]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {orderResult ? (
            /* Success State */
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-300 flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif-luxury text-2xl font-bold" style={{ color: '#2C1810' }}>
                ORDER CONFIRMED
              </h3>
              <p className="text-xs uppercase tracking-widest font-mono font-bold" style={{ color: '#8A5A16' }}>
                {orderResult.orderNumber}
              </p>
              <p className="text-sm font-light max-w-md mx-auto" style={{ color: '#5C4A3A' }}>
                {orderResult.message}
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-8 py-3 rounded-xl gold-bg-gradient text-white font-bold text-xs uppercase tracking-wider gold-glow"
              >
                Return to Shop
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitOrder} className="space-y-6">
              
              {/* Order Summary Box */}
              <div className="p-4 rounded-xl bg-[#F5F0E8] border border-[#E8DFD3] space-y-2 text-xs">
                <div className="flex justify-between font-medium" style={{ color: '#5C4A3A' }}>
                  <span>Items ({cartItems.length}):</span>
                  <span style={{ color: '#2C1810' }}>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between" style={{ color: '#5C4A3A' }}>
                  <span>Shipping:</span>
                  <span className="text-emerald-700 font-semibold">{shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}</span>
                </div>
                <div className="flex justify-between text-sm font-bold pt-2 border-t border-[#E8DFD3]" style={{ color: '#2C1810' }}>
                  <span>Total Payable:</span>
                  <span className="font-serif-luxury text-base" style={{ color: '#8A5A16' }}>₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Shipping Details */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest font-semibold flex items-center gap-2" style={{ color: '#8A5A16' }}>
                  <Truck className="w-4 h-4" />
                  1. Shipping & Delivery Address
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none"
                  />
                </div>

                <input
                  type="tel"
                  required
                  placeholder="Phone Number *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none"
                />

                <input
                  type="text"
                  required
                  placeholder="Street Address *"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none"
                />

                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="City *"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Postal / Pin Code *"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    className="bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none"
                  />
                </div>
              </div>

              {/* Payment Notice */}
              <div className="p-4 rounded-xl bg-[#F5F0E8] border border-[#E8DFD3] flex items-center gap-3 text-xs" style={{ color: '#5C4A3A' }}>
                <CreditCard className="w-5 h-5 text-[#8A5A16] flex-shrink-0" />
                <span>
                  Demo Mode Active: Click <strong>Place Bespoke Order</strong> to test order placement.
                </span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-xl gold-bg-gradient text-white font-bold text-sm uppercase tracking-widest hover:brightness-110 shadow-lg flex items-center justify-center gap-2 cursor-pointer gold-glow"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Processing Order...' : `Place Bespoke Order (₹${totalAmount.toLocaleString('en-IN')})`}
              </button>

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
