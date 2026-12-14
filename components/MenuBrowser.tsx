'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, X } from 'lucide-react';
import FoodCard from '@/components/FoodCard';
import { displayName } from '@/utils/format';
import type { Category, MenuItem } from '@/types';

export default function MenuBrowser({
  items,
  categories,
}: {
  items: MenuItem[];
  categories: Category[];
}) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') ?? 'All';

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  // Only offer categories that actually have dishes in them.
  const tabs = [
    'All',
    ...categories
      .filter((category) => items.some((item) => item.category_id === category.id))
      .map((category) => category.name),
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((item) => {
        const matchesQuery =
          q === '' ||
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q);
        const matchesCategory = activeCategory === 'All' || item.category?.name === activeCategory;
        return matchesQuery && matchesCategory;
      })
      // Dishes with photos first, unavailable ones last.
      .sort((a, b) => Number(b.available) - Number(a.available) || Number(Boolean(b.image)) - Number(Boolean(a.image)));
  }, [items, query, activeCategory]);

  return (
    <div>
      <div className="sticky top-[6.75rem] z-30 -mx-4 bg-cream/95 px-4 pb-4 pt-2 backdrop-blur-md sm:top-[7.25rem] sm:mx-0 sm:px-0">
        <div className="relative w-full md:max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search the menu"
            placeholder="Search dishes, e.g. ndolé, puff puff"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-full border border-ink/15 bg-white py-3 pl-12 pr-11 text-base text-ink shadow-sm placeholder:text-ink-muted/80 focus:border-pepper focus:outline-none focus:ring-2 focus:ring-pepper/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted hover:bg-ink/5"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="horizontal-scroller mt-3 flex gap-2 overflow-x-auto" role="tablist" aria-label="Filter by category">
          {tabs.map((tab) => {
            const active = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(tab)}
                className={`shrink-0 rounded-full px-4 py-2 text-[0.9375rem] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pepper ${
                  active
                    ? 'bg-ink text-cream'
                    : 'border border-ink/15 bg-white text-ink-soft hover:border-ink/30 hover:text-ink'
                }`}
              >
                {displayName(tab)}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mb-4 mt-2 text-sm text-ink-muted" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? 'dish' : 'dishes'}
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ink/20 py-16 text-center">
          <p className="text-lg font-semibold text-ink">Nothing matches that search</p>
          <p className="mt-1 text-ink-muted">Try another dish, or message us. Tracy may be able to make it.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => (
            <FoodCard key={item.id} item={item} compact />
          ))}
        </div>
      )}
    </div>
  );
}
