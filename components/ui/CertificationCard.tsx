import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import Badge from './Badge';

interface CertificationCardProps {
  code: string; // e.g. "ISO 9001"
  title: string; // e.g. "Quality Management System"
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
    <div className="bg-industrial-dark border border-industrial-border hover:border-industrial-red/50 rounded-lg p-6 space-y-4 transition-all duration-300 relative overflow-hidden group">
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded bg-industrial-surface border border-industrial-border group-hover:border-industrial-red text-industrial-red-bright flex items-center justify-center">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <Badge variant="mono">{code}</Badge>
      </div>

      <div className="space-y-1">
        <h3 className="text-lg font-bold text-white font-mono uppercase tracking-tight">
          {title}
        </h3>
        <p className="text-xs text-industrial-muted leading-relaxed">
          {description}
        </p>
      </div>

      <div className="pt-3 border-t border-industrial-border/60 flex items-center gap-2 text-xs font-mono text-gray-300">
        <CheckCircle2 className="w-4 h-4 text-industrial-red-bright shrink-0" />
        <span>SCOPE: {scope}</span>
      </div>
    </div>
  );
}
