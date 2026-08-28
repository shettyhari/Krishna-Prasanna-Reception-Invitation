import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  maxOpacity: number;
  pulseSpeed: number;
  pulseDirection: number;
  color: string;
}

export const GoldenFloatingParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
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

    const particleColors = [
      '#B8892E',
      '#D4AF37',
      '#ECCF8D',
      '#F7F0E5',
      '#C89943'
    ];

    const count = Math.min(Math.floor(window.innerWidth / 30), 45);
    const particles: Particle[] = [];

    for (let i = 0; i < count; i++) {
      const maxOpacity = Math.random() * 0.55 + 0.15;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.2 + 0.6,
        speedX: (Math.random() - 0.5) * 0.35,
        speedY: -(Math.random() * 0.45 + 0.15), // Gently drift upwards
        opacity: Math.random() * maxOpacity,
        maxOpacity,
        pulseSpeed: Math.random() * 0.015 + 0.005,
        pulseDirection: Math.random() > 0.5 ? 1 : -1,
        color: particleColors[Math.floor(Math.random() * particleColors.length)]
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Update Position
        p.x += p.speedX;
        p.y += p.speedY;

        // Pulse Opacity
        p.opacity += p.pulseSpeed * p.pulseDirection;
        if (p.opacity >= p.maxOpacity) {
          p.opacity = p.maxOpacity;
          p.pulseDirection = -1;
        } else if (p.opacity <= 0.05) {
          p.opacity = 0.05;
          p.pulseDirection = 1;
        }

        // Wrap around boundaries
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        // Draw soft glowing particle
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.size * 2.5
        );
        gradient.addColorStop(0, p.color);
        gradient.addColorStop(0.4, p.color);
        gradient.addColorStop(1, 'transparent');

        ctx.fillStyle = gradient;
        ctx.globalAlpha = p.opacity;
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
        ctx.fill();

        // Extra sharp center core
        ctx.beginPath();
        ctx.fillStyle = '#FFF8E7';
        ctx.globalAlpha = Math.min(1, p.opacity * 1.5);
        ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-20 w-full h-full mix-blend-screen opacity-90"
    />
  );
};
