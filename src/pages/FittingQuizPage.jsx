import React from 'react';
import FittingQuiz from '../sections/FittingQuiz';

export default function FittingQuizPage({ onNavigate }) {
  return (
    <div className="py-6">
      <FittingQuiz onOpenAtelier={() => onNavigate('atelier')} />
    </div>
  );
}
