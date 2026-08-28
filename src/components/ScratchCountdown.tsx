import { useEffect, useRef, useState } from 'react';

export default function ScratchCountdown() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Countdown timer logic
  useEffect(() => {
    const targetDate = new Date('2026-12-12T00:00:00').getTime();
    
    const updateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    };
    
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Scratch logic
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || isRevealed) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      // Fill with gold gradient
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#C49A52'); // Gold
      gradient.addColorStop(0.5, '#D8B66A');
      gradient.addColorStop(1, '#8A6D3B');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.font = '24px "Cormorant Garamond", serif';
      ctx.fillStyle = '#0D0B09';
      ctx.textAlign = 'center';
      ctx.fillText('Scratch to Reveal', canvas.width / 2, canvas.height / 2);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;

    const getMousePos = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
      return {
        x: clientX - rect.left,
        y: clientY - rect.top
      };
    };

    const scratch = (x: number, y: number) => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.lineWidth = 60; // Brush size

      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(x, y);
      ctx.stroke();

      lastX = x;
      lastY = y;
      
      checkReveal();
    };

    const checkReveal = () => {
      // Check every 100ms max to save performance
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let clearPixels = 0;
      const totalPixels = pixels.length / 4;
      
      // Sample pixels (every 32nd pixel) for speed
      for (let i = 3; i < pixels.length; i += 128) {
        if (pixels[i] === 0) clearPixels++;
      }
      
      if (clearPixels / (totalPixels / 32) > 0.4) {
        setIsRevealed(true);
        canvas.style.opacity = '0';
        canvas.style.transition = 'opacity 1s ease-out';
        setTimeout(() => canvas.remove(), 1000);
      }
    };

    const handleDown = (e: MouseEvent | TouchEvent) => {
      isDrawing = true;
      const pos = getMousePos(e);
      lastX = pos.x;
      lastY = pos.y;
    };

    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (!isDrawing) return;
      e.preventDefault(); // Prevent scrolling while scratching
      const pos = getMousePos(e);
      scratch(pos.x, pos.y);
    };

    const handleUp = () => {
      isDrawing = false;
    };

    canvas.addEventListener('mousedown', handleDown);
    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('mouseup', handleUp);
    canvas.addEventListener('mouseleave', handleUp);
    
    canvas.addEventListener('touchstart', handleDown, { passive: false });
    canvas.addEventListener('touchmove', handleMove, { passive: false });
    canvas.addEventListener('touchend', handleUp);
    canvas.addEventListener('touchcancel', handleUp);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousedown', handleDown);
      canvas.removeEventListener('mousemove', handleMove);
      canvas.removeEventListener('mouseup', handleUp);
      canvas.removeEventListener('mouseleave', handleUp);
      canvas.removeEventListener('touchstart', handleDown);
      canvas.removeEventListener('touchmove', handleMove);
      canvas.removeEventListener('touchend', handleUp);
      canvas.removeEventListener('touchcancel', handleUp);
    };
  }, [isRevealed]);

  // Rice grain animation
  useEffect(() => {
    if (!isRevealed) return;
    
    const createRice = () => {
      const container = containerRef.current;
      if (!container) return;
      
      for (let i = 0; i < 50; i++) {
        const rice = document.createElement('div');
        rice.style.position = 'absolute';
        rice.style.width = '4px';
        rice.style.height = '12px';
        rice.style.backgroundColor = '#FFF9F0';
        rice.style.borderRadius = '2px';
        rice.style.left = `${Math.random() * 100}%`;
        rice.style.top = `-20px`;
        rice.style.opacity = '0.8';
        rice.style.transform = `rotate(${Math.random() * 360}deg)`;
        rice.style.transition = `transform 3s linear, top 3s ease-in`;
        
        container.appendChild(rice);
        
        // Trigger animation
        setTimeout(() => {
          rice.style.top = '120%';
          rice.style.transform = `rotate(${Math.random() * 720}deg)`;
        }, 50);
        
        // Cleanup
        setTimeout(() => rice.remove(), 3000);
      }
    };
    
    createRice();
    const interval = setInterval(createRice, 800);
    setTimeout(() => clearInterval(interval), 5000); // Stop raining after 5 seconds
    
    return () => clearInterval(interval);
  }, [isRevealed]);

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto h-64 md:h-80 rounded-2xl overflow-hidden bg-white/5 backdrop-blur-md border border-gold/30 shadow-2xl flex items-center justify-center text-ivory">
      
      {/* Background mandala for the glass card */}
      <div className="absolute inset-0 opacity-10 bg-[url('/images/mandala.jpg')] bg-cover bg-center pointer-events-none mix-blend-screen" />
      
      {/* The Countdown Content */}
      <div className={`transition-all duration-1000 ${isRevealed ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <p className="text-[10px] uppercase tracking-[0.4em] text-gold mb-6 text-center">Countdown to Forever</p>
        <div className="flex justify-center gap-6 md:gap-12 text-center">
          <div>
            <div className="font-display text-4xl md:text-6xl mb-2">{timeLeft.days}</div>
            <div className="text-[9px] uppercase tracking-widest text-muted">Days</div>
          </div>
          <div>
            <div className="font-display text-4xl md:text-6xl mb-2">{timeLeft.hours}</div>
            <div className="text-[9px] uppercase tracking-widest text-muted">Hours</div>
          </div>
          <div>
            <div className="font-display text-4xl md:text-6xl mb-2">{timeLeft.minutes}</div>
            <div className="text-[9px] uppercase tracking-widest text-muted">Mins</div>
          </div>
          <div>
            <div className="font-display text-4xl md:text-6xl mb-2">{timeLeft.seconds}</div>
            <div className="text-[9px] uppercase tracking-widest text-muted">Secs</div>
          </div>
        </div>
      </div>

      {/* The Scratch Canvas */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
        style={{ zIndex: 10 }}
      />
    </div>
  );
}
