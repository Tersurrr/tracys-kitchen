import Image from 'next/image';
import { WHATSAPP_EVENT } from '@/lib/site';
import { WhatsAppIcon } from '@/components/Hero';
import type { HeroImage } from '@/components/Hero';

const OFFERS = [
  { title: 'Half & full pans', body: 'Jollof, fried rice, pork belly, pepper chicken and more, sized for a crowd.' },
  { title: 'Small chops & party packs', body: 'Puff puff, chin chin, meat pies and rolls, packed for guests to take home.' },
  { title: 'Snack platters', body: 'Ready-to-serve platters and gift trays for birthdays, showers and holidays.' },
];

export default function EventsSection({ image }: { image?: HeroImage }) {
  return (
    <section id="events" className="bg-ink py-16 text-cream sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-sm font-semibold text-plantain">Parties & events</p>
          <h2 className="mt-2 font-display text-[2rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[2.5rem] lg:text-[2.875rem]">
            Feeding a crowd? Let Tracy cook.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/75">
            Birthdays, church events, graduations and family gatherings. Tell us the date and how many
            guests, and we&apos;ll put together a menu and a quote.
          </p>

          <ul className="mt-8 space-y-5">
            {OFFERS.map((offer) => (
              <li key={offer.title} className="border-l-2 border-plantain pl-4">
                <h3 className="font-display text-lg font-bold tracking-[-0.01em]">{offer.title}</h3>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-cream/70">{offer.body}</p>
              </li>
            ))}
          </ul>

          <a
            href={WHATSAPP_EVENT}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center justify-center gap-2 rounded-full bg-plantain px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-[#f5c35f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plantain focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            <WhatsAppIcon className="h-[1.125rem] w-[1.125rem]" /> Get a party quote
          </a>
        </div>

        {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-charcoal-soft lg:aspect-[5/6]">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
