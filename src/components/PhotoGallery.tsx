export default function PhotoGallery() {
  const images = [
    '/images/wedding/frame-01.webp',
    '/images/wedding/frame-02.webp',
    '/images/wedding/frame-03.webp',
    '/images/wedding/frame-04.webp',
    '/images/wedding/frame-05.webp',
    '/images/wedding/frame-06.webp',
    '/images/wedding/frame-07.webp',
    '/images/wedding/frame-08.webp',
  ];

  // We duplicate the images array to create a seamless loop
  const loopImages = [...images, ...images];

  return (
    <section className="py-24 overflow-hidden bg-charcoal relative">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('/images/mandala.jpg')] bg-repeat pointer-events-none mix-blend-screen" />
      
      <div className="mb-16 text-center px-6 relative z-10">
        <p className="text-[10px] uppercase tracking-[0.4em] text-gold mb-6">Moments</p>
        <h2 className="font-display text-4xl md:text-5xl italic text-ivory">Captured in Time</h2>
      </div>

      <div className="relative w-full flex overflow-hidden group">
        <div className="flex w-max animate-marquee space-x-6 md:space-x-12 px-3 md:px-6">
          {loopImages.map((src, idx) => (
            <div 
              key={idx} 
              className="w-64 h-96 md:w-80 md:h-[30rem] flex-shrink-0 rounded-2xl overflow-hidden bg-white/5 backdrop-blur-sm border border-gold/20 shadow-2xl relative"
            >
              <img 
                src={src} 
                alt={`Wedding Moment ${idx + 1}`}
                className="absolute inset-0 w-full h-full object-cover opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-700" 
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
