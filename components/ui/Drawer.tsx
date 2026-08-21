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
    <div className="fixed inset-0 z-[9999] flex justify-end animate-fadeIn">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/90 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Slide-out drawer content panel */}
      <div className="relative w-full max-w-sm sm:max-w-md bg-[#0A0C10] border-l border-industrial-border h-full flex flex-col justify-between p-6 overflow-y-auto z-10 shadow-2xl text-white">
        {/* Drawer Header */}
        <div className="flex items-center justify-between pb-4 border-b border-industrial-border shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-industrial-red rounded flex items-center justify-center font-black text-white text-xs font-mono">
              AN
            </div>
            <span className="text-xs font-mono font-black text-white uppercase tracking-wider">
              {title || 'AL NAWRAS STEEL'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white bg-industrial-dark hover:bg-industrial-red hover:text-white rounded-lg transition-colors border border-industrial-border"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Scrollable Content */}
        <div className="py-6 flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
