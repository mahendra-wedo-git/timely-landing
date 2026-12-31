"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface IMatrixDrop {
  x: number;
  y: number;
  speed: number;
  length: number;
  isAccent: boolean;
  charIndex: number;
  opacity: number;
}

const MATRIX_GLYPHS = ["0", "1", "01", "10", ":", "•", "▸", "TIM", "24", "60", "⌘", "+"];

export const HeroMatrixBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const isDark = Boolean(resolvedTheme?.includes("dark"));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animationFrameId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    const cellSize = 36;
    let drops: IMatrixDrop[] = [];

    const initDrops = () => {
      const columns = Math.max(8, Math.floor(width / cellSize));
      drops = Array.from({ length: columns }, (_, col) => ({
        x: col * cellSize + cellSize / 2,
        y: -Math.random() * height,
        speed: 0.45 + Math.random() * 0.85,
        length: 5 + Math.floor(Math.random() * 7),
        isAccent: col % 5 === 0,
        charIndex: Math.floor(Math.random() * MATRIX_GLYPHS.length),
        opacity: 0.25 + Math.random() * 0.45,
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initDrops();
    };

    const drawStaticGrid = () => {
      const dotColor = isDark ? "rgba(148, 163, 184, 0.14)" : "rgba(100, 116, 139, 0.14)";
      const lineColor = isDark ? "rgba(148, 163, 184, 0.05)" : "rgba(100, 116, 139, 0.05)";

      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      for (let x = 0; x <= width; x += cellSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += cellSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      ctx.fillStyle = dotColor;
      for (let x = cellSize / 2; x < width; x += cellSize) {
        for (let y = cellSize / 2; y < height; y += cellSize) {
          ctx.beginPath();
          ctx.arc(x, y, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    let tick = 0;

    const render = () => {
      if (!isVisible) return;
      ctx.clearRect(0, 0, width, height);

      drawStaticGrid();

      if (!prefersReducedMotion) {
        tick += 1;
        ctx.font = '500 10px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        for (let i = 0; i < drops.length; i++) {
          const drop = drops[i];

          // Subtle vertical stream trail
          const trailHeight = drop.length * 22;
          const grad = ctx.createLinearGradient(drop.x, drop.y - trailHeight, drop.x, drop.y);
          const baseRgb = drop.isAccent ? "16, 185, 129" : "63, 118, 255";
          const maxAlpha = (isDark ? 0.34 : 0.24) * drop.opacity;

          grad.addColorStop(0, `rgba(${baseRgb}, 0)`);
          grad.addColorStop(0.75, `rgba(${baseRgb}, ${maxAlpha * 0.45})`);
          grad.addColorStop(1, `rgba(${baseRgb}, ${maxAlpha})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(drop.x, drop.y - trailHeight);
          ctx.lineTo(drop.x, drop.y);
          ctx.stroke();

          // Trailing matrix glyphs
          for (let j = 0; j < drop.length; j++) {
            const glyphY = drop.y - j * 22;
            if (glyphY < -12 || glyphY > height + 12) continue;
            const fade = (1 - j / drop.length) * drop.opacity;
            const alpha = (isDark ? 0.48 : 0.36) * fade;
            const glyph = MATRIX_GLYPHS[(drop.charIndex + j) % MATRIX_GLYPHS.length];
            ctx.fillStyle = `rgba(${baseRgb}, ${alpha})`;
            ctx.fillText(glyph, drop.x, glyphY);
          }

          // Luminous head node
          ctx.fillStyle = `rgba(${baseRgb}, ${isDark ? 0.75 : 0.55})`;
          ctx.beginPath();
          ctx.arc(drop.x, drop.y, 1.8, 0, Math.PI * 2);
          ctx.fill();

          drop.y += drop.speed;
          if (tick % 24 === 0 && Math.random() > 0.65) {
            drop.charIndex = (drop.charIndex + 1) % MATRIX_GLYPHS.length;
          }

          if (drop.y - trailHeight > height) {
            drop.y = -Math.random() * 140;
            drop.speed = 0.45 + Math.random() * 0.85;
          }
        }

        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    resize();

    const observer = new ResizeObserver(() => resize());
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        const nowVisible = Boolean(entry?.isIntersecting);
        if (nowVisible && !isVisible) {
          isVisible = true;
          if (!prefersReducedMotion) animationFrameId = window.requestAnimationFrame(render);
        } else {
          isVisible = nowVisible;
          if (!isVisible && animationFrameId) {
            window.cancelAnimationFrame(animationFrameId);
          }
        }
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(canvas);

    if (prefersReducedMotion) {
      render();
    } else {
      animationFrameId = window.requestAnimationFrame(render);
    }

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      visibilityObserver.disconnect();
    };
  }, [isDark]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        maskImage:
          "radial-gradient(ellipse 85% 75% at 50% 25%, black 35%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 85% 75% at 50% 25%, black 35%, transparent 100%)",
      }}
    >
      {/* Subtle Primary Brand Glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% -5%, rgba(63, 118, 255, 0.16), transparent 55%)",
        }}
      />
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
};
