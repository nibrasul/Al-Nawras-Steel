'use client';

import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import ProjectCard from '@/components/ui/ProjectCard';

interface CaseStudyItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  outcome: string | null;
  imageUrl: string | null;
}

export default function CaseStudiesFilter({ items }: { items: CaseStudyItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((i) => i.category).filter(Boolean)));
    return ['All', ...unique];
  }, [items]);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [items, selectedCategory, searchQuery]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-industrial-border font-mono">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded border transition-colors ${
                selectedCategory === cat
                  ? 'bg-industrial-red text-white border-industrial-red'
                  : 'bg-industrial-dark text-industrial-muted border-industrial-border hover:text-white hover:border-gray-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative max-w-xs w-full">
          <Search className="w-4 h-4 text-industrial-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by title or scope..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-industrial-dark border border-industrial-border rounded text-white placeholder-gray-500 focus:outline-none focus:border-industrial-red"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 bg-industrial-dark border border-industrial-border rounded-lg text-center text-xs font-mono text-industrial-muted">
          No case studies match the selected filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filtered.map((cs, i) => (
            <ProjectCard
              key={cs.id}
              slug={cs.slug}
              title={cs.title}
              category={cs.category}
              description={cs.description}
              outcome={cs.outcome}
              imageUrl={cs.imageUrl}
              index={`0${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
