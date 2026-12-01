'use client';

import React, { useState } from 'react';
import Link from 'next/link';

type BillingCycle = 'onetime' | 'monthly';
type Currency = 'INR' | 'USD';

interface PricingTier {
  name: string;
  badge: string;
  priceInr: string;
  priceUsd: string;
  period: string;
  timeline: string;
  description: string;
  features: string[];
  cta: string;
  popular: boolean;
}

const ONETIME_TIERS: PricingTier[] = [
  {
    name: 'Landing Page & Starter',
    badge: 'Fast Launch',
    priceInr: '₹12,499',
    priceUsd: '$149',
    period: 'one-time',
    timeline: '⏱ 3-5 Days',
    description: 'Perfect for campaign launches, personal portfolios, and single-product promotions requiring high conversion.',
    features: [
      'Single-Page High-Conversion Layout',
      'Mobile-First Responsive Design',
      'Core Web Vitals 99/100 Guaranteed',
      'Interactive Contact & WhatsApp Routing',
      'Technical SEO & Social Share Preview',
      '14 Days Complimentary Post-Launch Support',
    ],
    cta: 'Start Starter Project',
    popular: false,
  },
  {
    name: 'Corporate Business Platform',
    badge: 'Most Popular',
    priceInr: '₹29,999',
    priceUsd: '$349',
    period: 'one-time',
    timeline: '⏱ 7-12 Days',
    description: 'Comprehensive multi-page corporate web presence engineered for established brands, clinics, and growing firms.',
    features: [
      'Up to 8 Custom Responsive Pages',
      'Figma Design Prototype Handoff',
      'Sub-Second Global Edge Hosting',
      'Structured Schema Markup & Dynamic Sitemap',
      'Inquiry Capture with CRM Webhooks',
      'Full Repository & Code Ownership',
      '30 Days Dedicated Engineering Support',
    ],
    cta: 'Start Business Platform',
    popular: true,
  },
  {
    name: 'Custom Web App / Portal',
    badge: 'Enterprise SaaS',
    priceInr: '₹74,999+',
    priceUsd: '$899+',
    period: 'custom quote',
    timeline: '⏱ 2-4 Weeks',
    description: 'Custom internal tools, multi-tenant SaaS backends, customer portals, and real-time operational hubs.',
    features: [
      'Tailored Relational Database (Cloud D1 / SQL)',
      'Role-Based Authentication & Permissions',
      'Interactive Telemetry & Analytics Dashboard',
      'Automated Document / Invoice Generation',
      'Payment Gateway Settlement Middleware',
      'Zero Software Lock-In Architecture',
      '60 Days Priority Engineering SLA',
    ],
    cta: 'Discuss Custom Scope',
    popular: false,
  },
];

const MONTHLY_TIERS: PricingTier[] = [
  {
    name: 'Essential Web Care & Uptime',
    badge: 'Maintenance Starter',
    priceInr: '₹3,999',
    priceUsd: '$49',
    period: 'per month',
    timeline: 'Continuous SLA',
    description: 'Comprehensive proactive maintenance, uptime monitoring, and security patching for live websites.',
    features: [
      '24/7 Server & Endpoint Uptime Monitoring',
      'Weekly Automated Cloud & Database Backups',
      'Security Patching & Dependency Vulnerability Audits',
      'Sub-Second Core Web Vitals Performance Checks',
      'Up to 2 Hours Minor Content & UI Revisions / Mo',
      'Next-Business-Day SLA Email & WhatsApp Support',
    ],
    cta: 'Subscribe to Web Care',
    popular: false,
  },
  {
    name: 'Business Cloud & Retainer SLA',
    badge: 'Most Popular Retainer',
    priceInr: '₹7,999',
    priceUsd: '$99',
    period: 'per month',
    timeline: 'Priority SLA',
    description: 'Priority engineering support, database optimization, and active feature evolution for growing businesses.',
    features: [
      'Everything in Essential Web Care',
      'Daily Encrypted Cloud Backups with 1-Click Restore',
      'Cloudflare Edge WAF Hardening & DDoS Shielding',
      'Up to 5 Hours Dedicated Feature Dev & Updates / Mo',
      'Database Query Indexing & Load Optimizations',
      'Guaranteed 4-Hour Urgent Incident SLA Response',
      'Direct Senior Solutions Architect WhatsApp Channel',
    ],
    cta: 'Subscribe to Cloud Retainer',
    popular: true,
  },
  {
    name: '24/7 Enterprise Managed NOC',
    badge: 'Enterprise Infrastructure',
    priceInr: '₹19,999',
    priceUsd: '$249',
    period: 'per month',
    timeline: 'Mission-Critical SLA',
    description: 'Full-spectrum DevOps, cluster health monitoring, and zero-downtime CI/CD support for high-traffic apps.',
    features: [
      'Multi-Cloud AWS & Cloudflare Infrastructure NOC',
      'Docker & Kubernetes Cluster Health Monitoring',
      'Automated CI/CD Pipeline Maintenance & Rollbacks',
      'Real-Time Zero-Trust Security & Intrusion Telemetry',
      'Up to 15 Hours Senior Engineering Allocation / Mo',
      'Guaranteed 1-Hour Critical Incident Emergency Response',
      'Dedicated Solutions Architect & Monthly Advisory Call',
    ],
    cta: 'Retain Enterprise NOC',
    popular: false,
  },
];

