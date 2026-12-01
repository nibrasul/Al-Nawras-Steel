import React from 'react';

interface FormFieldProps {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

export default function FormField({
  label,
  name,
  required = false,
  error,
  children,
  className = '',
}: FormFieldProps) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label htmlFor={name} className="block text-xs font-medium text-graphite-700 tracking-tight">
        {label} {required && <span className="text-accent-red">*</span>}
      </label>
      {children}
      {error && <p className="text-[11px] text-accent-red font-mono">{error}</p>}
    </div>
  );
}
