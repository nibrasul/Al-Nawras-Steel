import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

interface CertificationCardProps {
  code: string;
  title: string;
  description: string;
  scope: string;
}

export default function CertificationCard({
  code,
  title,
  description,
  scope,
}: CertificationCardProps) {
  return (
    <div className="bg-white border border-[#B9C2D3]/70 hover:border-[#001F5B] rounded-sm p-6 space-y-4 transition-colors">
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-sm bg-[#001F5B] text-white flex items-center justify-center">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <span className="font-mono text-xs font-bold text-[#C8202F] border border-[#C8202F]/30 bg-[#C8202F]/5 px-2.5 py-1 rounded-sm">
          {code}
        </span>
      </div>

      <div className="space-y-1.5">
        <h3 className="text-base sm:text-lg font-extrabold text-[#001F5B] font-display uppercase tracking-tight">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-sans">
          {description}
        </p>
      </div>

      <div className="pt-3 border-t border-[#E4E6EA] flex items-center gap-2 text-xs font-mono text-[#1D2330]">
        <CheckCircle2 className="w-4 h-4 text-[#001F5B] shrink-0" />
        <span>SCOPE: {scope}</span>
      </div>
    </div>
  );
}
