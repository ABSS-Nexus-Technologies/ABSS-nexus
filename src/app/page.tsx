import React from 'react';
import Link from 'next/link';
import { servicesData } from '@/src/lib/data/services';
import { portfolioData } from '@/src/lib/data/work';
import { faqList } from '@/src/lib/data/faq';
import ProjectFilter from '@/src/components/ProjectFilter';
import FaqAccordion from '@/src/components/FaqAccordion';
import ProjectCostEstimator from '@/src/components/ProjectCostEstimator';
import HeroBackdrop from '@/src/components/HeroBackdrop';
import MetaHeroShowcase from '@/src/components/MetaHeroShowcase';

export default function HomePage() {
  const primarySlugs = [
    'website-development',
    'software-development',
    'ecommerce-development',
    'ui-ux-design',
    'digital-marketing-seo',
  ];
  const featuredServices = servicesData.filter((s) => primarySlugs.includes(s.slug));

  return (
    <main>
      {/* ====================================================================
          SECTION 1: HERO & INTERLOCKING BENTO GRID SHOWCASE
          ==================================================================== */}
      <section className="bento-hero-section" id="hero">
        {/* Dynamic 3D Cyber Backdrop & Constellation Canvas */}
        <HeroBackdrop variant="home" />

        <div className="bento-container">
          {/* Official 3D Cyber Infinity Brand Showcase */}
          <div className="meta-hero-brand-pill">
            <picture>
              <source srcSet="/assets/images/logo/abss-nexus-symbol.webp" type="image/webp" />
              <img
                src="/assets/images/logo/abss-nexus-symbol.png"
                alt="ABSS Nexus Official Infinity Symbol"
                width={48}
                height={26}
                style={{ width: 'auto', height: '26px', objectFit: 'contain' }}
              />
            </picture>
            <div className="bento-brand-stacked" style={{ textAlign: 'left' }}>
              <span className="bento-brand-top" style={{ fontSize: '1rem' }}>
                ABSS <span className="brand-coral-nexus">Nexus</span>
              </span>
              <span className="bento-brand-bottom" style={{ fontSize: '0.52rem', letterSpacing: '0.2em' }}>
                FOUNDER-LED SOFTWARE STUDIO
              </span>
            </div>
            <span style={{ width: '1px', height: '18px', background: 'var(--border-subtle)', marginInline: '4px' }} />
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span className="live-pulse-dot" aria-hidden="true" />
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>Jaipur &bull; India</span>
            </div>
          </div>

          {/* Radiant Hero Headline */}
          <h1 className="bento-hero-headline">
            Building Digital Solutions That{' '}
            <span className="gradient-text-hero">Grow Your Business</span>
          </h1>

          {/* Subtitle */}
          <p className="bento-hero-subtitle">
            We help startups, small businesses, and growing companies build professional websites,
            custom software, and business automation solutions.
          </p>

          {/* Hero Actions */}
          <div className="bento-hero-actions">
            <Link className="bento-btn-primary" href="/contact#project-inquiry">
              <span>Get a Free Consultation</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
            <Link className="bento-btn-glass" href="/work">
              <span>View Our Work</span>
            </Link>
            <Link className="bento-btn-glass" href="/pricing">
              <span>View Transparent Pricing</span>
            </Link>
          </div>

          {/* Sleek Enterprise Quick-Metrics Ribbon */}
          <div className="hero-quick-metrics" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '28px', marginTop: '38px', padding: '12px 28px', borderRadius: 'var(--radius-pill)', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', backdropFilter: 'blur(16px)', flexWrap: 'wrap' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>16</span>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Engineering Disciplines</span>
            </div>
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--border-subtle)' }} />
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>Next.js 16</span>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Static &amp; Edge Stack</span>
            </div>
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--border-subtle)' }} />
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 800, color: '#10B981' }}>33</span>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Case Studies &amp; Live Apps</span>
            </div>
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--border-subtle)' }} />
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>100%</span>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Client Code Ownership</span>
            </div>
          </div>

          {/* Meta-Style Interactive Product Theater (Hardware/Software Showcase) */}
          <MetaHeroShowcase />
        </div>
      </section>

      {/* ====================================================================
          SECTION 2: INFINITE TECH MARQUEE
          ==================================================================== */}
      <section className="bento-marquee-section" aria-label="Technologies & Frameworks">
        <p className="bento-marquee-title">Technologies &amp; Frameworks We Build With</p>
        <div className="bento-marquee-track">
          <span className="bento-tech-pill"><span className="bento-tech-dot" />Next.js 16 App Router</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />React 19 Server Components</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />TypeScript Strict Mode</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />Zod Schema Validation</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />Tailwind CSS</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />PostgreSQL &amp; D1 Edge</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />Docker &amp; Kubernetes</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />AWS &amp; Cloudflare</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />Node.js Microservices</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />Python &amp; AI Automations</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />Figma Enterprise UI/UX</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />REST &amp; WebSockets</span>

          {/* Marquee Loop Duplicate */}
          <span className="bento-tech-pill"><span className="bento-tech-dot" />Next.js 16 App Router</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />React 19 Server Components</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />TypeScript Strict Mode</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />Zod Schema Validation</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />Tailwind CSS</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />PostgreSQL &amp; D1 Edge</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />Docker &amp; Kubernetes</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />AWS &amp; Cloudflare</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />Node.js Microservices</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />Python &amp; AI Automations</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />Figma Enterprise UI/UX</span>
          <span className="bento-tech-pill"><span className="bento-tech-dot" />REST &amp; WebSockets</span>
        </div>
      </section>

      {/* ====================================================================
          SECTION 2.5: 3 CORE CLIENT OFFERINGS
          ==================================================================== */}
      <section className="bento-section ecosystem-section" id="ecosystem">
        <div className="bento-container">
          <div className="bento-section-header" style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 40px' }}>
            <span className="bento-section-eyebrow">WHAT WE BUILD &bull; 3 CORE OFFERINGS</span>
            <h2 className="bento-section-title">
              Focused Digital Solutions for Growing Businesses
            </h2>
            <p className="bento-section-subtitle">
              No confusing conglomerate jargon. We partner directly with startups, coaching institutes, clinics, and SMEs on three clear deliverables.
            </p>
          </div>

          <div className="ecosystem-grid">
            {/* OFFERING 1: Website Development */}
            <div className="ecosystem-card pillar-services">
              <div>
                <span className="ecosystem-pillar-tag">01 &bull; Core Offering</span>
                <h3 className="ecosystem-title">Website Development</h3>
                <p className="ecosystem-desc">
                  Fast, mobile-first websites designed to convert visitors into real customer inquiries — without bloated agency templates.
                </p>
                <div className="ecosystem-feature-list">
                  <div className="ecosystem-feature-item">
                    <span style={{ color: '#f59e0b' }}>&bull;</span>
                    <span><strong>Landing &amp; Business Sites:</strong> Starting at ₹7,999 &amp; ₹14,999</span>
                  </div>
                  <div className="ecosystem-feature-item">
                    <span style={{ color: '#f59e0b' }}>&bull;</span>
                    <span><strong>Corporate &amp; E-Commerce:</strong> Clean UI, SEO &amp; WhatsApp routing</span>
                  </div>
                  <div className="ecosystem-feature-item">
                    <span style={{ color: '#f59e0b' }}>&bull;</span>
                    <span><strong>Founder-Led Delivery:</strong> Direct communication with Shubham Kumar</span>
                  </div>
                </div>
              </div>
              <div className="ecosystem-card-footer">
                <Link href="/pricing" className="bento-btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <span>View Website Pricing</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link href="/work" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textDecoration: 'none', whiteSpace: 'nowrap' }}>
                  Explore Work &rarr;
                </Link>
              </div>
            </div>

            {/* OFFERING 2: Business Software & Automation */}
            <div className="ecosystem-card pillar-saas">
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
                  <span className="ecosystem-pillar-tag" style={{ margin: 0, fontSize: '0.70rem', padding: '3px 8px' }}>
                    02 &bull; Custom Software
                  </span>
                  <span className="saas-subdomain-pill" style={{ fontSize: '0.68rem', padding: '3px 7px' }}>
                    <span className="dot" />
                    <span>Live Portal Available</span>
                  </span>
                </div>
                <h3 className="ecosystem-title">Business Software &amp; Automation</h3>
                <p className="ecosystem-desc">
                  Custom admin dashboards, client/patient portals, and practical workflow automations that cut manual paperwork.
                </p>
                <div className="ecosystem-feature-list">
                  <div className="ecosystem-feature-item" style={{ flexDirection: 'column', gap: '4px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <strong>🏥 Hospital Management</strong>
                      <span className="saas-subdomain-pill">hospital.abssnexus.in</span>
                    </div>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      Live Role-Based Staff, Patient Portal &amp; Pharmacy Operations.
                    </span>
                  </div>

                  <div className="ecosystem-feature-item" style={{ flexDirection: 'column', gap: '4px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <strong>📦 Custom CRM &amp; Inventory</strong>
                      <span className="saas-subdomain-pill">Tailored Scope</span>
                    </div>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      Lead Tracking, GST Invoicing, and Order Management Tools.
                    </span>
                  </div>

                  <div className="ecosystem-feature-item" style={{ flexDirection: 'column', gap: '4px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <strong>⚡ API &amp; Email Automation</strong>
                      <span className="saas-subdomain-pill">From ₹12,999</span>
                    </div>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      WhatsApp Workflows, Payment Gateways &amp; Lead Notifications.
                    </span>
                  </div>
                </div>
              </div>
              <div className="ecosystem-card-footer">
                <Link href="/contact#project-inquiry" className="bento-btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <span>Discuss Custom Tool</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <a href="https://hospital.abssnexus.in/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textDecoration: 'none', whiteSpace: 'nowrap' }}>
                  Live Demo &rarr;
                </a>
              </div>
            </div>

            {/* OFFERING 3: Website Maintenance & Care */}
            <div className="ecosystem-card pillar-intennexus">
              <div>
                <span className="ecosystem-pillar-tag" style={{ display: 'inline-block' }}>
                  03 &bull; Ongoing Care
                </span>
                <h3 className="ecosystem-title">Website Maintenance &amp; Support</h3>
                <p className="ecosystem-desc">
                  Reliable monthly care so your website stays fast, backed up, and updated — without hiring a full-time developer.
                </p>
                <div className="ecosystem-feature-list">
                  <div className="ecosystem-feature-item">
                    <span style={{ color: '#fbbf24' }}>&bull;</span>
                    <span><strong>Essential Care (₹1,999/mo):</strong> Backups, uptime checks &amp; updates</span>
                  </div>
                  <div className="ecosystem-feature-item">
                    <span style={{ color: '#fbbf24' }}>&bull;</span>
                    <span><strong>Bug Fixes &amp; Speed Polish:</strong> Ongoing performance improvements</span>
                  </div>
                  <div className="ecosystem-feature-item">
                    <span style={{ color: '#fbbf24' }}>&bull;</span>
                    <span><strong>Separate EdTech Initiative:</strong> <a href="https://www.intennexus.com" target="_blank" rel="noopener noreferrer" style={{ color: '#fbbf24', textDecoration: 'underline' }}>IntenNexus</a> (student learning &amp; internships)</span>
                  </div>
                </div>
              </div>
              <div className="ecosystem-card-footer">
                <a
                  href="https://www.intennexus.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento-btn-primary"
                  style={{ padding: '8px 18px', fontSize: '0.85rem', background: 'linear-gradient(135deg, #71717a, #e4e4e7)', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  <span>Explore IntenNexus</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
                <Link href="/ecosystem#intennexus" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textDecoration: 'none', whiteSpace: 'nowrap' }}>
                  Learn More &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3: SERVICES BENTO SECTION
          ==================================================================== */}
      <section className="bento-section" id="services">
        <div className="bento-container">
          <div className="bento-section-header">
            <span className="bento-section-eyebrow">Core Client Services</span>
            <h2 className="bento-section-title">5 Primary Services for Growing Businesses</h2>
            <p className="bento-section-subtitle">
              Focused delivery across Websites, Custom Software, E-Commerce, UI/UX Design, and Digital Growth — backed by clear timelines and transparent pricing.
            </p>
          </div>

          <div className="services-bento-grid">
            {featuredServices.map((service) => (
              <Link className="service-bento-item" href={`/services/${service.slug}`} key={service.id}>
                <div>
                  <div className="service-icon-box">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                    </svg>
                  </div>
                  <span className="service-badge">{service.badge}</span>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.shortDesc}</p>
                </div>

                <div>
                  <div className="service-tag-row">
                    {service.features.slice(0, 3).map((f) => (
                      <span className="service-tag" key={f}>{f}</span>
                    ))}
                  </div>
                  <span className="service-cta-arrow">
                    Explore Service Details &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link className="bento-btn-primary" href="/services">
              Explore All Services &amp; Details &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3.5: LIVE ARCHITECTURE & TELEMETRY PROOF
          ==================================================================== */}
      <section className="bento-section" id="infrastructure" style={{ paddingTop: '20px' }}>
        <div className="bento-container">
          <div className="bento-section-header">
            <span className="bento-section-eyebrow">Architecture &amp; UI Capabilities</span>
            <h2 className="bento-section-title">Engineered for Clean Speed &amp; Reliability</h2>
            <p className="bento-section-subtitle">
              Static-first Next.js architecture, global CDN caching, and type-safe APIs built for maintainable business software.
            </p>
          </div>

          <div className="bento-grid-hero">
            {/* Card 1: Sample Operations Dashboard UI (Col 8) */}
            <div className="bento-card bento-col-8">
              <div className="bento-card-header">
                <div>
                  <h3 className="bento-card-title">Custom Operations &amp; Analytics Dashboards</h3>
                  <p className="bento-card-desc">Interactive admin UI preview for tracking leads, orders, and workflows.</p>
                </div>
                <span className="bento-badge-live">
                  <span className="live-pulse-dot" aria-hidden="true" />
                  <span>UI Blueprint Preview</span>
                </span>
              </div>

              {/* Stats Row */}
              <div className="analytics-stats-row">
                <div className="analytics-stat-item">
                  <span className="val cyan">Static-First</span>
                  <span className="lbl">Rendering</span>
                </div>
                <div className="analytics-stat-item">
                  <span className="val">Type-Safe</span>
                  <span className="lbl">Next.js + TS</span>
                </div>
                <div className="analytics-stat-item">
                  <span className="val">HTTPS</span>
                  <span className="lbl">Edge CDN</span>
                </div>
                <div className="analytics-stat-item">
                  <span className="val">100%</span>
                  <span className="lbl">Code Ownership</span>
                </div>
              </div>

              {/* SVG Glowing Curve Chart */}
              <div className="analytics-chart-mock" aria-label="Live telemetry throughput graph">
                <svg viewBox="0 0 720 140" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.35" />
                      <stop offset="60%" stopColor="#d4d4d8" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="chartStroke" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#f59e0b" />
                      <stop offset="50%" stopColor="#d4d4d8" />
                      <stop offset="100%" stopColor="#f59e0b" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal grid lines */}
                  <line x1="0" y1="35" x2="720" y2="35" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                  <line x1="0" y1="70" x2="720" y2="70" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                  <line x1="0" y1="105" x2="720" y2="105" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />

                  {/* Gradient Area Fill */}
                  <path
                    d="M0,110 C80,95 140,120 220,60 C300,10 380,85 460,40 C540,15 620,45 720,20 L720,140 L0,140 Z"
                    fill="url(#chartGradient)"
                  />

                  {/* Smooth Glowing Top Stroke */}
                  <path
                    d="M0,110 C80,95 140,120 220,60 C300,10 380,85 460,40 C540,15 620,45 720,20"
                    stroke="url(#chartStroke)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  {/* Highlight Dots */}
                  <circle cx="220" cy="60" r="4" fill="#f59e0b" />
                  <circle cx="460" cy="40" r="4" fill="#d4d4d8" />
                  <circle cx="720" cy="20" r="4" fill="#f59e0b" />
                </svg>
              </div>
            </div>

            {/* Card 2: Edge Infrastructure & Cloud Deployment (Col 4) */}
            <div className="bento-card bento-col-4">
              <div className="bento-card-header">
                <div>
                  <h3 className="bento-card-title">Cloud &amp; Edge Hosting</h3>
                  <p className="bento-card-desc">Static-first CDN &amp; serverless routing.</p>
                </div>
                <span className="bento-badge-live">Cloudflare Ready</span>
              </div>

              <div className="metric-box-highlight">
                <span className="metric-big-number">Static-First</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  Pre-rendered Edge Architecture
                </span>
              </div>

              <div className="edge-nodes-list">
                <div className="edge-node-row">
                  <span className="edge-node-name">
                    <span className="live-pulse-dot" style={{ width: '6px', height: '6px' }} />
                    Mumbai / India CDN
                  </span>
                  <span className="edge-node-latency">Edge Cached</span>
                </div>
                <div className="edge-node-row">
                  <span className="edge-node-name">
                    <span className="live-pulse-dot" style={{ width: '6px', height: '6px' }} />
                    US-East Region
                  </span>
                  <span className="edge-node-latency">Edge Cached</span>
                </div>
                <div className="edge-node-row">
                  <span className="edge-node-name">
                    <span className="live-pulse-dot" style={{ width: '6px', height: '6px' }} />
                    Europe / Frankfurt
                  </span>
                  <span className="edge-node-latency">Edge Cached</span>
                </div>
              </div>
            </div>

            {/* Card 3: Engineering Quality & Security (Col 4) */}
            <div className="bento-card bento-col-4">
              <div className="bento-card-header">
                <div>
                  <h3 className="bento-card-title">Engineering Quality</h3>
                  <p className="bento-card-desc">Clean Architecture &amp; Audits.</p>
                </div>
                <span className="bento-badge-live">Verified</span>
              </div>

              <div className="metric-box-highlight">
                <span className="metric-big-number">Type-Safe</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  Performance &amp; Accessibility First
                </span>
              </div>

              <div className="metric-pills-list">
                <div className="metric-pill-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>33 Case Studies &amp; Live Platforms</span>
                </div>
                <div className="metric-pill-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>HTTPS &amp; Role-Based Access Control</span>
                </div>
                <div className="metric-pill-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>TypeScript Strict &amp; Zod Schema Safe</span>
                </div>
              </div>
            </div>

            {/* Card 4: Type-Safe Edge Runtime Code Sandbox (Col 8) */}
            <div className="bento-card bento-col-8">
              <div className="bento-card-header">
                <div>
                  <h3 className="bento-card-title">Type-Safe App Architecture</h3>
                  <p className="bento-card-desc">Modern Next.js 16 &amp; serverless API workflows built for speed and reliability.</p>
                </div>
                <span className="bento-badge-live" style={{ color: 'var(--accent-cyan)', borderColor: 'rgba(245, 158, 11,0.3)', background: 'rgba(245, 158, 11,0.08)' }}>
                  Next.js 16
                </span>
              </div>

              <div className="code-window-frame">
                <div className="code-window-topbar">
                  <div className="code-window-dots">
                    <span className="code-dot-red" />
                    <span className="code-dot-yellow" />
                    <span className="code-dot-green" />
                  </div>
                  <span className="code-window-filename">src/api/telemetry/route.ts</span>
                  <span style={{ fontSize: '0.7rem', color: '#71717a' }}>TypeScript</span>
                </div>
                <pre className="code-content-body">
                  <code>
                    <span className="code-token-kw">import</span> {'{ NextRequest, NextResponse }'} <span className="code-token-kw">from</span> <span className="code-token-str">&apos;next/server&apos;</span>;{'\n'}
                    <span className="code-token-kw">export const</span> runtime = <span className="code-token-str">&apos;edge&apos;</span>;{'\n\n'}
                    <span className="code-token-kw">export async function</span> <span className="code-token-fn">POST</span>(req: <span className="code-token-type">NextRequest</span>) {'{'}{'\n'}
                    {'  '}<span className="code-token-comment">// Sub-millisecond localized edge computation</span>{'\n'}
                    {'  '}<span className="code-token-kw">const</span> region = req.geo?.city || <span className="code-token-str">&apos;Mumbai&apos;</span>;{'\n'}
                    {'  '}<span className="code-token-kw">return</span> NextResponse.<span className="code-token-fn">json</span>({'{'}{'\n'}
                    {'    '}status: <span className="code-token-str">&apos;operational&apos;</span>,{'\n'}
                    {'    '}latency: <span className="code-token-str">&apos;14ms&apos;</span>,{'\n'}
                    {'    '}edgeNode: region,{'\n'}
                    {'    '}timestamp: <span className="code-token-kw">new</span> <span className="code-token-fn">Date</span>().<span className="code-token-fn">toISOString</span>(){'\n'}
                    {'  '}{'}'});{'\n'}
                    {'}'}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 4: FEATURED PORTFOLIO BENTO SECTION
          ==================================================================== */}
      <section className="bento-section" id="projects">
        <div className="bento-container">
          <div className="bento-section-header">
            <span className="bento-section-eyebrow">Featured Portfolio</span>
            <h2 className="bento-section-title">Proven Work Engineered for Real Impact</h2>
            <p className="bento-section-subtitle">
              Explore selected client and concept projects highlighting clean layout design,
              mobile responsiveness, and robust application structure.
            </p>
          </div>

          <ProjectFilter projects={portfolioData} maxItems={6} />

          <div style={{ textAlign: 'center', marginTop: '44px' }}>
            <Link className="bento-btn-glass" href="/work">
              Explore Full Portfolio Archive &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 5: WHY BUSINESSES CHOOSE ABSS NEXUS & DELIVERY PROCESS
          ==================================================================== */}
      <section className="bento-section" id="process">
        <div className="bento-container">
          <div className="bento-section-header">
            <span className="bento-section-eyebrow">Why Businesses Choose ABSS Nexus</span>
            <h2 className="bento-section-title">Practical Promises &amp; Clear Milestone Delivery</h2>
            <p className="bento-section-subtitle">
              No fake reviews and no layers of account managers. Every engagement is backed by six straightforward commitments and direct founder communication.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', marginBottom: '28px' }}>
            {[
              'Direct founder communication',
              'Transparent pricing',
              'Clear project scope',
              'Milestone-based delivery',
              'Source code handover',
              'Post-launch support',
            ].map((item) => (
              <div key={item} className="bento-card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ color: '#10b981', fontWeight: 800 }}>✓</span>
                <span style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-main)' }}>{item}</span>
              </div>
            ))}
          </div>

          <div className="testimonials-bento-grid">
            <article className="testimonial-bento-card">
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--accent-cyan)', letterSpacing: '0.08em', marginBottom: '10px' }}>
                STEP 01 &bull; SCOPE &amp; PROPOSAL
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', margin: '0 0 10px' }}>
                Discovery &amp; Written SOW
              </h3>
              <p className="testimonial-quote" style={{ margin: 0 }}>
                We review your business workflow, finalize exact pages or software features, agree on timeline and pricing upfront, and kick off with a clear 50% advance milestone.
              </p>
            </article>

            <article className="testimonial-bento-card">
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#10b981', letterSpacing: '0.08em', marginBottom: '10px' }}>
                STEP 02 &bull; BUILD &amp; REVIEW
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', margin: '0 0 10px' }}>
                Iterative Staging Previews
              </h3>
              <p className="testimonial-quote" style={{ margin: 0 }}>
                You review live staging links directly with the founder during development, approve UI/functionality at the 30% milestone, and request structured refinements without middlemen.
              </p>
            </article>

            <article className="testimonial-bento-card">
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#fbbf24', letterSpacing: '0.08em', marginBottom: '10px' }}>
                STEP 03 &bull; LAUNCH &amp; OWNERSHIP
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', margin: '0 0 10px' }}>
                Deployment &amp; Full Code Handover
              </h3>
              <p className="testimonial-quote" style={{ margin: 0 }}>
                After final QA and the remaining 20% milestone, we deploy to production, transfer 100% source code repository ownership, and offer optional monthly care starting at ₹1,999/mo.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 6: INTERACTIVE COST ESTIMATOR & SCOPE ENGINE
          ==================================================================== */}
      <section className="bento-section" id="estimator">
        <div className="bento-container">
          <ProjectCostEstimator />
        </div>
      </section>

      {/* ====================================================================
          SECTION 7: FREQUENTLY ASKED QUESTIONS (FAQ)
          ==================================================================== */}
      <section className="bento-section" id="faq" style={{ paddingBottom: '30px' }}>
        <div className="bento-container">
          <div className="bento-section-header" style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 40px' }}>
            <span className="bento-section-eyebrow">Common Queries</span>
            <h2 className="bento-section-title">Frequently Asked Questions</h2>
            <p className="bento-section-subtitle">
              Clear, transparent answers about our engineering process, pricing models, intellectual property, and SLA guarantees.
            </p>
          </div>
          <FaqAccordion items={faqList} />
          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <Link href="/faq" className="bento-btn-glass" style={{ display: 'inline-flex', padding: '10px 24px', fontSize: '0.9rem' }}>
              <span>View Full Knowledge Base &amp; All FAQs &rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 8: RADIANT PROJECT INQUIRY CTA BOX (FINAL CONVERSION FINALE)
          ==================================================================== */}
      <section className="bento-section" id="project-inquiry" style={{ paddingTop: '20px' }}>
        <div className="bento-container">
          <div className="bento-cta-box">
            <span className="bento-section-eyebrow">Start Your Project</span>
            <h2 className="bento-cta-title">Ready to Build a High-Performance Digital Product?</h2>
            <p className="bento-cta-desc">
              Whether you need a fresh website, a custom web app, or an urgent redesign,
              we are ready to bring your vision to life with speed, precision, and modern aesthetics.
            </p>

            <div className="bento-cta-actions">
              <Link className="bento-btn-primary" href="/contact#project-inquiry">
                <span>Start Your Project Now</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <a
                className="bento-btn-whatsapp"
                href="https://wa.me/917688899205"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat directly on WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.979-.276-.1-.477-.15-.678.15-.2.3-.778.979-.954 1.18-.176.2-.352.226-.653.075s-1.272-.469-2.423-1.496c-.896-.799-1.501-1.786-1.677-2.088-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.176.201-.301.301-.502.1-.2.05-.376-.025-.527-.075-.15-.678-1.632-.929-2.235-.245-.588-.494-.509-.678-.518l-.578-.01c-.2 0-.527.075-.803.376s-1.054 1.029-1.054 2.509 1.079 2.91 1.23 3.111c.15.2 2.122 3.24 5.141 4.544.718.31 1.279.495 1.716.634.722.23 1.378.197 1.9.12.58-.088 1.78-.727 2.03-1.43.25-.704.25-1.307.175-1.431-.075-.125-.276-.2-.577-.35zM12.04 2C6.51 2 2.03 6.48 2.03 12.01c0 1.97.57 3.81 1.57 5.37L2 22l4.78-1.54c1.51.92 3.27 1.45 5.26 1.45 5.53 0 10.01-4.48 10.01-10.01S17.57 2 12.04 2zm0 18.25c-1.74 0-3.36-.5-4.74-1.38l-.34-.22-2.83.91.93-2.76-.24-.37c-.98-1.5-1.53-3.27-1.53-5.12 0-4.56 3.71-8.27 8.27-8.27s8.27 3.71 8.27 8.27-3.71 8.27-8.27 8.27z"/>
                </svg>
                <span>WhatsApp Directly</span>
              </a>
            </div>

            <div className="bento-cta-trust-row">
              <span>&#9742; Direct Line: +91 76888 99205</span>
              <span>&#9993; Email: abssnexus@gmail.com</span>
              <span>&#128205; Location: Jaipur, Rajasthan</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
