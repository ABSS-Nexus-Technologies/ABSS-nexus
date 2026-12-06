'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function ContactFormInner() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: 'Website Development',
    budget: '₹15,000 - ₹30,000',
    timeline: 'Within 2-4 Weeks',
    message: ''
  });

  useEffect(() => {
    if (!searchParams) return;
    const serviceParam = searchParams.get('service');
    const packageParam = searchParams.get('package');
    const solutionParam = searchParams.get('solution');
    const platformParam = searchParams.get('platform');
    const budgetParam = searchParams.get('budget');

    if (serviceParam) {
      setFormData((prev) => ({
        ...prev,
        service: serviceParam,
        message: prev.message || `Inquiring regarding ${serviceParam} architecture.`,
      }));
    } else if (packageParam) {
      setFormData((prev) => ({
        ...prev,
        message: prev.message || `Interested in the ${packageParam} architecture package.`,
      }));
    } else if (solutionParam) {
      setFormData((prev) => ({
        ...prev,
        message: prev.message || `Inquiring regarding the ${solutionParam} framework.`,
      }));
    } else if (platformParam) {
      setFormData((prev) => ({
        ...prev,
        message: prev.message || `Project Cost Estimator brief: ${platformParam} architecture (Estimated Budget: ₹${budgetParam || 'N/A'}).`,
      }));
    }
  }, [searchParams]);

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMessage(data.message || 'Something went wrong. Please reach out on WhatsApp.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network connection error. Please message us on WhatsApp directly.');
    }
  };

  if (status === 'success') {
    return (
      <div style={{ padding: '32px', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid #10b981', borderRadius: '12px', textAlign: 'center' }}>
        <h3 style={{ color: '#047857', marginBottom: '8px' }}>Inquiry Received Successfully!</h3>
        <p style={{ color: 'var(--color-near-black)', margin: 0 }}>
          Thank you, <strong>{formData.name}</strong>. Our founder Shubham Kumar will review your technical requirements and respond within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {status === 'error' && (
        <div style={{ padding: '14px', background: 'rgba(245, 158, 11, 0.12)', border: '1px solid #f59e0b', borderRadius: '8px', color: 'var(--text-main)', marginBottom: '16px', fontSize: '0.9rem' }}>
          <p style={{ margin: '0 0 10px', fontWeight: 600 }}>{errorMessage}</p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a
              href={`https://wa.me/917688899205?text=${encodeURIComponent(`Hi Shubham, I'm ${formData.name || 'a client'}${formData.company ? ` from ${formData.company}` : ''} (${formData.email || ''}). Service: ${formData.service}, Budget: ${formData.budget}, Timeline: ${formData.timeline}. ${formData.message}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ padding: '8px 14px', borderRadius: '6px', background: '#10b981', color: '#09090b', fontWeight: 700, textDecoration: 'none', fontSize: '0.82rem' }}
            >
              Send via WhatsApp &rarr;
            </a>
            <a
              href={`mailto:abssnexus@gmail.com?subject=${encodeURIComponent(`Project Inquiry: ${formData.service}`)}&body=${encodeURIComponent(`Name: ${formData.name}\nBusiness/Company: ${formData.company || 'N/A'}\nPhone: ${formData.phone}\nBudget: ${formData.budget}\nTimeline: ${formData.timeline}\n\n${formData.message}`)}`}
              style={{ padding: '8px 14px', borderRadius: '6px', background: '#18181b', color: '#fafafa', border: '1px solid rgba(245, 158, 11, 0.4)', fontWeight: 600, textDecoration: 'none', fontSize: '0.82rem' }}
            >
              Send via Email &rarr;
            </a>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        <div className="form-group">
          <label htmlFor="name" style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '6px' }}>
            Your Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Aman Verma"
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-subtle)', background: 'var(--bg-card)', color: 'var(--text-main)', boxSizing: 'border-box' }}
          />
        </div>

        <div className="form-group">
          <label htmlFor="company" style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '6px' }}>
            Business / Company Name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={formData.company}
            onChange={handleChange}
            placeholder="e.g. Sharma Coaching / Clinic"
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-subtle)', background: 'var(--bg-card)', color: 'var(--text-main)', boxSizing: 'border-box' }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginTop: '16px' }}>
        <div className="form-group">
          <label htmlFor="email" style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '6px' }}>
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="yourname@company.com"
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-subtle)', background: 'var(--bg-card)', color: 'var(--text-main)', boxSizing: 'border-box' }}
          />
        </div>

        <div className="form-group">
          <label htmlFor="timeline" style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '6px' }}>
            Expected Timeline
          </label>
          <select
            id="timeline"
            name="timeline"
            value={formData.timeline}
            onChange={handleChange}
            style={{ width: '100%', minHeight: '46px', lineHeight: 1.4, padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-subtle)', background: 'var(--bg-card)', color: 'var(--text-main)', boxSizing: 'border-box' }}
          >
            <option value="Urgent (1-2 Weeks)">Urgent (1–2 Weeks)</option>
            <option value="Within 2-4 Weeks">Within 2–4 Weeks</option>
            <option value="1-2 Months">1–2 Months</option>
            <option value="Flexible / Exploring">Flexible / Exploring</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginTop: '16px' }}>
        <div className="form-group">
          <label htmlFor="phone" style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '6px' }}>
            Phone / WhatsApp Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 76888 99205"
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-subtle)', background: 'var(--bg-card)', color: 'var(--text-main)', boxSizing: 'border-box' }}
          />
        </div>

        <div className="form-group">
          <label htmlFor="service" style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '6px' }}>
            Primary Service Required
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            style={{ width: '100%', minHeight: '46px', lineHeight: 1.4, padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-subtle)', background: 'var(--bg-card)', color: 'var(--text-main)', boxSizing: 'border-box' }}
          >
            <option value="Website Development">Custom Website Development</option>
            <option value="Software Development">Custom Software Development</option>
            <option value="Mobile App Development">Mobile App Development</option>
            <option value="UI/UX Design">UI/UX Design &amp; Prototyping</option>
            <option value="AI & Machine Learning">AI &amp; Machine Learning</option>
            <option value="Cloud & DevOps">Cloud Computing &amp; DevOps</option>
            <option value="Cybersecurity">Cybersecurity &amp; Hardening</option>
            <option value="Data Analytics & BI">Data Analytics &amp; BI</option>
            <option value="E-Commerce Development">E-Commerce Storefront</option>
            <option value="SaaS Development">SaaS Platform Development</option>
            <option value="Managed IT Support">Managed IT Support</option>
          </select>
        </div>
      </div>

      <div className="form-group" style={{ marginTop: '16px' }}>
        <label htmlFor="budget" style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '6px' }}>
          Estimated Budget Range
        </label>
        <select
          id="budget"
          name="budget"
          value={formData.budget}
          onChange={handleChange}
          style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-subtle)', background: 'var(--bg-card)' }}
        >
          <option value="₹10,000 - ₹25,000">₹10,000 - ₹25,000 (Landing Page / Starter)</option>
          <option value="₹25,000 - ₹50,000">₹25,000 - ₹50,000 (Full Business Website)</option>
          <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000 (Custom Portal / E-Commerce)</option>
          <option value="₹1,00,000+">₹1,00,000+ (Enterprise SaaS & Architecture)</option>
        </select>
      </div>

      <div className="form-group" style={{ marginTop: '16px' }}>
        <label htmlFor="message" style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '6px' }}>
          Project Scope &amp; Goals *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Briefly describe your business, existing website URL (if any), and key outcomes..."
          style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-subtle)', background: 'var(--bg-card)' }}
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn btn-glow-cyan"
        style={{ width: '100%', marginTop: '20px', justifyContent: 'center' }}
      >
        {status === 'loading' ? 'Submitting Inquiry...' : 'Submit Project Inquiry →'}
      </button>
    </form>
  );
}

export default function ContactForm() {
  return (
    <Suspense fallback={<div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>Loading inquiry form...</div>}>
      <ContactFormInner />
    </Suspense>
  );
}
