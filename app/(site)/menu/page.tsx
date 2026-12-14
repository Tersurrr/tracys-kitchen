import { Suspense } from 'react';
import type { Metadata } from 'next';
import { getMenuItems } from '@/services/menu';
import { getCategories } from '@/services/categories';
import MenuBrowser from '@/components/MenuBrowser';
import { MenuGridSkeleton } from '@/components/Skeletons';

export const metadata: Metadata = {
  title: 'Menu',
  description:
    "The full Tracy's Kitchen menu: Cameroonian soups, stews, rice dishes, small chops, snacks and party pans. Pre-order for pickup or delivery in Laurel, MD.",
  alternates: { canonical: '/menu' },
};

async function MenuContent() {
  const [items, categories] = await Promise.all([
    getMenuItems(),
    getCategories(),
  ]);

  return <MenuBrowser items={items} categories={categories} />;
}

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
      <div className="mb-8 max-w-2xl sm:mb-10">
        <p className="section-eyebrow">The menu</p>
        <h1 className="mt-2 font-display text-[2.5rem] font-extrabold leading-[1] tracking-[-0.04em] text-ink sm:text-6xl">
          What&apos;s cooking
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-muted">
          Everything is made fresh after you order. Add dishes to your order, then send it to us on
          WhatsApp to confirm.
        </p>
      </div>

      <Suspense fallback={<MenuGridSkeleton count={8} />}>
        <MenuContent />
      </Suspense>
    </div>
  );
}
