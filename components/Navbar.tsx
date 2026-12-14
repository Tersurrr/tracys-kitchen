'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCart } from '@/hooks/useCart';
import { SITE, WHATSAPP_GENERAL } from '@/lib/site';

const links = [
  { href: '/menu', label: 'Menu' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#events', label: 'Parties & events' },
  { href: '/#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { itemCount } = useCart();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const menuTrigger = menuButtonRef.current;
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !drawerRef.current) return;

      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      menuTrigger?.focus();
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-ink text-cream">
        <p className="mx-auto flex max-w-7xl items-center justify-center gap-x-2 px-4 py-2 text-center text-[0.8125rem] leading-5 sm:text-sm">
          <span className="hidden sm:inline">Pre-order only · Pickup or delivery in {SITE.city} ·</span>
          <span className="sm:hidden">Pre-order only ·</span>
          <a
            href={WHATSAPP_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-plantain underline-offset-4 hover:underline"
          >
            WhatsApp {SITE.phoneDisplay}
          </a>
        </p>
      </div>

      <div
        className={`border-b transition-colors duration-200 ${
          scrolled
            ? 'border-ink/10 bg-cream/90 backdrop-blur-md'
            : 'border-transparent bg-cream'
        }`}
      >
        <nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6">
          <Link
            href="/"
            aria-label="Tracy's Kitchen home"
            className="flex shrink-0 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pepper"
          >
            <Image
              src="/tracys-kitchen-logo.jpg"
              alt=""
              width={52}
              height={52}
              priority
              className="h-11 w-11 shrink-0 rounded-full bg-white object-contain ring-1 ring-ink/10 sm:h-12 sm:w-12"
            />
            <span className="font-display text-[1.375rem] font-bold leading-none tracking-[-0.03em] text-ink sm:text-2xl">
              Tracy&apos;s Kitchen
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((link) => {
              const active = link.href === '/menu' && pathname.startsWith('/menu');
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pepper ${
                      active ? 'text-pepper' : 'text-ink-soft hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Link
              href="/checkout"
              aria-label={`Your order, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
              className="relative flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pepper"
            >
              <ShoppingBag className="h-[1.375rem] w-[1.375rem]" aria-hidden="true" />
              {itemCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-pepper px-1 text-[11px] font-bold text-snow">
                  {itemCount}
                </span>
              )}
            </Link>
            <Link href="/menu" className="btn-primary hidden px-5 py-2.5 text-[0.9375rem] sm:inline-flex">
              Order now
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pepper lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="site-navigation-drawer"
              onClick={() => setOpen(true)}
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                className="fixed inset-0 z-[70]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
              >
                <button
                  type="button"
                  aria-label="Close menu"
                  className="absolute inset-0 h-full w-full bg-ink/40"
                  onClick={() => setOpen(false)}
                />
                <motion.aside
                  ref={drawerRef}
                  id="site-navigation-drawer"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Main navigation"
                  className="absolute inset-y-0 right-0 flex w-[min(88vw,22rem)] flex-col bg-cream px-6 pb-8 pt-5 text-ink shadow-2xl"
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'tween', duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="mb-6 flex items-center justify-end">
                    <button
                      ref={closeButtonRef}
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Close menu"
                      className="flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pepper"
                    >
                      <X className="h-6 w-6" aria-hidden="true" />
                    </button>
                  </div>

                  <ul className="flex flex-col divide-y divide-ink/10 border-y border-ink/10">
                    {[{ href: '/', label: 'Home' }, ...links, { href: '/checkout', label: `Your order (${itemCount})` }].map(
                      (link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="block py-4 font-display text-2xl font-semibold tracking-[-0.02em] text-ink hover:text-pepper focus-visible:outline-none focus-visible:text-pepper"
                          >
                            {link.label}
                          </Link>
                        </li>
                      )
                    )}
                  </ul>

                  <div className="mt-auto space-y-3">
                    <Link href="/menu" onClick={() => setOpen(false)} className="btn-primary w-full">
                      Order now
                    </Link>
                    <a href={WHATSAPP_GENERAL} target="_blank" rel="noopener noreferrer" className="btn-outline w-full">
                      Message us on WhatsApp
                    </a>
                  </div>
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </header>
  );
}
