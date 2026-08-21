import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'red' | 'charcoal' | 'outline' | 'mono';
  size?: 'sm' | 'md';
  className?: string;
}

export default function Badge({
  children,
  variant = 'red',
  size = 'md',
  className = '',
}: BadgeProps) {
  const base = 'inline-flex items-center font-mono font-bold uppercase tracking-wider rounded border transition-colors';
  
  const sizes = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
  };

  const variants = {
    red: 'bg-industrial-red/10 border-industrial-red/40 text-industrial-red-bright',
    charcoal: 'bg-industrial-surface border-industrial-border text-industrial-muted',
    outline: 'bg-transparent border-industrial-border text-gray-300',
    mono: 'bg-industrial-dark border-industrial-border text-industrial-red-bright text-xs font-mono',
  };

  return (
    <span className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
