'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Download, Maximize2, Minimize2, FileText } from 'lucide-react';

interface SlideItem {
  num: number;
  eyebrow: string;
  title: string;
  type: 'cover' | 'two-col' | 'single' | 'three-col' | 'showcase' | 'closing';
  subtitle?: string;
  leftTitle?: string;
  leftPoints?: { lead?: string; text: string }[];
  rightTitle?: string;
  rightPoints?: { lead?: string; text: string }[];
  col3Title?: string;
  col3Points?: { lead?: string; text: string }[];
  image?: string;
}

const SLIDES: SlideItem[] = [
  {
    num: 1,
    eyebrow: 'Academic Project Presentation • 2025 – 2026',
    title: 'ABSS Nexus Technologies',
    subtitle: 'Full-Stack Web Platform, Live Clinical Portal & Modular Business Ecosystem',
    type: 'cover',
  },
  {
    num: 2,
    eyebrow: 'Chapter 01',
    title: 'Introduction & Problem Statement',
    type: 'two-col',
    leftTitle: 'Problems Identified',
    leftPoints: [
      { lead: 'High Agency Costs', text: 'Small businesses and coaching institutes struggle with steep retainers for basic websites.' },
      { lead: 'Manual Paperwork', text: 'Clinics and SMEs rely on scattered spreadsheets and manual WhatsApp follow-ups.' },
      { lead: 'Slow Legacy Templates', text: 'Bloated templates suffer from weak mobile UX, unclear pricing, and poor lead capture.' },
      { lead: 'Practical Skill Gap', text: 'Students lack hands-on exposure to real Next.js, TypeScript, Git, and deployment workflows.' },
    ],
    rightTitle: 'Proposed Solution (ABSS Nexus)',
    rightPoints: [
      { lead: 'Fast Static-First Web', text: 'Pre-rendered Next.js 16 architecture delivering clean speed without server bloat.' },
      { lead: 'Practical Software Portals', text: 'Role-based web apps like our live Hospital Management System (hospital.abssnexus.in).' },
      { lead: 'Transparent Pricing', text: 'Clear starting packages (₹7,999+) and milestone billing (50% / 30% / 20%).' },
      { lead: 'Guided Learning Hub', text: 'IntenNexus (intennexus.com) bridges academic theory with real web builds.' },
    ],
  },
  {
    num: 3,
    eyebrow: 'Chapter 02',
    title: 'Project Objectives & Scope',
    type: 'single',
    leftTitle: 'Core Engineering Objectives',
    leftPoints: [
      { lead: 'Multi-Route Web Platform', text: 'Build and statically export 85+ pre-rendered routes covering Services, Work, Pricing, About, Trust, and Report.' },
      { lead: 'Live Clinical Web Application', text: 'Deploy a working multi-role Hospital Management System (Staff & Admin, Patient Portal, Pharmacy) at hospital.abssnexus.in.' },
      { lead: 'Transparent Commercial Engine', text: 'Provide a unified Pricing Table and interactive Project Cost Estimator in INR and USD.' },
      { lead: 'Lead Capture & Fallback Reliability', text: 'Implement Zod-validated /api/contact endpoint with Resend email plus WhatsApp & Email fallback on static hosts.' },
      { lead: 'Governance & Trust', text: 'Publish dedicated /trust verification page, Privacy Policy, Terms & Conditions, and A4-printable /report.' },
    ],
  },
  {
    num: 4,
    eyebrow: 'Chapter 03',
    title: 'ABSS Nexus Ecosystem Overview',
    type: 'three-col',
    leftTitle: '01. Core Client Services',
    leftPoints: [
      { lead: 'Focus', text: '5 Primary Client Offerings' },
      { lead: 'Offerings', text: 'Website Dev, Custom Software, E-Commerce, UI/UX Design, Digital Growth.' },
      { lead: 'Pricing', text: '₹7,999 to ₹49,999+ & Care plans from ₹1,999/mo.' },
    ],
    rightTitle: '02. Portals & Blueprints',
    rightPoints: [
      { lead: 'Live Portal', text: 'hospital.abssnexus.in (Admin Command Center, Patient & Pharmacy).' },
      { lead: 'Live Showcase', text: 'shubham.abssnexus.in (Founder Portfolio).' },
      { lead: 'In Development', text: 'ABSS ERP, CRM & HRM modular blueprints (/products/*).' },
    ],
    col3Title: '03. IntenNexus Hub',
    col3Points: [
      { lead: 'Platform', text: 'intennexus.com (Completed & Live).' },
      { lead: 'Focus', text: 'Developer learning, Git workflows, and supervised project builds.' },
      { lead: 'Outcome', text: 'Clear completion criteria & verifiable certificates.' },
    ],
  },
  {
    num: 5,
    eyebrow: 'Chapter 04',
    title: 'Technology Stack & Tools Used',
    type: 'two-col',
    leftTitle: 'Frontend & Design Stack',
    leftPoints: [
      { lead: 'Framework', text: 'Next.js 16.4.6 (App Router, Static Export output: "export")' },
      { lead: 'UI Library', text: 'React 19.3.1 & Lucide React 1.73.0 Icons' },
      { lead: 'Language', text: 'TypeScript 7.0.2 (Strict Type Checking)' },
      { lead: 'Styling', text: 'Modular CSS (Day/Light Titanium & Champagne Gold) + A4 Print CSS' },
    ],
    rightTitle: 'Backend, Validation & Deployment',
    rightPoints: [
      { lead: 'Validation', text: 'Zod 4.6.7 Schema Input Sanitization' },
      { lead: 'Email & Routing', text: 'Resend 6.34.1 API + WhatsApp/Email Static Fallbacks' },
      { lead: 'Error Monitoring', text: 'Sentry Node SDK 11.9.0 Integration' },
      { lead: 'Hosting & VCS', text: 'Static Edge CDN (dist/) + Dual Git Remote Sync' },
    ],
  },
  {
    num: 6,
    eyebrow: 'Chapter 05',
    title: 'System Architecture & Data Flow',
    type: 'three-col',
    leftTitle: '1. Client Layer',
    leftPoints: [
      { lead: 'Responsive UI', text: 'Mobile (360px/390px), Tablet (768px), Desktop (1440px).' },
      { lead: 'Client State', text: 'Interactive filters, pricing toggles, and cost estimator.' },
      { lead: 'Print Engine', text: 'Dedicated @media print A4 formatting on /report.' },
    ],
    rightTitle: '2. Static Edge Layer',
    rightPoints: [
      { lead: 'Static Export', text: '85+ pre-rendered HTML/CSS/JS pages in dist/.' },
      { lead: 'CDN Delivery', text: 'Fast cached static assets with zero origin DB lag.' },
      { lead: 'SEO & Sitemap', text: 'Dynamic sitemap.xml & robots.txt generation.' },
    ],
    col3Title: '3. Services & API Layer',
    col3Points: [
      { lead: 'Lead Capture', text: '8-field Project Inquiry Form -> /api/contact or WhatsApp/Email.' },
      { lead: 'Live Portals', text: 'hospital.abssnexus.in & intennexus.com integrations.' },
      { lead: 'Security', text: 'HTTPS transport, rate limiting & Zod validation.' },
    ],
  },
  {
    num: 7,
    eyebrow: 'Chapter 06',
    title: 'Core Website Modules Implemented',
    type: 'two-col',
    leftTitle: 'Discovery & Showcase Modules',
    leftPoints: [
      { lead: 'Homepage (/)', text: 'Clear value proposition, 3 core offerings, 5 primary services, 6 client commitments, 3-step delivery process.' },
      { lead: 'Services (/services/[slug])', text: '5 core offerings highlighted with full capability detail pages.' },
      { lead: 'Portfolio (/work)', text: '33 case studies filterable into Live & Client, ABSS Internal Products, and Demo & Concept Blueprints.' },
    ],
    rightTitle: 'Conversion & Governance Modules',
    rightPoints: [
      { lead: 'Pricing (/pricing)', text: 'One-time packages (₹7,999 – ₹49,999+), Monthly Care (₹1,999+), and synchronized Cost Estimator.' },
      { lead: 'Trust & Legal (/trust)', text: 'Honest business identity, Privacy Policy, Terms, Refund & Support policies.' },
      { lead: 'Contact (/contact)', text: '8-field inquiry form with Company & Timeline fields + pre-filled WhatsApp/Email fallback.' },
    ],
  },
  {
    num: 8,
    eyebrow: 'Chapter 07',
    title: 'Live Deployment: Hospital Management System',
    type: 'showcase',
    leftTitle: 'hospital.abssnexus.in Features',
    leftPoints: [
      { lead: 'Live URL', text: 'https://hospital.abssnexus.in' },
      { lead: 'Staff & Admin Portal', text: 'Admin Command Center with KPI cards, user management, departments & financial overview.' },
      { lead: 'Patient Portal', text: 'Self-service login/registration for appointments, prescriptions & lab reports.' },
      { lead: 'Pharmacy Module', text: 'Dedicated workflow portal for medicine dispensing & stock tracking.' },
      { lead: 'Role-Based Auth', text: 'Supports 7+ hospital roles across clinical & admin teams.' },
    ],
    image: '/assets/images/projects/hospital-abssnexus-live.png',
  },
  {
    num: 9,
    eyebrow: 'Chapter 08',
    title: 'Security, Validation & Trust Governance',
    type: 'two-col',
    leftTitle: 'Technical Safeguards',
    leftPoints: [
      { lead: 'Input Validation', text: 'Strict Zod schema validation on /api/contact for name, email, phone, company, service, budget, timeline & message.' },
      { lead: 'Rate Limiting', text: 'In-memory sliding window rate limiter (5 requests per 10 min) protecting against form spam.' },
      { lead: 'Transport Security', text: 'Encrypted HTTPS delivery across main domain and live subdomains.' },
    ],
    rightTitle: 'Commercial & Trust Standards',
    rightPoints: [
      { lead: 'Honest Claims Policy', text: 'Removed unverified metrics, placeholder testimonials, and unverified MSME/UDYAM badges.' },
      { lead: '100% IP Ownership', text: 'Full source code and repository ownership transferred to client upon final milestone.' },
      { lead: 'Clear Milestones', text: 'Written SOW + 50% advance, 30% staging approval, and 20% final handover.' },
    ],
  },
  {
    num: 10,
    eyebrow: 'Chapter 09',
    title: 'Testing, Quality Assurance & Verification',
    type: 'single',
    leftTitle: 'Verification Summary',
    leftPoints: [
      { lead: 'Static Production Build', text: 'npx next build --webpack compiled cleanly across all static pages with zero TypeScript errors.' },
      { lead: 'Cross-Viewport Responsive QA', text: 'Verified 360px, 390px (mobile), 768px (tablet), and 1440px (desktop) layouts with zero horizontal overflow.' },
      { lead: 'Live Subdomain Verification', text: 'Tested hospital.abssnexus.in Admin Dashboard and shubham.abssnexus.in live rendering with zero console errors.' },
      { lead: 'Contact Form & Fallback QA', text: 'Tested /contact form validation and verified WhatsApp/Email fallback buttons on static hosting.' },
      { lead: 'Asset & Code Hygiene', text: 'Removed Day/Night toggle and deleted 173 unused files (15.20 MB freed) with clean sitemap.xml updates.' },
    ],
  },
  {
    num: 11,
    eyebrow: 'Chapter 10',
    title: 'Key Outcomes & Future Roadmap',
    type: 'two-col',
    leftTitle: 'Project Outcomes Achieved',
    leftPoints: [
      { lead: 'Production Deployment', text: 'Live website at abssnexus.in synced across GitHub main & nextjs-migration branches.' },
      { lead: 'Real Live Proof', text: 'Hospital Management System (hospital.abssnexus.in), Founder Portfolio, and IntenNexus live.' },
      { lead: 'Sales-Ready Assets', text: 'Client Closing Kit (outreach scripts, SOW, 50/30/20 contract) and Official A4 Report ready.' },
    ],
    rightTitle: 'Future Scope (2026 – 2027)',
    rightPoints: [
      { lead: 'First Paid Clients', text: 'Acquire initial coaching, clinic, and SME clients under ₹7,999 – ₹49,999+ packages.' },
      { lead: 'Recurring Retainers', text: 'Build predictable monthly maintenance revenue via Essential & Business Care plans.' },
      { lead: 'SaaS Validation', text: 'Graduate ABSS ERP, CRM, and HRM from In Development to validated paying deployments.' },
    ],
  },
  {
    num: 12,
    eyebrow: 'Conclusion',
    title: 'THANK YOU',
    subtitle: 'Questions & Live Demonstration',
    type: 'closing',
  },
];

