import React, { useEffect, useRef } from "react";
import { useTheme } from "./ThemeContext";

/**
 * Lightweight 3D perspective neural polyhedron + starfield canvas.
 * Pauses automatically when scrolled out of view or under reduced motion.
 */
export default function Hero3DCanvas() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const colorsRef = useRef(theme);

  useEffect(() => {
    colorsRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isVisible = true;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    // Build 3D Fibonacci sphere vertices (42 nodes - super light & smooth)
    const NODE_COUNT = 42;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
      const y = 1 - (i / (NODE_COUNT - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      return {
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
        size: 1.8 + (i % 3) * 0.7,
      };
    });

    // Build edges between nearby 3D vertices
    const edges = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dz = nodes[i].z - nodes[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 0.72) {
          edges.push([i, j]);
        }
      }
    }

    // Floating depth dust particles (28 particles)
    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 73) % 200) / 100 - 1,
      y: ((i * 137) % 200) / 100 - 1,
      z: ((i * 53) % 100) / 100,
      speed: 0.001 + (i % 4) * 0.0005,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e) => {
      if (!width || !height) return;
      pointer.tx = (e.clientX / width - 0.5) * 0.6;
      pointer.ty = (e.clientY / height - 0.5) * 0.6;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let angleY = 0;
    let angleX = 0.25;

    const renderFrame = () => {
      if (isVisible) {
        const activeTheme = colorsRef.current;
        ctx.clearRect(0, 0, width, height);

        if (!reducedMotion) {
          angleY += 0.0032;
          pointer.x += (pointer.tx - pointer.x) * 0.04;
          pointer.y += (pointer.ty - pointer.y) * 0.04;
        }

        const rx = angleX + pointer.y;
        const ry = angleY + pointer.x;
        const cosX = Math.cos(rx);
        const sinX = Math.sin(rx);
        const cosY = Math.cos(ry);
        const sinY = Math.sin(ry);

        const sphereRadius = Math.min(width, height) * 0.34;
        const centerX = width >= 1024 ? width * 0.68 : width * 0.5;
        const centerY = height * 0.5;
        const fov = 520;

        // Draw subtle background particles
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (!reducedMotion) {
            p.z -= p.speed;
            if (p.z <= 0.05) p.z = 1;
          }
          const scale = 0.7 / (p.z + 0.3);
          const px = width * 0.5 + p.x * width * 0.55 * scale;
          const py = height * 0.5 + p.y * height * 0.55 * scale;
          const alpha = Math.max(0.08, (1 - p.z) * 0.45);
          ctx.fillStyle = `rgba(${activeTheme.canvasPrimary}, ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(px, py, Math.max(0.8, 2.2 * (1 - p.z)), 0, Math.PI * 2);
          ctx.fill();
        }

        // Project 3D sphere vertices
        const projected = nodes.map((n) => {
          const x1 = n.x * cosY - n.z * sinY;
          const z1 = n.x * sinY + n.z * cosY;
          const y2 = n.y * cosX - z1 * sinX;
          const z2 = n.y * sinX + z1 * cosX;

          const worldX = x1 * sphereRadius;
          const worldY = y2 * sphereRadius;
          const worldZ = z2 * sphereRadius;

          const perspective = fov / (fov + worldZ + sphereRadius * 0.8);
          return {
            sx: centerX + worldX * perspective,
            sy: centerY + worldY * perspective,
            z: worldZ,
            depth: (z2 + 1) * 0.5, // 0 back -> 1 front
            size: n.size * perspective,
          };
        });

        // Draw wireframe edges
        ctx.lineWidth = 1;
        for (let i = 0; i < edges.length; i++) {
          const a = projected[edges[i][0]];
          const b = projected[edges[i][1]];
          const avgDepth = (a.depth + b.depth) * 0.5;
          const alpha = 0.05 + (1 - avgDepth) * 0.24;
          const colorRgb = i % 2 === 0 ? activeTheme.canvasPrimary : activeTheme.canvasSecondary;
          ctx.strokeStyle = `rgba(${colorRgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }

        // Draw depth-sorted vertices
        const sorted = [...projected].sort((a, b) => b.z - a.z);
        for (let i = 0; i < sorted.length; i++) {
          const pt = sorted[i];
          const alpha = 0.18 + (1 - pt.depth) * 0.72;
          const rgb = i % 3 === 0 ? activeTheme.canvasSecondary : activeTheme.canvasPrimary;
          ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, Math.max(1.2, pt.size * 1.4), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-80"
    />
  );
}
