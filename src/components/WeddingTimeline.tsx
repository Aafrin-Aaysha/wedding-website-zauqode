export default function WeddingTimeline() {
  const events = [
    { title: 'Haldi', date: '10 DEC', time: '9:00 AM', desc: 'Golden hands, laughter, and a blessing for the journey ahead.' },
    { title: 'Mehendi', date: '11 DEC', time: '4:00 PM', desc: 'A quiet afternoon where every detail becomes a memory.' },
    { title: 'Ceremony', date: '12 DEC', time: '7:30 PM', desc: 'Two families gathering for one beautiful beginning.' },
    { title: 'Reception', date: '13 DEC', time: '8:00 PM', desc: 'An evening of celebration and joy with loved ones.' },
  ];

  return (
    <section id="timeline" className="relative bg-charcoal text-ivory py-32 md:py-48 px-6">
      <div className="absolute inset-0 opacity-[0.05] bg-[url('/images/mandala.jpg')] bg-cover bg-center pointer-events-none mix-blend-screen" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <p className="mb-16 text-[10px] uppercase tracking-[0.4em] text-gold text-center">The Journey</p>
        
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-gold/50 to-transparent -translate-x-1/2" />
          
          <div className="space-y-16 md:space-y-24">
            {events.map((event, i) => (
              <div key={i} className={`flex flex-col md:flex-row items-start md:items-center relative ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-gold border-[3px] border-charcoal -translate-x-1/2 translate-y-6 md:translate-y-0 z-10 shadow-[0_0_15px_rgba(196,154,82,0.5)]" />
                
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-12">
                  <div className={`p-8 rounded-2xl bg-white/[0.03] backdrop-blur-md border border-gold/30 shadow-2xl hover:bg-white/[0.05] transition-colors ${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <div className={`flex flex-wrap gap-4 mb-4 text-[10px] tracking-[0.3em] uppercase text-gold ${i % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                      <span>{event.date}</span>
                      <span className="opacity-50">|</span>
                      <span>{event.time}</span>
                    </div>
                    <h3 className="font-display text-4xl mb-4 text-ivory">{event.title}</h3>
                    <p className="text-sm leading-relaxed text-white/60">{event.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
