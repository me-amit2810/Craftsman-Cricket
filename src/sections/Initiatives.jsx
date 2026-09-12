import React, { useEffect, useRef } from 'react';

const Initiatives = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    if (elements) {
      elements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  const handleNominateClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="initiatives" className="py-20 bg-bg-secondary border-t border-[rgba(212,175,55,0.1)]" ref={sectionRef}>
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-[50px] opacity-0 translate-y-10 scale-95 blur-sm transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] animate-on-scroll">
          <span className="text-accent uppercase tracking-[0.15em] font-bold text-[0.85rem]">
            The Craftsman Foundation
          </span>
          <h2 className="text-[3.5rem] uppercase mt-2.5">Empowering the Next Generation</h2>
          <p className="text-text-secondary max-w-[700px] mx-auto text-[1.1rem] mt-5">
            We believe that talent should never be held back by a lack of resources. Through the Craftsman Foundation, we actively sponsor and provide premium gear to under-resourced, highly talented players across the country.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[40px] items-center mt-[60px]">
          
          {/* Banner Card */}
          <div className="opacity-0 translate-y-10 scale-95 blur-sm transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] relative animate-on-scroll">
            <div className="bg-[linear-gradient(145deg,#16181e,#13151a)] border border-[rgba(255,255,255,0.03)] rounded-2xl shadow-[8px_8px_16px_#0a0c0e,-8px_-8px_16px_#1a1c22] p-0 overflow-hidden group">
              <img 
                src="/craftsman-assets/sponsorship.png" 
                alt="Craftsman Cricket Sponsorship Campaign" 
                className="w-full h-auto block scale-100 transition-transform duration-500 ease-in-out group-hover:scale-105"
              />
            </div>
            {/* Decorative Gold Accents */}
            <div className="absolute -bottom-[15px] -right-[15px] w-[100px] h-[100px] border-r-2 border-b-2 border-accent -z-10"></div>
            <div className="absolute -top-[15px] -left-[15px] w-[100px] h-[100px] border-l-2 border-t-2 border-accent -z-10"></div>
          </div>

          {/* Details */}
          <div className="opacity-0 translate-y-10 scale-95 blur-sm transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] animate-on-scroll">
            <h3 className="text-[2rem] mb-5 text-text-primary font-heading">Leveling the Playing Field</h3>
            <p className="text-text-secondary mb-5 text-[1.05rem] leading-[1.8]">
              Every year, we run nationwide scouting campaigns to identify young prodigies who possess the skill and hunger to succeed, but lack access to professional-grade equipment.
            </p>
            <p className="text-text-secondary mb-[30px] text-[1.05rem] leading-[1.8]">
              When a player is selected for the Craftsman Sponsorship Program, they receive a fully customized Grade 1+ English Willow bat and a complete set of performance teamwear, ensuring they step onto the pitch with the exact same advantage as the pros.
            </p>
            
            <ul className="list-none p-0 m-0 mb-[30px]">
              {['Annual Nationwide Talent Hunts', 'Full Gear Sponsorships (Bats & Jerseys)', 'Mentorship from Professional Players'].map((item, index) => (
                <li key={index} className="flex items-center mb-3 text-text-primary font-medium">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-[15px] flex-shrink-0">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            
            <button onClick={handleNominateClick} className="inline-flex items-center justify-center bg-gradient-to-br from-[#e3bc3b] to-[#bf9e32] text-black px-[30px] py-[12px] font-heading font-bold text-[0.9rem] uppercase tracking-[0.1em] border-none rounded-lg cursor-pointer transition-all duration-200 shadow-[6px_6px_12px_#0a0c0e,-6px_-6px_12px_rgba(255,255,255,0.05)] hover:brightness-105 active:scale-95">
              Nominate a Player
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Initiatives;
