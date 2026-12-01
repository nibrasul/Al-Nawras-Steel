import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface CertificationCardProps {
  code: string;
  title: string;
  description: string;
  scope?: string;
}

export default function CertificationCard({
  code,
  title,
  description,
  scope,
}: CertificationCardProps) {
  return (
    <div className="bg-white border border-canvas-border p-6 sm:p-7 space-y-4 flex flex-col justify-between">
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-canvas-border pb-3">
          <span className="text-xs font-mono font-semibold text-accent-red tracking-wider">
            {code}
          </span>
          <ShieldCheck className="w-4 h-4 text-graphite-700" />
        </div>
        <h3 className="text-lg font-semibold tracking-tight text-graphite-900">{title}</h3>
        <p className="text-sm text-graphite-500 leading-relaxed">{description}</p>
      </div>
      {scope && (
        <div className="pt-3 border-t border-canvas-border text-[11px] font-mono text-graphite-400">
          Scope: <span className="text-graphite-700">{scope}</span>
        </div>
      )}
    </div>
  );
}
