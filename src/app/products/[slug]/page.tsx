import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import HeroBackdrop from '@/src/components/HeroBackdrop';

interface ProductSpec {
  slug: string;
  name: string;
  status: 'Completed & Live' | 'In Development';
  statusColor: string;
  tagline: string;
  overview: string;
  features: string[];
  stack: string[];
  pricingNote: string;
  demoUrl?: string;
}

const PRODUCTS: Record<string, ProductSpec> = {
  erp: {
    slug: 'erp',
    name: 'ABSS ERP',
    status: 'In Development',
    statusColor: '#f59e0b',
    tagline: 'Modular Inventory, GST Billing & Operations Blueprint for SMEs',
    overview:
      'ABSS ERP is currently in active development as a modular operations blueprint for Indian distributors and SMEs. Available today as a custom-deployed build or early-access waitlist.',
    features: [
      'Multi-warehouse stock & SKU tracking',
      'GST-ready quotation & invoice generation',
      'Supplier & purchase order ledgers',
      'Role-based access for staff & managers',
    ],
    stack: ['Next.js 16', 'TypeScript', 'PostgreSQL / Cloud D1', 'REST APIs'],
    pricingNote: 'Available as Custom Deployment (from ₹49,999) or Early Access Waitlist',
  },
  crm: {
    slug: 'crm',
    name: 'ABSS CRM',
    status: 'In Development',
    statusColor: '#f59e0b',
    tagline: 'Lead Pipeline, Follow-Up Tracking & WhatsApp Routing Blueprint',
    overview:
      'ABSS CRM is in active development to help coaching institutes, clinics, and agencies track inquiries from New to Won without losing follow-ups.',
    features: [
      'Visual pipeline stages (New, Contacted, Proposal Sent, Won, Lost)',
      '24-hour follow-up reminders & notes',
      'Website form & WhatsApp lead capture',
      'Team assignment & basic conversion reporting',
    ],
    stack: ['Next.js 16', 'TypeScript', 'Zod Validation', 'Resend / Webhooks'],
    pricingNote: 'Available as Custom Deployment (from ₹39,999) or Early Access Waitlist',
  },
  hrm: {
    slug: 'hrm',
    name: 'ABSS HRM',
    status: 'In Development',
    statusColor: '#f59e0b',
    tagline: 'Attendance, Leave Management & Payroll Workflow Blueprint',
    overview:
      'ABSS HRM is in development for growing teams that want straightforward attendance logs, leave approvals, and monthly payroll sheets without enterprise bloat.',
    features: [
      'Employee directory & role records',
      'Daily attendance & leave approval flow',
      'Monthly salary & payslip export',
      'Document & onboarding checklist storage',
    ],
    stack: ['Next.js 16', 'TypeScript', 'Relational SQL', 'PDF Export'],
    pricingNote: 'Early Access Waitlist / Custom Scoped Build',
  },
  intennexus: {
    slug: 'intennexus',
    name: 'IntenNexus',
    status: 'Completed & Live',
    statusColor: '#10b981',
    tagline: 'Developer Learning & Internship Platform by ABSS Nexus',
    overview:
      'IntenNexus is a completed, live EdTech and internship platform connecting students with guided technical projects, code reviews, and verifiable completion records.',
    features: [
      'Structured web, React, Python & cloud learning tracks',
      'Supervised project submissions & Git workflows',
      'Clear eligibility & completion criteria',
      'QR-verifiable completion certificates',
    ],
    stack: ['Next.js', 'TypeScript', 'Cloud Hosting', 'REST APIs'],
    pricingNote: 'Live Platform at intennexus.com',
    demoUrl: 'https://www.intennexus.com',
  },
};

export function generateStaticParams() {
  return Object.keys(PRODUCTS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS[slug];
  if (!product) return { title: 'Product Not Found' };
  return {
    title: `${product.name} (${product.status})`,
    description: product.overview,
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = PRODUCTS[slug];
  if (!product) notFound();

  return (
    <main>
      <section className="bento-hero-section" style={{ padding: '40px 0 30px' }}>
        <HeroBackdrop variant="ecosystem" />
        <div className="bento-container" style={{ textAlign: 'center', maxWidth: '860px' }}>
          <div className="bento-pill-badge" style={{ marginBottom: '16px' }}>
            <span className="live-pulse-dot" style={{ background: product.statusColor }} aria-hidden="true" />
            <span>Status: {product.status}</span>
          </div>
          <h1 className="bento-hero-headline" style={{ fontSize: 'clamp(2rem, 4vw, 3.4rem)', marginBottom: '14px' }}>
            {product.name}
          </h1>
          <p className="bento-hero-subtitle" style={{ maxWidth: '720px', margin: '0 auto 28px' }}>
            {product.tagline}
          </p>
          <div className="bento-hero-actions" style={{ justifyContent: 'center' }}>
            {product.demoUrl ? (
              <a href={product.demoUrl} target="_blank" rel="noopener noreferrer" className="bento-btn-primary">
                <span>Visit Live Platform &rarr;</span>
              </a>
            ) : (
              <Link href={`/contact?service=${encodeURIComponent(product.name)}#project-inquiry`} className="bento-btn-primary">
                <span>Request Demo / Join Waitlist &rarr;</span>
              </Link>
            )}
            <Link href="/ecosystem" className="bento-btn-glass">
              <span>Back to Ecosystem</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bento-section" style={{ paddingTop: '20px', paddingBottom: '70px' }}>
        <div className="bento-container" style={{ maxWidth: '920px', display: 'grid', gap: '24px' }}>
          <div className="bento-card" style={{ padding: '32px' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', color: 'var(--text-main)', margin: '0 0 12px' }}>
              Product Overview
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, margin: 0 }}>{product.overview}</p>
          </div>

          <div className="bento-card" style={{ padding: '32px' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', color: 'var(--text-main)', margin: '0 0 14px' }}>
              Key Features &amp; Scope
            </h2>
            <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
              {product.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>

          <div className="bento-card" style={{ padding: '32px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-main)', margin: '0 0 10px' }}>Technology Stack</h3>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {product.stack.map((tech) => (
                  <span key={tech} className="service-tag">{tech}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-main)', margin: '0 0 8px' }}>Availability &amp; Pricing</h3>
              <p style={{ margin: 0, color: 'var(--accent-cyan)', fontWeight: 600, fontSize: '0.92rem' }}>{product.pricingNote}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
