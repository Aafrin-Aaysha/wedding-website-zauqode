import { useCallback, useState } from 'react';
import WeddingScroll from './components/WeddingScroll';
import ScratchCountdown from './components/ScratchCountdown';
import WeddingTimeline from './components/WeddingTimeline';
import PhotoGallery from './components/PhotoGallery';
import RSVPForm from './components/RSVPForm';

const storyBeats = [
  { start: 0.05, end: 0.15, eyebrow: "The Beginning", title: "Every beautiful story begins with a moment.", align: "center" },
  { start: 0.20, end: 0.35, eyebrow: "The Rituals", title: "Tradition, family, and moments to remember.", align: "top" },
  { start: 0.40, end: 0.55, eyebrow: "The Sacred Fire", title: "Two lives, gathered around one sacred promise.", align: "bottom" },
  { start: 0.60, end: 0.75, eyebrow: "The Vows", title: "A promise made for all the years ahead.", align: "center" },
  { start: 0.80, end: 0.90, eyebrow: "Together", title: "Two hearts. One journey.", align: "bottom" },
  { start: 0.93, end: 1.0, eyebrow: "The Beginning of Forever", title: "Arjun & Ananya", isTitle: true, align: "center" },
];

export default function App() {
  const [progress, setProgress] = useState(0);
  const update = useCallback((v: number) => setProgress(v), []);

  return (
    <div className="min-h-screen bg-charcoal text-ivory selection:bg-gold/40 overflow-x-clip">
      
      {/* Subtle brand mark */}
      <div className="fixed top-6 left-6 md:top-12 md:left-12 z-50 mix-blend-difference pointer-events-none text-ivory">
        <span className="font-display text-lg tracking-[0.3em] uppercase">A & A</span>
      </div>

      <main>
        {/* 01 & 02 - Cinematic Story */}
        <WeddingScroll onProgressChange={update}>
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center p-6 md:p-16 w-full">
            {storyBeats.map((beat, i) => {
              const isActive = progress >= beat.start && progress <= beat.end;
              const opacity = isActive ? 1 : 0;
              const transform = isActive ? 'translateY(0)' : 'translateY(20px)';
              
              const alignClass = beat.align === 'top' 
                ? 'justify-start mt-32' 
                : beat.align === 'bottom' 
                  ? 'justify-end mb-32' 
                  : 'justify-center';

              return (
                <div 
                  key={i} 
                  className={`absolute inset-x-6 md:inset-x-12 top-0 bottom-0 flex flex-col items-center ${alignClass} text-center transition-all duration-1000 ease-out`}
                  style={{ opacity, transform }}
                >
                  <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-gold">{beat.eyebrow}</p>
                  {beat.isTitle ? (
                    <h2 className="font-display text-5xl leading-[0.9] text-ivory md:text-7xl md:leading-[0.8] italic">{beat.title}</h2>
                  ) : (
                    <h2 className="font-display text-3xl leading-[1.2] text-ivory md:text-5xl max-w-2xl">{beat.title}</h2>
                  )}
                </div>
              );
            })}
          </div>
          
          {/* Subtle Progress Indicator */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-center space-y-2 mix-blend-difference text-ivory opacity-50 md:right-10">
            <div className="w-[1px] h-24 bg-white/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full bg-ivory" style={{ height: `${progress * 100}%` }} />
            </div>
          </div>
        </WeddingScroll>

        {/* Scratch Countdown Reveal Section */}
        <section className="bg-charcoal px-6 py-24 relative overflow-hidden w-full border-b border-white/5">
          <ScratchCountdown />
        </section>

        {/* Our Story */}
        <section id="story" className="bg-ivory text-charcoal px-6 py-32 md:px-12 md:py-48 relative overflow-hidden w-full">
          {/* subtle gold mandala overlay for light theme */}
          <div className="absolute inset-0 opacity-[0.03] bg-[url('/images/mandala.jpg')] bg-cover bg-center pointer-events-none mix-blend-multiply" />
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24 w-full relative z-10">
            <div className="md:w-1/2 relative w-full">
              <div className="absolute -left-12 -top-12 w-24 h-24 border-l border-t border-gold/30 hidden md:block"></div>
              <p className="mb-8 text-[10px] uppercase tracking-[0.4em] text-terracotta">Our Story</p>
              <h2 className="font-display text-4xl leading-[1.1] md:text-6xl mb-8">From a simple beginning <br/><i className="text-terracotta">to a lifetime together.</i></h2>
              <p className="text-muted leading-relaxed max-w-md">Our story has been shaped by love, family, and the quiet magic of everyday moments. We are so excited to celebrate the start of this beautiful new chapter with you.</p>
              <div className="mt-12 w-12 h-[1px] bg-gold/50"></div>
            </div>
            <div className="md:w-1/2 w-full">
              <img src="/images/wedding/frame-01.webp" alt="Arjun and Ananya" className="w-full h-auto object-cover aspect-[4/5] rounded-tl-[100px] rounded-br-[100px] shadow-2xl" />
            </div>
          </div>
        </section>

        {/* Glassmorphism Timeline */}
        <WeddingTimeline />

        {/* Circular Photo Gallery */}
        <PhotoGallery />

        {/* Couple Reveal */}
        <section id="couple" className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-center overflow-hidden w-full">
          <img src="/images/wedding/frame-08.webp" alt="The Couple" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-charcoal/60" />
          <div className="relative z-10 px-6 w-full max-w-4xl">
            <p className="text-[10px] uppercase tracking-[0.4em] text-gold mb-8 md:mb-12">With Their Families</p>
            <h2 className="font-display text-6xl sm:text-7xl md:text-[8rem] leading-[0.9] mb-8 md:mb-12 text-ivory">Arjun<br/><i className="text-rose">& Ananya</i></h2>
          </div>
        </section>

        {/* Glassmorphism RSVP Form */}
        <RSVPForm />
      </main>

      {/* Footer */}
      <footer className="bg-charcoal text-center py-12 md:py-16 w-full relative">
        <h3 className="font-display text-2xl italic mb-4 text-ivory">Arjun & Ananya</h3>
        <p className="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-2">12 · 12 · 2026</p>
        <p className="text-[9px] uppercase tracking-[0.3em] text-gold/60">With Love</p>
      </footer>
      
    </div>
  );
}
