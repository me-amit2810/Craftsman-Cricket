import React, { useState } from 'react';
import { Compass, CheckCircle2, RotateCcw, ArrowRight, Sparkles } from 'lucide-react';

const QUIZ_STEPS = [
  {
    question: 'What is your primary batting role & style?',
    options: [
      { label: 'Aggressive Power Hitter (Front foot dominance)', value: 'power', recommendation: 'Low Sweet Spot, 2lb 10oz - 2lb 11oz' },
      { label: 'Technical Anchor / Classical Strokeplayer', value: 'technical', recommendation: 'Mid Sweet Spot, 2lb 8oz - 2lb 9oz' },
      { label: 'Multi-Format 360 Innovator', value: 'innovator', recommendation: 'Mid-High Sweet Spot, 2lb 7oz - 2lb 8oz' },
      { label: 'Pinch Hitter / Lower Order Finisher', value: 'finisher', recommendation: 'Full-Blade Low Sweet Spot, 2lb 10oz' }
    ]
  },
  {
    question: 'What type of pitch surfaces do you mostly play on?',
    options: [
      { label: 'Slow, low-bouncing turf / matting', value: 'slow', spot: 'Low Sweet Spot' },
      { label: 'Hard, bouncy true turf wickets', value: 'hard', spot: 'Mid-High Sweet Spot' },
      { label: 'Variable club pitches with mixed bounce', value: 'variable', spot: 'Mid Sweet Spot' }
    ]
  },
  {
    question: 'What is your player height?',
    options: [
      { label: 'Below 5ft 8in (172 cm)', value: 'short', handle: 'Short Handle / Semi-Oval' },
      { label: '5ft 8in – 6ft 1in (172 - 185 cm)', value: 'standard', handle: 'Standard Short Handle' },
      { label: 'Above 6ft 1in (185 cm)', value: 'tall', handle: 'Long Handle (+0.5 in)' }
    ]
  }
];

