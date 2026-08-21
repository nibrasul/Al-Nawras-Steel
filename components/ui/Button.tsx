import React from 'react';
import Link from 'next/link';
import { ArrowRight, Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'text';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  isLoading?: boolean;
  showArrow?: boolean;
  children: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  isLoading = false,
  showArrow = false,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-bold tracking-wider uppercase transition-all duration-200 rounded whitespace-nowrap focus-visible:ring-2 focus-visible:ring-industrial-red disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const sizeStyles = {
    sm: 'text-xs px-3 py-2 gap-1.5',
    md: 'text-xs sm:text-sm px-5 py-3 gap-2',
    lg: 'text-sm sm:text-base px-7 py-4 gap-2.5',
  };

  const variantStyles = {
    primary:
      'bg-industrial-red hover:bg-industrial-red-hover text-white shadow-industrial hover:shadow-red-glow border border-industrial-red/50 active:translate-y-0.5',
    secondary:
      'bg-industrial-card hover:bg-industrial-elevated text-gray-200 hover:text-white border border-industrial-border hover:border-industrial-border-light shadow-industrial-subtle',
    ghost:
      'bg-transparent hover:bg-industrial-surface text-gray-300 hover:text-industrial-red-bright border border-industrial-border/60 hover:border-industrial-red/40',
    text:
      'bg-transparent text-industrial-red-bright hover:text-white p-0 hover:underline font-mono tracking-normal lowercase border-none shadow-none',
  };

  const content = (
    <>
      {isLoading && <Loader2 className="w-4 h-4 animate-spin shrink-0" />}
      <span>{children}</span>
      {showArrow && !isLoading && (
        <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={`group ${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      disabled={disabled || isLoading}
      className={`group ${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {content}
    </button>
  );
}
