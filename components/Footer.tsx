import Image from 'next/image';
import Link from 'next/link';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import { SITE, WHATSAPP_GENERAL } from '@/lib/site';
import { WhatsAppIcon } from '@/components/Hero';

const socialLinks = [
  { name: 'Facebook', href: SITE.social.facebook, icon: Facebook },
  { name: 'Instagram', href: SITE.social.instagram, icon: Instagram },
  { name: 'YouTube', href: SITE.social.youtube, icon: Youtube },
] as const;

const footerLinks = [
  { href: '/menu', label: 'Menu' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#events', label: 'Parties & events' },
  { href: '/#policy', label: 'Ordering policy' },
  { href: '/checkout', label: 'Your order' },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream-dark">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] md:py-14">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image
              src="/tracys-kitchen-logo.jpg"
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 rounded-full bg-white object-contain ring-1 ring-ink/10"
            />
            <span className="font-display text-xl font-bold tracking-[-0.03em] text-ink">Tracy&apos;s Kitchen</span>
          </Link>
          <p className="mt-4 max-w-xs text-[0.9375rem] leading-relaxed text-ink-muted">
            Cameroonian home cooking, made fresh to order in {SITE.city}.
          </p>
          <div className="mt-5 flex gap-2">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Tracy's Kitchen on ${name}`}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink ring-1 ring-ink/10 transition-colors hover:bg-ink hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pepper"
              >
                <Icon className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
              </a>
            ))}
            <a
              href={WHATSAPP_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message Tracy's Kitchen on WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink ring-1 ring-ink/10 transition-colors hover:bg-leaf hover:text-snow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pepper"
            >
              <WhatsAppIcon className="h-[1.125rem] w-[1.125rem]" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-ink">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-[0.9375rem] text-ink-muted">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-pepper">{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-ink">Contact</h2>
          <ul className="mt-4 space-y-2.5 text-[0.9375rem] text-ink-muted">
            <li><a href={SITE.phoneHref} className="hover:text-pepper">{SITE.phoneDisplay}</a></li>
            <li><a href={`mailto:${SITE.email}`} className="break-all hover:text-pepper">{SITE.email}</a></li>
            <li>{SITE.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-sm text-ink-muted sm:px-6">
          © {new Date().getFullYear()} Tracy&apos;s Kitchen · {SITE.city}
        </p>
      </div>
    </footer>
  );
}
