import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftAmplitude: number;
  driftFrequency: number;
  phase: number;
  opacity: number;
  warm: boolean;
}

export function FestiveSnowfall() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const flakeCount = width < 640 ? 48 : 88;
    const flakes: Flake[] = Array.from({ length: flakeCount }, (_, idx) => {
      const depth = Math.random();
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 1.1 + depth * 2.6,
        speedY: 0.35 + depth * 0.95,
        driftAmplitude: 0.25 + Math.random() * 0.65,
        driftFrequency: 0.004 + Math.random() * 0.008,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.24 + depth * 0.56,
        warm: idx % 7 === 0,
      };
    });

    const isDarkTheme = () =>
      document.documentElement.classList.contains('dark');

    const drawFrame = (time: number, animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const dark = isDarkTheme();

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        if (animate) {
          f.y += f.speedY;
          f.x += Math.sin(time * f.driftFrequency + f.phase) * f.driftAmplitude;

          if (f.y > height + f.radius * 2) {
            f.y = -f.radius * 2;
            f.x = Math.random() * width;
          }
          if (f.x > width + 12) {
            f.x = -12;
          } else if (f.x < -12) {
            f.x = width + 12;
          }
        }

        const alpha = dark ? f.opacity : f.opacity * 0.65;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);

        if (f.warm) {
          ctx.fillStyle = dark
            ? `rgba(230, 200, 110, ${alpha * 0.85})`
            : `rgba(180, 140, 38, ${alpha * 0.7})`;
        } else {
          ctx.fillStyle = dark
            ? `rgba(255, 253, 247, ${alpha})`
            : `rgba(155, 148, 134, ${alpha * 0.75})`;
        }

        ctx.fill();
      }
    };

    if (shouldReduceMotion) {
      drawFrame(0, false);
      const handleResizeStatic = () => {
        resize();
        drawFrame(0, false);
      };
      window.addEventListener('resize', handleResizeStatic);
      return () => {
        window.removeEventListener('resize', handleResizeStatic);
      };
    }

    const render = (time: number) => {
      drawFrame(time, true);
      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}
