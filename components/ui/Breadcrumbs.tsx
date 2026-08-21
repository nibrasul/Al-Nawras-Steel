import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-mono text-industrial-muted">
      <Link href="/" className="hover:text-industrial-red-bright transition flex items-center gap-1">
        <Home className="w-3.5 h-3.5 text-industrial-muted" />
        <span className="sr-only">Home</span>
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={index}>
            <ChevronRight className="w-3.5 h-3.5 text-industrial-border shrink-0" />
            {item.href && !isLast ? (
              <Link href={item.href} className="hover:text-white transition uppercase font-bold">
                {item.label}
              </Link>
            ) : (
              <span className="text-industrial-red-bright font-bold uppercase truncate max-w-[200px]">
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
