import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'red' | 'navy' | 'charcoal' | 'outline' | 'mono';
  size?: 'sm' | 'md';
  className?: string;
}

export default function Badge({
  children,
  variant = 'navy',
  size = 'md',
  className = '',
}: BadgeProps) {
  const base =
    'inline-flex items-center font-mono font-semibold uppercase tracking-widest rounded-sm border transition-colors';

  const sizes = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-[11px] px-2.5 py-1 gap-1.5',
  };

  const variants = {
    navy: 'bg-[#001F5B]/10 border-[#001F5B]/25 text-[#001F5B]',
    red: 'bg-[#C8202F] border-[#C8202F] text-white',
    charcoal: 'bg-[#1D2330] border-[#2D3648] text-[#E4E6EA]',
    outline: 'bg-transparent border-[#B9C2D3] text-[#1D2330]',
    mono: 'bg-[#001F5B] border-[#001F5B] text-white',
  };

  return (
    <span className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
