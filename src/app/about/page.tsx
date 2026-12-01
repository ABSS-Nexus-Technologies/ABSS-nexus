import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import HeroBackdrop from '@/src/components/HeroBackdrop';

export const metadata: Metadata = {
  title: 'About Us | Engineering Leadership, Ecosystem & Milestones | ABSS Nexus Technologies',
  description:
    'Discover ABSS Nexus Technologies: our founder-led engineering leadership, verified MSME credentials, 3-pillar conglomerate ecosystem, and journey from 2023 to 2026.',
};

export default function AboutPage() {
  return (
    <main>
      {/* ====================================================================
          1. HERO SECTION: CONGLOMERATE HOLDING STRUCTURE & AUTHORITY
          ==================================================================== */}
      <section className="bento-hero-section" id="hero" style={{ padding: '40px 0 30px' }}>
        <HeroBackdrop variant="about" />
        <div className="bento-container" style={{ textAlign: 'center' }}>
          <div className="bento-pill-badge" style={{ marginBottom: '18px' }}>
            <span className="live-pulse-dot" aria-hidden="true" />
            <span>Verified Indian Tech Enterprise &bull; Reg. UDYAM-RJ-17-0245464 &bull; Jaipur, India</span>
          </div>

          <h1 className="bento-hero-headline" style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)', maxWidth: '960px', margin: '0 auto 18px' }}>
            Engineering Scalable Software, <br />
            <span className="gradient-text-hero">Empowering Modern Enterprises</span>
          </h1>

          <p className="bento-hero-subtitle" style={{ maxWidth: '780px', margin: '0 auto 32px' }}>
            <strong>ABSS Nexus Technologies</strong> operates as the parent holding entity behind global IT engineering, proprietary business cloud platforms (ABSS ERP, CRM &amp; HRM), and developer talent incubation via InternNexus.
          </p>

          <div className="bento-hero-actions" style={{ justifyContent: 'center', marginBottom: '40px' }}>
            <a className="bento-btn-primary" href="#leadership">
              <span>Meet Founder &amp; Leadership &darr;</span>
            </a>
            <Link className="bento-btn-glass" href="/ecosystem">
              <span>Explore 3 Pillars</span>
            </Link>
            <Link className="bento-btn-glass" href="/work">
              <span>View 33 Case Studies</span>
            </Link>
          </div>

          {/* Quick Metrics Bar */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '16px',
              maxWidth: '1000px',
              margin: '0 auto',
              textAlign: 'left',
            }}
          >
            <div className="bento-card" style={{ padding: '20px 24px' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent-cyan)', fontFamily: 'var(--font-heading)' }}>
                33+
              </div>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '4px' }}>
                Production Projects Shipped
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Bespoke code across web, mobile &amp; cloud
              </div>
            </div>

            <div className="bento-card" style={{ padding: '20px 24px' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#10b981', fontFamily: 'var(--font-heading)' }}>
                16
              </div>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '4px' }}>
                Core IT Disciplines
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                From edge Next.js to zero-trust security
              </div>
            </div>

            <div className="bento-card" style={{ padding: '20px 24px' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#e4e4e7', fontFamily: 'var(--font-heading)' }}>
                99&ndash;100
              </div>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '4px' }}>
                Core Web Vitals SLA
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Sub-second speed on global edge CDN
              </div>
            </div>

            <div className="bento-card" style={{ padding: '20px 24px' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f59e0b', fontFamily: 'var(--font-heading)' }}>
                100%
              </div>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '4px' }}>
                Client Code Ownership
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Zero proprietary lock-in &amp; full IP transfer
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. THE 3 PARENT DIVISIONS: OUR CONGLOMERATE ECOSYSTEM
          ==================================================================== */}
      <section className="bento-section" style={{ paddingTop: '50px' }}>
        <div className="bento-container">
          <div className="bento-section-header">
            <span className="bento-section-eyebrow">Enterprise Architecture</span>
            <h2 className="bento-section-title">The Three Synergistic Divisions of ABSS Nexus</h2>
            <p className="bento-section-subtitle">
              Operating with an integrated holding structure, each division reinforces the other to deliver unparalleled software quality and talent reliability.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {/* Division 1 */}
            <div className="bento-card" style={{ padding: '36px 30px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <span style={{ fontSize: '2.2rem' }}>⚡</span>
                  <span className="bento-badge-live" style={{ fontSize: '0.75rem' }}>Pillar 01 &bull; Engineering</span>
                </div>
                <h3 className="bento-card-title" style={{ fontSize: '1.4rem', marginBottom: '10px' }}>
                  ABSS Nexus IT Services
                </h3>
                <p className="bento-card-desc" style={{ marginBottom: '20px', lineHeight: 1.65 }}>
                  Bespoke, mission-critical digital product engineering for startups, mid-market enterprises, and global brands. We build sub-second web platforms, cross-platform mobile apps, cloud-native backend systems, and automated QA suites across 16 technical disciplines.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px' }}>
                  {['Next.js 16', 'TypeScript', 'React Native', 'AWS / Cloudflare', 'OWASP WAF'].map((tag) => (
                    <span key={tag} style={{ fontSize: '0.78rem', padding: '3px 8px', borderRadius: '4px', background: 'rgba(245, 158, 11, 0.1)', color: 'var(--accent-cyan)', fontWeight: 600 }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ paddingTop: '16px', borderTop: '1px solid var(--border-subtle)' }}>
                <Link href="/services" style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--accent-cyan)', textDecoration: 'none' }}>
                  Explore 16 IT Services &rarr;
                </Link>
              </div>
            </div>

            {/* Division 2 */}
            <div className="bento-card" style={{ padding: '36px 30px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <span style={{ fontSize: '2.2rem' }}>💼</span>
                  <span className="bento-badge-live" style={{ fontSize: '0.75rem', borderColor: 'rgba(16, 185, 129, 0.4)', color: '#10b981' }}>Pillar 02 &bull; SaaS Suite</span>
                </div>
                <h3 className="bento-card-title" style={{ fontSize: '1.4rem', marginBottom: '10px' }}>
                  ABSS Business Cloud SaaS
                </h3>
                <p className="bento-card-desc" style={{ marginBottom: '20px', lineHeight: 1.65 }}>
                  Proprietary, multi-tenant cloud enterprise platforms designed for modern business operations. Includes ABSS ERP for multi-warehouse inventory, ABSS CRM for lead velocity, and automated Indian GST e-invoicing pipelines with zero recurring software lock-in fees.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px' }}>
                  {['ABSS ERP', 'ABSS CRM', 'GST Invoicing', 'Role Auth', 'Zero Lock-in'].map((tag) => (
                    <span key={tag} style={{ fontSize: '0.78rem', padding: '3px 8px', borderRadius: '4px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', fontWeight: 600 }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ paddingTop: '16px', borderTop: '1px solid var(--border-subtle)' }}>
                <Link href="/ecosystem#business-saas" style={{ fontSize: '0.92rem', fontWeight: 700, color: '#10b981', textDecoration: 'none' }}>
                  Explore SaaS Architecture &rarr;
                </Link>
              </div>
            </div>

            {/* Division 3 */}
            <div className="bento-card" style={{ padding: '36px 30px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <span style={{ fontSize: '2.2rem' }}>🎓</span>
                  <span className="bento-badge-live" style={{ fontSize: '0.75rem', borderColor: 'rgba(212, 212, 216, 0.4)', color: '#fbbf24' }}>Pillar 03 &bull; Incubation</span>
                </div>
                <h3 className="bento-card-title" style={{ fontSize: '1.4rem', marginBottom: '10px' }}>
                  InternNexus Talent Hub
                </h3>
                <p className="bento-card-desc" style={{ marginBottom: '20px', lineHeight: 1.65 }}>
                  Our proprietary developer talent incubation engine. We mentor engineering undergraduates and fresh graduates on production-grade Git workflows, code reviews, automated CI/CD, and Next.js full-stack development, creating an elite talent pipeline for our client projects.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px' }}>
                  {['Live Codebases', 'Code Reviews', 'Verified Certificates', 'Production Mentorship'].map((tag) => (
                    <span key={tag} style={{ fontSize: '0.78rem', padding: '3px 8px', borderRadius: '4px', background: 'rgba(212, 212, 216, 0.1)', color: '#fbbf24', fontWeight: 600 }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ paddingTop: '16px', borderTop: '1px solid var(--border-subtle)' }}>
                <Link href="/ecosystem#intennexus" style={{ fontSize: '0.92rem', fontWeight: 700, color: '#fbbf24', textDecoration: 'none' }}>
                  Explore InternNexus Hub &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. FOUNDER & PRINCIPAL ARCHITECT LEADERSHIP SHOWCASE (WITH PHOTO)
          ==================================================================== */}
      <section className="bento-section" id="leadership" style={{ paddingTop: '50px' }}>
        <div className="bento-container" style={{ maxWidth: '1060px' }}>
          <div className="bento-section-header" style={{ textAlign: 'left', marginBottom: '28px' }}>
            <span className="bento-section-eyebrow">Engineering Leadership</span>
            <h2 className="bento-section-title">The Craftsman Behind Every Architecture</h2>
            <p className="bento-section-subtitle" style={{ margin: 0 }}>
              Direct accountability. No junior account managers, no outsourced layers.
            </p>
          </div>

          <div
            className="bento-card"
            style={{
              padding: 'clamp(24px, 4vw, 44px)',
              border: '1px solid rgba(245, 158, 11, 0.4)',
              boxShadow: '0 20px 60px rgba(245, 158, 11, 0.12)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', alignItems: 'start' }}>
              {/* Founder Monogram / Crest Column */}
              <div style={{ textAlign: 'center' }}>
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '300px',
                    margin: '0 auto',
                    borderRadius: '24px',
                    padding: '36px 20px',
                    border: '2px solid rgba(245, 158, 11, 0.45)',
                    boxShadow: '0 16px 45px rgba(245, 158, 11, 0.2)',
                    background: 'linear-gradient(145deg, rgba(20, 20, 24, 0.95), rgba(9, 9, 11, 0.95))',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '110px',
                      height: '110px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.25), rgba(212, 212, 216, 0.25))',
                      border: '2px solid rgba(245, 158, 11, 0.6)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '2.5rem',
                      fontWeight: 800,
                      color: 'var(--accent-cyan)',
                      boxShadow: '0 0 35px rgba(245, 158, 11, 0.35)',
                      marginBottom: '18px',
                    }}
                  >
                    SK
                  </div>
                  <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)', fontFamily: 'var(--font-heading)', marginBottom: '4px' }}>
                    Shubham Kumar
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontWeight: 700, marginBottom: '6px' }}>
                    Founder &amp; Principal Solutions Architect
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                    Jaipur Headquarters &bull; Rajasthan, India
                  </div>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: 'rgba(16, 185, 129, 0.15)',
                      border: '1px solid rgba(16, 185, 129, 0.4)',
                      borderRadius: '20px',
                      padding: '4px 14px',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      color: '#10b981',
                    }}
                  >
                    <span className="live-pulse-dot" aria-hidden="true" />
                    Verified Principal Leadership
                  </span>
                </div>
              </div>

              {/* Founder Bio & Principles Column */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
                  <span className="bento-badge-live">
                    <span className="live-pulse-dot" aria-hidden="true" />
                    <span>Founder-Led Advisory</span>
                  </span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--accent-cyan)', fontWeight: 700 }}>
                    100% Hands-On Code Governance
                  </span>
                </div>

                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)', color: 'var(--text-main)', marginBottom: '16px', lineHeight: 1.25 }}>
                  &ldquo;We don&apos;t build disposable templates. We build permanent digital assets.&rdquo;
                </h3>

                <p style={{ fontSize: '0.96rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '16px' }}>
                  Headquartered in Jaipur, Rajasthan, Shubham personally architects and oversees every client engagement at ABSS Nexus Technologies. With deep mastery in full-stack TypeScript, Next.js App Router, edge serverless computing, and zero-trust cloud hardening, he founded the firm to rescue businesses from sluggish agency retainers and vendor lock-in.
                </p>

                <p style={{ fontSize: '0.96rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '22px' }}>
                  Under his direction, ABSS Nexus has grown into a multi-division enterprise holding company that delivers 33+ production-grade systems across healthcare, finance, logistics, and D2C commerce, maintaining strict 99&ndash;100 Core Web Vitals across every build.
                </p>

                {/* Core Architectural Focus */}
                <div style={{ marginBottom: '22px' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent-cyan)', marginBottom: '10px' }}>
                    Principal Architectural Competencies:
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px' }}>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: '#10b981', fontWeight: 800 }}>✓</span> Sub-Second Next.js 16 Edge SSG
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: '#10b981', fontWeight: 800 }}>✓</span> Multi-Cloud Cloudflare &amp; AWS SLAs
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: '#10b981', fontWeight: 800 }}>✓</span> Zero-Trust WAF &amp; HIPAA Hardening
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: '#10b981', fontWeight: 800 }}>✓</span> High-Throughput Relational SQL Schemas
                    </div>
                  </div>
                </div>

                {/* Direct Contact Bar */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '12px 20px',
                    alignItems: 'center',
                    padding: '16px 0',
                    borderTop: '1px solid var(--border-subtle)',
                    borderBottom: '1px solid var(--border-subtle)',
                    marginBottom: '22px',
                  }}
                >
                  <span style={{ fontSize: '0.86rem', color: 'var(--text-main)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    📞 <a href="tel:+917688899205" style={{ color: 'inherit', textDecoration: 'none' }}>+91 76888 99205</a>
                  </span>
                  <span style={{ fontSize: '0.86rem', color: 'var(--text-main)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    ✉️ <a href="mailto:abssnexus@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>abssnexus@gmail.com</a>
                  </span>
                  <span style={{ fontSize: '0.86rem', color: 'var(--text-main)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    📍 Jaipur, Rajasthan, India
                  </span>
                </div>

                {/* Signature & CTAs */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <a
                      className="bento-btn-primary"
                      href="https://wa.me/917688899205?text=Hi%20Shubham%2C%20I%20saw%20your%20portfolio%20on%20ABSS%20Nexus%20Technologies%20and%20I%20want%20to%20discuss%20a%20new%20project."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>WhatsApp Shubham Directly &rarr;</span>
                    </a>
                    <Link className="bento-btn-glass" href="/contact#project-inquiry">
                      Book Architectural Review
                    </Link>
                  </div>

                  <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                    <div style={{ background: 'rgba(255, 255, 255, 0.95)', padding: '4px 12px', borderRadius: '8px', display: 'inline-block', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                      <img
                        src="/assets/images/shubham-signature.png"
                        alt="Shubham Kumar Verified Executive Signature"
                        style={{ height: '38px', width: 'auto', objectFit: 'contain', display: 'block' }}
                        loading="lazy"
                      />
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Verified Founder Seal
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3B. EXECUTIVE MANAGEMENT & DEPARTMENT HEADS
          ==================================================================== */}
      <section className="bento-section" style={{ paddingTop: '20px' }}>
        <div className="bento-container" style={{ maxWidth: '1060px' }}>
          <div className="bento-section-header" style={{ textAlign: 'left', marginBottom: '24px' }}>
            <span className="bento-section-eyebrow">Executive Management</span>
            <h3 className="bento-section-title" style={{ fontSize: '1.8rem' }}>Strategic Leadership &amp; Operational Governance</h3>
            <p className="bento-section-subtitle" style={{ margin: 0 }}>
              Experienced leaders guiding growth, brand strategy, and multi-team delivery excellence.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {/* Marketing & Growth Lead */}
            <div className="bento-card" style={{ padding: '28px', display: 'flex', gap: '22px', alignItems: 'center' }}>
              <div
                style={{
                  width: '110px',
                  height: '130px',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  flexShrink: 0,
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                  background: 'var(--bg-card)',
                }}
              >
                <img
                  src="/assets/images/marketing-lead.webp"
                  alt="Head of Marketing &amp; Brand Strategy at ABSS Nexus Technologies"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
                  loading="lazy"
                />
              </div>
              <div>
                <span className="bento-badge-live" style={{ fontSize: '0.72rem', marginBottom: '6px', color: 'var(--accent-cyan)' }}>
                  Marketing &amp; Growth
                </span>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--text-main)', margin: '4px 0 2px' }}>
                  Head of Marketing &amp; Brand Strategy
                </h4>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  Growth Partnerships &bull; Client Acquisition
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
                  Drives brand positioning, omnichannel awareness, and strategic enterprise growth pipelines for ABSS Nexus Technologies.
                </p>
              </div>
            </div>

            {/* Management & Operations Head */}
            <div className="bento-card" style={{ padding: '28px', display: 'flex', gap: '22px', alignItems: 'center' }}>
              <div
                style={{
                  width: '110px',
                  height: '130px',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  flexShrink: 0,
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  background: 'var(--bg-card)',
                }}
              >
                <img
                  src="/assets/images/management-head.webp"
                  alt="Head of Corporate Operations &amp; Delivery at ABSS Nexus Technologies"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
                  loading="lazy"
                />
              </div>
              <div>
                <span className="bento-badge-live" style={{ fontSize: '0.72rem', marginBottom: '6px', color: '#10b981', borderColor: 'rgba(16, 185, 129, 0.4)' }}>
                  Operations &amp; Delivery
                </span>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--text-main)', margin: '4px 0 2px' }}>
                  Head of Corporate Operations &amp; Delivery
                </h4>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  Agile Sprint Governance &bull; Quality SLAs
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
                  Oversees engineering sprint delivery, cross-team milestone management, and strict SLA fulfillment across all enterprise clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. OFFICIAL GOVERNMENT RECOGNITION & CREDENTIALS (MSME BADGE)
          ==================================================================== */}
      <section className="bento-section" style={{ paddingTop: '40px' }}>
        <div className="bento-container" style={{ maxWidth: '1060px' }}>
          <div
            className="bento-card"
            style={{
              padding: '32px 36px',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              background: 'linear-gradient(145deg, rgba(16, 185, 129, 0.05) 0%, rgba(245, 158, 11, 0.03) 100%)',
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '28px', alignItems: 'center' }}>
              {/* Badges / Logos Visual */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
                <div
                  style={{
                    background: '#ffffff',
                    padding: '12px 18px',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                  }}
                >
                  <img
                    src="/assets/images/msme-logo.webp"
                    alt="Ministry of Micro, Small & Medium Enterprises, Government of India"
                    style={{ height: '48px', width: 'auto', objectFit: 'contain' }}
                    loading="lazy"
                  />
                </div>
                <div
                  style={{
                    background: 'rgba(245, 158, 11, 0.08)',
                    border: '1px solid rgba(245, 158, 11, 0.25)',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                  }}
                >
                  <img
                    src="/assets/images/abss-seal.png"
                    alt="ABSS Nexus Official Corporate Seal"
                    style={{ height: '48px', width: 'auto', objectFit: 'contain' }}
                    loading="lazy"
                  />
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-main)' }}>Official Corporate Seal</div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Verified Entity</div>
                  </div>
                </div>
              </div>

              {/* Legal & Regulatory Credentials */}
              <div>
                <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#10b981', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                  Statutory Entity &bull; Government of India
                </span>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', color: 'var(--text-main)', margin: '0 0 8px' }}>
                  Officially Registered MSME Enterprise &bull; UDYAM-RJ-17-0245464
                </h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                  ABSS Nexus Technologies is a recognized digital enterprise under the Ministry of Micro, Small and Medium Enterprises (MSME), Government of India. We adhere strictly to formal non-disclosure agreements (NDA), standard GST compliance, and legally backed intellectual property assignments for all domestic and international clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. COMPANY JOURNEY & MILESTONES TIMELINE (2023 - 2026)
          ==================================================================== */}
      <section className="bento-section" style={{ paddingTop: '50px' }}>
        <div className="bento-container">
          <div className="bento-section-header">
            <span className="bento-section-eyebrow">Evolution Roadmap</span>
            <h2 className="bento-section-title">Our Journey: Building the Nexus of Tomorrow</h2>
            <p className="bento-section-subtitle">
              From a single engineer&apos;s vision in Jaipur to an enterprise conglomerate delivering production platforms worldwide.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', position: 'relative' }}>
            {/* 2023 */}
            <div className="bento-card" style={{ padding: '28px 24px', borderTop: '4px solid var(--accent-cyan)' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent-cyan)', fontFamily: 'var(--font-heading)', marginBottom: '8px' }}>
                2023
              </div>
              <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '10px' }}>
                The Genesis &amp; Core Standards
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                Founded in Jaipur by Shubham Kumar with a singular mission: eliminate bloated, sluggish agency templates by engineering bespoke, sub-second web platforms with modern TypeScript and Next.js.
              </p>
            </div>

            {/* 2024 */}
            <div className="bento-card" style={{ padding: '28px 24px', borderTop: '4px solid #10b981' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#10b981', fontFamily: 'var(--font-heading)', marginBottom: '8px' }}>
                2024
              </div>
              <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '10px' }}>
                Proprietary SaaS Suite Launch
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                Engineered internal cloud platforms—ABSS ERP for multi-warehouse inventory, ABSS CRM for sales pipeline automation, and Indian GST e-invoicing pipelines for high-growth enterprises.
              </p>
            </div>

            {/* 2025 */}
            <div className="bento-card" style={{ padding: '28px 24px', borderTop: '4px solid #e4e4e7' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#e4e4e7', fontFamily: 'var(--font-heading)', marginBottom: '8px' }}>
                2025
              </div>
              <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '10px' }}>
                National MSME &amp; InternNexus
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                Formalized enterprise registration under the Ministry of MSME, Govt. of India (UDYAM-RJ-17-0245464). Founded InternNexus to mentor university engineers through real-world production codebases.
              </p>
            </div>

            {/* 2026 */}
            <div className="bento-card" style={{ padding: '28px 24px', borderTop: '4px solid #f59e0b' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f59e0b', fontFamily: 'var(--font-heading)', marginBottom: '8px' }}>
                2026 &amp; Beyond
              </div>
              <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '10px' }}>
                33 Flagships &amp; Global Delivery
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                Scaled to 33 live production case studies across 16 core IT disciplines. Delivering sub-second edge web apps, enterprise AI/RAG models, and zero-trust cloud infrastructure worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. OUR GUIDING PILLARS: THE 4 NON-NEGOTIABLE STANDARDS
          ==================================================================== */}
      <section className="bento-section" style={{ paddingTop: '50px' }}>
        <div className="bento-container">
          <div className="bento-section-header">
            <span className="bento-section-eyebrow">Our Guiding Pillars</span>
            <h2 className="bento-section-title">The Principles Behind Every Line of Code</h2>
            <p className="bento-section-subtitle">Our commitment to software quality, client autonomy, and operational speed.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            <div className="bento-card" style={{ padding: '32px' }}>
              <div style={{ fontSize: '2rem', marginBottom: '14px' }}>⚡</div>
              <h3 className="bento-card-title" style={{ fontSize: '1.25rem' }}>Sub-Second Performance</h3>
              <p className="bento-card-desc">
                We obsess over millisecond rendering speeds. By utilizing serverless edge delivery, static pre-rendering, and zero-bloat modern scripts, our platforms achieve 99&ndash;100 Core Web Vitals on mobile and desktop.
              </p>
            </div>

            <div className="bento-card" style={{ padding: '32px' }}>
              <div style={{ fontSize: '2rem', marginBottom: '14px' }}>🔓</div>
              <h3 className="bento-card-title" style={{ fontSize: '1.25rem' }}>Zero Vendor Lock-In</h3>
              <p className="bento-card-desc">
                You own 100% of your source code, database architectures, and digital assets. We write clean, industry-standard TypeScript that any professional engineer can inspect, extend, and deploy independently.
              </p>
            </div>

            <div className="bento-card" style={{ padding: '32px' }}>
              <div style={{ fontSize: '2rem', marginBottom: '14px' }}>🛡️</div>
              <h3 className="bento-card-title" style={{ fontSize: '1.25rem' }}>Military-Grade Security</h3>
              <p className="bento-card-desc">
                Every application undergoes strict automated vulnerability scans, sanitized schema validation with Zod, parameterized SQL queries, and Cloudflare OWASP Edge WAF hardening before deployment.
              </p>
            </div>

            <div className="bento-card" style={{ padding: '32px' }}>
              <div style={{ fontSize: '2rem', marginBottom: '14px' }}>🤝</div>
              <h3 className="bento-card-title" style={{ fontSize: '1.25rem' }}>Founder-Led Accountability</h3>
              <p className="bento-card-desc">
                No disconnected account managers or junior middlemen. You collaborate directly with principal engineering leadership, ensuring technical clarity, architectural honesty, and lightning-fast turnaround.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          7. RADIANT CALL TO ACTION (CTA)
          ==================================================================== */}
      <section className="bento-section" style={{ paddingTop: '20px', paddingBottom: '60px' }}>
        <div className="bento-container">
          <div className="bento-cta-box">
            <span className="bento-section-eyebrow">Start Your Project</span>
            <h2 className="bento-cta-title">Ready to Architect Your Digital Transformation?</h2>
            <p className="bento-cta-desc">
              Whether you need a fresh website, an enterprise cloud SaaS, or a high-concurrency redesign,
              we are ready to bring your vision to life with speed, precision, and verified engineering standards.
            </p>
            <div className="bento-cta-actions">
              <Link className="bento-btn-primary" href="/contact#project-inquiry">
                Start Your Project Inquiry &rarr;
              </Link>
              <a
                className="bento-btn-whatsapp"
                href="https://wa.me/917688899205?text=Hi%20Shubham%2C%20I%20saw%20your%20portfolio%20on%20ABSS%20Nexus%20Technologies%20and%20I%20want%20to%20discuss%20a%20new%20project."
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp (+91 76888 99205)
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
