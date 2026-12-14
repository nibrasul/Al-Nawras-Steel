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
      <label
        htmlFor={name}
        className="block text-[11px] font-mono font-semibold text-[#001F5B] uppercase tracking-wider"
      >
        {label} {required && <span className="text-[#C8202F]">*</span>}
      </label>
      {children}
      {error && <p className="text-[11px] text-[#C8202F] font-sans">{error}</p>}
    </div>
  );
}
