'use client';

import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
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

export default function QuoteForm({
  sourcePage = 'general_quotation',
  defaultService = '',
  defaultIndustry = '',
  defaultProduct = '',
  title = 'REQUEST A CUSTOM TECHNICAL QUOTATION',
  subtitle = 'Submit your engineering specifications or project inquiry directly to our Sharjah technical department.',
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

      // Trigger LinkedIn conversion tracking (client tag + server CAPI deduplication)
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

  return (
    <div className={`bg-industrial-dark border border-industrial-border rounded-lg p-6 sm:p-8 shadow-2xl relative overflow-hidden ${className}`}>
      {/* Red Accent Marker */}
      <div className="absolute top-0 left-0 w-full h-1 bg-industrial-red" />

      <div className="border-l-2 border-industrial-red pl-4 mb-6">
        <h3 className="text-xl font-bold font-mono text-white tracking-tight">{title}</h3>
        <p className="text-xs text-industrial-muted mt-1">{subtitle}</p>
      </div>

      {status === 'success' ? (
        <div className="bg-industrial-surface border border-industrial-border rounded-lg p-8 text-center space-y-4 animate-fadeIn">
          <CheckCircle2 className="w-14 h-14 text-industrial-red-bright mx-auto" />
          <h4 className="text-xl font-bold font-mono text-white">Quotation Request Logged</h4>
          <p className="text-xs sm:text-sm text-industrial-muted max-w-md mx-auto leading-relaxed">
            Thank you for contacting Al Nawras Steel ME. Your engineering request has been logged and queued for our Sharjah sales & engineering division.
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="text-xs font-mono font-bold text-industrial-red-bright hover:underline pt-2 inline-block"
          >
            SUBMIT ANOTHER PROJECT INQUIRY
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
            <FormField label="FIRST NAME" name="firstName" required>
              <input
                type="text"
                name="firstName"
                id="firstName"
                required
                value={formData.firstName}
                onChange={handleChange}
                placeholder="John"
                className="w-full text-xs p-3 bg-industrial-surface border border-industrial-border rounded text-white placeholder-gray-500 focus:outline-none focus:border-industrial-red transition"
              />
            </FormField>

            <FormField label="LAST NAME" name="lastName" required>
              <input
                type="text"
                name="lastName"
                id="lastName"
                required
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Doe"
                className="w-full text-xs p-3 bg-industrial-surface border border-industrial-border rounded text-white placeholder-gray-500 focus:outline-none focus:border-industrial-red transition"
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="BUSINESS EMAIL" name="email" required>
              <input
                type="email"
                name="email"
                id="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="john@company.com"
                className="w-full text-xs p-3 bg-industrial-surface border border-industrial-border rounded text-white placeholder-gray-500 focus:outline-none focus:border-industrial-red transition"
              />
            </FormField>

            <FormField label="PHONE / WHATSAPP" name="phone" required>
              <input
                type="tel"
                name="phone"
                id="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+971 50 123 4567"
                className="w-full text-xs p-3 bg-industrial-surface border border-industrial-border rounded text-white placeholder-gray-500 focus:outline-none focus:border-industrial-red transition"
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="COMPANY NAME" name="company">
              <input
                type="text"
                name="company"
                id="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Energy Infrastructure LLC"
                className="w-full text-xs p-3 bg-industrial-surface border border-industrial-border rounded text-white placeholder-gray-500 focus:outline-none focus:border-industrial-red transition"
              />
            </FormField>

            <FormField label="TARGET SECTOR" name="industry">
              <select
                name="industry"
                id="industry"
                value={formData.industry}
                onChange={handleChange}
                className="w-full text-xs p-3 bg-industrial-surface border border-industrial-border rounded text-white focus:outline-none focus:border-industrial-red transition"
              >
                <option value="">Select Industry Sector</option>
                <option value="Oil & Gas">Oil & Gas Infrastructure</option>
                <option value="Marine">Marine & Offshore</option>
                <option value="Civil Engineering">Civil Engineering</option>
                <option value="Industrial">Industrial Manufacturing</option>
                <option value="Construction">Industrial Construction</option>
                <option value="Energy">Energy & Power Plants</option>
              </select>
            </FormField>
          </div>

          <FormField label="PROJECT REQUIREMENTS & SPECS" name="message" required>
            <textarea
              name="message"
              id="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Describe your structural steelwork, piping, mud tank, or fabrication requirements (e.g. tonnage, material grade, specs)..."
              className="w-full text-xs p-3 bg-industrial-surface border border-industrial-border rounded text-white placeholder-gray-500 focus:outline-none focus:border-industrial-red transition"
            />
          </FormField>

          {status === 'error' && (
            <div className="bg-red-950/60 border border-industrial-red text-red-200 p-3 rounded text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-industrial-red-bright" />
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
            SUBMIT QUOTATION REQUEST
          </Button>
        </form>
      )}
    </div>
  );
}