export default function FittingQuiz({ onOpenAtelier }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  const handleSelectOption = (option) => {
    const updatedAnswers = [...answers, option];
    setAnswers(updatedAnswers);

    if (currentStep < QUIZ_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      calculateRecommendation(updatedAnswers);
    }
  };

  const calculateRecommendation = (finalAnswers) => {
    const styleOpt = finalAnswers[0];
    const surfaceOpt = finalAnswers[1];
    const heightOpt = finalAnswers[2];

    setResult({
      recommendedWillow: 'Grade 1+ English Willow',
      recommendedWeight: styleOpt.value === 'power' ? '2lb 10oz' : styleOpt.value === 'technical' ? '2lb 8oz' : '2lb 9oz',
      recommendedSpot: surfaceOpt.spot || 'Mid Sweet Spot',
      recommendedHandle: heightOpt.handle || 'Standard Short Handle',
      summary: `Based on your ${styleOpt.label.toLowerCase()} style on ${surfaceOpt.label.toLowerCase()} pitches, we recommend a blade crafted with a ${surfaceOpt.spot} and ${heightOpt.handle}.`
    });
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <section id="quiz" className="py-20 px-4 sm:px-6 lg:px-8 relative" style={{ backgroundColor: '#FDFBF7' }}>
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8DFD3] shadow-sm mb-3">
            <Compass className="w-3.5 h-3.5" style={{ color: '#8A5A16' }} />
            <span className="text-xs uppercase tracking-widest font-semibold" style={{ color: '#8A5A16' }}>
              Personalized Specification Wizard
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold mb-3" style={{ color: '#2C1810' }}>
            BAT FITTING & <span className="gold-text-gradient">SPEC QUIZ</span>
          </h2>
          <p className="text-sm font-light" style={{ color: '#5C4A3A' }}>
            Answer 3 quick questions about your play style and pitch conditions to get your tailored mastercraft configuration.
          </p>
        </div>

        {/* Quiz Container */}
        <div className="bg-white rounded-2xl p-8 border border-[#E8DFD3] relative shadow-md text-[#2C1810]">
          
          {!result ? (
            <div>
              {/* Progress Indicator */}
              <div className="flex items-center justify-between text-xs uppercase tracking-widest mb-6" style={{ color: '#5C4A3A' }}>
                <span>Question {currentStep + 1} of {QUIZ_STEPS.length}</span>
                <div className="flex gap-1.5">
                  {QUIZ_STEPS.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full transition-all ${
                        i <= currentStep ? 'w-8 bg-[#C8963E]' : 'w-3 bg-[#E8DFD3]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Question */}
              <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold mb-8" style={{ color: '#2C1810' }}>
                {QUIZ_STEPS[currentStep].question}
              </h3>

              {/* Options Grid */}
              <div className="space-y-4">
                {QUIZ_STEPS[currentStep].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelectOption(opt)}
                    className="w-full text-left p-5 rounded-xl border border-[#E8DFD3] bg-[#FDFBF7] hover:border-[#C8963E] hover:bg-[#F5F0E8] transition-all flex items-center justify-between group cursor-pointer shadow-xs"
                  >
                    <span className="text-sm sm:text-base font-medium group-hover:text-[#8A5A16]" style={{ color: '#2C1810' }}>
                      {opt.label}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#8A5A16] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Result Recommendation Card */
            <div className="text-center py-4 space-y-8 animate-in zoom-in-95">
              <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-700 flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest font-semibold block mb-1" style={{ color: '#8A5A16' }}>
                  Your Bespoke Specification Match
                </span>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold mb-3" style={{ color: '#2C1810' }}>
                  RECOMMENDED BLADE PROFILE
                </h3>
                <p className="text-sm max-w-xl mx-auto font-light leading-relaxed" style={{ color: '#5C4A3A' }}>
                  {result.summary}
                </p>
              </div>

              {/* Spec Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                <div className="p-4 rounded-xl bg-[#FDFBF7] border border-[#E8DFD3]">
                  <span className="text-[10px] uppercase font-semibold block" style={{ color: '#9B8B7A' }}>Willow Grade</span>
                  <span className="font-serif-luxury font-bold text-sm" style={{ color: '#2C1810' }}>{result.recommendedWillow}</span>
                </div>
                <div className="p-4 rounded-xl bg-[#FDFBF7] border border-[#E8DFD3]">
                  <span className="text-[10px] uppercase font-semibold block" style={{ color: '#9B8B7A' }}>Sweet Spot</span>
                  <span className="font-serif-luxury font-bold text-sm" style={{ color: '#8A5A16' }}>{result.recommendedSpot}</span>
                </div>
                <div className="p-4 rounded-xl bg-[#FDFBF7] border border-[#E8DFD3]">
                  <span className="text-[10px] uppercase font-semibold block" style={{ color: '#9B8B7A' }}>Optimal Weight</span>
                  <span className="font-serif-luxury font-bold text-sm" style={{ color: '#2C1810' }}>{result.recommendedWeight}</span>
                </div>
                <div className="p-4 rounded-xl bg-[#FDFBF7] border border-[#E8DFD3]">
                  <span className="text-[10px] uppercase font-semibold block" style={{ color: '#9B8B7A' }}>Handle Geometry</span>
                  <span className="font-serif-luxury font-bold text-sm" style={{ color: '#2C1810' }}>{result.recommendedHandle}</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-[#E8DFD3]">
                <button
                  onClick={resetQuiz}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl border border-[#E8DFD3] text-[#5C4A3A] hover:bg-[#F5F0E8] hover:text-[#2C1810] flex items-center justify-center gap-2 text-xs uppercase tracking-wider font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Retake Quiz
                </button>

                <a
                  href="#contact"
                  onClick={onOpenAtelier}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl gold-bg-gradient text-white font-bold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer gold-glow"
                >
                  <Sparkles className="w-4 h-4" />
                  Order Custom Specs via Direct Mail
                </a>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
