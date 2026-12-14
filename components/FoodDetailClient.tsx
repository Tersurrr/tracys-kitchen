'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CookingPot, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { displayName, formatPrice } from '@/utils/format';
import type { MenuItem } from '@/types';

export default function FoodDetailClient({ item }: { item: MenuItem }) {
  const [quantity, setQuantity] = useState(1);
  const [request, setRequest] = useState('');
  const { addToCart } = useCart();
  const router = useRouter();
  const returnTimerRef = useRef<number | null>(null);

  useEffect(() => {
    router.prefetch('/menu');
    return () => {
      if (returnTimerRef.current !== null) {
        window.clearTimeout(returnTimerRef.current);
      }
    };
  }, [router]);

  const handleAdd = () => {
    if (returnTimerRef.current !== null) {
      window.clearTimeout(returnTimerRef.current);
    }
    addToCart(item, quantity, request || undefined);
    setQuantity(1);
    setRequest('');
    returnTimerRef.current = window.setTimeout(() => router.push('/menu'), 1800);
  };

  const handleAddAndCheckout = () => {
    if (returnTimerRef.current !== null) {
      window.clearTimeout(returnTimerRef.current);
    }
    addToCart(item, quantity, request || undefined);
    router.push('/checkout');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
      <Link
        href="/menu"
        className="mb-6 inline-flex items-center gap-2 rounded-full text-[0.9375rem] font-semibold text-ink-soft transition-colors hover:text-pepper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pepper"
      >
        <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        Back to menu
      </Link>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
        <div className="relative aspect-square max-h-[560px] overflow-hidden rounded-[1.75rem] bg-cream-dark shadow-card">
          {item.image ? (
            <Image
              src={item.image}
              alt={displayName(item.name)}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_30%_20%,#FCEBC4_0%,#F3EADB_55%,#E9DCC6_100%)]">
              <CookingPot className="h-12 w-12 text-pepper/70" strokeWidth={1.5} aria-hidden="true" />
              <span className="text-sm font-semibold uppercase tracking-wider text-ink-muted">Photo coming soon</span>
            </div>
          )}
        </div>

        <div>
          {item.category && (
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-leaf">{displayName(item.category.name)}</p>
          )}
          <h1 className="mb-3 font-display text-[2.25rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink md:text-5xl">
            {displayName(item.name)}
          </h1>
          <p className="mb-5 text-2xl font-bold text-ink">
            {formatPrice(item.price)}
          </p>
          <p className="mb-8 whitespace-pre-line text-lg leading-relaxed text-ink-muted">
            {item.description}
          </p>

          {!item.available ? (
            <div className="glass-card p-6 text-white/60">
              This item is currently unavailable. Please check back soon.
            </div>
          ) : (
            <>
              <div className="mb-6">
                <label className="mb-2 block text-base font-medium text-white/80">
                  Quantity
                </label>
                <div className="flex w-fit items-center gap-2 rounded-full border border-ink/15 bg-white p-1">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-full text-ink hover:bg-cream-dark"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-6 text-center font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-full text-ink hover:bg-cream-dark"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mb-8">
                <label
                  htmlFor="special-request"
                  className="mb-2 block text-base font-medium text-white/80"
                >
                  Special requests (optional)
                </label>
                <textarea
                  id="special-request"
                  value={request}
                  onChange={(e) => setRequest(e.target.value)}
                  placeholder="e.g. Less pepper, no onions..."
                  rows={3}
                  className="w-full rounded-2xl border border-ink/15 bg-white p-4 text-base text-ink focus:border-pepper focus:outline-none focus:ring-2 focus:ring-pepper/20"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button onClick={handleAdd} className="btn-outline">
                  <ShoppingBag className="h-4 w-4" /> Add to order
                </button>
                <button onClick={handleAddAndCheckout} className="btn-primary">
                  Add &amp; check out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
