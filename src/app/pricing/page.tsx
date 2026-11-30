import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { faqList } from '@/src/lib/data/faq';
import FaqAccordion from '@/src/components/FaqAccordion';
import ProjectCostEstimator from '@/src/components/ProjectCostEstimator';
import PricingTable from '@/src/components/PricingTable';
import HeroBackdrop from '@/src/components/HeroBackdrop';

export const metadata: Metadata = {
  title: 'Transparent Pricing & Engineering Packages | ABSS Nexus Technologies',
  description:
    'Honest, transparent pricing for landing pages, multi-page business websites, custom web apps, and monthly maintenance AMC retainers with zero hidden fees.',
};

export default function PricingPage() {
  return (
    <main>
      {/* Header */}
      <section className="bento-hero-section" id="hero" style={{ padding: '40px 0 30px' }}>
        <HeroBackdrop variant="pricing" />
        <div className="bento-container" style={{ textAlign: 'center' }}>
          <div className="bento-pill-badge">
            <span className="live-pulse-dot" aria-hidden="true" />
            <span>Transparent Engineering Investment &bull; Dual Currency INR / USD</span>
          </div>
          <h1 className="bento-hero-headline" style={{ fontSize: 'clamp(2rem, 4vw, 3.4rem)' }}>
            Transparent Pricing Engineered for <span className="gradient-text-hero">High ROI</span>
          </h1>
          <p className="bento-hero-subtitle" style={{ maxWidth: '720px' }}>
            We operate with complete financial transparency. Choose between turnkey one-time engineering packages or monthly maintenance retainers with full source code ownership.
          </p>
        </div>
      </section>

      {/* Interactive Pricing Table Grid (One-Time & Monthly AMC + INR/USD) */}
      <section className="bento-section" style={{ paddingTop: '10px' }}>
        <div className="bento-container">
          <PricingTable />

          {/* Interactive Cost Estimator */}
          <div style={{ marginBottom: '70px' }}>
            <ProjectCostEstimator />
          </div>

          {/* Pricing FAQ Section */}
          <div style={{ marginTop: '50px' }}>
            <div className="bento-section-header">
              <span className="bento-section-eyebrow">Financial Transparency</span>
              <h2 className="bento-section-title">Frequently Asked Questions</h2>
            </div>
            <FaqAccordion items={faqList} />
            <div style={{ textAlign: 'center', marginTop: '28px' }}>
              <Link href="/faq" className="bento-btn-glass" style={{ display: 'inline-flex', padding: '10px 22px', fontSize: '0.88rem' }}>
                <span>Read Full FAQ &amp; Payment Policies &rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Radiant CTA Band */}
      <section className="bento-section" style={{ paddingTop: '10px', paddingBottom: '60px' }}>
        <div className="bento-container">
          <div className="bento-cta-box">
            <span className="bento-section-eyebrow">Custom Scope &amp; Estimates</span>
            <h2 className="bento-cta-title">Need a Specific Architecture Estimate?</h2>
            <p className="bento-cta-desc">Send us your project outline for a line-item technical scope breakdown within 24 hours.</p>
            <div className="bento-cta-actions">
              <Link className="bento-btn-primary" href="/contact#project-inquiry">
                Request Itemized Quote &rarr;
              </Link>
              <a
                className="bento-btn-whatsapp"
                href="https://wa.me/917688899205?text=Hi%20Shubham%2C%20I%20saw%20your%20portfolio%20on%20ABSS%20Nexus%20Technologies%20and%20I%20want%20to%20discuss%20a%20new%20project."
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Directly (+91 76888 99205)
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
