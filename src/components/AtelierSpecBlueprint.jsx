import React, { useMemo, useState } from 'react';

const Hotspot = ({ top, left, label, desc }) => {
  const [active, setActive] = useState(false);
  
  return (
    <div 
      style={{ top, left }}
      className="absolute -translate-x-1/2 -translate-y-1/2 z-15"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onClick={() => setActive(!active)}
    >
      <div className="relative w-3 h-3 rounded-full bg-accent border-2 border-black cursor-pointer shadow-[0_0_6px_var(--color-accent)] z-[2]">
        <div className="absolute -top-[5px] -left-[5px] w-[18px] h-[18px] rounded-full border-[1.2px] border-accent opacity-80 animate-[hotspot-ping_1.5s_infinite_ease-out] pointer-events-none" />
      </div>

      <div className={`absolute bottom-6 left-1/2 -translate-x-1/2 w-[200px] bg-bg-secondary border border-accent rounded-lg p-3 shadow-[0_10px_25px_rgba(0,0,0,0.5)] transition-all duration-200 ease-in-out pointer-events-none z-10 ${active ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="text-[0.75rem] font-bold text-accent mb-1 uppercase tracking-[0.05em]">{label}</div>
        <div className="text-[0.8rem] text-text-secondary leading-[1.4]">{desc}</div>
        
        <div className="absolute -bottom-[6px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-accent" />
      </div>
    </div>
  );
};

const AtelierSpecBlueprint = ({
  itemType = 'bat', gripColor, decalColor, engraving, sweetSpot, willowType, willowGrade, size, weight, handleShape, handOrientation, preparation,
  jerseySize, jerseyFabric, jerseyCollar, jerseyPrimaryColor, jerseyAccentColor, jerseyName, jerseyNumber, jerseySleeves, jerseyFit
}) => {
  const isBat = itemType === 'bat';

  const batImg = useMemo(() => {
    if (decalColor === 'Sleek Black') return '/craftsman-assets/bat_sleek_black.jpeg';
    if (decalColor === 'Volt Green') return '/craftsman-assets/bat_volt_green.jpeg';
    if (decalColor === 'Crimson Rage') return '/craftsman-assets/bat_crimson_rage.jpeg';
    if (decalColor === 'Horizon Blue') return '/craftsman-assets/bat_horizon_blue.jpeg';
    if (decalColor === 'Crimson Fade') return '/craftsman-assets/bat_crimson_fade.jpeg';
    return '/craftsman-assets/bat_prestige_gold.jpeg';
  }, [decalColor]);

  const jerseyImg = useMemo(() => {
    if (jerseyPrimaryColor === 'Midnight Obsidian') return '/craftsman-assets/jersey_midnight_obsidian_clean.png';
    if (jerseyPrimaryColor === 'Royal Obsidian') return '/craftsman-assets/jersey_royal_obsidian_clean.png';
    if (jerseyPrimaryColor === 'Crimson Gold') return '/craftsman-assets/jersey_crimson_gold_clean.png';
    if (jerseyPrimaryColor === 'Emerald Volt') return '/craftsman-assets/jersey_emerald_volt_clean.png';
    if (jerseyPrimaryColor === 'Carbon Silver') return '/craftsman-assets/jersey_carbon_silver_clean.png';
    return '/craftsman-assets/jersey_midnight_obsidian_clean.png';
  }, [jerseyPrimaryColor]);

  const diagnostics = useMemo(() => {
    if (isBat) {
      return {
        m1Label: 'Power Index', m1Val: 88, m2Label: 'Swing Speed & pickup', m2Val: 82,
        m3Label: 'Control & Maneuverability', m3Val: 76, m4Label: 'Sweet Spot Swell Width', m4Val: 90,
        verdict: `Optimized ${size} build with ${weight.toLowerCase()} pickup. The ${willowGrade} ${willowType} offers premium response.`
      };
    } else {
      return {
        m1Label: 'Breathability Index', m1Val: 92, m2Label: 'Moisture Wicking Rate', m2Val: 85,
        m3Label: 'Thermal Regulation', m3Val: 88, m4Label: 'Flex & Fabric Stretch', m4Val: 95,
        verdict: `A bespoke ${jerseyFit.toLowerCase()} shirt engineered in ${jerseyFabric} for high-output athletic performance.`
      };
    }
  }, [isBat, willowType, willowGrade, weight, size, jerseyFabric, jerseyFit]);

  return (
    <div className="w-full h-full flex flex-col">
      <style>{`
        @keyframes hotspot-ping {
          0% { transform: scale(0.6); opacity: 0.8; }
          100% { transform: scale(1.6); opacity: 0; }
        }
      `}</style>
      
      <div className="flex justify-center items-center bg-black/20 border-b border-border relative h-[450px] overflow-hidden">
        {isBat ? (
          <div className="relative w-full h-full flex justify-center items-center p-5">
            <div className="relative inline-block h-[90%] max-h-[400px]">
              <img src={batImg} alt="Realistic Custom Bat" className="h-full w-auto object-contain block drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)] rounded-lg" />
              <div className="absolute bottom-[15px] right-[15px] text-bg-primary opacity-40 text-[0.6rem] font-bold">CRAFTSMAN CRICKET</div>
              {engraving && (
                <div className="absolute top-[73%] left-[50.5%] -translate-x-1/2 -translate-y-1/2 text-[#4a3020] text-[0.9rem] font-[900] tracking-[1.2px] text-center pointer-events-none uppercase opacity-90">
                  {engraving}
                </div>
              )}
            </div>
            <Hotspot top="15%" left="50%" label="Premium Rubber Grip" desc={`${gripColor} wrap in ${handleShape} handle cane`} />
            <Hotspot top="38%" left="50%" label="Artisanal Decal Sticker" desc={`${decalColor} theme featuring real Craftsman Cricket badges`} />
            <Hotspot top={sweetSpot === 'High' ? '46%' : sweetSpot === 'Low' ? '76%' : '61%'} left="50%" label="Sweet Spot Swell" desc={`${sweetSpot} position sweet swell optimal for ${sweetSpot === 'Low' ? 'front foot shots' : 'all-round stroke play'}`} />
            <Hotspot top="86%" left="50%" label="Toe Guard Protection" desc="Pre-fitted shock-absorbent rubber toe guard" />
          </div>
        ) : (
          <div className="relative w-full h-full flex justify-center items-center p-2.5">
            <div className="relative inline-block h-[90%] max-h-[400px]">
              <img src={jerseyImg} alt="Real Custom Jersey" className="h-full w-auto object-contain block drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)]" />
              <div 
                className="absolute top-[29%] right-[18%] w-[14%] text-center text-[0.75rem] font-[900] uppercase tracking-[1px] pointer-events-none"
                style={{
                  color: jerseyAccentColor === 'Volt Green' ? '#BAF120' : jerseyAccentColor === 'White' ? '#FAFAFA' : jerseyAccentColor === 'Gold' ? '#dfbe6c' : '#111111',
                  transform: 'perspective(100px) rotateY(-8deg) rotateX(1deg)'
                }}
              >
                {jerseyName || 'PLAYER'}
              </div>
              <div 
                className="absolute top-[36.5%] right-[18.5%] w-[13%] text-center text-[2.5rem] font-[900] pointer-events-none leading-none"
                style={{
                  color: jerseyAccentColor === 'Volt Green' ? '#BAF120' : jerseyAccentColor === 'White' ? '#FAFAFA' : jerseyAccentColor === 'Gold' ? '#dfbe6c' : '#111111',
                  transform: 'perspective(100px) rotateY(-8deg) rotateX(1deg)'
                }}
              >
                {jerseyNumber || '7'}
              </div>
            </div>
            <Hotspot top="25%" left="28%" label="Neck Splice Collar" desc={`Classic ${jerseyCollar} neck splicing`} />
            <Hotspot top="45%" left="33%" label="Premium Athletic fabric" desc={`${jerseyFabric} in custom ${jerseyFit}`} />
            <Hotspot top="35%" left="82%" label="Dynamic Team Print" desc={`Custom back printing for name "${jerseyName || 'PLAYER'}" and number "${jerseyNumber || '7'}"`} />
          </div>
        )}
      </div>

      <div className="p-[30px]">
        <h4 className="text-[1rem] font-heading text-text-primary m-0 mb-5 border-b border-border pb-3 tracking-[0.1em]">
          {isBat ? 'PERFORMANCE METRICS' : 'FABRIC SPECIFICATIONS'}
        </h4>
        
        <div className="grid grid-cols-2 gap-[30px]">
          <div className="flex flex-col gap-4">
            <div>
              <div className="flex justify-between text-[0.85rem] mb-2 text-text-secondary">
                <span>{diagnostics.m1Label}</span>
                <span className="text-accent font-bold">{diagnostics.m1Val}%</span>
              </div>
              <div className="h-1 bg-white/10 rounded-sm overflow-hidden">
                <div className="h-full bg-accent" style={{ width: `${diagnostics.m1Val}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[0.85rem] mb-2 text-text-secondary">
                <span>{diagnostics.m2Label}</span>
                <span className="text-accent font-bold">{diagnostics.m2Val}%</span>
              </div>
              <div className="h-1 bg-white/10 rounded-sm overflow-hidden">
                <div className="h-full bg-accent" style={{ width: `${diagnostics.m2Val}%` }} />
              </div>
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            <div>
              <div className="flex justify-between text-[0.85rem] mb-2 text-text-secondary">
                <span>{diagnostics.m3Label}</span>
                <span className="text-accent font-bold">{diagnostics.m3Val}%</span>
              </div>
              <div className="h-1 bg-white/10 rounded-sm overflow-hidden">
                <div className="h-full bg-accent" style={{ width: `${diagnostics.m3Val}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[0.85rem] mb-2 text-text-secondary">
                <span>{diagnostics.m4Label}</span>
                <span className="text-accent font-bold">{diagnostics.m4Val}%</span>
              </div>
              <div className="h-1 bg-white/10 rounded-sm overflow-hidden">
                <div className="h-full bg-accent" style={{ width: `${diagnostics.m4Val}%` }} />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-[30px] bg-[rgba(212,175,55,0.05)] rounded-lg p-5 text-[0.9rem] border border-accent">
          <div className="text-accent font-heading tracking-[0.1em] mb-2">CRAFTSMAN VERDICT</div>
          <span className="text-text-primary leading-[1.6]">
            {diagnostics.verdict}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AtelierSpecBlueprint;
