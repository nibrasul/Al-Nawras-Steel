'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export default function Drawer({ isOpen, onClose, title, children }: DrawerProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-fadeIn">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Slide-out drawer content */}
      <div className="relative w-full max-w-md bg-industrial-dark border-l border-industrial-border h-full flex flex-col justify-between p-6 overflow-y-auto z-10 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-industrial-border">
          {title ? (
            <h3 className="text-lg font-bold font-mono text-white uppercase">{title}</h3>
          ) : (
            <span className="text-xs font-mono font-bold text-industrial-red-bright uppercase">AL NAWRAS STEEL</span>
          )}
          <button
            onClick={onClose}
            className="p-2 text-industrial-muted hover:text-white hover:bg-industrial-surface rounded transition"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="py-6 flex-1">{children}</div>
      </div>
    </div>
  );
}
