import React from 'react';
import Contact from '../sections/Contact';

export default function ContactPage({ onShowToast }) {
  return (
    <div className="py-6">
      <Contact onShowToast={onShowToast} />
    </div>
  );
}
