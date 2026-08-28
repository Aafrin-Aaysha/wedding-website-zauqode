import { useCallback, useState } from 'react';
import WeddingScroll from './components/WeddingScroll';

const storyBeats = [
  { start: 0.05, end: 0.15, eyebrow: "The Beginning", title: "Every beautiful story begins with a moment.", align: "center" },
  { start: 0.20, end: 0.35, eyebrow: "The Rituals", title: "Tradition, family, and moments to remember.", align: "top" },
  { start: 0.40, end: 0.55, eyebrow: "The Sacred Fire", title: "Two lives, gathered around one sacred promise.", align: "bottom" },
  { start: 0.60, end: 0.75, eyebrow: "The Vows", title: "A promise made for all the years ahead.", align: "center" },
  { start: 0.80, end: 0.90, eyebrow: "Together", title: "Two hearts. One journey.", align: "bottom" },
  { start: 0.93, end: 1.0, eyebrow: "The Beginning of Forever", title: "Arjun & Ananya", isTitle: true, align: "center" },
];

const rituals = [
  ['/images/wedding/frame-02.webp', 'Haldi', '10 DEC', '9:00 AM', 'Golden hands, laughter, and a blessing for the journey ahead.'],
  ['/images/wedding/frame-04.webp', 'Mehendi', '11 DEC', '4:00 PM', 'A quiet afternoon where every detail becomes a memory.'],
  ['/images/wedding/frame-06.webp', 'Wedding Ceremony', '12 DEC', '7:30 PM', 'Two families gathering for one beautiful beginning.'],
  ['/images/wedding/frame-08.webp', 'Reception', '13 DEC', '8:00 PM', 'An evening of celebration and joy with loved ones.']
];

