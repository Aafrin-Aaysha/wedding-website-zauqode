import { useEffect, useRef, useState, ReactNode } from 'react';

type Props = { 
  onProgressChange?: (progress: number) => void;
  children?: ReactNode;
};
const TOTAL_FRAMES = 397;
const CACHE_RADIUS = 60;
const INITIAL_PRELOAD = 40;
const CONCURRENCY = 6;
const src = (index: number) => `/frames-webp/frame_` + String(index + 1).padStart(4, '0') + `.webp`;
const clamp = (number: number) => Math.min(Math.max(number, 0), 1);

export default function WeddingScroll({ onProgressChange, children }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: false });
    if (!section || !canvas || !ctx) return;
    const frames = new Map<number, HTMLImageElement>();
    const queued = new Set<number>();
    const loading = new Set<number>();
    let queue: number[] = [];
    let raf = 0;
    let target = 0;
    let lastDrawn = -1;
    let direction = 1;
    let disposed = false;

    const schedule = () => { if (!raf) raf = requestAnimationFrame(render); };
    const enqueue = (index: number, priority = false) => {
      if (index < 0 || index >= TOTAL_FRAMES || frames.has(index) || queued.has(index) || loading.has(index)) return;
      queued.add(index); priority ? queue.unshift(index) : queue.push(index);
    };
    const load = () => {
      while (loading.size < CONCURRENCY && queue.length) {
        const index = queue.shift()!; queued.delete(index); loading.add(index);
        const image = new Image(); image.decoding = 'async';
        image.onload = () => { 
          loading.delete(index); 
          if (!disposed) { 
            frames.set(index, image); 
            if (index === 0 && !loaded) setLoaded(true);
            schedule(); 
            load(); 
          } 
        };
        image.onerror = () => { loading.delete(index); if (!disposed) load(); };
        image.src = src(index);
      }
    };
    const maintain = (next: number) => {
      direction = next === target ? direction : next > target ? 1 : -1; target = next;
      enqueue(target, true);
      for (let distance = 1; distance <= CACHE_RADIUS; distance += 1) {
        enqueue(target + distance * direction); enqueue(target - distance * direction);
      }
      for (let ahead = 1; ahead <= 15; ahead += 1) enqueue(target + (CACHE_RADIUS + ahead) * direction);
      frames.forEach((image, index) => { if (Math.abs(index - target) > CACHE_RADIUS + 15 && index !== lastDrawn) frames.delete(index); });
      load();
    };
    const nearest = () => {
      if (frames.has(target)) return target;
      for (let distance = 1; distance <= CACHE_RADIUS; distance += 1) {
        const ahead = target + distance * direction; const behind = target - distance * direction;
        if (frames.has(ahead)) return ahead; if (frames.has(behind)) return behind;
      } return -1;
    };
    const draw = (image: HTMLImageElement) => {
      const ratio = Math.min(devicePixelRatio || 1, 2); 
      const width = Math.round(canvas.clientWidth * ratio); 
      const height = Math.round(canvas.clientHeight * ratio);
      if (!width || !height) return; 
      if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
      
      const isDesktop = width > height;

      if (isDesktop) {
        // FAST LAYERED RENDER: No expensive ctx.filter
        const scaleBg = Math.max(width / image.naturalWidth, height / image.naturalHeight);
        const drawBgWidth = image.naturalWidth * scaleBg; 
        const drawBgHeight = image.naturalHeight * scaleBg;
        
        ctx.drawImage(image, (width - drawBgWidth) / 2, (height - drawBgHeight) / 2, drawBgWidth, drawBgHeight);
        
        // Darken the background to simulate depth instead of expensive blur
        ctx.fillStyle = 'rgba(13, 11, 9, 0.85)';
        ctx.fillRect(0, 0, width, height);

        const scaleFg = height / image.naturalHeight;
        const drawFgWidth = image.naturalWidth * scaleFg; 
        const drawFgHeight = image.naturalHeight * scaleFg;
        
        ctx.drawImage(image, (width - drawFgWidth) / 2, (height - drawFgHeight) / 2, drawFgWidth, drawFgHeight);
        
        // Vignette
        const gradient = ctx.createRadialGradient(width/2, height/2, height*0.4, width/2, height/2, width*0.7);
        gradient.addColorStop(0, 'rgba(0,0,0,0)');
        gradient.addColorStop(1, 'rgba(13, 11, 9, 0.7)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
      } else {
        const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
        const drawWidth = image.naturalWidth * scale; 
        const drawHeight = image.naturalHeight * scale;
        ctx.fillStyle = '#0D0B09'; 
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(image, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
      }
    };
    const render = () => {
      raf = 0; const rect = section.getBoundingClientRect(); const progress = clamp(-rect.top / Math.max(section.offsetHeight - innerHeight, 1));
      onProgressChange?.(progress); maintain(Math.round(progress * (TOTAL_FRAMES - 1)));
      const frame = nearest(); if (frame >= 0 && (frame !== lastDrawn || canvas.width === 0)) { draw(frames.get(frame)!); lastDrawn = frame; }
    };
    for (let index = 0; index < INITIAL_PRELOAD; index += 1) enqueue(index); load();
    const resize = () => { lastDrawn = -1; schedule(); }; const observer = new ResizeObserver(resize); observer.observe(section);
    addEventListener('scroll', schedule, { passive: true }); addEventListener('resize', resize, { passive: true }); schedule();
    return () => { disposed = true; if (raf) cancelAnimationFrame(raf); observer.disconnect(); removeEventListener('scroll', schedule); removeEventListener('resize', resize); frames.forEach((image) => { image.src = ''; }); };
  }, [onProgressChange]);

  return (
    <section ref={sectionRef} id="cinematic" className="relative h-[450vh] bg-charcoal">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-charcoal">
        <canvas ref={canvasRef} role="img" aria-label="A cinematic wedding story" className="block h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(13,11,9,.4),transparent_20%,transparent_80%,rgba(13,11,9,.9))]" />
        
        {children}

        <div className={`absolute inset-0 z-50 flex flex-col items-center justify-center bg-charcoal text-ivory transition-opacity duration-1000 ${loaded ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          <p className="font-display text-4xl mb-6">A & A</p>
          <p className="text-[10px] uppercase tracking-[0.4em] mb-8 text-gold">The beginning of forever</p>
          <div className="w-24 h-[1px] bg-white/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 h-full bg-gold animate-[pulse_1.5s_ease-in-out_infinite] w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
