'use client';

import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface LeadFormProps {
  sourcePage?: string;
  defaultService?: string;
  defaultIndustry?: string;
  title?: string;
  subtitle?: string;
}

export default function LeadForm({
  sourcePage = 'general',
  defaultService = '',
  defaultIndustry = '',
  title = 'Request a Custom Quotation',
  subtitle = 'Submit your engineering specifications or project inquiry to our Sharjah team.',
}: LeadFormProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    jobTitle: '',
    industry: defaultIndustry,
    service: defaultService,
    message: '',
    honeypot: '', // Spam bot trap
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
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
        throw new Error(data.error || 'Failed to submit form.');
      }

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
        message: '',
        honeypot: '',
      });
    } catch (err: any) {
      setStatus('error');
      setErrorMsg(err.message || 'An error occurred while submitting your enquiry.');
    }
  };

  return (
    <div className="bg-white border border-steel-200 rounded-lg p-6 sm:p-8 shadow-xl relative overflow-hidden">
      <div className="border-l-4 border-brand-orange pl-4 mb-6">
        <h3 className="text-xl font-bold text-steel-950 font-mono tracking-tight">{title}</h3>
        <p className="text-xs text-steel-600 mt-1">{subtitle}</p>
      </div>

      {status === 'success' ? (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center space-y-3 animate-fadeIn">
          <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto" />
          <h4 className="text-base font-bold text-green-950">Enquiry Submitted Successfully</h4>
          <p className="text-xs text-green-800 leading-relaxed">
            Thank you for contacting Al Nawras Steel ME. Your project specifications have been securely logged in our lead system and our engineering department will contact you shortly.
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="text-xs font-bold text-brand-orange hover:underline pt-2 inline-block"
          >
            Submit Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Honeypot field - hidden from humans */}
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
            <div>
              <label className="block text-xs font-bold text-steel-800 mb-1">
                FIRST NAME <span className="text-brand-orange">*</span>
              </label>
              <input
                type="text"
                name="firstName"
                required
                value={formData.firstName}
                onChange={handleChange}
                placeholder="John"
                className="w-full text-xs p-3 bg-steel-50 border border-steel-300 rounded text-steel-900 focus:outline-none focus:border-brand-orange transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-steel-800 mb-1">
                LAST NAME <span className="text-brand-orange">*</span>
              </label>
              <input
                type="text"
                name="lastName"
                required
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Doe"
                className="w-full text-xs p-3 bg-steel-50 border border-steel-300 rounded text-steel-900 focus:outline-none focus:border-brand-orange transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-steel-800 mb-1">
                BUSINESS EMAIL <span className="text-brand-orange">*</span>
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="john@company.com"
                className="w-full text-xs p-3 bg-steel-50 border border-steel-300 rounded text-steel-900 focus:outline-none focus:border-brand-orange transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-steel-800 mb-1">
                PHONE NUMBER <span className="text-brand-orange">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+971 50 123 4567"
                className="w-full text-xs p-3 bg-steel-50 border border-steel-300 rounded text-steel-900 focus:outline-none focus:border-brand-orange transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-steel-800 mb-1">COMPANY NAME</label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Energy Infrastructure LLC"
                className="w-full text-xs p-3 bg-steel-50 border border-steel-300 rounded text-steel-900 focus:outline-none focus:border-brand-orange transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-steel-800 mb-1">TARGET INDUSTRY</label>
              <select
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                className="w-full text-xs p-3 bg-steel-50 border border-steel-300 rounded text-steel-900 focus:outline-none focus:border-brand-orange transition"
              >
                <option value="">Select Industry</option>
                <option value="Oil & Gas">Oil & Gas</option>
                <option value="Marine">Marine & Offshore</option>
                <option value="Civil Engineering">Civil Engineering</option>
                <option value="Industrial">Industrial Manufacturing</option>
                <option value="Construction">Construction</option>
                <option value="Energy">Energy & Power</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-steel-800 mb-1">
              PROJECT REQUIREMENTS <span className="text-brand-orange">*</span>
            </label>
            <textarea
              name="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Describe your structural steel, piping, mud tank, or general fabrication requirements..."
              className="w-full text-xs p-3 bg-steel-50 border border-steel-300 rounded text-steel-900 focus:outline-none focus:border-brand-orange transition"
            />
          </div>

          {status === 'error' && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-bold uppercase tracking-wider py-4 rounded shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>LOGGING ENQUIRY TO CRM QUEUE...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>SUBMIT ENQUIRY</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
