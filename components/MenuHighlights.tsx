import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import FoodCard from '@/components/FoodCard';
import { getCategories } from '@/services/categories';
import { getMenuItems } from '@/services/menu';
import { displayName } from '@/utils/format';
import type { MenuItem } from '@/types';

const HIGHLIGHT_COUNT = 8;
const SIDE_CATEGORY = /drink|fruit|bottle/i;

/** Picks available dishes with photos, alternating between categories so the grid shows range. */
function pickHighlights(items: MenuItem[], count: number) {
  const withPhotos = items.filter((item) => item.available && item.image);
  const byCategory = new Map<string, MenuItem[]>();
  for (const item of withPhotos) {
    const key = item.category_id ?? 'none';
    byCategory.set(key, [...(byCategory.get(key) ?? []), item]);
  }

  // Cooked dishes lead; drinks, fruit and bottled snacks come last.
  const queues = Array.from(byCategory.values()).sort(
    (a, b) => Number(SIDE_CATEGORY.test(a[0].category?.name ?? '')) - Number(SIDE_CATEGORY.test(b[0].category?.name ?? ''))
  );
  const picked: MenuItem[] = [];
  while (picked.length < count && queues.some((queue) => queue.length > 0)) {
    for (const queue of queues) {
      const next = queue.shift();
      if (next) picked.push(next);
      if (picked.length === count) break;
    }
  }
  return picked;
}

export default async function MenuHighlights() {
  const [categories, menuItems] = await Promise.all([getCategories(), getMenuItems()]);

  const visibleCategories = categories
    .map((category) => ({
      ...category,
      image: menuItems.find((item) => item.category_id === category.id && item.image)?.image ?? null,
    }))
    .filter((category) => menuItems.some((item) => item.category_id === category.id));

  const highlights = pickHighlights(menuItems, HIGHLIGHT_COUNT);

  return (
    <section id="menu" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="section-eyebrow">On the menu</p>
            <h2 className="section-title mt-2">Soups, stews, small chops and party pans</h2>
          </div>
          <Link
            href="/menu"
            className="group inline-flex shrink-0 items-center gap-1.5 text-base font-semibold text-pepper hover:text-pepper-dark"
          >
            See the full menu
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        {visibleCategories.length > 0 && (
          <div
            className="horizontal-scroller -mx-4 mt-8 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
            aria-label="Menu categories"
          >
            {visibleCategories.map((category) => (
              <Link
                key={category.id}
                href={`/menu?category=${encodeURIComponent(category.name)}`}
                className="flex shrink-0 items-center gap-2.5 rounded-full border border-ink/10 bg-cream py-1.5 pl-1.5 pr-4 text-[0.9375rem] font-semibold text-ink transition-colors hover:border-pepper/40 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pepper"
              >
                <span className="relative h-9 w-9 overflow-hidden rounded-full bg-cream-deep">
                  {category.image && (
                    <Image src={category.image} alt="" fill sizes="36px" className="object-cover" />
                  )}
                </span>
                {displayName(category.name)}
              </Link>
            ))}
          </div>
        )}

        {highlights.length === 0 ? (
          <p className="mt-10 text-ink-muted">The menu is being updated. Check back soon, or message us on WhatsApp.</p>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {highlights.map((item, index) => (
              <FoodCard key={item.id} item={item} eagerImage={index < 4} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
