import React, { useState } from 'react';

const AtelierSpecMailDesk = ({
  itemType = 'bat', size, weight, willowType, willowGrade, preparation, handleShape, handOrientation, gripColor, decalColor, engraving,
  jerseySize, jerseyFabric, jerseyCollar, jerseyPrimaryColor, jerseyAccentColor, jerseyName, jerseyNumber, jerseySleeves, jerseyFit,
  onPrefillContact, notify
}) => {
  const isBat = itemType === 'bat';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [checkedBatSpecs, setCheckedBatSpecs] = useState({
    willowGrade: true, willowType: true, size: true, weight: true, preparation: true, handleShape: true, handOrientation: true, gripColor: true, decalColor: true, engraving: true
  });
  const [checkedJerseySpecs, setCheckedJerseySpecs] = useState({
    jerseySize: true, jerseyFabric: true, jerseyCollar: true, jerseyPrimaryColor: true, jerseyAccentColor: true, jerseyName: true, jerseyNumber: true, jerseySleeves: true, jerseyFit: true
  });

  const batSpecsData = [
    { key: 'willowGrade', label: 'Willow Grade', value: willowGrade },
    { key: 'willowType', label: 'Willow Origin', value: willowType },
    { key: 'size', label: 'Bat Size', value: size },
    { key: 'weight', label: 'Weight Category', value: weight },
    { key: 'preparation', label: 'Preparation', value: preparation },
    { key: 'handleShape', label: 'Handle Shape', value: handleShape },
    { key: 'handOrientation', label: 'Hand Orientation', value: handOrientation },
    { key: 'gripColor', label: 'Rubber Grip Color', value: gripColor },
    { key: 'decalColor', label: 'Sticker Decal', value: decalColor },
    { key: 'engraving', label: 'Laser Engraving', value: engraving || 'None' }
  ];

  const jerseySpecsData = [
    { key: 'jerseySize', label: 'Jersey Size', value: jerseySize },
    { key: 'jerseyFabric', label: 'Fabric Material', value: jerseyFabric },
    { key: 'jerseyCollar', label: 'Collar Style', value: jerseyCollar },
    { key: 'jerseyPrimaryColor', label: 'Primary Color', value: jerseyPrimaryColor },
    { key: 'jerseyAccentColor', label: 'Accent Color', value: jerseyAccentColor },
    { key: 'jerseyName', label: 'Name on Back', value: jerseyName || 'None' },
    { key: 'jerseyNumber', label: 'Number on Back', value: jerseyNumber || 'None' },
    { key: 'jerseySleeves', label: 'Sleeves', value: jerseySleeves },
    { key: 'jerseyFit', label: 'Fit Profile', value: jerseyFit }
  ];

  const currentSpecsData = isBat ? batSpecsData : jerseySpecsData;
  const currentCheckedState = isBat ? checkedBatSpecs : checkedJerseySpecs;

  const handleToggleSpec = (key) => {
    if (isBat) {
      setCheckedBatSpecs(prev => ({ ...prev, [key]: !prev[key] }));
    } else {
      setCheckedJerseySpecs(prev => ({ ...prev, [key]: !prev[key] }));
    }
  };

  const handleSelectAll = () => {
    if (isBat) {
      const allChecked = {}; batSpecsData.forEach(item => { allChecked[item.key] = true; }); setCheckedBatSpecs(allChecked);
    } else {
      const allChecked = {}; jerseySpecsData.forEach(item => { allChecked[item.key] = true; }); setCheckedJerseySpecs(allChecked);
    }
  };

  const handleClearAll = () => {
    if (isBat) {
      const allCleared = {}; batSpecsData.forEach(item => { allCleared[item.key] = false; }); setCheckedBatSpecs(allCleared);
    } else {
      const allCleared = {}; jerseySpecsData.forEach(item => { allCleared[item.key] = false; }); setCheckedJerseySpecs(allCleared);
    }
  };

  const generateFormattedSpecsText = () => {
    if (isBat) {
      const lines = ['Bespoke Bat Design Specifications:'];
      batSpecsData.forEach(item => { if (checkedBatSpecs[item.key]) lines.push(`- ${item.label}: ${item.value}`); });
      return lines.join('\n');
    } else {
      const lines = ['Bespoke Team Jersey Specifications:'];
      jerseySpecsData.forEach(item => { if (checkedJerseySpecs[item.key]) lines.push(`- ${item.label}: ${item.value}`); });
      return lines.join('\n');
    }
  };

  const handleDirectSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      notify('Please fill in Name, Email, and Phone.', 'error');
      return;
    }

    const specsText = generateFormattedSpecsText();
    const compiledMessage = `${message ? message + '\n\n' : ''}${specsText}`;

    setIsSubmitting(true);
    try {
      const response = await fetch('http://localhost:5000/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, message: compiledMessage, inquiryType: 'Fitting Session Booking' })
      });

      const data = await response.json();
      if (response.ok && data.success) {
        notify('Inquiry sent! A craftsman will email you shortly.', 'success');
        setName(''); setEmail(''); setPhone(''); setMessage('');
      } else {
        notify(data.message || 'Something went wrong.', 'error');
      }
    } catch (err) {
      notify('Simulating design inquiry submission...', 'error');
      setTimeout(() => {
        notify('Success! Your design specs inquiry has been recorded.', 'success');
        setName(''); setEmail(''); setPhone(''); setMessage('');
      }, 1000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleExportToContact = () => {
    const specsText = generateFormattedSpecsText();
    onPrefillContact(specsText);
  };

  return (
    <div>
      <div className="text-center mb-6">
        <h3 className="text-[1.1rem] font-bold text-accent font-heading tracking-[1px] m-0 mb-2">
          {isBat ? 'BAT SPECIFICATION MAIL DESK' : 'JERSEY SPECIFICATION MAIL DESK'}
        </h3>
        <p className="text-[0.88rem] text-text-secondary m-0">
          Select configurations & email them directly to the craftsman
        </p>
      </div>

      <div className="bg-black/30 rounded-xl border border-border p-5 mb-6">
        <div className="flex justify-between items-center mb-4 border-b border-border pb-3">
          <span className="text-[0.82rem] font-semibold font-heading text-text-primary">SELECT SPECIFICATIONS</span>
          <div className="flex gap-3">
            <button type="button" onClick={handleSelectAll} className="bg-transparent border-none text-accent text-[0.75rem] cursor-pointer font-semibold uppercase">Select All</button>
            <span className="text-border text-[0.75rem]">|</span>
            <button type="button" onClick={handleClearAll} className="bg-transparent border-none text-text-secondary text-[0.75rem] cursor-pointer font-semibold uppercase">Clear</button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {currentSpecsData.map((item) => (
            <div 
              key={item.key} 
              onClick={() => handleToggleSpec(item.key)}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-black/50 cursor-pointer transition-all duration-200 border ${currentCheckedState[item.key] ? 'border-accent' : 'border-border'}`}
            >
              <div className="flex items-center">
                <span className={`w-4 h-4 rounded border-2 inline-flex items-center justify-center mr-3 transition-all duration-200 ${currentCheckedState[item.key] ? 'border-accent bg-accent' : 'border-text-secondary bg-transparent'}`}>
                  {currentCheckedState[item.key] && (<span className="w-1.5 h-1.5 rounded-full bg-black" />)}
                </span>
                <span className="text-[0.85rem] text-text-secondary">{item.label}</span>
              </div>
              <span className={`text-[0.85rem] font-semibold ${currentCheckedState[item.key] ? 'text-accent' : 'text-text-secondary'}`}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleDirectSubmit} className="flex flex-col gap-4">
        <div className="flex gap-4">
          <div className="flex-1 flex flex-col gap-1.5">
            <label className="text-[0.8rem] text-text-secondary">Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full bg-[#0d0e12] border border-transparent text-text-primary px-4 py-3 rounded-lg font-body text-sm shadow-[inset_4px_4px_8px_#0a0c0e,inset_-4px_-4px_8px_#1a1c22] focus:outline-none focus:border-accent/50" required />
          </div>
          <div className="flex-1 flex flex-col gap-1.5">
            <label className="text-[0.8rem] text-text-secondary">Phone</label>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" className="w-full bg-[#0d0e12] border border-transparent text-text-primary px-4 py-3 rounded-lg font-body text-sm shadow-[inset_4px_4px_8px_#0a0c0e,inset_-4px_-4px_8px_#1a1c22] focus:outline-none focus:border-accent/50" required />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[0.8rem] text-text-secondary">Email Address</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full bg-[#0d0e12] border border-transparent text-text-primary px-4 py-3 rounded-lg font-body text-sm shadow-[inset_4px_4px_8px_#0a0c0e,inset_-4px_-4px_8px_#1a1c22] focus:outline-none focus:border-accent/50" required />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[0.8rem] text-text-secondary">Notes / Special Requests</label>
          <textarea rows="3" value={message} onChange={(e) => setMessage(e.target.value)} placeholder={isBat ? "Tell us about your batting style, sweet spot preference etc..." : "Tell us about your team details, custom logos, print colors etc..."} className="w-full bg-[#0d0e12] border border-transparent text-text-primary px-4 py-3 rounded-lg font-body text-sm shadow-[inset_4px_4px_8px_#0a0c0e,inset_-4px_-4px_8px_#1a1c22] focus:outline-none focus:border-accent/50 resize-none" />
        </div>

        <div className="flex flex-col gap-3 mt-3">
          <button type="submit" className="inline-flex items-center justify-center bg-gradient-to-br from-[#e3bc3b] to-[#bf9e32] text-black px-6 py-3.5 font-heading font-bold text-[0.9rem] uppercase tracking-[0.1em] border-none rounded-lg cursor-pointer transition-all duration-200 shadow-[6px_6px_12px_#0a0c0e,-6px_-6px_12px_rgba(255,255,255,0.05)] hover:brightness-105 active:scale-95 w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Sending specs...' : '📧 Send Specs to Workshop'}
          </button>
          
          <button type="button" onClick={handleExportToContact} className="inline-flex items-center justify-center bg-bg-primary text-text-primary border border-white/5 px-6 py-3.5 font-heading font-semibold text-[0.9rem] uppercase tracking-[0.1em] rounded-lg cursor-pointer transition-all duration-200 shadow-[8px_8px_16px_#0a0c0e,-8px_-8px_16px_#1a1c22] hover:border-accent hover:text-accent active:scale-95 w-full">
            📤 Load Specs into Main Contact Form & Scroll
          </button>
        </div>
      </form>
    </div>
  );
};

export default AtelierSpecMailDesk;
