import React from 'react';
import { ShieldAlert } from 'lucide-react';
import Button from './Button';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  actionHref?: string;
}

export default function EmptyState({
  title = 'No items found',
  description = 'There are no records matching your current selection.',
  actionText = 'VIEW ALL CAPABILITIES',
  actionHref = '/services',
}: EmptyStateProps) {
  return (
    <div className="bg-industrial-dark border border-industrial-border rounded-lg p-12 text-center space-y-4 max-w-lg mx-auto my-8">
      <ShieldAlert className="w-12 h-12 text-industrial-muted mx-auto" />
      <h4 className="text-xl font-bold font-mono text-white uppercase">{title}</h4>
      <p className="text-xs text-industrial-muted leading-relaxed">{description}</p>
      {actionHref && (
        <Button href={actionHref} variant="ghost" size="sm" className="mt-2">
          {actionText}
        </Button>
      )}
    </div>
  );
}
