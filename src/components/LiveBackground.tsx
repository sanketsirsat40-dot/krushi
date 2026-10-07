import React, { useEffect, useRef, useState } from 'react';

interface LiveBackgroundProps {
  variant?: 'light' | 'dark' | 'mandi';
  particleCount?: number;
  interactive?: boolean;
}

export const LiveBackground: React.FC<LiveBackgroundProps> = ({
  variant = 'mandi',
  particleCount = 38,
  interactive = true
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isAtmosphereActive, setIsAtmosphereActive] = useState<boolean>(true);

  useEffect(() => {
    if (!isAtmosphereActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle representation for golden harvest / grain dust and glowing light motes
    interface Particle {
      x: number;
      y: number;
      radius: number;
      color: string;
      alpha: number;
      vx: number;
      vy: number;
      swaySpeed: number;
      swayOffset: number;
    }

    const colors = variant === 'dark'
      ? ['rgba(245, 158, 11, 0.7)', 'rgba(52, 211, 153, 0.6)', 'rgba(251, 191, 36, 0.5)', 'rgba(16, 185, 129, 0.6)']
      : variant === 'light'
      ? ['rgba(217, 119, 6, 0.4)', 'rgba(5, 150, 105, 0.35)', 'rgba(245, 158, 11, 0.3)', 'rgba(13, 148, 136, 0.3)']
      : ['rgba(251, 191, 36, 0.65)', 'rgba(52, 211, 153, 0.55)', 'rgba(245, 158, 11, 0.5)', 'rgba(110, 231, 183, 0.45)'];

    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.2 + 0.8,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.6 + 0.2,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -(Math.random() * 0.4 + 0.15), // gently drifts upward like grain motes in sunrise
        swaySpeed: Math.random() * 0.02 + 0.005,
        swayOffset: Math.random() * Math.PI * 2
      });
    }

    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.swayOffset += p.swaySpeed;
        p.x += Math.sin(p.swayOffset) * 0.4 + p.vx;
        p.y += p.vy;

        // Wrap around edges seamlessly
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isAtmosphereActive, particleCount, variant]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Dynamic ambient color glow gradients */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-orb-pulse pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-[32rem] h-[32rem] bg-amber-400/10 rounded-full blur-3xl animate-orb-pulse pointer-events-none [animation-delay:3s]" />
      <div className="absolute -bottom-32 left-1/4 w-[36rem] h-[36rem] bg-teal-500/10 rounded-full blur-3xl animate-orb-pulse pointer-events-none [animation-delay:5s]" />

      {/* Subtle organic mesh grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#059669_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />

      {/* Floating Canvas Particles */}
      {isAtmosphereActive && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
        />
      )}
    </div>
  );
};
