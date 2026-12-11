import { useEffect, useRef } from 'react';
import { useMood } from '@/context/MoodContext';

interface FloatingOrb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  rgb: [number, number, number];
  alpha: number;
  phase: number;
}

interface ClickRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

const DREAMY_COLORS = ['#CDB4DB', '#FFC8DD', '#FFAFCC', '#BDE0FE', '#A2D2FF'];
const MYSTICAL_COLORS = ['#2a6f97', '#2c7da0', '#468faf', '#61a5c2', '#89c2d9', '#a9d6e5'];

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function EchoRippleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { mood, reducedMotion } = useMood();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDreamy = mood === 'dreamy';
    const palette = isDreamy ? DREAMY_COLORS : MYSTICAL_COLORS;
    const rgbPalette = palette.map(hexToRgb);

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const orbs: FloatingOrb[] = Array.from({ length: 16 }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      radius: 46 + Math.random() * 88,
      rgb: rgbPalette[idx % rgbPalette.length],
      alpha: isDreamy ? 0.36 + (idx % 3) * 0.06 : 0.22 + (idx % 3) * 0.04,
      phase: Math.random() * Math.PI * 2,
    }));

    const ripples: ClickRipple[] = [];
    const pointer = { x: width * 0.52, y: height * 0.36, active: false };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      const color = palette[Math.floor(Math.random() * palette.length)];
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 12,
        maxRadius: 260,
        alpha: isDreamy ? 0.72 : 0.52,
        color,
      });
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    let frameId = 0;
    let tick = 0;

    const renderFrame = () => {
      tick += 0.014;
      ctx.clearRect(0, 0, width, height);

      // Draw pure-hue drifting orbs (fade to rgba(r,g,b,0) so there is zero black/grey shade)
      for (const orb of orbs) {
        if (!prefersReduced) {
          orb.x += orb.vx + Math.sin(tick + orb.phase) * 0.22;
          orb.y += orb.vy + Math.cos(tick * 0.85 + orb.phase) * 0.22;

          if (pointer.active) {
            const dx = pointer.x - orb.x;
            const dy = pointer.y - orb.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 300 && dist > 1) {
              orb.x += (dx / dist) * 0.32;
              orb.y += (dy / dist) * 0.32;
            }
          }

          if (orb.x < -orb.radius) orb.x = width + orb.radius;
          if (orb.x > width + orb.radius) orb.x = -orb.radius;
          if (orb.y < -orb.radius) orb.y = height + orb.radius;
          if (orb.y > height + orb.radius) orb.y = -orb.radius;
        }

        const [r, g, b] = orb.rgb;
        ctx.save();
        const grad = ctx.createRadialGradient(
          orb.x,
          orb.y,
          orb.radius * 0.1,
          orb.x,
          orb.y,
          orb.radius,
        );
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${orb.alpha})`);
        grad.addColorStop(0.6, `rgba(${r}, ${g}, ${b}, ${orb.alpha * 0.55})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw pure-color concentric echo rings
      const centerX = pointer.active ? pointer.x : width * 0.64;
      const centerY = pointer.active ? pointer.y : height * 0.38;
      for (let i = 0; i < 4; i++) {
        const ringRadius = prefersReduced
          ? 70 + i * 48
          : ((tick * 36 + i * 52) % 210) + 26;
        const baseAlpha = isDreamy ? 0.54 : 0.34;
        const ringAlpha = Math.max(0, baseAlpha - ringRadius / (isDreamy ? 450 : 700));
        ctx.save();
        ctx.globalAlpha = ringAlpha;
        ctx.strokeStyle = palette[i % palette.length];
        ctx.lineWidth = isDreamy ? 2.1 : 1.6;
        ctx.beginPath();
        ctx.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Draw interactive click/tap ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 2.6;
        r.alpha *= 0.974;

        ctx.save();
        ctx.globalAlpha = r.alpha;
        ctx.strokeStyle = r.color;
        ctx.lineWidth = isDreamy ? 2.4 : 1.8;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();

        if (r.radius > 24) {
          ctx.globalAlpha = r.alpha * 0.55;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius * 0.62, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();

        if (r.radius >= r.maxRadius || r.alpha < 0.015) {
          ripples.splice(i, 1);
        }
      }

      if (!prefersReduced) {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [mood, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-95"
    />
  );
}
