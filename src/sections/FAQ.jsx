import React, { useState } from 'react';

const FAQS = [
  {
    question: 'What is the difference between English Willow and Kashmir Willow?',
    answer: 'English Willow (Salix alba caerulea) is grown in the UK and is the choice wood for professional batsmen due to its light weight, straight grain, and explosive rebound (ping). Kashmir Willow is grown in India; it is denser, heavier, and darker. Kashmir willow is highly durable and cost-effective, making it ideal for club practice and leather/tennis ball play, while English willow offers the ultimate performance for competitive matches.'
  },
  {
    question: 'Do I need to knock in my customized bat before playing?',
    answer: 'Yes. Every custom bat, even "Ready to Play" or lightly knocked options, requires oiling and hand-knocking with a wood mallet before match play to compress the outer willow fibers and prevent cracks. We offer a professional machine-knocking-in service at checkout for ₹1,500 where we double-oil and knock it 10,000 times on our automated rig.'
  },
  {
    question: 'How long does a custom Atelier build take?',
    answer: 'A bespoke bat configuration is custom-carved, sanded, and bound in our workshop. The entire process takes between 5 to 7 working days to complete. Once finished, we dispatch it via secure courier, which takes an additional 2-3 days for delivery within India, and 5-7 days internationally.'
  },
  {
    question: 'Can I visit the workshop for a private fitting?',
    answer: 'Absolutely. We offer private fitting sessions by appointment at our studio hubs. Our master bat makers will measure your hand size, analyze your batting stance, test your bat speed with sensors, and let you select your raw wood cleft from our special reserve vault. You can book an appointment directly through our Contact form.'
  },
  {
    question: 'What handle shape should I choose: Oval, Semi-Oval, or Round?',
    answer: 'Oval handles are slightly egg-shaped and provide superior directional alignment and control in your top hand. Round handles are traditional; they allow wristy players to manipulate the face easily and are preferred by bottom-hand dominant power-hitters. Semi-oval combines the best of both worlds, with an oval grip near the bottom and rounder grip near the top.'
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-[80px] bg-bg-primary">
      <div className="max-w-[800px] mx-auto px-6">
        
        <div className="text-center mb-[50px]">
          <div className="text-accent font-heading text-[0.85rem] font-semibold uppercase tracking-[0.2em] mb-4 block">FAQ</div>
          <h2 className="text-[3.5rem] uppercase">
            Frequently Asked <span className="text-accent">Questions</span>
          </h2>
        </div>

        <div className="mt-10 flex flex-col gap-4">
          {FAQS.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div 
                key={index} 
                className={`bg-[linear-gradient(145deg,#16181e,#13151a)] rounded-xl overflow-hidden shadow-[8px_8px_16px_#0a0c0e,-8px_-8px_16px_#1a1c22] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'border border-accent shadow-[0_10px_30px_rgba(212,175,55,0.05)]' : 'border border-border'}`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className={`w-full p-6 bg-transparent border-none text-left font-sans text-[1.05rem] font-semibold cursor-pointer flex justify-between items-center transition-colors duration-200 ${isOpen ? 'text-accent' : 'text-text-primary'}`}
                >
                  <span>{faq.question}</span>
                  <span className={`text-[1.5rem] flex-shrink-0 ml-4 transition-all duration-300 ${isOpen ? 'text-accent rotate-45' : 'text-text-secondary rotate-0'}`}>+</span>
                </button>

                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[500px] border-t border-border opacity-100' : 'max-h-0 border-t border-transparent opacity-0'}`}>
                  <div className="p-6 pt-0 text-text-secondary text-[0.95rem] leading-[1.7]">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
