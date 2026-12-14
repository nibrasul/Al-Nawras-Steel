'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import FormField from '../ui/FormField';
import Button from '../ui/Button';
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

const COUNTRY_CODES = [
  { label: 'AE +971', value: '+971' },
  { label: 'SA +966', value: '+966' },
  { label: 'OM +968', value: '+968' },
  { label: 'QA +974', value: '+974' },
  { label: 'KW +965', value: '+965' },
  { label: 'BH +973', value: '+973' },
  { label: 'UK +44', value: '+44' },
  { label: 'US +1', value: '+1' },
  { label: 'IN +91', value: '+91' },
];

export default function QuoteForm({
  sourcePage = 'general_quotation',
  defaultService = '',
  defaultIndustry = '',
  defaultProduct = '',
  title = 'REQUEST A CUSTOM TECHNICAL QUOTATION',
  subtitle = 'Submit your engineering specifications or project inquiry directly to our Sharjah technical department.',
  className = '',
}: QuoteFormProps) {
  const [countryCode, setCountryCode] = useState('+971');
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [receiveUpdates, setReceiveUpdates] = useState(true);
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

    const fullPhone = formData.phone.startsWith('+')
      ? formData.phone
      : `${countryCode} ${formData.phone}`;

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          phone: fullPhone,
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
        userPhone: fullPhone,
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
        industry: defaultIndustry,
        service: defaultService,
        product: defaultProduct,
        message: '',
        honeypot: '',
      });
    } catch (err: any) {
      setStatus('error');
      setErrorMsg(err.message || 'An error occurred while logging your quotation request.');
    }
  };

  const inputClass =
    'w-full text-sm px-3.5 py-2.5 bg-[#F8FAFC] border border-[#B9C2D3] rounded-sm text-[#1D2330] placeholder:text-[#94A3B8] focus:bg-white focus:outline-none focus:border-[#001F5B] focus:ring-2 focus:ring-[#001F5B]/10 transition-all';

  return (
    <div className={`bg-white border border-[#B9C2D3]/80 rounded-sm p-6 sm:p-8 shadow-sm relative overflow-hidden ${className}`}>
      <div className="absolute top-0 left-0 w-full h-1 bg-brand-gradient-bar" />

      <div className="border-l-2 border-[#C8202F] pl-4 mb-6">
        <h3 className="text-xl font-extrabold font-display uppercase text-[#001F5B] tracking-tight">{title}</h3>
        <p className="text-xs sm:text-sm text-[#475569] mt-1 font-sans">{subtitle}</p>
      </div>

      {status === 'success' ? (
        <div className="bg-[#F5F7FA] border border-[#B9C2D3]/70 rounded-sm p-8 text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-[#001F5B] mx-auto" />
          <h4 className="text-xl font-extrabold font-display uppercase text-[#001F5B]">Quotation Request Logged</h4>
          <p className="text-xs sm:text-sm text-[#475569] max-w-md mx-auto leading-relaxed font-sans">
            Thank you for contacting Al Nawras Steel ME. Your engineering request has been logged and queued for our Sharjah sales &amp; engineering division.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="text-xs font-display font-bold text-[#C8202F] hover:text-[#001F5B] uppercase tracking-wider pt-2 inline-block"
          >
            Submit Another Project Inquiry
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
            <FormField label="First name" name="firstName" required>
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

            <FormField label="Last name" name="lastName" required>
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
            <FormField label="Email" name="email" required>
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

            <div className="grid grid-cols-12 gap-3">
              <FormField label="Code" name="countryCode" className="col-span-4">
                <select
                  name="countryCode"
                  id="countryCode"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className={`${inputClass} px-2`}
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="Phone" name="phone" required className="col-span-8">
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="50 123 4567"
                  className={inputClass}
                />
              </FormField>
            </div>
          </div>

          <FormField label="What would you like to enquire about?" name="message" required>
            <textarea
              name="message"
              id="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Describe your structural steelwork, piping, mud tank, or fabrication requirements..."
              className={inputClass}
            />
          </FormField>

          <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-[#1D2330] font-sans">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={agreedTerms}
                onChange={(e) => setAgreedTerms(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#001F5B] rounded-sm border-[#B9C2D3] shrink-0"
              />
              <span>
                I agree to the terms &amp; conditions{' '}
                <Link
                  href="/terms-and-conditions"
                  className="text-[#001F5B] font-semibold underline hover:text-[#C8202F]"
                >
                  View terms of use
                </Link>
              </span>
            </label>

            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={receiveUpdates}
                onChange={(e) => setReceiveUpdates(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#001F5B] rounded-sm border-[#B9C2D3] shrink-0"
              />
              <span>I would like to receive updates about the company</span>
            </label>
          </div>

          {status === 'error' && (
            <div className="bg-[#C8202F]/10 border border-[#C8202F]/40 text-[#C8202F] p-3.5 rounded-sm text-xs flex items-center gap-2 font-sans">
              <AlertCircle className="w-4 h-4 shrink-0 text-[#C8202F]" />
              <span>{errorMsg}</span>
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={status === 'loading'}
            showArrow
            className="w-full"
          >
            Submit Quotation Request
          </Button>
        </form>
      )}
    </div>
  );
}
