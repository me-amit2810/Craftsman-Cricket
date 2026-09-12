import React, { useState } from 'react';
import { X, Star, ShoppingBag, ShieldCheck, Truck, RefreshCw, Heart } from 'lucide-react';

export default function QuickViewModal({ product, isOpen, onClose, onAddToCart, onShowToast }) {
  if (!isOpen || !product) return null;

  const [selectedWeight, setSelectedWeight] = useState(product.weights ? product.weights[0] : '2lb 9oz');
  const [selectedHandle, setSelectedHandle] = useState('Short Handle (SH)');
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[2] : 'L (42")');
  const [includeKnocking, setIncludeKnocking] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleAdd = () => {
    const customizedItem = {
      ...product,
      quantity,
      specs: [
        ...(product.specs || []),
        product.category?.includes('Jersey') ? `Size: ${selectedSize}` : `Weight: ${selectedWeight}`,
        ...(product.category?.includes('Willow') ? [`Handle: ${selectedHandle}`, `Knocked & Oiled: ${includeKnocking ? 'Yes' : 'No'}`] : [])
      ]
    };
    onAddToCart(customizedItem);
    if (onShowToast) onShowToast(`Added ${product.title} to cart`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-[#E8DFD3] rounded-2xl shadow-2xl p-6 sm:p-8 text-[#2C1810]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#F5F0E8] hover:bg-[#E8DFD3] text-[#5C4A3A] hover:text-[#2C1810] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left: Product Image & Badges */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-xl overflow-hidden border border-[#E8DFD3] bg-[#F5F0E8] group">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {product.tag && (
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest bg-white/90 border border-[#C8963E]/40 text-[#8A5A16] shadow-sm">
                  {product.tag}
                </span>
              )}

              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-colors cursor-pointer ${
                  isWishlisted ? 'bg-red-50 text-red-500 border border-red-200' : 'bg-white/80 text-[#5C4A3A] border border-[#E8DFD3]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Quick Guarantees Bar */}
            <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-[#5C4A3A] pt-2">
              <div className="p-2 rounded-lg bg-[#F5F0E8] border border-[#E8DFD3] flex flex-col items-center gap-1">
                <Truck className="w-4 h-4 text-[#8A5A16]" />
                <span>Express Shipping</span>
              </div>
              <div className="p-2 rounded-lg bg-[#F5F0E8] border border-[#E8DFD3] flex flex-col items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-[#8A5A16]" />
                <span>Grade 1+ Certified</span>
              </div>
              <div className="p-2 rounded-lg bg-[#F5F0E8] border border-[#E8DFD3] flex flex-col items-center gap-1">
                <RefreshCw className="w-4 h-4 text-[#8A5A16]" />
                <span>30-Day Returns</span>
              </div>
            </div>
          </div>

          {/* Right: Product Details & Purchase Form */}
          <div className="space-y-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#8A5A16' }}>
                  {product.category || 'Craftsman Collection'}
                </span>
                <div className="flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded text-xs font-semibold">
                  <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                  <span>{product.rating || '5.0'}</span>
                </div>
              </div>

              <h2 className="text-2xl font-serif-luxury font-bold mb-2" style={{ color: '#2C1810' }}>
                {product.title}
              </h2>

              <p className="text-sm font-light line-clamp-3 mb-4" style={{ color: '#5C4A3A' }}>
                {product.description}
              </p>

              {/* Price Tag */}
              <div className="flex items-baseline gap-3 pb-4 border-b border-[#E8DFD3]">
                <span className="text-3xl font-serif-luxury font-bold" style={{ color: '#2C1810' }}>
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.oldPrice && (
                  <span className="text-lg line-through font-serif-luxury" style={{ color: '#9B8B7A' }}>
                    ₹{product.oldPrice.toLocaleString('en-IN')}
                  </span>
                )}
                <span className="ml-auto text-xs text-emerald-700 font-semibold flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                  In Stock - Ready to Ship
                </span>
              </div>

              {/* Variant Selectors */}
              <div className="space-y-4 pt-4">
                
                {/* Weight selector for bats */}
                {product.category?.includes('Willow') && (
                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold block mb-1.5" style={{ color: '#5C4A3A' }}>
                      Select Bat Weight
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['2lb 7oz', '2lb 8oz', '2lb 9oz', '2lb 10oz', '2lb 11oz'].map((w) => (
                        <button
                          key={w}
                          onClick={() => setSelectedWeight(w)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                            selectedWeight === w
                              ? 'border-[#C8963E] bg-[#F5F0E8] text-[#8A5A16] shadow-sm'
                              : 'border-[#E8DFD3] bg-white text-[#5C4A3A] hover:bg-[#FDFBF7]'
                          }`}
                        >
                          {w}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Handle selector */}
                {product.category?.includes('Willow') && (
                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold block mb-1.5" style={{ color: '#5C4A3A' }}>
                      Handle Profile
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Short Handle (SH)', 'Long Handle (LH)', 'Semi-Oval Handle'].map((h) => (
                        <button
                          key={h}
                          onClick={() => setSelectedHandle(h)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                            selectedHandle === h
                              ? 'border-[#C8963E] bg-[#F5F0E8] text-[#8A5A16] shadow-sm'
                              : 'border-[#E8DFD3] bg-white text-[#5C4A3A] hover:bg-[#FDFBF7]'
                          }`}
                        >
                          {h}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Size selector for Jerseys */}
                {product.category?.includes('Jersey') && (
                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold block mb-1.5" style={{ color: '#5C4A3A' }}>
                      Select Size
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['S (38")', 'M (40")', 'L (42")', 'XL (44")', 'XXL (46")'].map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setSelectedSize(sz)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                            selectedSize === sz
                              ? 'border-[#C8963E] bg-[#F5F0E8] text-[#8A5A16] shadow-sm'
                              : 'border-[#E8DFD3] bg-white text-[#5C4A3A] hover:bg-[#FDFBF7]'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div className="flex items-center gap-4 pt-2">
                  <label className="text-xs uppercase tracking-wider font-semibold" style={{ color: '#5C4A3A' }}>
                    Quantity:
                  </label>
                  <div className="flex items-center border border-[#E8DFD3] rounded-lg overflow-hidden bg-[#F5F0E8]">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-1 text-[#5C4A3A] hover:text-[#2C1810] cursor-pointer font-bold"
                    >
                      -
                    </button>
                    <span className="px-4 py-1 text-xs font-bold" style={{ color: '#2C1810' }}>{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-1 text-[#5C4A3A] hover:text-[#2C1810] cursor-pointer font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Action Button */}
            <div className="pt-4 border-t border-[#E8DFD3] space-y-3">
              <button
                onClick={handleAdd}
                className="w-full py-3.5 px-6 rounded-xl font-bold uppercase tracking-widest text-xs gold-bg-gradient text-white shadow-lg hover:brightness-110 flex items-center justify-center gap-2 transition-all cursor-pointer gold-glow"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart — ₹{(product.price * quantity).toLocaleString('en-IN')}
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
