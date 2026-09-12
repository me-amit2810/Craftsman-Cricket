import React, { useState } from 'react';

const VIDEOS = [
  {
    id: 'vid1',
    title: 'Bat Performance Test',
    subtitle: 'Field testing by professional batsman',
    duration: '0:14',
    thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&q=80',
    localThumbnail: '/craftsman-assets/WhatsApp Image 2026-07-15 at 1.35.43 PM.jpeg',
    videoUrl: '/craftsman-assets/WhatsApp Video 2026-07-15 at 1.35.28 PM.mp4'
  },
  {
    id: 'vid2',
    title: 'Cleft Pressing Process',
    subtitle: 'Workshop density pressing session',
    duration: '0:22',
    thumbnail: 'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=600&q=80',
    localThumbnail: '/craftsman-assets/WhatsApp Image 2026-07-14 at 2.34.18 PM.jpeg',
    videoUrl: '/craftsman-assets/WhatsApp Video 2026-07-15 at 1.34.20 PM.mp4'
  },
  {
    id: 'vid3',
    title: 'Edge Profile Shaping',
    subtitle: 'Master craftsman sweet spot calibration',
    duration: '0:18',
    thumbnail: 'https://images.unsplash.com/photo-1580629905303-faaa03bdaa86?w=600&q=80',
    localThumbnail: '/craftsman-assets/WhatsApp Image 2026-07-15 at 1.14.57 PM.jpeg',
    videoUrl: '/craftsman-assets/WhatsApp Video 2026-07-15 at 1.35.29 PM.mp4'
  }
];

const AtelierVideos = () => {
  const [hoveredVideoId, setHoveredVideoId] = useState(null);

  return (
    <section id="videos" className="py-[80px] bg-bg-secondary">
      <div className="max-w-[1400px] mx-auto px-6">
        
        <div className="text-center mb-[40px]">
          <div className="text-accent font-heading text-[0.85rem] font-semibold uppercase tracking-[0.2em] mb-4 block">Workshop</div>
          <h2 className="text-[3.5rem] uppercase">
            Behind the <span className="text-accent">Craft</span>
          </h2>
          <p className="text-text-secondary mt-5 text-[1.1rem]">
            Hover to watch our bats and workshop in action.
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[30px]">
          {VIDEOS.map(video => (
            <div 
              key={video.id} 
              className={`bg-[linear-gradient(145deg,#16181e,#13151a)] rounded-xl overflow-hidden cursor-pointer transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${hoveredVideoId === video.id ? 'border border-accent -translate-y-[5px] shadow-[0_10px_30px_rgba(212,175,55,0.15)]' : 'border border-border shadow-[8px_8px_16px_#0a0c0e,-8px_-8px_16px_#1a1c22]'}`}
              onMouseEnter={() => setHoveredVideoId(video.id)}
              onMouseLeave={() => setHoveredVideoId(null)}
              onTouchStart={() => setHoveredVideoId(prev => prev === video.id ? null : video.id)}
            >
              <div className="h-[220px] w-full bg-bg-primary relative overflow-hidden">
                {hoveredVideoId === video.id ? (
                  <video 
                    src={video.videoUrl} 
                    muted 
                    loop 
                    autoPlay 
                    playsInline 
                    className="w-full h-full object-cover block"
                  />
                ) : (
                  <div className="w-full h-full relative">
                    <img 
                      src={video.localThumbnail} 
                      alt={video.title}
                      onError={(e) => { e.target.src = video.thumbnail; }}
                      className="w-full h-full object-cover block brightness-60 contrast-110"
                    />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-[rgba(212,175,55,0.9)] flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-transform duration-200">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--color-bg-primary)" className="ml-1">
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </div>
                    <span className="absolute bottom-3 right-3 bg-black/80 px-2.5 py-1 rounded text-[0.75rem] text-accent font-bold tracking-[0.05em]">{video.duration}</span>
                  </div>
                )}
              </div>

              <div className="p-5">
                <h4 className="text-[1.2rem] font-heading text-text-primary mb-2">{video.title}</h4>
                <p className="text-[0.9rem] text-text-secondary">{video.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AtelierVideos;
