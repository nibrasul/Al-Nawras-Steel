'use client';

import React, { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle, ArrowUpRight, Loader2 } from 'lucide-react';
import FormField from '../ui/FormField';
import { trackLinkedInConversion } from '@/lib/linkedin/tracking';

interface QuoteFormProps {
  sourcePage?: string;
  defaultService?: string;
  defaultIndustry?: string;
  defaultProduct?: string;
  title?: string;
  subtitle?: string;
  className?: string;
}

export default function QuoteForm({
  sourcePage = 'general_quotation',
  defaultService = '',
  defaultIndustry = '',
  defaultProduct = '',
  title = 'Request a Technical Quotation',
  subtitle = 'Submit your engineering specifications or project inquiry to our Sharjah commercial team.',
  className = '',
}: QuoteFormProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    jobTitle: '',
    industry: defaultIndustry,
    service: defaultService,
    product: defaultProduct,
    message: '',
    honeypot: '',
  });

  const [utm, setUtm] = useState({ utmSource: '', utmMedium: '', utmCampaign: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      setUtm({
        utmSource: params.get('utm_source') || '',
        utmMedium: params.get('utm_medium') || '',
        utmCampaign: params.get('utm_campaign') || '',
      });

      const urlProduct = params.get('product');
      if (urlProduct) setFormData((prev) => ({ ...prev, product: urlProduct }));
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          source: sourcePage,
          ...utm,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to process inquiry.');
      }

      trackLinkedInConversion({
        eventName: sourcePage.includes('contact') ? 'contact_form_submit' : 'quote_form_submit',
        userEmail: formData.email,
        userPhone: formData.phone,
        customData: { industry: formData.industry, service: formData.service },
      });

      setStatus('success');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        company: '',
        jobTitle: '',
        industry: '',
        service: '',
        product: '',
        message: '',
        honeypot: '',
      });
    } catch (err: any) {
      setStatus('error');
      setErrorMsg(err.message || 'An error occurred while logging your quotation request.');
    }
  };

  const inputClass =
    'w-full text-sm px-3.5 py-2.5 bg-canvas-warm/60 border border-canvas-border text-graphite-900 placeholder-graphite-400 focus:bg-white focus:outline-none focus:border-graphite-900 transition-colors';

  return (
    <div className={`bg-white border border-canvas-border shadow-editorial p-6 sm:p-8 relative ${className}`}>
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-accent-red" />

      <div className="mb-6 pb-5 border-b border-canvas-border">
        <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-graphite-400 mb-1.5">
          Commercial &amp; Engineering Desk
        </div>
        <h3 className="text-xl font-semibold tracking-tight text-graphite-900">{title}</h3>
        <p className="text-xs sm:text-sm text-graphite-500 mt-1 leading-relaxed">{subtitle}</p>
      </div>

      {status === 'success' ? (
        <div className="bg-canvas-warm border border-canvas-border p-8 text-center space-y-4 animate-fadeIn">
          <CheckCircle2 className="w-12 h-12 text-accent-red mx-auto" />
          <h4 className="text-lg font-semibold text-graphite-900">Quotation Request Logged</h4>
          <p className="text-sm text-graphite-500 max-w-md mx-auto leading-relaxed">
            Thank you for contacting Al Nawras Steel ME. Your engineering request has been recorded for review by our Sharjah sales and estimation team.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="text-xs font-mono uppercase tracking-wider font-semibold text-accent-red hover:underline pt-2 inline-block"
          >
            Submit Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Honeypot Spam Trap */}
          <div className="hidden" aria-hidden="true">
            <input
              type="text"
              name="honeypot"
              tabIndex={-1}
              value={formData.honeypot}
              onChange={handleChange}
              autoComplete="off"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="First Name" name="firstName" required>
              <input
                type="text"
                name="firstName"
                id="firstName"
                required
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First name"
                className={inputClass}
              />
            </FormField>

            <FormField label="Last Name" name="lastName" required>
              <input
                type="text"
                name="lastName"
                id="lastName"
                required
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last name"
                className={inputClass}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Business Email" name="email" required>
              <input
                type="email"
                name="email"
                id="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="name@company.com"
                className={inputClass}
              />
            </FormField>

            <FormField label="Phone / WhatsApp" name="phone" required>
              <input
                type="tel"
                name="phone"
                id="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+971 50 000 0000"
                className={inputClass}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Company Name" name="company">
              <input
                type="text"
                name="company"
                id="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Organization name"
                className={inputClass}
              />
            </FormField>

            <FormField label="Industry Sector" name="industry">
              <select
                name="industry"
                id="industry"
                value={formData.industry}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select Industry Sector</option>
                <option value="Oil & Gas">Oil &amp; Gas</option>
                <option value="Marine Engineering">Marine Engineering</option>
                <option value="Steel Structures">Steel Structures</option>
                <option value="Heavy Industrial Machine Manufacturing">
                  Heavy Industrial Machine Manufacturing
                </option>
              </select>
            </FormField>
          </div>

          <FormField label="Project Requirements & Specifications" name="message" required>
            <textarea
              name="message"
              id="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Outline your structural steelwork, piping, mud tank, or fabrication scope..."
              className={inputClass}
            />
          </FormField>

          {status === 'error' && (
            <div className="bg-red-50 border border-red-200 text-red-800 p-3 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-accent-red" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full inline-flex items-center justify-center gap-2 bg-graphite-900 hover:bg-accent-red disabled:opacity-60 text-white py-3.5 px-5 text-sm font-semibold tracking-tight transition-colors"
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting Inquiry...</span>
              </>
            ) : (
              <>
                <span>Submit Quotation Request</span>
                <ArrowUpRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
