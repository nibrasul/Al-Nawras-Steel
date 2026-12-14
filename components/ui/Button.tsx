import React from 'react';
import Link from 'next/link';
import { ArrowRight, Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'navy' | 'ghost' | 'text';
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
    'inline-flex items-center justify-center font-display font-bold tracking-wider uppercase transition-colors duration-200 rounded-sm whitespace-nowrap focus-visible:ring-2 focus-visible:ring-[#C8202F] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-2 gap-1.5',
    md: 'text-xs sm:text-sm px-5 py-3 gap-2',
    lg: 'text-sm px-7 py-3.5 gap-2.5',
  };

  const variantStyles = {
    primary:
      'bg-[#C8202F] hover:bg-[#A61926] text-white border border-[#C8202F]',
    navy:
      'bg-[#001F5B] hover:bg-[#001642] text-white border border-[#001F5B]',
    secondary:
      'bg-transparent hover:bg-white/10 text-white border border-white/35 hover:border-white',
    ghost:
      'bg-transparent hover:bg-[#F5F7FA] text-[#001F5B] border border-[#B9C2D3] hover:border-[#001F5B]',
    text:
      'bg-transparent text-[#C8202F] hover:text-[#001F5B] p-0 border-none',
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