export default function App() {
  const [progress, setProgress] = useState(0);
  const [menu, setMenu] = useState(false);
  const update = useCallback((v: number) => setProgress(v), []);

  return (
    <div className="min-h-screen bg-charcoal text-ivory selection:bg-gold/40 overflow-x-clip">
      
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 px-6 py-6 md:px-12 flex justify-between items-center mix-blend-difference text-ivory">
        <a href="#top" className="font-display text-lg tracking-[0.3em] uppercase">A & A</a>
        <button onClick={() => setMenu(!menu)} className="text-[10px] tracking-[0.2em] uppercase hover:text-gold transition-colors">Menu</button>
      </header>

      {/* Navigation Menu */}
      <div className={`fixed inset-0 z-40 bg-charcoal/95 backdrop-blur-md transition-opacity duration-700 ${menu ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8 font-display text-4xl text-ivory">
          <a href="#cinematic" onClick={() => setMenu(false)} className="hover:text-gold transition-colors italic">01 The Beginning</a>
          <a href="#story" onClick={() => setMenu(false)} className="hover:text-gold transition-colors italic">02 Our Story</a>
          <a href="#rituals" onClick={() => setMenu(false)} className="hover:text-gold transition-colors italic">03 The Rituals</a>
          <a href="#details" onClick={() => setMenu(false)} className="hover:text-gold transition-colors italic">04 Wedding Details</a>
          <a href="#couple" onClick={() => setMenu(false)} className="hover:text-gold transition-colors italic">05 The Couple</a>
          <a href="#venue" onClick={() => setMenu(false)} className="hover:text-gold transition-colors italic">06 Venue</a>
          <a href="#rsvp" onClick={() => setMenu(false)} className="hover:text-gold transition-colors italic">07 RSVP</a>
        </div>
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

        {/* Transition into Our Story */}
        <section id="story" className="bg-ivory text-charcoal px-6 py-32 md:px-12 md:py-48 relative overflow-hidden w-full">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24 w-full">
            <div className="md:w-1/2 relative w-full">
              <div className="absolute -left-12 -top-12 w-24 h-24 border-l border-t border-gold/30 hidden md:block"></div>
              <p className="mb-8 text-[10px] uppercase tracking-[0.4em] text-terracotta">Our Story</p>
              <h2 className="font-display text-4xl leading-[1.1] md:text-6xl mb-8">From a simple beginning <br/><i className="text-terracotta">to a lifetime together.</i></h2>
              <p className="text-muted leading-relaxed max-w-md">Our story has been shaped by love, family, and the quiet magic of everyday moments. We are so excited to celebrate the start of this beautiful new chapter with you.</p>
              <div className="mt-12 w-12 h-[1px] bg-gold/50"></div>
            </div>
            <div className="md:w-1/2 w-full">
              <img src="/images/wedding/frame-01.webp" alt="Arjun and Ananya" className="w-full h-auto object-cover aspect-[4/5]" />
            </div>
          </div>
        </section>

        {/* 04 - The Rituals */}
        <section id="rituals" className="bg-charcoal text-ivory px-6 py-32 md:px-12 md:py-48 w-full">
          <div className="max-w-7xl mx-auto w-full">
            <p className="mb-16 text-[10px] uppercase tracking-[0.4em] text-gold text-center">The Rituals</p>
            <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full">
              {rituals.map(([image, title, date, time, desc], i) => (
                <article key={title} className="group relative aspect-[3/4] overflow-hidden border border-white/10 hover:border-gold/50 transition-colors duration-500 w-full">
                  <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-1000 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent opacity-90" />
                  <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
                    <span className="text-[10px] tracking-[0.3em] text-gold">0{i + 1}</span>
                    <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
                      <div className="flex justify-between items-baseline mb-4 border-b border-white/20 pb-4">
                        <span className="text-[10px] tracking-[0.2em]">{date}</span>
                        <span className="text-[10px] tracking-[0.2em] text-gold">{time}</span>
                      </div>
                      <h3 className="font-display text-3xl md:text-4xl mb-3">{title}</h3>
                      <p className="text-sm leading-6 text-white/60">{desc}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 05 - Save the Date / Wedding Details */}
        <section id="details" className="bg-ivory text-charcoal px-6 py-32 md:px-12 md:py-40 w-full">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 w-full">
            <div className="w-full">
              <p className="text-[10px] uppercase tracking-[0.4em] text-terracotta mb-8">Save the Date</p>
              <h2 className="font-display text-5xl leading-[0.9] md:text-7xl mb-8">12<br/>December<br/><i className="text-gold">2026</i></h2>
              <div className="w-16 h-[1px] bg-charcoal/20 mb-8"></div>
              <p className="text-muted leading-relaxed">
                Sri Venkateswara Temple Hall<br/>
                Hyderabad, Telangana
              </p>
              <button className="mt-10 border border-charcoal/30 px-8 py-4 text-[10px] uppercase tracking-[0.2em] hover:bg-charcoal hover:text-ivory transition-colors">
                View Location
              </button>
            </div>
            <div className="flex flex-col justify-center w-full">
              <div className="border-t border-charcoal/10 w-full">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-6 sm:py-8 border-b border-charcoal/10 w-full gap-4 sm:gap-0">
                  <span className="font-display text-3xl">Wedding Ceremony</span>
                  <div className="sm:text-right">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-terracotta">12 December</div>
                    <div className="text-sm text-muted">7:30 PM</div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-6 sm:py-8 border-b border-charcoal/10 w-full gap-4 sm:gap-0">
                  <span className="font-display text-3xl">Reception</span>
                  <div className="sm:text-right">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-terracotta">13 December</div>
                    <div className="text-sm text-muted">8:00 PM</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06 - Couple Reveal */}
        <section id="couple" className="relative h-screen min-h-[600px] flex items-center justify-center text-center overflow-hidden w-full">
          <img src="/images/wedding/frame-08.webp" alt="The Couple" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-charcoal/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/30" />
          <div className="relative z-10 px-6 w-full max-w-4xl">
            <p className="text-[10px] uppercase tracking-[0.4em] text-gold mb-8 md:mb-12">With Their Families</p>
            <h2 className="font-display text-6xl sm:text-7xl md:text-[8rem] leading-[0.9] mb-8 md:mb-12 text-ivory">Arjun<br/><i className="text-rose">& Ananya</i></h2>
            <p className="max-w-md mx-auto text-sm leading-loose text-white/80">
              Together with their families, they invite you to celebrate their beginning.
            </p>
          </div>
        </section>

        {/* 07 - RSVP */}
        <section id="rsvp" className="bg-wedding text-ivory px-6 py-24 md:py-40 text-center border-t border-white/10 w-full">
          <div className="max-w-4xl mx-auto w-full">
            <p className="text-[10px] uppercase tracking-[0.4em] text-rose mb-8 md:mb-10">We would love to celebrate with you</p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl leading-tight mb-12 md:mb-16 italic text-ivory">Be there for the <br/>beginning of forever.</h2>
            <button className="border border-gold px-10 md:px-12 py-4 md:py-5 text-[10px] uppercase tracking-[0.3em] hover:bg-gold hover:text-charcoal transition-all duration-300 hover:-translate-y-1 text-ivory">
              RSVP To Celebrate
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-charcoal text-center py-12 md:py-16 border-t border-white/5 w-full">
        <h3 className="font-display text-2xl italic mb-4 text-ivory">Arjun & Ananya</h3>
        <p className="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-2">12 · 12 · 2026</p>
        <p className="text-[9px] uppercase tracking-[0.3em] text-gold/60">With Love</p>
      </footer>
      
    </div>
  );
}
