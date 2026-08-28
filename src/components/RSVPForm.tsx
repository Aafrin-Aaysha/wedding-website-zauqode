export default function RSVPForm() {
  return (
    <section id="rsvp" className="relative bg-wedding text-ivory px-6 py-32 md:py-48 flex items-center justify-center overflow-hidden">
      {/* Mandala Background */}
      <div className="absolute inset-0 opacity-[0.08] bg-[url('/images/mandala.jpg')] bg-cover bg-center pointer-events-none mix-blend-screen" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />
      
      <div className="relative z-10 w-full max-w-2xl">
        <div className="text-center mb-16">
          <p className="text-[10px] uppercase tracking-[0.4em] text-gold mb-6">Join Us</p>
          <h2 className="font-display text-5xl md:text-7xl italic">RSVP</h2>
        </div>

        <form className="p-8 md:p-12 rounded-3xl bg-white/[0.05] backdrop-blur-xl border border-gold/30 shadow-[0_0_50px_rgba(0,0,0,0.3)] flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] mb-3 text-white/80 pl-4">Full Name</label>
            <input 
              type="text" 
              className="w-full bg-white/[0.05] border border-white/10 rounded-full px-6 py-4 text-sm text-ivory placeholder-white/30 focus:outline-none focus:border-gold/50 transition-colors backdrop-blur-sm"
              placeholder="e.g. Anjali Sharma"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] mb-3 text-white/80 pl-4">Attending?</label>
              <select className="w-full bg-white/[0.05] border border-white/10 rounded-full px-6 py-4 text-sm text-ivory focus:outline-none focus:border-gold/50 transition-colors backdrop-blur-sm appearance-none cursor-pointer">
                <option value="yes" className="bg-charcoal text-ivory">Joyfully Accepts</option>
                <option value="no" className="bg-charcoal text-ivory">Regretfully Declines</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] mb-3 text-white/80 pl-4">Number of Guests</label>
              <select className="w-full bg-white/[0.05] border border-white/10 rounded-full px-6 py-4 text-sm text-ivory focus:outline-none focus:border-gold/50 transition-colors backdrop-blur-sm appearance-none cursor-pointer">
                <option value="1" className="bg-charcoal text-ivory">1</option>
                <option value="2" className="bg-charcoal text-ivory">2</option>
                <option value="3" className="bg-charcoal text-ivory">3</option>
                <option value="4+" className="bg-charcoal text-ivory">4+</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] mb-3 text-white/80 pl-4">Message for the couple</label>
            <textarea 
              rows={3}
              className="w-full bg-white/[0.05] border border-white/10 rounded-3xl px-6 py-4 text-sm text-ivory placeholder-white/30 focus:outline-none focus:border-gold/50 transition-colors backdrop-blur-sm resize-none"
              placeholder="Wishing you both a lifetime of happiness..."
            />
          </div>

          <button className="mt-4 w-full relative group overflow-hidden rounded-full p-[1px]">
            <span className="absolute inset-0 bg-gradient-to-r from-gold via-ivory to-gold opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative bg-charcoal/80 backdrop-blur-sm rounded-full px-8 py-5 transition-all duration-500 group-hover:bg-charcoal/60">
              <span className="text-[10px] uppercase tracking-[0.3em] text-ivory font-bold">Send RSVP</span>
            </div>
          </button>
        </form>
      </div>
    </section>
  );
}
