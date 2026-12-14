import { Suspense } from 'react';
import Hero, { type HeroImage } from '@/components/Hero';
import MenuHighlights from '@/components/MenuHighlights';
import HowItWorks from '@/components/HowItWorks';
import EventsSection from '@/components/EventsSection';
import PolicyCard from '@/components/PolicyCard';
import ContactSection from '@/components/ContactSection';
import { MenuGridSkeleton } from '@/components/Skeletons';
import { getMenuItems } from '@/services/menu';
import { displayName } from '@/utils/format';

// Dishes that photograph best lead the hero; anything with a photo fills in if these are renamed or removed.
const HERO_PREFERENCE = ['tomatoes stew', 'grilled pork belly', 'ndole', 'jollof rice with turkey wings', 'puff puff', 'groundnut stew'];
const EVENT_PREFERENCE = ['jollof rice with turkey wings', 'fried rice', 'snacks platters', 'jollof rice'];
const NON_HERO = /drink|fruit|snack|bottle/i;

export default async function HomePage() {
  const menuItems = await getMenuItems();
  const withPhotos = menuItems.filter((item) => item.image && item.available);

  const toImage = (name: string, src: string): HeroImage => ({
    src,
    alt: `${displayName(name)} from Tracy's Kitchen`,
  });

  const byPreference = (preference: string[]) =>
    preference
      .map((name) => withPhotos.find((item) => item.name.trim().toLowerCase() === name))
      .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const heroItems = [
    ...byPreference(HERO_PREFERENCE),
    ...withPhotos.filter((item) => !NON_HERO.test(item.category?.name ?? '')),
  ].filter((item, index, list) => list.findIndex((other) => other.id === item.id) === index);

  const heroImages = heroItems.slice(0, 3).map((item) => toImage(item.name, item.image!));
  const eventItem = byPreference(EVENT_PREFERENCE).find(
    (item) => !heroItems.slice(0, 3).some((hero) => hero.id === item.id)
  );

  return (
    <>
      <Hero images={heroImages} />
      <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-24 sm:px-6"><MenuGridSkeleton count={4} /></div>}>
        <MenuHighlights />
      </Suspense>
      <HowItWorks />
      <EventsSection image={eventItem ? toImage(eventItem.name, eventItem.image!) : undefined} />
      <PolicyCard />
      <ContactSection />
    </>
  );
}
