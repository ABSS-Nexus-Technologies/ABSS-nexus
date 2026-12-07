'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Minimize2,
  FileText,
  LayoutGrid,
  X,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Globe,
  Cpu,
  Layers,
  Lock,
  Activity,
  Rocket,
  ExternalLink,
  Code2,
  MonitorSmartphone,
  Server,
} from 'lucide-react';

interface SlideMeta {
  num: number;
  shortLabel: string;
  eyebrow: string;
  title: string;
  kicker?: string;
}

const SLIDES: SlideMeta[] = [
  { num: 1, shortLabel: 'Cover', eyebrow: 'Academic Project Presentation • 2025 – 2026', title: 'ABSS Nexus Technologies', kicker: 'Full-Stack Web Platform, Live Clinical Portal & Modular Business Ecosystem' },
  { num: 2, shortLabel: 'Problem & Solution', eyebrow: 'Chapter 01 • Context', title: 'Why We Built ABSS Nexus (Problems & Solutions)' },
  { num: 3, shortLabel: 'Objectives', eyebrow: 'Chapter 02 • Scope', title: 'Core Engineering Objectives & Deliverables' },
  { num: 4, shortLabel: 'Ecosystem', eyebrow: 'Chapter 03 • Architecture', title: 'ABSS Nexus 3-Pillar Ecosystem Overview' },
  { num: 5, shortLabel: 'Tech Stack', eyebrow: 'Chapter 04 • Engineering', title: 'Technology Stack & Production Tooling' },
  { num: 6, shortLabel: 'System Flow', eyebrow: 'Chapter 05 • Data Flow', title: 'System Architecture & Static-Edge Pipeline' },
  { num: 7, shortLabel: 'Web Modules', eyebrow: 'Chapter 06 • Platform', title: 'Core Website Modules & Commercial Engine' },
  { num: 8, shortLabel: 'Hospital Live', eyebrow: 'Chapter 07 • Live Proof', title: 'Live Clinical Portal: hospital.abssnexus.in' },
  { num: 9, shortLabel: 'Portfolio & Hub', eyebrow: 'Chapter 08 • Live Proof', title: 'Founder Showcase & IntenNexus Learning Hub' },
  { num: 10, shortLabel: 'Security & Trust', eyebrow: 'Chapter 09 • Governance', title: 'Security Safeguards, Validation & Trust Standards' },
  { num: 11, shortLabel: 'QA & Testing', eyebrow: 'Chapter 10 • Verification', title: 'Testing, Responsive QA & Build Verification' },
  { num: 12, shortLabel: 'Outcomes & Q&A', eyebrow: 'Conclusion • 2026 – 2027', title: 'Key Outcomes, Roadmap & Live Q&A' },
];

