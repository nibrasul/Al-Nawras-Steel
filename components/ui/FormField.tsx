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
      <label htmlFor={name} className="block text-xs font-mono font-bold text-gray-200 uppercase tracking-wider">
        {label} {required && <span className="text-industrial-red">*</span>}
      </label>
      {children}
      {error && <p className="text-[11px] text-industrial-red font-mono">{error}</p>}
    </div>
  );
}
