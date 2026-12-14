'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, CookingPot } from 'lucide-react';
import { displayName, formatPrice } from '@/utils/format';
import type { MenuItem } from '@/types';

export default function FoodCard({
  item,
  compact = false,
  eagerImage = false,
}: {
  item: MenuItem;
  compact?: boolean;
  /** Kept for backwards compatibility; no longer animates. */
  emphasizeInView?: boolean;
  eagerImage?: boolean;
}) {
  const [imageError, setImageError] = useState(false);
  const showImage = Boolean(item.image) && !imageError;
  const name = displayName(item.name);
  const category = item.category ? displayName(item.category.name) : null;

  return (
    <Link
      href={`/menu/${item.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/[0.08] bg-white shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pepper focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark">
        {showImage && item.image ? (
          <Image
            src={item.image}
            alt={name}
            fill
            sizes={
              compact
                ? '(max-width: 767px) 50vw, (max-width: 1279px) 33vw, 25vw'
                : '(min-width: 1024px) 25vw, 50vw'
            }
            loading={eagerImage ? 'eager' : 'lazy'}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_30%_20%,#FCEBC4_0%,#F3EADB_55%,#E9DCC6_100%)] p-4 text-center">
            <CookingPot className="h-8 w-8 text-pepper/70" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Photo coming soon</span>
          </div>
        )}
        {!item.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-cream/75 backdrop-blur-[1px]">
            <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-cream">Not available right now</span>
          </div>
        )}
      </div>

      <div className={`flex flex-1 flex-col ${compact ? 'p-3.5 sm:p-4' : 'p-4 sm:p-5'}`}>
        {category && (
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-leaf">{category}</p>
        )}
        <h3 className="line-clamp-2 font-display text-[1.0625rem] font-bold leading-snug tracking-[-0.01em] text-ink sm:text-lg">
          {name}
        </h3>
        {item.description && (
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-muted">{item.description}</p>
        )}
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-base font-bold text-ink">
            {formatPrice(item.price)}
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream-dark text-ink transition-colors group-hover:bg-pepper group-hover:text-snow">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
