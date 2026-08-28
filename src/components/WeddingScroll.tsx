import { useEffect, useRef } from 'react';

type Props = { onProgressChange?: (progress: number) => void };
const TOTAL_FRAMES = 397;
const CACHE_RADIUS = 60;
const INITIAL_PRELOAD = 40;
const CONCURRENCY = 6;
const src = (index: number) => `/frames-webp/frame_${String(index + 1).padStart(4, '0')}.webp`;
const clamp = (number: number) => Math.min(Math.max(number, 0), 1);

/** Canvas frame sequence with a rolling decoded-image cache and no image DOM nodes. */
export default function WeddingScroll({ onProgressChange }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
        image.onload = () => { loading.delete(index); if (!disposed) { frames.set(index, image); schedule(); load(); } };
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
      const ratio = Math.min(devicePixelRatio || 1, 2); const width = Math.round(canvas.clientWidth * ratio); const height = Math.round(canvas.clientHeight * ratio);
      if (!width || !height) return; if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
      const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
      const drawWidth = image.naturalWidth * scale; const drawHeight = image.naturalHeight * scale;
      ctx.fillStyle = '#0c0b09'; ctx.fillRect(0, 0, width, height);
      ctx.drawImage(image, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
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

  return <section ref={sectionRef} id="top" className="relative h-[500vh] bg-[#0c0b09]"><div className="sticky top-0 h-[100svh] overflow-hidden bg-[url('/images/wedding/frame-01.webp')] bg-cover bg-center"><canvas ref={canvasRef} role="img" aria-label="A cinematic wedding story" className="block h-full w-full" /><div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,7,5,.65),transparent_38%,rgba(8,7,5,.55))]" /><p className="pointer-events-none absolute bottom-9 left-1/2 -translate-x-1/2 text-[9px] uppercase tracking-[.46em] text-white/80">Begin the story · scroll</p></div></section>;
}
