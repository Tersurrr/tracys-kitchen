import { Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { SITE, WHATSAPP_GENERAL } from '@/lib/site';
import { WhatsAppIcon } from '@/components/Hero';

const MAP_EMBED = 'https://maps.google.com/maps?q=39.0925,-76.8194&z=14&output=embed';

export default function ContactSection() {
  const rows = [
    { icon: MapPin, label: 'Pickup', value: SITE.address, href: SITE.mapsUrl, external: true },
    { icon: Phone, label: 'Call or text', value: SITE.phoneDisplay, href: SITE.phoneHref, external: false },
    { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}`, external: false },
  ];

  return (
    <section id="contact" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
        <div>
          <p className="section-eyebrow">Questions or special requests?</p>
          <h2 className="section-title mt-2">We&apos;re a message away</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-muted">
            WhatsApp is the fastest way to reach Tracy about orders, availability and custom requests.
          </p>

          <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
            {rows.map(({ icon: Icon, label, value, href, external }) => (
              <div key={label} className="flex items-center gap-4 py-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-pepper ring-1 ring-ink/10">
                  <Icon className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="text-sm text-ink-muted">{label}</dt>
                  <dd>
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="break-words font-semibold text-ink hover:text-pepper"
                    >
                      {value}
                    </a>
                  </dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={WHATSAPP_GENERAL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon className="h-[1.125rem] w-[1.125rem]" /> Message on WhatsApp
            </a>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-[1.75rem] border border-ink/10 bg-cream-dark shadow-card">
          <iframe
            title="Map showing Tracy's Kitchen in Laurel, MD"
            src={MAP_EMBED}
            className="block aspect-[4/3] w-full lg:aspect-[5/4]"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