export default function PresentationPage() {
  const [current, setCurrent] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showGrid, setShowGrid] = useState(false);

  const prev = useCallback(() => setCurrent((c) => Math.max(0, c - 1)), []);
  const next = useCallback(() => setCurrent((c) => Math.min(SLIDES.length - 1, c + 1)), []);

  const toggleFullscreen = useCallback(() => {
    const el = document.getElementById('presentation-stage');
    if (!isFullscreen) {
      setIsFullscreen(true);
      if (el && !document.fullscreenElement && el.requestFullscreen) {
        el.requestFullscreen().catch(() => {});
      }
    } else {
      setIsFullscreen(false);
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  }, [isFullscreen]);

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        // Only sync exit if native fullscreen was exited via browser UI
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isFullscreen ? 'hidden' : '';
    document.documentElement.classList.toggle('presentation-fullscreen-active', isFullscreen);
    return () => {
      document.body.style.overflow = '';
      document.documentElement.classList.remove('presentation-fullscreen-active');
    };
  }, [isFullscreen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      } else if (e.key.toLowerCase() === 'g') {
        setShowGrid((g) => !g);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key === 'Escape') {
        if (showGrid) {
          setShowGrid(false);
        } else if (isFullscreen) {
          setIsFullscreen(false);
          if (document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
          }
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, toggleFullscreen, showGrid, isFullscreen]);

  const slide = SLIDES[current];
  const progressPct = ((current + 1) / SLIDES.length) * 100;

  return (
    <main style={{ padding: '24px 0 96px', background: 'linear-gradient(180deg, #fafaf9 0%, #f4f4f5 100%)', minHeight: 'calc(100vh - 80px)' }}>
      <style>{`
        .presentation-fullscreen-active header,
        .presentation-fullscreen-active footer,
        .presentation-fullscreen-active .abss-announcement-bar {
          display: none !important;
        }
      `}</style>
      <div className="bento-container" style={{ maxWidth: '1220px' }}>
        {/* Top Controls Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '14px',
            marginBottom: '18px',
            background: '#ffffff',
            border: '1px solid #e4e4e7',
            borderRadius: '16px',
            padding: '14px 20px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #18181b 0%, #27272a 100%)',
                border: '1px solid #d97706',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fbbf24',
                fontWeight: 800,
                fontSize: '0.9rem',
              }}
            >
              {String(slide.num).padStart(2, '0')}
            </div>
            <div>
              <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#b45309', letterSpacing: '0.09em', textTransform: 'uppercase' }}>
                Interactive Keynote Deck &bull; {SLIDES.length} Slides
              </span>
              <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.15rem, 2vw, 1.45rem)', margin: '1px 0 0', color: '#18181b', fontWeight: 800 }}>
                ABSS Nexus Technologies &mdash; College Viva Presentation
              </h1>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              type="button"
              onClick={() => setShowGrid((g) => !g)}
              className="bento-btn-glass"
              style={{
                padding: '8px 14px',
                fontSize: '0.84rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
                background: showGrid ? '#fef3c7' : undefined,
                borderColor: showGrid ? '#d97706' : undefined,
              }}
            >
              <LayoutGrid size={15} />
              <span>All Slides (G)</span>
            </button>
            <a
              href="/ABSS_NEXUS_COLLEGE_PPT.pptx?v=3"
              download="ABSS_Nexus_College_Presentation_2026.pptx"
              className="bento-btn-primary"
              style={{ padding: '8px 15px', fontSize: '0.84rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <Download size={15} />
              <span>Download .PPTX</span>
            </a>
            <Link
              href="/report"
              className="bento-btn-glass"
              style={{ padding: '8px 14px', fontSize: '0.84rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <FileText size={15} />
              <span>Official Report</span>
            </Link>
            <button
              type="button"
              onClick={toggleFullscreen}
              className="bento-btn-glass"
              style={{ padding: '8px 14px', fontSize: '0.84rem', display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
            >
              {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              <span>{isFullscreen ? 'Exit' : 'Present (F)'}</span>
            </button>
          </div>
        </div>

        {/* Slide Overview Grid Drawer */}
        {showGrid && (
          <div
            style={{
              marginBottom: '18px',
              background: '#18181b',
              borderRadius: '18px',
              padding: '20px',
              border: '1px solid #3f3f46',
              boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span style={{ color: '#fbbf24', fontWeight: 700, fontSize: '0.88rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Jump to Any Slide (1 &ndash; 12)
              </span>
              <button
                type="button"
                onClick={() => setShowGrid(false)}
                style={{ background: 'transparent', border: 'none', color: '#a1a1aa', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.84rem' }}
              >
                <X size={16} /> Close
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))', gap: '10px' }}>
              {SLIDES.map((s, idx) => {
                const active = idx === current;
                return (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => {
                      setCurrent(idx);
                      setShowGrid(false);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      border: active ? '2px solid #fbbf24' : '1px solid #3f3f46',
                      background: active ? 'rgba(217, 119, 6, 0.18)' : '#27272a',
                      cursor: 'pointer',
                      color: '#fafafa',
                    }}
                  >
                    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#fbbf24', marginBottom: '4px' }}>
                      SLIDE {String(s.num).padStart(2, '0')}
                    </div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ffffff', lineHeight: 1.3 }}>
                      {s.shortLabel}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Main 16:9 Slide Stage (Cinema Framed in Fullscreen) */}
        <div
          id="presentation-stage"
          style={{
            borderRadius: isFullscreen ? '0px' : '22px',
            overflow: isFullscreen ? 'auto' : 'hidden',
            border: isFullscreen ? 'none' : '1px solid #d4d4d8',
            boxShadow: isFullscreen ? 'none' : '0 28px 70px rgba(24, 24, 27, 0.14)',
            background: isFullscreen
              ? 'radial-gradient(circle at 50% 0%, rgba(217, 119, 6, 0.14) 0%, #09090b 65%)'
              : current === 0 || current === 11
              ? '#121215'
              : '#ffffff',
            height: isFullscreen ? '100vh' : 'auto',
            minHeight: isFullscreen ? '100vh' : '610px',
            padding: isFullscreen ? '24px 32px' : '0px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: isFullscreen ? 'center' : 'space-between',
            alignItems: 'center',
            position: isFullscreen ? 'fixed' : 'relative',
            inset: isFullscreen ? 0 : undefined,
            width: isFullscreen ? '100vw' : undefined,
            zIndex: isFullscreen ? 2147483647 : undefined,
          }}
        >
          {/* Fullscreen Slide Grid Overlay (Modal so it never pushes presenter bar offscreen) */}
          {isFullscreen && showGrid && (
            <div
              onClick={() => setShowGrid(false)}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 2147483647,
                background: 'rgba(9, 9, 11, 0.85)',
                backdropFilter: 'blur(8px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px',
              }}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                style={{
                  width: '100%',
                  maxWidth: '980px',
                  maxHeight: '88vh',
                  overflowY: 'auto',
                  background: '#18181b',
                  borderRadius: '18px',
                  padding: '22px',
                  border: '1px solid #3f3f46',
                  boxShadow: '0 24px 70px rgba(0,0,0,0.65)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <span style={{ color: '#fbbf24', fontWeight: 700, fontSize: '0.88rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    Jump to Any Slide (1 &ndash; 12)
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowGrid(false)}
                    style={{ background: 'transparent', border: 'none', color: '#a1a1aa', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.84rem' }}
                  >
                    <X size={16} /> Close
                  </button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))', gap: '10px' }}>
                  {SLIDES.map((s, idx) => {
                    const active = idx === current;
                    return (
                      <button
                        key={s.num}
                        type="button"
                        onClick={() => {
                          setCurrent(idx);
                          setShowGrid(false);
                        }}
                        style={{
                          textAlign: 'left',
                          padding: '12px 14px',
                          borderRadius: '10px',
                          border: active ? '2px solid #fbbf24' : '1px solid #3f3f46',
                          background: active ? 'rgba(217, 119, 6, 0.22)' : '#27272a',
                          cursor: 'pointer',
                          color: '#fafafa',
                        }}
                      >
                        <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#fbbf24', marginBottom: '3px' }}>
                          SLIDE {String(s.num).padStart(2, '0')}
                        </div>
                        <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#ffffff' }}>{s.shortLabel}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Inner Slide Canvas */}
          <div
            style={{
              width: '100%',
              maxWidth: isFullscreen ? '1280px' : '100%',
              borderRadius: isFullscreen ? '20px' : '0px',
              overflow: 'hidden',
              border: isFullscreen ? '1px solid #27272a' : 'none',
              boxShadow: isFullscreen ? '0 32px 90px rgba(0,0,0,0.65)' : 'none',
              background: current === 0 || current === 11 ? '#121215' : '#ffffff',
              minHeight: isFullscreen ? '640px' : '610px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              flex: isFullscreen ? '0 1 auto' : 1,
            }}
          >
          {/* Top Progress Bar */}
          <div style={{ height: '4px', width: '100%', background: current === 0 || current === 11 ? '#27272a' : '#f4f4f5' }}>
            <div
              style={{
                height: '100%',
                width: `${progressPct}%`,
                background: 'linear-gradient(90deg, #d97706 0%, #fbbf24 100%)',
                transition: 'width 0.3s ease',
              }}
            />
          </div>

          {/* Standard Dark Header for Content Slides (Slides 2 - 11) */}
          {current !== 0 && current !== 11 && (
            <div
              style={{
                background: 'linear-gradient(135deg, #18181b 0%, #27272a 100%)',
                padding: '20px 36px',
                borderBottom: '3px solid #d97706',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#fbbf24', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  {slide.eyebrow}
                </div>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.3rem, 2.3vw, 1.8rem)', fontWeight: 800, color: '#ffffff', margin: '3px 0 0' }}>
                  {slide.title}
                </h2>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span
                  style={{
                    background: 'rgba(251, 191, 36, 0.14)',
                    border: '1px solid rgba(251, 191, 36, 0.35)',
                    color: '#fbbf24',
                    padding: '5px 12px',
                    borderRadius: '999px',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                  }}
                >
                  {String(slide.num).padStart(2, '0')} / {SLIDES.length}
                </span>
              </div>
            </div>
          )}

          {/* SLIDE BODY */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {/* SLIDE 1: EXECUTIVE COVER */}
            {current === 0 && (
              <div
                style={{
                  padding: '44px 48px',
                  flex: 1,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                  gap: '36px',
                  alignItems: 'center',
                  background: 'radial-gradient(circle at 85% 20%, rgba(217, 119, 6, 0.22) 0%, rgba(18, 18, 21, 0) 55%), #121215',
                  color: '#fafafa',
                }}
              >
                <div>
                  <img
                    src="/assets/images/logo/abss-nexus-official-logo-dark.png"
                    alt="ABSS Nexus Logo"
                    style={{ height: '54px', width: 'auto', marginBottom: '26px' }}
                  />
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: 'rgba(251, 191, 36, 0.12)',
                      border: '1px solid rgba(251, 191, 36, 0.35)',
                      color: '#fbbf24',
                      padding: '6px 14px',
                      borderRadius: '999px',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      marginBottom: '16px',
                    }}
                  >
                    <Sparkles size={14} />
                    <span>{slide.eyebrow}</span>
                  </div>
                  <h2
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: 'clamp(2.2rem, 4vw, 3.35rem)',
                      fontWeight: 900,
                      margin: '0 0 14px',
                      lineHeight: 1.08,
                      color: '#ffffff',
                    }}
                  >
                    {slide.title}
                  </h2>
                  <p style={{ fontSize: '1.12rem', color: '#d4d4d8', lineHeight: 1.55, margin: '0 0 28px', maxWidth: '560px' }}>
                    {slide.kicker}
                  </p>

                  {/* 4 Key Proof Metrics */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(130px, 1fr))', gap: '12px', marginBottom: '26px' }}>
                    {[
                      { val: '86+', lbl: 'Static Export Routes' },
                      { val: '3 Live', lbl: 'Production Domains' },
                      { val: '5 Core', lbl: 'Client Services' },
                      { val: '₹7,999+', lbl: 'Transparent Pricing' },
                    ].map((m) => (
                      <div
                        key={m.lbl}
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.12)',
                          borderRadius: '12px',
                          padding: '12px 14px',
                        }}
                      >
                        <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fbbf24' }}>{m.val}</div>
                        <div style={{ fontSize: '0.78rem', color: '#a1a1aa' }}>{m.lbl}</div>
                      </div>
                    ))}
                  </div>

                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '16px' }}>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff' }}>
                      Presented By: Shubham Kumar &bull; Founder &amp; Full-Stack Developer
                    </div>
                    <div style={{ fontSize: '0.86rem', color: '#fbbf24', marginTop: '3px' }}>
                      Jaipur, Rajasthan, India &bull; abssnexus.in &bull; +91 76888 99205
                    </div>
                  </div>
                </div>

                {/* Right Brand Visual Card */}
                <div
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(251, 191, 36, 0.25)',
                    borderRadius: '18px',
                    padding: '16px',
                    boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
                  }}
                >
                  <img
                    src="/assets/images/abss-nexus-3d-branding-mockup.jpg"
                    alt="ABSS Nexus 3D Brand Identity"
                    style={{ width: '100%', height: 'auto', borderRadius: '12px', display: 'block', objectFit: 'cover' }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px', fontSize: '0.8rem', color: '#d4d4d8' }}>
                    <span>Next.js 16.4 &bull; React 19 &bull; TypeScript 7</span>
                    <span style={{ color: '#10b981', fontWeight: 700 }}>● Production Live</span>
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 2: PROBLEM VS SOLUTION MATRIX (USER-FRIENDLY) */}
            {current === 1 && (
              <div style={{ padding: '22px 36px 28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '12px', padding: '11px 16px', fontSize: '0.9rem', color: '#78350f', fontWeight: 600 }}>
                  In simple words: Local businesses, clinics, and students need reliable digital tools without confusing tech jargon or heavy fees.
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
                  <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '16px', padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                      <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: '#fee2e2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <AlertTriangle size={18} />
                      </div>
                      <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800, color: '#991b1b' }}>Everyday Challenges People Face</h3>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {[
                        { title: '1. Expensive Agencies', desc: 'Small shops and coaching centers are quoted huge fees just for a simple website.' },
                        { title: '2. Manual Paperwork & Registers', desc: 'Clinics still manage patient appointments, records, and bills on paper or messy sheets.' },
                        { title: '3. Slow & Confusing Websites', desc: 'Many old sites load slowly on phones, hide pricing, and make contacting hard.' },
                        { title: '4. No Real Project Practice', desc: 'College students learn theory in class, but rarely get to build and launch live websites.' },
                      ].map((item) => (
                        <div key={item.title} style={{ background: '#ffffff', border: '1px solid #fecaca', borderRadius: '10px', padding: '11px 14px' }}>
                          <div style={{ fontWeight: 700, color: '#18181b', fontSize: '0.92rem' }}>{item.title}</div>
                          <div style={{ color: '#52525b', fontSize: '0.84rem', marginTop: '2px', lineHeight: 1.45 }}>{item.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '16px', padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                      <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: '#d1fae5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <CheckCircle2 size={18} />
                      </div>
                      <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800, color: '#065f46' }}>How ABSS Nexus Makes It Easy</h3>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {[
                        { title: '1. Fast, Mobile-First Websites', desc: 'Clean Next.js websites that open quickly on every phone and laptop without bloat.' },
                        { title: '2. Ready-to-Use Hospital Portal', desc: 'A live Hospital System (hospital.abssnexus.in) for doctors, staff, pharmacy, and patients.' },
                        { title: '3. Clear & Honest Pricing', desc: 'Simple starter plans from ₹7,999 with an instant Cost Calculator and easy step payments.' },
                        { title: '4. Learn by Building (IntenNexus)', desc: 'Our intennexus.com hub helps students practice coding on real live projects.' },
                      ].map((item) => (
                        <div key={item.title} style={{ background: '#ffffff', border: '1px solid #a7f3d0', borderRadius: '10px', padding: '11px 14px' }}>
                          <div style={{ fontWeight: 700, color: '#18181b', fontSize: '0.92rem' }}>{item.title}</div>
                          <div style={{ color: '#52525b', fontSize: '0.84rem', marginTop: '2px', lineHeight: 1.45 }}>{item.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 3: 5-PILLAR OBJECTIVES */}
            {current === 2 && (
              <div style={{ padding: '28px 36px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
                {[
                  {
                    num: '01',
                    icon: <Globe size={20} />,
                    title: 'Multi-Route Platform',
                    desc: 'Build and statically export 86+ pre-rendered routes covering Services, Work, Pricing, About, Trust, and Report.',
                    badge: 'Next.js 16 SSG',
                  },
                  {
                    num: '02',
                    icon: <Activity size={20} />,
                    title: 'Live Clinical Software',
                    desc: 'Deploy a multi-role Hospital Management System with Admin Command Center, Patient & Pharmacy portals.',
                    badge: 'hospital.abssnexus.in',
                  },
                  {
                    num: '03',
                    icon: <Layers size={20} />,
                    title: 'Transparent Pricing Engine',
                    desc: 'Provide unified INR/USD packages (₹7,999 – ₹49,999+) and interactive Project Cost Estimator.',
                    badge: '50 / 30 / 20 Billing',
                  },
                  {
                    num: '04',
                    icon: <Code2 size={20} />,
                    title: 'Reliable Lead Pipeline',
                    desc: 'Implement Zod-validated /api/contact endpoint with Resend API plus WhatsApp & Email static fallback.',
                    badge: 'Zero Lost Leads',
                  },
                  {
                    num: '05',
                    icon: <ShieldCheck size={20} />,
                    title: 'Governance & Academic Docs',
                    desc: 'Publish /trust verification, Privacy/Terms policies, A4-printable /report, and this /presentation deck.',
                    badge: 'Full Transparency',
                  },
                ].map((obj) => (
                  <div
                    key={obj.num}
                    style={{
                      background: '#fafafa',
                      border: '1px solid #e4e4e7',
                      borderTop: '4px solid #d97706',
                      borderRadius: '14px',
                      padding: '20px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '12px',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#fef3c7', color: '#b45309', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {obj.icon}
                        </div>
                        <span style={{ fontSize: '1.3rem', fontWeight: 900, color: '#d4d4d8' }}>{obj.num}</span>
                      </div>
                      <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#18181b', margin: '0 0 8px' }}>{obj.title}</h3>
                      <p style={{ fontSize: '0.86rem', color: '#52525b', lineHeight: 1.5, margin: 0 }}>{obj.desc}</p>
                    </div>
                    <span
                      style={{
                        alignSelf: 'flex-start',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        background: '#18181b',
                        color: '#fbbf24',
                        padding: '4px 10px',
                        borderRadius: '6px',
                      }}
                    >
                      {obj.badge}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* SLIDE 4: ECOSYSTEM OVERVIEW */}
            {current === 3 && (
              <div style={{ padding: '28px 36px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                {[
                  {
                    tag: 'PILLAR 01 • REVENUE ENGINE',
                    status: 'ACTIVE',
                    statusColor: '#10b981',
                    title: 'Core Client Services',
                    summary: '5 focused digital engineering offerings tailored for clinics, coaching institutes, and growing SMEs.',
                    bullets: [
                      'Website Development (₹7,999+)',
                      'Custom Software & Portals',
                      'E-Commerce Storefronts',
                      'UI/UX Design & Digital Growth',
                      'Monthly Care Plans (₹1,999/mo+)',
                    ],
                    cta: 'abssnexus.in/services',
                  },
                  {
                    tag: 'PILLAR 02 • LIVE SOFTWARE & SAAS',
                    status: 'LIVE + R&D',
                    statusColor: '#d97706',
                    title: 'Portals & Product Blueprints',
                    summary: 'Real deployed subdomain applications paired with modular internal SaaS blueprints.',
                    bullets: [
                      'hospital.abssnexus.in (Live Clinical HMS)',
                      'shubham.abssnexus.in (Live Founder Portfolio)',
                      'ABSS ERP Blueprint (In Development)',
                      'ABSS CRM Blueprint (In Development)',
                      'ABSS HRM Blueprint (In Development)',
                    ],
                    cta: 'hospital.abssnexus.in',
                  },
                  {
                    tag: 'PILLAR 03 • TALENT & TRAINING',
                    status: 'COMPLETED & LIVE',
                    statusColor: '#0ea5e9',
                    title: 'IntenNexus Learning Hub',
                    summary: 'Structured developer learning portal turning academic concepts into supervised Git & web builds.',
                    bullets: [
                      'Live Portal: intennexus.com',
                      'Hands-on Next.js & Git Workflows',
                      'Supervised Production Projects',
                      'Clear Completion Milestones',
                      'Verifiable Completion Certificates',
                    ],
                    cta: 'intennexus.com',
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.title}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #e4e4e7',
                      borderRadius: '16px',
                      padding: '22px',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.04)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', gap: '8px' }}>
                        <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#71717a', letterSpacing: '0.06em' }}>{pillar.tag}</span>
                        <span style={{ fontSize: '0.7rem', fontWeight: 800, background: pillar.statusColor, color: '#ffffff', padding: '3px 8px', borderRadius: '999px' }}>
                          {pillar.status}
                        </span>
                      </div>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#18181b', margin: '0 0 8px' }}>{pillar.title}</h3>
                      <p style={{ fontSize: '0.86rem', color: '#52525b', lineHeight: 1.45, margin: '0 0 14px' }}>{pillar.summary}</p>
                      <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.86rem', color: '#27272a' }}>
                        {pillar.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                    <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #f4f4f5', fontSize: '0.8rem', fontWeight: 700, color: '#b45309', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <ExternalLink size={13} /> {pillar.cta}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* SLIDE 5: TECH STACK */}
            {current === 4 && (
              <div style={{ padding: '28px 36px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                {[
                  {
                    icon: <MonitorSmartphone size={20} />,
                    cat: 'Frontend & UI Architecture',
                    accent: '#d97706',
                    items: [
                      { name: 'Next.js 16.4.6', role: 'App Router & Static Export (output: "export")' },
                      { name: 'React 19.3.1', role: 'Component Architecture & Client Interactivity' },
                      { name: 'TypeScript 7.0.2', role: 'Strict Compile-Time Type Safety' },
                      { name: 'Lucide React 1.73.0', role: 'Crisp Vector Iconography Across All Routes' },
                    ],
                  },
                  {
                    icon: <Server size={20} />,
                    cat: 'Validation, Messaging & Monitoring',
                    accent: '#059669',
                    items: [
                      { name: 'Zod 4.6.7', role: 'Strict 8-Field Schema Sanitization on /api/contact' },
                      { name: 'Resend 6.34.1', role: 'Transactional Lead Notification Delivery' },
                      { name: 'Sentry Node SDK 11.9.0', role: 'Runtime Error & Exception Telemetry' },
                      { name: 'WhatsApp / Mailto Fallback', role: 'Zero-Backend Static Hosting Lead Continuity' },
                    ],
                  },
                  {
                    icon: <Cpu size={20} />,
                    cat: 'Design System, Print & DevOps',
                    accent: '#2563eb',
                    items: [
                      { name: 'Titanium & Champagne Gold', role: 'High-Contrast Day/Light Enterprise Theme' },
                      { name: 'A4 @media print CSS', role: 'Exact A4 Report Pagination on /report' },
                      { name: 'Dual Git Remote Sync', role: 'Origin & ABSS-Org Main + Migration Branches' },
                      { name: 'Static Edge Dist/', role: '86+ Pre-rendered HTML/CSS/JS Artifacts' },
                    ],
                  },
                ].map((group) => (
                  <div key={group.cat} style={{ background: '#fafafa', border: '1px solid #e4e4e7', borderRadius: '16px', padding: '22px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#18181b', color: '#fbbf24', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {group.icon}
                      </div>
                      <h3 style={{ margin: 0, fontSize: '1.04rem', fontWeight: 800, color: '#18181b' }}>{group.cat}</h3>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {group.items.map((it) => (
                        <div key={it.name} style={{ background: '#ffffff', border: '1px solid #e4e4e7', borderLeft: `4px solid ${group.accent}`, borderRadius: '10px', padding: '10px 12px' }}>
                          <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#18181b' }}>{it.name}</div>
                          <div style={{ fontSize: '0.8rem', color: '#52525b', marginTop: '2px' }}>{it.role}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* SLIDE 6: VISUAL SYSTEM ARCHITECTURE DIAGRAM */}
            {current === 5 && (
              <div style={{ padding: '28px 36px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr auto 1fr', gap: '12px', alignItems: 'center' }}>
                  {/* Layer 1 */}
                  <div style={{ background: '#fffbeb', border: '2px solid #f59e0b', borderRadius: '16px', padding: '20px' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#b45309', textTransform: 'uppercase' }}>Layer 01</div>
                    <h3 style={{ margin: '4px 0 10px', fontSize: '1.08rem', fontWeight: 800, color: '#18181b' }}>Client &amp; Print UI</h3>
                    <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.84rem', color: '#3f3f46', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <li>360px / 768px / 1440px Responsive</li>
                      <li>Pricing &amp; Cost Estimator State</li>
                      <li>33-Case Portfolio Category Filters</li>
                      <li>A4 Print Engine (/report) &amp; Deck</li>
                    </ul>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#d97706', fontWeight: 800, fontSize: '0.72rem' }}>
                    <span>HTTPS</span>
                    <ArrowRight size={24} />
                  </div>

                  {/* Layer 2 */}
                  <div style={{ background: '#18181b', border: '2px solid #fbbf24', borderRadius: '16px', padding: '20px', color: '#fafafa' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#fbbf24', textTransform: 'uppercase' }}>Layer 02</div>
                    <h3 style={{ margin: '4px 0 10px', fontSize: '1.08rem', fontWeight: 800, color: '#ffffff' }}>Static Edge CDN</h3>
                    <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.84rem', color: '#d4d4d8', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <li>86+ Pre-rendered Static Routes</li>
                      <li>Zero Origin DB Cold-Start Lag</li>
                      <li>Auto-generated sitemap.xml</li>
                      <li>Optimized SVG &amp; PNG Assets</li>
                    </ul>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#d97706', fontWeight: 800, fontSize: '0.72rem' }}>
                    <span>REST / LINK</span>
                    <ArrowRight size={24} />
                  </div>

                  {/* Layer 3 */}
                  <div style={{ background: '#ecfdf5', border: '2px solid #10b981', borderRadius: '16px', padding: '20px' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#047857', textTransform: 'uppercase' }}>Layer 03</div>
                    <h3 style={{ margin: '4px 0 10px', fontSize: '1.08rem', fontWeight: 800, color: '#18181b' }}>APIs &amp; Live Portals</h3>
                    <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.84rem', color: '#3f3f46', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <li>/api/contact (Zod + Rate Limit)</li>
                      <li>Resend Email + WhatsApp Fallback</li>
                      <li>hospital.abssnexus.in (Clinical)</li>
                      <li>intennexus.com &amp; shubham.*</li>
                    </ul>
                  </div>
                </div>

                {/* Bottom Data Flow Summary Strip */}
                <div style={{ background: '#f4f4f5', border: '1px solid #e4e4e7', borderRadius: '12px', padding: '14px 20px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', fontSize: '0.84rem', color: '#27272a' }}>
                  <span><strong>Resilience Rule:</strong> If static hosting disables Node API routes, /contact automatically routes leads via pre-filled WhatsApp &amp; Email.</span>
                  <span style={{ color: '#059669', fontWeight: 800 }}>100% Static Export Safe</span>
                </div>
              </div>
            )}

            {/* SLIDE 7: WEBSITE MODULES & COMMERCIAL ENGINE */}
            {current === 6 && (
              <div style={{ padding: '28px 36px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                  {[
                    { route: '/', name: 'Homepage', desc: '3 offerings, 5 services, 6 commitments, 3-step delivery.' },
                    { route: '/services', name: 'Services Hub', desc: '5 core offerings + 16 capability detail pages.' },
                    { route: '/work', name: '33 Case Studies', desc: 'Filterable: Live & Client, Internal Products, Blueprints.' },
                    { route: '/pricing', name: 'Pricing & Estimator', desc: 'INR/USD toggle, packages & live cost calculator.' },
                    { route: '/trust', name: 'Trust & Policies', desc: 'Honest identity, Privacy, Terms & Refund standards.' },
                    { route: '/contact', name: 'Lead Capture', desc: '8-field inquiry form + WhatsApp/Email fallback.' },
                  ].map((mod) => (
                    <div key={mod.route} style={{ background: '#fafafa', border: '1px solid #e4e4e7', borderRadius: '12px', padding: '14px' }}>
                      <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#b45309', fontFamily: 'monospace' }}>{mod.route}</span>
                      <div style={{ fontSize: '0.94rem', fontWeight: 800, color: '#18181b', margin: '2px 0 4px' }}>{mod.name}</div>
                      <div style={{ fontSize: '0.8rem', color: '#52525b', lineHeight: 1.4 }}>{mod.desc}</div>
                    </div>
                  ))}
                </div>

                {/* Right Commercial Package & Milestone Card */}
                <div style={{ background: '#18181b', borderRadius: '16px', padding: '24px', color: '#fafafa', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#fbbf24', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>
                      Commercial Structure
                    </div>
                    <h3 style={{ margin: '0 0 14px', fontSize: '1.15rem', fontWeight: 800, color: '#ffffff' }}>Transparent Pricing &amp; Milestones</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
                      {[
                        { tier: 'Starter Website', price: '₹7,999+' },
                        { tier: 'Business Growth Web', price: '₹19,999+' },
                        { tier: 'Custom Portal / SaaS MVP', price: '₹49,999+' },
                        { tier: 'Monthly Care Retainer', price: '₹1,999 / mo+' },
                      ].map((p) => (
                        <div key={p.tier} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.06)', borderRadius: '8px', fontSize: '0.88rem' }}>
                          <span style={{ color: '#e4e4e7' }}>{p.tier}</span>
                          <strong style={{ color: '#fbbf24' }}>{p.price}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: '#a1a1aa', marginBottom: '6px' }}>Standard Milestone Split</div>
                    <div style={{ display: 'flex', borderRadius: '8px', overflow: 'hidden', fontSize: '0.76rem', fontWeight: 800, textAlign: 'center' }}>
                      <div style={{ width: '50%', background: '#d97706', color: '#fff', padding: '7px 4px' }}>50% Advance</div>
                      <div style={{ width: '30%', background: '#f59e0b', color: '#18181b', padding: '7px 4px' }}>30% Staging</div>
                      <div style={{ width: '20%', background: '#10b981', color: '#fff', padding: '7px 4px' }}>20% Live</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 8: LIVE HOSPITAL DEPLOYMENT SHOWCASE */}
            {current === 7 && (
              <div style={{ padding: '26px 36px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '24px', alignItems: 'center' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', alignSelf: 'flex-start', background: '#ecfdf5', border: '1px solid #a7f3d0', color: '#047857', padding: '5px 12px', borderRadius: '999px', fontSize: '0.76rem', fontWeight: 800 }}>
                    <span>● LIVE PRODUCTION APPLICATION</span>
                  </div>
                  {[
                    { title: 'Admin Command Center', desc: 'KPI cards, staff & user management, department routing, and financial overview.' },
                    { title: 'Patient Self-Service Portal', desc: 'Registration/login for appointment booking, prescriptions, and lab report tracking.' },
                    { title: 'Pharmacy Workflow Module', desc: 'Medicine dispensing queue, batch inventory tracking, and billing sync.' },
                    { title: '7+ Role-Based Access Control', desc: 'Dedicated views across Doctors, Nurses, Reception, Lab, Pharmacy, and Admin.' },
                  ].map((f) => (
                    <div key={f.title} style={{ background: '#fafafa', border: '1px solid #e4e4e7', borderRadius: '12px', padding: '12px 14px' }}>
                      <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#b45309' }}>{f.title}</div>
                      <div style={{ fontSize: '0.83rem', color: '#3f3f46', marginTop: '2px', lineHeight: 1.45 }}>{f.desc}</div>
                    </div>
                  ))}
                </div>

                {/* Browser Frame Mockup */}
                <div style={{ background: '#18181b', borderRadius: '16px', overflow: 'hidden', border: '1px solid #3f3f46', boxShadow: '0 20px 45px rgba(0,0,0,0.22)' }}>
                  <div style={{ background: '#27272a', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #3f3f46' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }} />
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }} />
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }} />
                    <span style={{ marginLeft: '8px', background: '#18181b', color: '#d4d4d8', fontSize: '0.75rem', padding: '3px 10px', borderRadius: '6px', flex: 1 }}>
                      https://hospital.abssnexus.in
                    </span>
                  </div>
                  <div style={{ padding: '10px', background: '#121215' }}>
                    <img
                      src="/assets/images/projects/hospital-abssnexus-live.png"
                      alt="Hospital Management System Live Dashboard"
                      style={{ width: '100%', height: 'auto', borderRadius: '8px', display: 'block', objectFit: 'contain' }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 9: FOUNDER PORTFOLIO & INTENNEXUS */}
            {current === 8 && (
              <div style={{ padding: '26px 36px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '24px', alignItems: 'center' }}>
                {/* Left Browser Frame for Founder Portfolio */}
                <div style={{ background: '#18181b', borderRadius: '16px', overflow: 'hidden', border: '1px solid #3f3f46', boxShadow: '0 20px 45px rgba(0,0,0,0.22)' }}>
                  <div style={{ background: '#27272a', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #3f3f46' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }} />
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }} />
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }} />
                    <span style={{ marginLeft: '8px', background: '#18181b', color: '#d4d4d8', fontSize: '0.75rem', padding: '3px 10px', borderRadius: '6px', flex: 1 }}>
                      https://shubham.abssnexus.in
                    </span>
                  </div>
                  <div style={{ padding: '10px', background: '#121215' }}>
                    <img
                      src="/assets/images/projects/shubham-abssnexus-live.png"
                      alt="Shubham Kumar Live Portfolio"
                      style={{ width: '100%', height: 'auto', borderRadius: '8px', display: 'block', objectFit: 'contain' }}
                    />
                  </div>
                </div>

                {/* Right Cards */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ background: '#fafafa', border: '1px solid #e4e4e7', borderLeft: '4px solid #d97706', borderRadius: '14px', padding: '18px' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#b45309', textTransform: 'uppercase' }}>Live Subdomain Showcase</div>
                    <h3 style={{ margin: '4px 0 8px', fontSize: '1.1rem', fontWeight: 800, color: '#18181b' }}>shubham.abssnexus.in</h3>
                    <p style={{ margin: 0, fontSize: '0.86rem', color: '#52525b', lineHeight: 1.5 }}>
                      Personal engineering portfolio showcasing full-stack architecture, live projects, and direct client consultation channels.
                    </p>
                  </div>

                  <div style={{ background: '#f0f9ff', border: '1px solid #bae6fd', borderLeft: '4px solid #0284c7', borderRadius: '14px', padding: '18px' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#0369a1', textTransform: 'uppercase' }}>Completed &amp; Live Hub</div>
                    <h3 style={{ margin: '4px 0 8px', fontSize: '1.1rem', fontWeight: 800, color: '#18181b' }}>IntenNexus (intennexus.com)</h3>
                    <p style={{ margin: '0 0 10px', fontSize: '0.86rem', color: '#3f3f46', lineHeight: 1.5 }}>
                      Developer learning ecosystem guiding students through structured Git workflows, real TypeScript codebases, and verifiable completion certificates.
                    </p>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {['Git Workflows', 'Supervised Builds', 'Verifiable Certificates'].map((tag) => (
                        <span key={tag} style={{ fontSize: '0.74rem', fontWeight: 700, background: '#ffffff', border: '1px solid #bae6fd', color: '#0369a1', padding: '3px 9px', borderRadius: '999px' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 10: SECURITY & TRUST GOVERNANCE */}
            {current === 9 && (
              <div style={{ padding: '28px 36px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '22px' }}>
                <div style={{ background: '#fafafa', border: '1px solid #e4e4e7', borderRadius: '16px', padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                    <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#18181b', color: '#fbbf24', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Lock size={18} />
                    </div>
                    <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800, color: '#18181b' }}>Technical Safeguards</h3>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ background: '#18181b', color: '#e4e4e7', borderRadius: '10px', padding: '12px 14px', fontFamily: 'monospace', fontSize: '0.78rem', lineHeight: 1.5 }}>
                      <div style={{ color: '#fbbf24', fontWeight: 700, marginBottom: '4px' }}>// Zod 8-Field Contact Schema</div>
                      name, email, phone, company, service, budget, timeline, message &rarr; sanitized before Resend dispatch.
                    </div>
                    <div style={{ background: '#ffffff', border: '1px solid #e4e4e7', borderRadius: '10px', padding: '12px 14px' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#18181b' }}>Sliding Window Rate Limiter</div>
                      <div style={{ fontSize: '0.82rem', color: '#52525b', marginTop: '2px' }}>5 requests per 10 minutes per IP window to prevent automated form abuse.</div>
                    </div>
                    <div style={{ background: '#ffffff', border: '1px solid #e4e4e7', borderRadius: '10px', padding: '12px 14px' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#18181b' }}>Encrypted HTTPS Across All Hosts</div>
                      <div style={{ fontSize: '0.82rem', color: '#52525b', marginTop: '2px' }}>SSL/TLS enforced across abssnexus.in, hospital.abssnexus.in, and shubham.abssnexus.in.</div>
                    </div>
                  </div>
                </div>

                <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '16px', padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                    <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#fef3c7', color: '#b45309', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <ShieldCheck size={18} />
                    </div>
                    <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800, color: '#92400e' }}>Honest Business &amp; Trust Policy</h3>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[
                      { title: 'Zero Inflated Metrics', desc: 'Removed unverified badges, synthetic client testimonials, and unverified MSME/UDYAM claims.' },
                      { title: '100% Client IP Ownership', desc: 'Full source code, repository access, and deployment keys transferred upon final milestone.' },
                      { title: 'Dedicated /trust & Legal Pages', desc: 'Published clear Privacy Policy, Terms & Conditions, Refund Policy, and Official A4 Report.' },
                    ].map((c) => (
                      <div key={c.title} style={{ background: '#ffffff', border: '1px solid #fde68a', borderRadius: '10px', padding: '12px 14px' }}>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#18181b' }}>{c.title}</div>
                        <div style={{ fontSize: '0.82rem', color: '#52525b', marginTop: '2px', lineHeight: 1.45 }}>{c.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 11: QA & VERIFICATION DASHBOARD */}
            {current === 10 && (
              <div style={{ padding: '28px 36px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                  {[
                    { metric: '86 / 86', label: 'Static Pages Compiled' },
                    { metric: '0 Errors', label: 'TypeScript & Console QA' },
                    { metric: '4 Viewports', label: '360 / 390 / 768 / 1440px' },
                    { metric: '15.20 MB', label: 'Freed (173 Unused Files)' },
                  ].map((stat) => (
                    <div key={stat.label} style={{ background: '#18181b', borderRadius: '14px', padding: '18px', borderBottom: '4px solid #10b981', color: '#ffffff' }}>
                      <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#fbbf24' }}>{stat.metric}</div>
                      <div style={{ fontSize: '0.82rem', color: '#d4d4d8', marginTop: '3px' }}>{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '14px' }}>
                  {[
                    { check: 'Static Production Build (npx next build --webpack)', detail: 'All 86 routes pre-rendered cleanly into static output with zero compilation errors.' },
                    { check: 'Live Subdomain Visual & Console QA', detail: 'Verified hospital.abssnexus.in Admin Dashboard & shubham.abssnexus.in in live browser.' },
                    { check: 'Responsive Overflow & Print Audit', detail: 'Zero horizontal scroll across mobile/tablet/desktop; A4 pagination verified on /report.' },
                    { check: 'Contact Form & Fallback Verification', detail: 'Tested 8-field Zod validation and verified pre-filled WhatsApp/Email fallback links.' },
                  ].map((row) => (
                    <div key={row.check} style={{ background: '#fafafa', border: '1px solid #e4e4e7', borderRadius: '12px', padding: '14px 16px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                      <CheckCircle2 size={18} style={{ color: '#10b981', flexShrink: 0, marginTop: '2px' }} />
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#18181b' }}>{row.check}</div>
                        <div style={{ fontSize: '0.82rem', color: '#52525b', marginTop: '3px', lineHeight: 1.45 }}>{row.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SLIDE 12: OUTCOMES, ROADMAP & THANK YOU */}
            {current === 11 && (
              <div
                style={{
                  padding: '38px 44px',
                  flex: 1,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
                  gap: '28px',
                  alignItems: 'center',
                  background: 'radial-gradient(circle at 20% 80%, rgba(217, 119, 6, 0.2) 0%, rgba(18, 18, 21, 0) 55%), #121215',
                  color: '#fafafa',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '14px', padding: '18px' }}>
                    <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#10b981', textTransform: 'uppercase', marginBottom: '8px' }}>
                      Outcomes Achieved
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.88rem', color: '#e4e4e7', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <li>Production site live at <strong>abssnexus.in</strong> (dual Git remotes synced)</li>
                      <li>Live Hospital Portal, Founder Portfolio &amp; IntenNexus deployed</li>
                      <li>Sales-ready Closing Kit, SOW &amp; Official A4 Report published</li>
                    </ul>
                  </div>

                  <div style={{ background: 'rgba(251, 191, 36, 0.08)', border: '1px solid rgba(251, 191, 36, 0.3)', borderRadius: '14px', padding: '18px' }}>
                    <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#fbbf24', textTransform: 'uppercase', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Rocket size={14} /> 2026 &ndash; 2027 Roadmap
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.88rem', color: '#e4e4e7', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <li>Onboard initial coaching, clinic &amp; SME clients (₹7,999 – ₹49,999+)</li>
                      <li>Scale recurring monthly Care retainers (₹1,999/mo+)</li>
                      <li>Graduate ABSS ERP, CRM &amp; HRM from R&amp;D to paid SaaS</li>
                    </ul>
                  </div>
                </div>

                <div style={{ textAlign: 'center', padding: '24px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(251, 191, 36, 0.28)', borderRadius: '20px' }}>
                  <img
                    src="/assets/images/logo/abss-nexus-official-logo-dark.png"
                    alt="ABSS Nexus Logo"
                    style={{ height: '50px', width: 'auto', margin: '0 auto 18px' }}
                  />
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.2rem, 4.5vw, 3.3rem)', fontWeight: 900, color: '#fbbf24', margin: '0 0 8px' }}>
                    THANK YOU
                  </h2>
                  <p style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: '0 0 20px' }}>
                    Questions &amp; Live Demonstration
                  </p>
                  <div style={{ fontSize: '0.92rem', color: '#d4d4d8', marginBottom: '8px' }}>
                    Shubham Kumar &bull; ABSS Nexus Technologies &bull; Jaipur, India
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#fbbf24', marginBottom: '20px' }}>
                    abssnexus.in &bull; hospital.abssnexus.in &bull; +91 76888 99205
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <a
                      href="https://abssnexus.in"
                      target="_blank"
                      rel="noreferrer"
                      style={{ background: '#d97706', color: '#fff', padding: '9px 16px', borderRadius: '10px', fontSize: '0.84rem', fontWeight: 700, textDecoration: 'none' }}
                    >
                      Open Live Site
                    </a>
                    <a
                      href="https://hospital.abssnexus.in"
                      target="_blank"
                      rel="noreferrer"
                      style={{ background: '#27272a', border: '1px solid #52525b', color: '#fbbf24', padding: '9px 16px', borderRadius: '10px', fontSize: '0.84rem', fontWeight: 700, textDecoration: 'none' }}
                    >
                      Open Hospital Demo
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Slide Stage Footer */}
          <div
            style={{
              padding: '10px 36px',
              borderTop: current === 0 || current === 11 ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e4e4e7',
              background: current === 0 || current === 11 ? '#121215' : '#fafafa',
              fontSize: '0.78rem',
              color: current === 0 || current === 11 ? '#a1a1aa' : '#71717a',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '8px',
            }}
          >
            <span>ABSS Nexus Technologies &bull; abssnexus.in</span>
            <span>Keys: &larr; / &rarr; Navigate &bull; G All Slides &bull; F Fullscreen</span>
          </div>
          </div>

          {/* In-Fullscreen Floating Presenter Control Bar */}
          {isFullscreen && (
            <div
              style={{
                width: '100%',
                maxWidth: '1280px',
                marginTop: '14px',
                background: 'rgba(24, 24, 27, 0.92)',
                border: '1px solid #3f3f46',
                borderRadius: '14px',
                padding: '10px 18px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  onClick={prev}
                  disabled={current === 0}
                  style={{
                    background: '#27272a',
                    color: '#fafafa',
                    border: '1px solid #3f3f46',
                    borderRadius: '8px',
                    padding: '7px 14px',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    cursor: current === 0 ? 'not-allowed' : 'pointer',
                    opacity: current === 0 ? 0.45 : 1,
                  }}
                >
                  <ChevronLeft size={15} /> Prev
                </button>
                <button
                  type="button"
                  onClick={next}
                  disabled={current === SLIDES.length - 1}
                  style={{
                    background: '#d97706',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '7px 14px',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    cursor: current === SLIDES.length - 1 ? 'not-allowed' : 'pointer',
                    opacity: current === SLIDES.length - 1 ? 0.45 : 1,
                  }}
                >
                  Next <ChevronRight size={15} />
                </button>
              </div>

              <div style={{ color: '#e4e4e7', fontSize: '0.84rem', fontWeight: 700 }}>
                Slide <span style={{ color: '#fbbf24' }}>{slide.num} / {SLIDES.length}</span> &mdash; {slide.shortLabel}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => setShowGrid((g) => !g)}
                  style={{
                    background: showGrid ? '#fef3c7' : '#27272a',
                    color: showGrid ? '#18181b' : '#fafafa',
                    border: '1px solid #3f3f46',
                    borderRadius: '8px',
                    padding: '7px 12px',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    cursor: 'pointer',
                  }}
                >
                  <LayoutGrid size={14} /> Slides (G)
                </button>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  style={{
                    background: '#27272a',
                    color: '#fbbf24',
                    border: '1px solid #52525b',
                    borderRadius: '8px',
                    padding: '7px 12px',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    cursor: 'pointer',
                  }}
                >
                  <Minimize2 size={14} /> Exit (Esc)
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Filmstrip / Quick Jump Pills + Prev/Next */}
        <div
          style={{
            marginTop: '18px',
            background: '#ffffff',
            border: '1px solid #e4e4e7',
            borderRadius: '16px',
            padding: '14px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={prev}
              disabled={current === 0}
              className="bento-btn-glass"
              style={{ padding: '9px 16px', display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: current === 0 ? 'not-allowed' : 'pointer', opacity: current === 0 ? 0.45 : 1 }}
            >
              <ChevronLeft size={16} />
              <span>Previous</span>
            </button>

            <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#27272a' }}>
              Slide {slide.num} of {SLIDES.length}: <span style={{ color: '#b45309' }}>{slide.shortLabel}</span>
            </div>

            <button
              type="button"
              onClick={next}
              disabled={current === SLIDES.length - 1}
              className="bento-btn-primary"
              style={{ padding: '9px 16px', display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: current === SLIDES.length - 1 ? 'not-allowed' : 'pointer', opacity: current === SLIDES.length - 1 ? 0.45 : 1 }}
            >
              <span>Next Slide</span>
              <ChevronRight size={16} />
            </button>
          </div>

          <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '2px' }}>
            {SLIDES.map((s, idx) => {
              const active = idx === current;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  style={{
                    flexShrink: 0,
                    padding: '6px 11px',
                    borderRadius: '8px',
                    border: active ? '1px solid #d97706' : '1px solid #e4e4e7',
                    background: active ? '#18181b' : '#f4f4f5',
                    color: active ? '#fbbf24' : '#3f3f46',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {String(s.num).padStart(2, '0')}. {s.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
