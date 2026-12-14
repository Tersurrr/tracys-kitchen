export const SITE = {
  name: "Tracy's Kitchen",
  city: 'Laurel, MD',
  phoneDisplay: '(301) 256-7848',
  phoneHref: 'tel:+13012567848',
  email: 'Tracyayuk3@gmail.com',
  address: '3461 Andrew Court, Laurel, MD 20724',
  mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=39.0925,-76.8194',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '13012567848',
  social: {
    facebook: 'https://www.facebook.com/jae.cutes.7',
    instagram: 'https://www.instagram.com/jae.cutes.7',
    youtube: 'https://youtube.com/@ayukjosephinee8484',
  },
} as const;

export function whatsappHref(message: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_GENERAL = whatsappHref(
  "Hi Tracy's Kitchen! I'd like to ask about an order."
);

export const WHATSAPP_EVENT = whatsappHref(
  "Hi Tracy's Kitchen! I'm planning an event and would like a quote for party pans."
);
