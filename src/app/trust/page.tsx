import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import HeroBackdrop from '@/src/components/HeroBackdrop';

export const metadata: Metadata = {
  title: 'Trust & Company Verification',
  description:
    'Transparent business identity, founder verification, official contact details, registration status, and published legal policies for ABSS Nexus Technologies.',
};

export default function TrustPage() {
  const verificationRows = [
    { label: 'Operating Brand Name', value: 'ABSS Nexus Technologies' },
    { label: 'Operating Model & Legal Status', value: 'Founder-led independent software studio (not a private limited corporation; GST/Udyam numbers displayed only when issued & verified)' },
    { label: 'Founder & Primary Contact', value: 'Shubham Kumar (shubham.abssnexus.in)' },
    { label: 'Business Location', value: 'Jaipur, Rajasthan, India' },
    { label: 'Official Business Email', value: 'abssnexus@gmail.com', href: 'mailto:abssnexus@gmail.com' },
    { label: 'Official Phone & WhatsApp', value: '+91 76888 99205', href: 'tel:+917688899205' },
  ];

  const policyLinks = [
    { title: 'Privacy Policy', desc: 'How inquiry data is collected, used, and protected.', href: '/privacy-policy' },
    { title: 'Terms & Conditions', desc: 'Scope, milestone billing, intellectual property transfer, and liability.', href: '/terms-and-conditions' },
    { title: 'Refund & Cancellation Policy', desc: 'Milestone-based cancellation and refund eligibility terms.', href: '/terms-and-conditions#refund-policy' },
    { title: 'Support & Maintenance Policy', desc: 'Post-launch bug-fix window and monthly care response terms.', href: '/terms-and-conditions#support-policy' },
    { title: 'Cookie Policy', desc: 'Minimal analytics and browser storage disclosures.', href: '/cookie-policy' },
  ];

  return (
    <main>
      <section className="bento-hero-section" id="hero" style={{ padding: '40px 0 30px' }}>
        <HeroBackdrop variant="about" />
        <div className="bento-container" style={{ textAlign: 'center' }}>
          <div className="bento-pill-badge" style={{ marginBottom: '18px' }}>
            <span className="live-pulse-dot" aria-hidden="true" />
            <span>Transparency &amp; Accountability</span>
          </div>
          <h1 className="bento-hero-headline" style={{ fontSize: 'clamp(2rem, 4vw, 3.4rem)', maxWidth: '880px', margin: '0 auto 18px' }}>
            Company <span className="gradient-text-hero">Trust &amp; Verification</span>
          </h1>
          <p className="bento-hero-subtitle" style={{ maxWidth: '720px', margin: '0 auto' }}>
            We believe trust comes from clear facts — who runs the studio, how to reach us directly, what our current registration status is, and the exact legal terms governing every project.
          </p>
        </div>
      </section>

      <section className="bento-section" style={{ paddingTop: '20px' }}>
        <div className="bento-container" style={{ maxWidth: '960px' }}>
          <div className="bento-card" style={{ padding: '32px' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--text-main)', margin: '0 0 20px' }}>
              Verified Business &amp; Contact Details
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {verificationRows.map((row) => (
                <div
                  key={row.label}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '8px',
                    paddingBottom: '14px',
                    borderBottom: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                    {row.label}
                  </div>
                  <div style={{ fontSize: '0.94rem', fontWeight: 600, color: 'var(--text-main)' }}>
                    {row.href ? (
                      <a href={row.href} style={{ color: 'var(--accent-cyan)', textDecoration: 'none' }}>
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bento-card" style={{ padding: '32px', marginTop: '28px' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--text-main)', margin: '0 0 12px' }}>
              Client Protections &amp; Commercial Standards
            </h2>
            <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '0.94rem' }}>
              <li><strong style={{ color: 'var(--text-main)' }}>Written Scope First:</strong> Every project begins with an agreed Statement of Work (SOW) listing deliverables, timeline, and revision limits.</li>
              <li><strong style={{ color: 'var(--text-main)' }}>Milestone Payment Structure:</strong> Standard 50% advance, 30% on staging approval, and 20% prior to final launch and handover.</li>
              <li><strong style={{ color: 'var(--text-main)' }}>100% Source Code Ownership:</strong> Upon final milestone clearance, all custom code and repositories transfer to the client.</li>
              <li><strong style={{ color: 'var(--text-main)' }}>Mutual Confidentiality:</strong> NDAs executed upon request before sharing sensitive business workflows or credentials.</li>
            </ul>
          </div>

          <div style={{ marginTop: '36px' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--text-main)', marginBottom: '16px' }}>
              Published Legal &amp; Policy Documents
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
              {policyLinks.map((item) => (
                <Link key={item.title} href={item.href} className="bento-card" style={{ padding: '22px', textDecoration: 'none' }}>
                  <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '6px' }}>
                    {item.title} &rarr;
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    {item.desc}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
