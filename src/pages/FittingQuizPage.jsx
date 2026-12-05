import React from 'react';
import FittingQuiz from '../sections/FittingQuiz';

export default function FittingQuizPage({ onNavigate, onOpenManufacturerModal }) {
  return (
    <div className="py-6">
      <FittingQuiz onOpenAtelier={() => onOpenManufacturerModal && onOpenManufacturerModal('bat')} />
    </div>
  );
}
