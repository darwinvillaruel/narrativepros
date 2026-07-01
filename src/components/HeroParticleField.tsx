"use client";

import { RefObject, useEffect, useRef } from "react";

const PARTICLE_COUNT = 220;
const GOLD: [number, number, number] = [220, 185, 106];

interface Particle {
  x: number;
  y: number;
  idleAnchorX: number;
  idleAnchorY: number;
  seed: number;
  waveSlot: number;
  size: number;
}

export default function HeroParticleField({
  containerRef,
}: {
  containerRef: RefObject<HTMLElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !container || !ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let waveMidY = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];

    function makeParticles() {
      particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        idleAnchorX: Math.random() * width,
        idleAnchorY: Math.random() * height,
        seed: Math.random() * Math.PI * 2,
        waveSlot: i / PARTICLE_COUNT,
        size: 1.1 + Math.random() * 2.2,
      }));
    }

    function resize() {
      const rect = container!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeParticles();

      const headline = container!.querySelector("h1");
      waveMidY = headline
        ? headline.getBoundingClientRect().top -
          rect.top +
          headline.getBoundingClientRect().height / 2
        : height / 2;
    }
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const mouse = { x: width / 2, y: height / 2, active: false };

    function onMove(e: PointerEvent) {
      const rect = container!.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
      if (reduceMotion) step();
    }
    function onLeave() {
      mouse.active = false;
      if (reduceMotion) step();
    }
    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerleave", onLeave);

    let raf = 0;
    let t = 0;

    function step() {
      t += reduceMotion ? 0 : 0.018;
      ctx!.clearRect(0, 0, width, height);

      for (const p of particles) {
        let targetX: number;
        let targetY: number;

        if (mouse.active) {
          targetX = p.waveSlot * width;
          const dx = targetX - mouse.x;
          const spread = Math.max(width * 0.1, 110);
          const envelope = Math.exp(-(dx * dx) / (2 * spread * spread));
          const amplitude = 10 + envelope * (height * 0.32);
          targetY =
            waveMidY +
            Math.sin(targetX * 0.018 + t * 4.5 + p.seed) * amplitude;
        } else {
          targetX = p.idleAnchorX + Math.sin(t * 0.4 + p.seed) * 14;
          targetY = p.idleAnchorY + Math.cos(t * 0.35 + p.seed) * 14;
        }

        const ease = reduceMotion ? 1 : 0.07;
        p.x += (targetX - p.x) * ease;
        p.y += (targetY - p.y) * ease;

        const alpha = mouse.active ? 0.5 : 0.28;
        ctx!.beginPath();
        ctx!.fillStyle = `rgba(${GOLD[0]}, ${GOLD[1]}, ${GOLD[2]}, ${alpha})`;
        ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx!.fill();
      }

      if (!reduceMotion) raf = requestAnimationFrame(step);
    }

    step();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
