import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/src/components/ContactForm';
import FaqAccordion from '@/src/components/FaqAccordion';
import HeroBackdrop from '@/src/components/HeroBackdrop';

export const metadata: Metadata = {
  title: 'Contact Us & Start Your Project | ABSS Nexus Technologies',
  description:
    'Get in touch with ABSS Nexus Technologies for new project inquiries, software consulting, and technical advisory. Reach us via phone, email, or WhatsApp.',
};

const preInquiryFaqs = [
  {
    id: 'nda-policy',
    question: 'Do you execute Non-Disclosure Agreements (NDAs) before discussing project details?',
    answer:
      'Yes, absolutely. We treat intellectual property with utmost seriousness. We can execute a mutual, legally binding NDA prior to reviewing your wireframes, proprietary business workflows, or database architectures.',
    category: 'Legal & IP',
  },
  {
    id: 'turnaround-time',
    question: 'What are your typical project delivery timelines?',
    answer:
      'Turnkey single-page Landing Pages typically ship within 3–5 days. Custom multi-page corporate platforms deliver in 7–12 days. Complex custom Web Applications and SaaS portals take 2–4 weeks with staging demo reviews delivered every Friday.',
    category: 'Delivery',
  },
  {
    id: 'payment-milestones',
    question: 'How are project payments structured?',
    answer:
      'We work on transparent, milestone-based schedules: typically 40% initial kickoff deposit, 30% upon staging environment feature demonstration, and the final 30% upon production deployment, source code transfer, and IP sign-off.',
    category: 'Finance',
  },
  {
    id: 'code-ownership',
    question: 'Do I own 100% of the source code, repository, and database upon completion?',
    answer:
      'Yes. 100% full intellectual property, source code repositories (GitHub/GitLab), database schemas, and digital assets are transferred to your enterprise account with zero recurring proprietary lock-in fees.',
    category: 'Ownership',
  },
  {
    id: 'international-clients',
    question: 'Do you work with international clients outside India?',
    answer:
      'Yes. Over 40% of our consulting engagements serve clients in the US, UK, Canada, Europe, and UAE. We support frictionless billing via SWIFT Wire, Stripe, PayPal, and multi-currency corporate credit cards in USD, EUR, and GBP.',
    category: 'Global',
  },
  {
    id: 'post-launch-support',
    question: 'What support is included after the platform is deployed?',
    answer:
      'Every project includes 14 to 60 days of complimentary post-launch engineering warranty covering bug fixes, speed audits, and configuration support. Afterward, you can retain our optional monthly Web Care & Cloud SLA packages.',
    category: 'Maintenance',
  },
];

