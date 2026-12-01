'use client';

import React, { useEffect, useRef } from 'react';

export type HeroVariant =
  | 'home'
  | 'services'
  | 'pricing'
  | 'about'
  | 'contact'
  | 'ecosystem'
  | 'work'
  | 'solutions'
  | 'industries'
  | 'blog'
  | 'careers'
  | 'brand'
  | 'legal'
  | 'faq';

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  baseRadius: number;
  colorType: 'primary' | 'secondary';
}

interface HeroCanvasProps {
  variant?: HeroVariant;
}

interface Palette {
  primary: string;
  secondary: string;
  line: string;
  mouseLine: string;
  shadowPrimary: string;
  shadowSecondary: string;
}

function getVariantPalette(variant: HeroVariant, isDark: boolean): Palette {
  if (isDark) {
    switch (variant) {
      case 'services':
        return {
          primary: 'rgba(251, 191, 36, ',
          secondary: 'rgba(228, 228, 231, ',
          line: 'rgba(251, 191, 36, ',
          mouseLine: 'rgba(228, 228, 231, ',
          shadowPrimary: '#fbbf24',
          shadowSecondary: '#fbbf24',
        };
      case 'pricing':
        return {
          primary: 'rgba(16, 185, 129, ',
          secondary: 'rgba(52, 211, 153, ',
          line: 'rgba(16, 185, 129, ',
          mouseLine: 'rgba(52, 211, 153, ',
          shadowPrimary: '#10B981',
          shadowSecondary: '#34D399',
        };
      case 'about':
        return {
          primary: 'rgba(245, 158, 11, ',
          secondary: 'rgba(212, 212, 216, ',
          line: 'rgba(245, 158, 11, ',
          mouseLine: 'rgba(212, 212, 216, ',
          shadowPrimary: '#F59E0B',
          shadowSecondary: '#e4e4e7',
        };
      case 'contact':
        return {
          primary: 'rgba(245, 158, 11, ',
          secondary: 'rgba(245, 158, 11, ',
          line: 'rgba(245, 158, 11, ',
          mouseLine: 'rgba(245, 158, 11, ',
          shadowPrimary: '#f59e0b',
          shadowSecondary: '#f59e0b',
        };
      case 'ecosystem':
        return {
          primary: 'rgba(212, 212, 216, ',
          secondary: 'rgba(245, 158, 11, ',
          line: 'rgba(212, 212, 216, ',
          mouseLine: 'rgba(245, 158, 11, ',
          shadowPrimary: '#e4e4e7',
          shadowSecondary: '#f59e0b',
        };
      case 'work':
        return {
          primary: 'rgba(245, 158, 11, ',
          secondary: 'rgba(217, 119, 6, ',
          line: 'rgba(245, 158, 11, ',
          mouseLine: 'rgba(217, 119, 6, ',
          shadowPrimary: '#f59e0b',
          shadowSecondary: '#e4e4e7',
        };
      case 'solutions':
        return {
          primary: 'rgba(228, 228, 231, ',
          secondary: 'rgba(161, 161, 170, ',
          line: 'rgba(228, 228, 231, ',
          mouseLine: 'rgba(161, 161, 170, ',
          shadowPrimary: '#e4e4e7',
          shadowSecondary: '#a1a1aa',
        };
      case 'industries':
        return {
          primary: 'rgba(228, 228, 231, ',
          secondary: 'rgba(228, 228, 231, ',
          line: 'rgba(228, 228, 231, ',
          mouseLine: 'rgba(228, 228, 231, ',
          shadowPrimary: '#fbbf24',
          shadowSecondary: '#e4e4e7',
        };
      case 'blog':
        return {
          primary: 'rgba(228, 228, 231, ',
          secondary: 'rgba(245, 158, 11, ',
          line: 'rgba(228, 228, 231, ',
          mouseLine: 'rgba(245, 158, 11, ',
          shadowPrimary: '#fbbf24',
          shadowSecondary: '#fbbf24',
        };
      case 'careers':
        return {
          primary: 'rgba(212, 212, 216, ',
          secondary: 'rgba(16, 185, 129, ',
          line: 'rgba(212, 212, 216, ',
          mouseLine: 'rgba(16, 185, 129, ',
          shadowPrimary: '#e4e4e7',
          shadowSecondary: '#10B981',
        };
      case 'brand':
        return {
          primary: 'rgba(245, 158, 11, ',
          secondary: 'rgba(228, 228, 231, ',
          line: 'rgba(245, 158, 11, ',
          mouseLine: 'rgba(228, 228, 231, ',
          shadowPrimary: '#f59e0b',
          shadowSecondary: '#e4e4e7',
        };
      case 'legal':
        return {
          primary: 'rgba(161, 161, 170, ',
          secondary: 'rgba(228, 228, 231, ',
          line: 'rgba(161, 161, 170, ',
          mouseLine: 'rgba(228, 228, 231, ',
          shadowPrimary: '#a1a1aa',
          shadowSecondary: '#fbbf24',
        };
      case 'faq':
        return {
          primary: 'rgba(245, 158, 11, ',
          secondary: 'rgba(245, 158, 11, ',
          line: 'rgba(245, 158, 11, ',
          mouseLine: 'rgba(245, 158, 11, ',
          shadowPrimary: '#f59e0b',
          shadowSecondary: '#fbbf24',
        };
      case 'home':
      default:
        return {
          primary: 'rgba(245, 158, 11, ',
          secondary: 'rgba(212, 212, 216, ',
          line: 'rgba(245, 158, 11, ',
          mouseLine: 'rgba(212, 212, 216, ',
          shadowPrimary: '#f59e0b',
          shadowSecondary: '#e4e4e7',
        };
    }
  }

  // Light Mode Palettes (Slightly deeper tones for rich contrast on light background)
  switch (variant) {
    case 'services':
      return {
        primary: 'rgba(217, 119, 6, ',
        secondary: 'rgba(245, 158, 11, ',
        line: 'rgba(217, 119, 6, ',
        mouseLine: 'rgba(245, 158, 11, ',
        shadowPrimary: '#d97706',
        shadowSecondary: '#f59e0b',
      };
    case 'pricing':
      return {
        primary: 'rgba(5, 150, 105, ',
        secondary: 'rgba(217, 119, 6, ',
        line: 'rgba(5, 150, 105, ',
        mouseLine: 'rgba(217, 119, 6, ',
        shadowPrimary: '#059669',
        shadowSecondary: '#d97706',
      };
    case 'about':
      return {
        primary: 'rgba(217, 119, 6, ',
        secondary: 'rgba(161, 161, 170, ',
        line: 'rgba(217, 119, 6, ',
        mouseLine: 'rgba(161, 161, 170, ',
        shadowPrimary: '#D97706',
        shadowSecondary: '#71717a',
      };
    case 'contact':
      return {
        primary: 'rgba(217, 119, 6, ',
        secondary: 'rgba(217, 119, 6, ',
        line: 'rgba(217, 119, 6, ',
        mouseLine: 'rgba(217, 119, 6, ',
        shadowPrimary: '#d97706',
        shadowSecondary: '#d97706',
      };
    case 'ecosystem':
      return {
        primary: 'rgba(161, 161, 170, ',
        secondary: 'rgba(217, 119, 6, ',
        line: 'rgba(161, 161, 170, ',
        mouseLine: 'rgba(217, 119, 6, ',
        shadowPrimary: '#71717a',
        shadowSecondary: '#d97706',
      };
    case 'work':
      return {
        primary: 'rgba(217, 119, 6, ',
        secondary: 'rgba(217, 119, 6, ',
        line: 'rgba(217, 119, 6, ',
        mouseLine: 'rgba(217, 119, 6, ',
        shadowPrimary: '#b45309',
        shadowSecondary: '#d97706',
      };
    case 'solutions':
      return {
        primary: 'rgba(217, 119, 6, ',
        secondary: 'rgba(161, 161, 170, ',
        line: 'rgba(217, 119, 6, ',
        mouseLine: 'rgba(161, 161, 170, ',
        shadowPrimary: '#d97706',
        shadowSecondary: '#71717a',
      };
    case 'industries':
      return {
        primary: 'rgba(180, 83, 9, ',
        secondary: 'rgba(180, 83, 9, ',
        line: 'rgba(180, 83, 9, ',
        mouseLine: 'rgba(180, 83, 9, ',
        shadowPrimary: '#b45309',
        shadowSecondary: '#b45309',
      };
    case 'blog':
      return {
        primary: 'rgba(217, 119, 6, ',
        secondary: 'rgba(217, 119, 6, ',
        line: 'rgba(217, 119, 6, ',
        mouseLine: 'rgba(217, 119, 6, ',
        shadowPrimary: '#d97706',
        shadowSecondary: '#d97706',
      };
    case 'careers':
      return {
        primary: 'rgba(161, 161, 170, ',
        secondary: 'rgba(5, 150, 105, ',
        line: 'rgba(161, 161, 170, ',
        mouseLine: 'rgba(5, 150, 105, ',
        shadowPrimary: '#71717a',
        shadowSecondary: '#059669',
      };
    case 'brand':
      return {
        primary: 'rgba(217, 119, 6, ',
        secondary: 'rgba(180, 83, 9, ',
        line: 'rgba(217, 119, 6, ',
        mouseLine: 'rgba(180, 83, 9, ',
        shadowPrimary: '#d97706',
        shadowSecondary: '#78350f',
      };
    case 'legal':
      return {
        primary: 'rgba(71, 85, 105, ',
        secondary: 'rgba(217, 119, 6, ',
        line: 'rgba(71, 85, 105, ',
        mouseLine: 'rgba(217, 119, 6, ',
        shadowPrimary: '#52525b',
        shadowSecondary: '#d97706',
      };
    case 'faq':
      return {
        primary: 'rgba(217, 119, 6, ',
        secondary: 'rgba(217, 119, 6, ',
        line: 'rgba(217, 119, 6, ',
        mouseLine: 'rgba(217, 119, 6, ',
        shadowPrimary: '#d97706',
        shadowSecondary: '#d97706',
      };
    case 'home':
    default:
      return {
        primary: 'rgba(217, 119, 6, ',
        secondary: 'rgba(161, 161, 170, ',
        line: 'rgba(217, 119, 6, ',
        mouseLine: 'rgba(161, 161, 170, ',
        shadowPrimary: '#d97706',
        shadowSecondary: '#71717a',
      };
  }
}

