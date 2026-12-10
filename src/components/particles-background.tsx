'use client';

import React, { useEffect, useRef } from 'react';

export function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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

    // Subtle floating lattice dust nodes in Volt Lime & Robinhood Green
    const particleCount = Math.min(28, Math.floor(width / 50));
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      pulseSpeed: number;
      isLime: boolean;
    }> = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        radius: Math.random() * 1.6 + 0.8,
        alpha: Math.random() * 0.35 + 0.1,
        pulseSpeed: Math.random() * 0.015 + 0.008,
        isLime: i % 2 === 0,
      });
    }

    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      // Signature subtle square tactical grid matching Quantum Hood
      const gridSize = 48;
      ctx.strokeStyle = 'rgba(204, 255, 0, 0.026)';
      ctx.lineWidth = 1;

      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const pulseAlpha = Math.max(
          0.08,
          p.alpha + Math.sin(frame * p.pulseSpeed) * 0.1
        );

        ctx.fillStyle = p.isLime
          ? `rgba(204, 255, 0, ${pulseAlpha})`
          : `rgba(0, 200, 5, ${pulseAlpha})`;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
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
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-[#040604]">
      <canvas ref={canvasRef} className="absolute inset-0 opacity-90" />

      {/* Subtle signature ambient green/lime top atmospheric glow */}
      <div className="absolute top-[-14%] left-1/2 -translate-x-1/2 w-[960px] h-[520px] bg-[#00C805]/[0.09] rounded-full blur-[180px]" />
      <div className="absolute top-[15%] right-[-10%] w-[520px] h-[520px] bg-[#CCFF00]/[0.04] rounded-full blur-[190px]" />
      <div className="absolute bottom-[-15%] left-[-10%] w-[560px] h-[560px] bg-[#00C805]/[0.05] rounded-full blur-[190px]" />
    </div>
  );
}
