'use client';

import React from 'react';
import QuoteForm from './QuoteForm';

interface LeadFormProps {
  sourcePage?: string;
  defaultService?: string;
  defaultIndustry?: string;
  defaultProduct?: string;
  title?: string;
  subtitle?: string;
  className?: string;
}

export default function LeadForm(props: LeadFormProps) {
  return <QuoteForm {...props} />;
}

