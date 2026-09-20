'use client';

import React, { useEffect, useRef } from 'react';

export function RobinBackground() {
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

    // Dynamic high-tech Zcash & Noir nodes
    const particleCount = Math.min(42, Math.floor(width / 32));
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      pulseSpeed: number;
      isShielded: boolean;
    }> = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 2.2 + 1,
        alpha: Math.random() * 0.5 + 0.2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        isShielded: i % 4 === 0,
      });
    }

    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      // Draw subtle cyber grid lines
      const gridSize = 60;
      ctx.strokeStyle = 'rgba(244, 183, 40, 0.018)';
      ctx.lineWidth = 1;
      
      const offsetX = (frame * 0.15) % gridSize;
      const offsetY = (frame * 0.15) % gridSize;

      for (let x = -gridSize + offsetX; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = -gridSize + offsetY; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const pulseAlpha = p.alpha + Math.sin(frame * p.pulseSpeed) * 0.15;

        // Draw particle (Zcash Gold or Privacy Emerald)
        ctx.fillStyle = p.isShielded 
          ? `rgba(0, 229, 153, ${Math.max(0.08, pulseAlpha)})`
          : `rgba(244, 183, 40, ${Math.max(0.06, pulseAlpha)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            ctx.strokeStyle = p.isShielded || p2.isShielded
              ? `rgba(0, 229, 153, ${0.1 * (1 - dist / 140)})`
              : `rgba(244, 183, 40, ${0.12 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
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
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-[#0a0908]">
      {/* Dynamic Canvas Node Grid */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-75" />

      {/* Cyber Ambient Radial Glows in Zcash Gold & Stealth Emerald */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[850px] h-[550px] bg-[#F4B728]/[0.06] rounded-full blur-[180px]" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-[#00E599]/[0.04] rounded-full blur-[200px]" />
      <div className="absolute top-[40%] right-[-10%] w-[550px] h-[550px] bg-[#F4B728]/[0.035] rounded-full blur-[170px]" />

      {/* Futuristic Floating Telemetry Crosshairs */}
      <div className="absolute top-24 left-8 text-[#F4B728]/30 font-mono text-[9px] tracking-widest hidden md:block select-none">
        [SYS_ZCASH_NETWORK // SHIELDED PRIVACY ACTIVE]
      </div>
      <div className="absolute top-24 right-8 text-[#F4B728]/30 font-mono text-[9px] tracking-widest hidden md:block select-none">
        [NOIR_WALLET_GATEWAY: ONLINE // 0-KNOWLEDGE]
      </div>
      <div className="absolute bottom-10 left-8 text-gray-600 font-mono text-[9px] tracking-widest hidden lg:block select-none">
        0x2025 :: ZEC-20 PROTOCOL SPEC // UTF-8 CALLDATA
      </div>
    </div>
  );
}
