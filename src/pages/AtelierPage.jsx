import React from 'react';
import Atelier from '../sections/Atelier';

export default function AtelierPage({ onAddToCart, onShowToast }) {
  return (
    <div className="py-6">
      <Atelier onAddToCart={onAddToCart} onShowToast={onShowToast} />
    </div>
  );
}