export default function ContactPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bento-hero-section" id="hero" style={{ padding: '40px 0 30px' }}>
        <HeroBackdrop variant="contact" />
        <div className="bento-container" style={{ textAlign: 'center' }}>
          <div className="bento-pill-badge">
            <span className="live-pulse-dot" aria-hidden="true" />
            <span>Founder-Led Advisory &bull; Sub-4-Hour Response SLA</span>
          </div>
          <h1 className="bento-hero-headline" style={{ fontSize: 'clamp(2rem, 4vw, 3.4rem)' }}>
            Let&apos;s Build Something <span className="gradient-text-hero">Extraordinary</span>
          </h1>
          <p className="bento-hero-subtitle" style={{ maxWidth: '720px' }}>
            Whether you have a comprehensive technical specification ready or simply want to explore architectural options for your business, we are ready to guide you toward the right solution.
          </p>
        </div>
      </section>

      {/* Main Contact Grid (Direct Info + Inquiry Form) */}
      <section className="bento-section" id="project-inquiry" style={{ paddingTop: '50px' }}>
        <div className="bento-container" style={{ maxWidth: '1100px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '36px', alignItems: 'start' }}>
            {/* Left: Direct Contact Information */}
            <div>
              <div style={{ marginBottom: '24px' }}>
                <span className="bento-section-eyebrow">Direct Contact</span>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '8px' }}>
                  Get in Touch Directly
                </h2>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                  We typically respond to inquiries within 4 business hours.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="bento-card" style={{ padding: '24px' }}>
                  <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', color: 'var(--accent-cyan)', fontWeight: 700, letterSpacing: '0.06em', display: 'block', marginBottom: '6px' }}>
                    Telephone &amp; WhatsApp Hotline
                  </span>
                  <a href="tel:+917688899205" style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-main)', textDecoration: 'none', fontFamily: 'var(--font-heading)' }}>
                    +91 76888 99205
                  </a>
                  <p style={{ margin: '6px 0 0', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Mon &ndash; Sat, 9:00 AM &ndash; 7:00 PM IST &bull; 24/7 Priority for SLA Clients
                  </p>
                </div>

                <div className="bento-card" style={{ padding: '24px' }}>
                  <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', color: 'var(--accent-cyan)', fontWeight: 700, letterSpacing: '0.06em', display: 'block', marginBottom: '6px' }}>
                    Official Corporate Email
                  </span>
                  <a href="mailto:abssnexus@gmail.com" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)', textDecoration: 'none' }}>
                    abssnexus@gmail.com
                  </a>
                  <p style={{ margin: '6px 0 0', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    For RFP documents, vendor compliance, and formal engineering proposals
                  </p>
                </div>

                <div className="bento-card" style={{ padding: '24px' }}>
                  <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', color: 'var(--accent-cyan)', fontWeight: 700, letterSpacing: '0.06em', display: 'block', marginBottom: '6px' }}>
                    Registered Operational Office
                  </span>
                  <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    Jaipur, Rajasthan, India
                  </p>
                  <p style={{ margin: '6px 0 0', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    MSME Registered Digital Enterprise &bull; Reg. UDYAM-RJ-17-0245464
                  </p>
                </div>

                <div style={{ marginTop: '8px' }}>
                  <a
                    className="bento-btn-whatsapp"
                    href="https://wa.me/917688899205?text=Hi%20Shubham%2C%20I%20saw%20your%20portfolio%20on%20ABSS%20Nexus%20Technologies%20and%20I%20want%20to%20discuss%20a%20new%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    <span>Chat Directly on WhatsApp &rarr;</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="bento-card" style={{ padding: '36px' }}>
              <div style={{ marginBottom: '20px' }}>
                <span className="bento-badge-live" style={{ marginBottom: '8px' }}>Active Response Queue</span>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', color: 'var(--text-main)', margin: '6px 0' }}>
                  Start Your Project Inquiry
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Fill out the scope brief below and we will prepare a tailored engineering proposal.
                </p>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Jaipur Corporate HQ Architectural Showcase Card */}
      <section className="bento-section" style={{ paddingTop: '20px' }}>
        <div className="bento-container" style={{ maxWidth: '1100px' }}>
          <div
            className="bento-card"
            style={{
              padding: '36px',
              border: '1px solid rgba(0, 194, 255, 0.35)',
              background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.95), rgba(7, 10, 19, 0.95))',
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px', alignItems: 'center' }}>
              <div>
                <span className="bento-badge-live" style={{ marginBottom: '10px' }}>
                  <span className="live-pulse-dot" aria-hidden="true" />
                  <span>Jaipur Headquarters &bull; Rajasthan</span>
                </span>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', color: 'var(--text-main)', margin: '8px 0 12px' }}>
                  Engineering Operations &amp; Client Advisory Hub
                </h3>
                <p style={{ fontSize: '0.94rem', color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: '20px' }}>
                  Our central engineering and solutions architecture operations are anchored in the historic and tech-driven city of Jaipur, Rajasthan. From here, our core team directs production deployments, architecture audits, and high-concurrency client infrastructure worldwide.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '0.86rem', color: 'var(--text-main)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: 'var(--accent-cyan)' }}>📍</span>
                    <span>Jaipur, Rajasthan, India</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: '#10b981' }}>⏱</span>
                    <span>Mon &ndash; Sat: 09:00 &ndash; 19:00 IST</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: '#a855f7' }}>🛡️</span>
                    <span>24/7 Critical Uptime Support</span>
                  </div>
                </div>
              </div>

              {/* Verified Trust Badges Strip */}
              <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '24px', textAlign: 'center' }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-cyan)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '14px' }}>
                  Verified Legal Credentials
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', flexWrap: 'wrap', marginBottom: '14px' }}>
                  <div style={{ background: '#ffffff', padding: '8px 14px', borderRadius: '10px' }}>
                    <img src="/assets/images/msme-logo.webp" alt="MSME Logo" style={{ height: '36px', width: 'auto', objectFit: 'contain' }} loading="lazy" />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <img src="/assets/images/abss-seal.png" alt="ABSS Corporate Seal" style={{ height: '40px', width: 'auto', objectFit: 'contain' }} loading="lazy" />
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-main)' }}>Corporate Seal</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Verified Entity</div>
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  Government of India MSME Registration: <strong style={{ color: 'var(--text-main)' }}>UDYAM-RJ-17-0245464</strong>. Strict legal NDAs on all engagements.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Inquiry FAQ Section */}
      <section className="bento-section" style={{ paddingTop: '40px', paddingBottom: '70px' }}>
        <div className="bento-container" style={{ maxWidth: '960px' }}>
          <div className="bento-section-header" style={{ marginBottom: '28px' }}>
            <span className="bento-section-eyebrow">Client Assurance</span>
            <h2 className="bento-section-title">Pre-Inquiry Frequently Asked Questions</h2>
            <p className="bento-section-subtitle">
              Common questions answered upfront before you start your project with ABSS Nexus Technologies.
            </p>
          </div>

          <FaqAccordion items={preInquiryFaqs} />

          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Have another question?{' '}
              <a
                href="https://wa.me/917688899205?text=Hi%20Shubham%2C%20I%20have%20a%20question%20before%20starting%20my%20project."
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent-cyan)', fontWeight: 700, textDecoration: 'none' }}
              >
                Ask directly on WhatsApp (+91 76888 99205) &rarr;
              </a>
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