export default function HeroCanvas({ variant = 'home' }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let isDark = true;

    // Detect theme
    const checkTheme = () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      isDark = currentTheme !== 'light';
    };
    checkTheme();

    const themeObserver = new MutationObserver(() => {
      checkTheme();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    // Track mouse
    const mouse = {
      x: -9999,
      y: -9999,
      radius: 160,
      active: false,
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.touches[0].clientX - rect.left;
        mouse.y = e.touches[0].clientY - rect.top;
        mouse.active = true;
      }
    };

    const handleTouchEnd = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    // Initialize particles
    let particles: Particle[] = [];
    const count = typeof window !== 'undefined' && window.innerWidth < 768 ? 38 : 65;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);

      // Re-seed particles if empty
      if (particles.length === 0) {
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            z: Math.random() * 2 + 0.5,
            vx: (Math.random() - 0.5) * 0.42,
            vy: (Math.random() - 0.5) * 0.42,
            vz: (Math.random() - 0.5) * 0.005,
            baseRadius: Math.random() * 1.8 + 1.2,
            colorType: Math.random() > 0.48 ? 'primary' : 'secondary',
          });
        }
      }
    };

    resize();
    window.addEventListener('resize', resize);

    // Visibility observer to pause rendering when offscreen
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    }, { threshold: 0.05 });
    observer.observe(canvas);

    // Render loop
    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const palette = getVariantPalette(variant, isDark);

      // Update & Draw Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Move
        p.x += p.vx * p.z;
        p.y += p.vy * p.z;
        p.z += p.vz;

        if (p.z < 0.5) { p.z = 0.5; p.vz = -p.vz; }
        if (p.z > 2.5) { p.z = 2.5; p.vz = -p.vz; }

        // Wrap edges
        if (p.x < -30) p.x = width + 30;
        if (p.x > width + 30) p.x = -30;
        if (p.y < -30) p.y = height + 30;
        if (p.y > height + 30) p.y = -30;

        // Mouse interaction (gravity / soft repel)
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const force = (1 - dist / mouse.radius) * 0.8;
            p.x -= (dx / dist) * force * 2.5;
            p.y -= (dy / dist) * force * 2.5;

            // Connect particle to mouse
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            const mouseLineAlpha = (1 - dist / mouse.radius) * (isDark ? 0.35 : 0.14);
            ctx.strokeStyle = `${palette.mouseLine}${mouseLineAlpha})`;
            ctx.lineWidth = isDark ? 1 : 0.6;
            ctx.stroke();
          }
        }

        // Draw particle
        const r = isDark ? p.baseRadius * (p.z * 0.7) : p.baseRadius * (p.z * 0.45);
        const alpha = isDark
          ? Math.min((p.z - 0.4) * 0.65, 0.9)
          : Math.min((p.z - 0.4) * 0.28, 0.38);
        const pColor = p.colorType === 'primary' ? `${palette.primary}${alpha})` : `${palette.secondary}${alpha})`;

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = pColor;
        ctx.shadowColor = p.colorType === 'primary' ? palette.shadowPrimary : palette.shadowSecondary;
        ctx.shadowBlur = isDark ? 8 : 0;
        ctx.fill();
        ctx.shadowBlur = 0; // reset

        // Draw connections to nearby particles
        const maxDist = isDark ? 115 : 75;
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const cdx = p.x - p2.x;
          const cdy = p.y - p2.y;
          const dist = Math.sqrt(cdx * cdx + cdy * cdy);

          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * (isDark ? 0.22 : 0.08) * ((p.z + p2.z) / 4);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `${palette.line}${lineAlpha})`;
            ctx.lineWidth = isDark ? 0.85 : 0.5;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      observer.disconnect();
      themeObserver.disconnect();
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className="hero-interactive-canvas"
      aria-hidden="true"
    />
  );
}