export default function PresentationPage() {
  const [current, setCurrent] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const prev = useCallback(() => setCurrent((c) => Math.max(0, c - 1)), []);
  const next = useCallback(() => setCurrent((c) => Math.min(SLIDES.length - 1, c + 1)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  const toggleFullscreen = () => {
    const el = document.getElementById('presentation-stage');
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  const slide = SLIDES[current];

  return (
    <main style={{ padding: '28px 0 70px' }}>
      <div className="bento-container" style={{ maxWidth: '1160px' }}>
        {/* Top Controls Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
          <div>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--accent-cyan)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Interactive Project Presentation
            </span>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', margin: '2px 0 0', color: 'var(--text-main)' }}>
              ABSS Nexus Technologies &mdash; College Viva Slide Deck
            </h1>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a
              href="/ABSS_NEXUS_COLLEGE_PPT.pptx"
              download
              className="bento-btn-primary"
              style={{ padding: '9px 16px', fontSize: '0.86rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <Download size={15} />
              <span>Download .PPTX</span>
            </a>
            <Link
              href="/report"
              className="bento-btn-glass"
              style={{ padding: '9px 16px', fontSize: '0.86rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <FileText size={15} />
              <span>Project Report</span>
            </Link>
            <button
              type="button"
              onClick={toggleFullscreen}
              className="bento-btn-glass"
              style={{ padding: '9px 14px', fontSize: '0.86rem', display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
            >
              {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              <span>{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
            </button>
          </div>
        </div>

        {/* 16:9 Slide Stage */}
        <div
          id="presentation-stage"
          style={{
            borderRadius: '18px',
            overflow: 'hidden',
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.1)',
            background: slide.type === 'cover' || slide.type === 'closing' ? '#18181b' : '#ffffff',
            minHeight: '540px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Slide Content */}
          {slide.type === 'cover' && (
            <div style={{ padding: '54px 48px', color: '#fafafa', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderBottom: '6px solid #d97706' }}>
              <div>
                <img src="/assets/images/logo/abss-nexus-official-logo-dark.png" alt="ABSS Nexus Logo" style={{ height: '56px', width: 'auto', marginBottom: '36px' }} />
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fbbf24', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '10px' }}>
                  {slide.eyebrow}
                </div>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.1rem, 4vw, 3.2rem)', fontWeight: 800, margin: '0 0 14px', color: '#ffffff' }}>
                  {slide.title}
                </h2>
                <p style={{ fontSize: '1.2rem', color: '#d4d4d8', maxWidth: '760px', lineHeight: 1.5, margin: 0 }}>
                  {slide.subtitle}
                </p>
              </div>
              <div style={{ marginTop: '48px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.12)' }}>
                <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff', marginBottom: '4px' }}>
                  Presented By: Shubham Kumar (Founder &amp; Full-Stack Developer)
                </div>
                <div style={{ fontSize: '0.9rem', color: '#fbbf24' }}>
                  Jaipur, Rajasthan, India &bull; https://abssnexus.in &bull; +91 76888 99205
                </div>
              </div>
            </div>
          )}

          {slide.type === 'closing' && (
            <div style={{ padding: '70px 48px', color: '#fafafa', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', borderBottom: '6px solid #d97706' }}>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', fontWeight: 800, color: '#fbbf24', margin: '0 0 12px' }}>
                {slide.title}
              </h2>
              <p style={{ fontSize: '1.35rem', fontWeight: 700, color: '#ffffff', margin: '0 0 28px' }}>
                {slide.subtitle}
              </p>
              <div style={{ fontSize: '1rem', color: '#d4d4d8', marginBottom: '8px' }}>
                Shubham Kumar &bull; ABSS Nexus Technologies &bull; Jaipur, Rajasthan, India
              </div>
              <div style={{ fontSize: '0.95rem', color: '#fbbf24' }}>
                https://abssnexus.in &bull; https://hospital.abssnexus.in &bull; +91 76888 99205 &bull; abssnexus@gmail.com
              </div>
            </div>
          )}

          {slide.type !== 'cover' && slide.type !== 'closing' && (
            <>
              {/* Slide Header */}
              <div style={{ background: '#18181b', padding: '18px 32px', borderBottom: '3px solid #d97706', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#fbbf24', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    {slide.eyebrow}
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.25rem, 2.2vw, 1.7rem)', fontWeight: 700, color: '#ffffff', margin: '2px 0 0' }}>
                    {slide.title}
                  </h2>
                </div>
                <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#fbbf24' }}>
                  {slide.num} / {SLIDES.length}
                </span>
              </div>

              {/* Slide Body */}
              <div style={{ padding: '28px 32px', flex: 1, display: 'grid', gridTemplateColumns: slide.type === 'single' ? '1fr' : slide.type === 'three-col' ? 'repeat(auto-fit, minmax(240px, 1fr))' : 'repeat(auto-fit, minmax(290px, 1fr))', gap: '20px', alignItems: 'stretch' }}>
                {slide.leftPoints && (
                  <div style={{ background: '#f4f4f5', border: '1px solid #e4e4e7', borderRadius: '12px', padding: '22px' }}>
                    {slide.leftTitle && <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#b45309', margin: '0 0 12px' }}>{slide.leftTitle}</h3>}
                    <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '10px', color: '#3f3f46', fontSize: '0.94rem', lineHeight: 1.5 }}>
                      {slide.leftPoints.map((pt, i) => (
                        <li key={i}>
                          {pt.lead && <strong style={{ color: '#18181b' }}>{pt.lead}: </strong>}
                          <span>{pt.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {slide.rightPoints && (
                  <div style={{ background: '#f4f4f5', border: '1px solid #e4e4e7', borderRadius: '12px', padding: '22px' }}>
                    {slide.rightTitle && <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#b45309', margin: '0 0 12px' }}>{slide.rightTitle}</h3>}
                    <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '10px', color: '#3f3f46', fontSize: '0.94rem', lineHeight: 1.5 }}>
                      {slide.rightPoints.map((pt, i) => (
                        <li key={i}>
                          {pt.lead && <strong style={{ color: '#18181b' }}>{pt.lead}: </strong>}
                          <span>{pt.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {slide.col3Points && (
                  <div style={{ background: '#f4f4f5', border: '1px solid #e4e4e7', borderRadius: '12px', padding: '22px' }}>
                    {slide.col3Title && <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#b45309', margin: '0 0 12px' }}>{slide.col3Title}</h3>}
                    <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '10px', color: '#3f3f46', fontSize: '0.94rem', lineHeight: 1.5 }}>
                      {slide.col3Points.map((pt, i) => (
                        <li key={i}>
                          {pt.lead && <strong style={{ color: '#18181b' }}>{pt.lead}: </strong>}
                          <span>{pt.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {slide.image && (
                  <div style={{ background: '#18181b', borderRadius: '12px', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src={slide.image} alt={slide.title} style={{ width: '100%', height: 'auto', borderRadius: '8px', objectFit: 'contain' }} />
                  </div>
                )}
              </div>

              {/* Slide Footer */}
              <div style={{ padding: '10px 32px', borderTop: '1px solid #e4e4e7', fontSize: '0.78rem', color: '#71717a', display: 'flex', justifyContent: 'space-between' }}>
                <span>ABSS Nexus Technologies &bull; abssnexus.in</span>
                <span>Use &larr; / &rarr; arrow keys to navigate</span>
              </div>
            </>
          )}
        </div>

        {/* Bottom Navigation Controls & Slide Dots */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px', marginTop: '20px' }}>
          <button
            type="button"
            onClick={prev}
            disabled={current === 0}
            className="bento-btn-glass"
            style={{ padding: '10px 18px', display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: current === 0 ? 'not-allowed' : 'pointer', opacity: current === 0 ? 0.45 : 1 }}
          >
            <ChevronLeft size={16} />
            <span>Previous Slide</span>
          </button>

          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {SLIDES.map((s, idx) => (
              <button
                key={s.num}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${s.num}`}
                style={{
                  width: idx === current ? '28px' : '10px',
                  height: '10px',
                  borderRadius: '999px',
                  border: 'none',
                  cursor: 'pointer',
                  background: idx === current ? '#d97706' : '#d4d4d8',
                  transition: 'all 0.2s ease',
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            disabled={current === SLIDES.length - 1}
            className="bento-btn-primary"
            style={{ padding: '10px 18px', display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: current === SLIDES.length - 1 ? 'not-allowed' : 'pointer', opacity: current === SLIDES.length - 1 ? 0.45 : 1 }}
          >
            <span>Next Slide</span>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </main>
  );
}