export default function PricingTable() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('onetime');
  const [currency, setCurrency] = useState<Currency>('INR');

  const currentTiers = billingCycle === 'onetime' ? ONETIME_TIERS : MONTHLY_TIERS;

  return (
    <div>
      {/* Controls Container: Billing Cycle + Currency Switcher */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          maxWidth: '820px',
          margin: '0 auto 40px',
          padding: '12px 18px',
          borderRadius: '16px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
        }}
      >
        {/* Billing Cycle Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>
            Investment Model:
          </span>
          <div
            style={{
              display: 'inline-flex',
              padding: '3px',
              borderRadius: '10px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <button
              type="button"
              onClick={() => setBillingCycle('onetime')}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                border: 'none',
                background: billingCycle === 'onetime' ? 'var(--accent-cyan)' : 'transparent',
                color: billingCycle === 'onetime' ? '#09090b' : 'var(--text-main)',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              One-Time Turnkey Build
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                border: 'none',
                background: billingCycle === 'monthly' ? 'var(--accent-cyan)' : 'transparent',
                color: billingCycle === 'monthly' ? '#09090b' : 'var(--text-main)',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>Monthly Maintenance / AMC</span>
              <span
                style={{
                  fontSize: '0.7rem',
                  padding: '2px 6px',
                  borderRadius: '10px',
                  background: billingCycle === 'monthly' ? '#000000' : '#10b981',
                  color: billingCycle === 'monthly' ? '#ffffff' : '#ffffff',
                  fontWeight: 800,
                }}
              >
                SLA
              </span>
            </button>
          </div>
        </div>

        {/* Currency Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>
            Currency:
          </span>
          <div
            style={{
              display: 'inline-flex',
              padding: '3px',
              borderRadius: '10px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <button
              type="button"
              onClick={() => setCurrency('INR')}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                border: 'none',
                background: currency === 'INR' ? 'rgba(245, 158, 11, 0.2)' : 'transparent',
                color: currency === 'INR' ? 'var(--accent-cyan)' : 'var(--text-muted)',
                fontWeight: currency === 'INR' ? 800 : 500,
                fontSize: '0.82rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              ₹ INR
            </button>
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                border: 'none',
                background: currency === 'USD' ? 'rgba(245, 158, 11, 0.2)' : 'transparent',
                color: currency === 'USD' ? 'var(--accent-cyan)' : 'var(--text-muted)',
                fontWeight: currency === 'USD' ? 800 : 500,
                fontSize: '0.82rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              $ USD (Global)
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: '28px',
          marginBottom: '50px',
        }}
      >
        {currentTiers.map((tier) => {
          const displayPrice = currency === 'INR' ? tier.priceInr : tier.priceUsd;
          return (
            <div
              key={tier.name}
              className="bento-card"
              style={{
                border: tier.popular ? '2px solid var(--accent-cyan)' : '1px solid var(--border-subtle)',
                padding: '36px 28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: tier.popular ? '0 16px 45px rgba(245, 158, 11, 0.2)' : '0 10px 30px rgba(0,0,0,0.15)',
                position: 'relative',
                overflow: 'visible',
              }}
            >
              {tier.popular && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-14px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                    color: '#09090b',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '5px 16px',
                    borderRadius: '20px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    whiteSpace: 'nowrap',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '5px',
                    boxShadow: '0 4px 18px rgba(245, 158, 11, 0.45)',
                    zIndex: 3,
                    lineHeight: 1,
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  {tier.badge}
                </span>
              )}

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '10px' }}>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', color: 'var(--text-main)', margin: 0, lineHeight: 1.3 }}>
                    {tier.name}
                  </h3>
                  <span
                    style={{
                      fontSize: '0.78rem',
                      color: 'var(--accent-cyan)',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      padding: '3px 8px',
                      background: 'rgba(245, 158, 11, 0.08)',
                      borderRadius: '20px',
                      border: '1px solid rgba(245, 158, 11, 0.2)',
                      lineHeight: 1.2,
                    }}
                  >
                    {tier.timeline}
                  </span>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '20px', lineHeight: 1.5 }}>
                  {tier.description}
                </p>

                <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                  <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '2.6rem', fontWeight: 800, color: 'var(--text-main)' }}>
                    {displayPrice}
                  </strong>
                  <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>/{tier.period}</span>
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)', margin: '20px 0' }} />

                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {tier.features.map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: 'var(--text-main)' }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                className={tier.popular ? 'bento-btn-primary' : 'bento-btn-glass'}
                href={`/contact?package=${encodeURIComponent(tier.name)}&cycle=${billingCycle}&currency=${currency}#project-inquiry`}
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  whiteSpace: 'nowrap',
                  padding: '12px 18px',
                  fontSize: '0.94rem',
                  gap: '8px',
                }}
              >
                <span>{tier.cta}</span>
                <span aria-hidden="true" style={{ display: 'inline-block', transition: 'transform 0.2s ease' }}>&rarr;</span>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Global Invoicing & Payment Assurance Banner */}
      <div
        style={{
          background: 'rgba(245, 158, 11, 0.04)',
          border: '1px solid rgba(245, 158, 11, 0.2)',
          borderRadius: '14px',
          padding: '20px 24px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '20px',
          alignItems: 'center',
          marginBottom: '60px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ fontSize: '1.8rem' }}>🇮🇳</div>
          <div>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>
              Domestic Indian Clients
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              GST compliant e-invoices with full 18% Input Tax Credit. UPI, NEFT, IMPS &amp; Net Banking.
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ fontSize: '1.8rem' }}>🌍</div>
          <div>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>
              International Clients (US / UK / EU / UAE)
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              SWIFT Wire, Stripe, PayPal &amp; Multi-Currency corporate card billing in USD / EUR / GBP.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
