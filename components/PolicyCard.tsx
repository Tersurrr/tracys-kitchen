import { Check } from 'lucide-react';

const POLICIES = [
  { title: 'Pre-order only', body: 'Everything is cooked fresh after you order, so please order ahead.' },
  { title: 'Deposit to confirm', body: 'We start cooking once your deposit is received.' },
  { title: 'Bring your own bowl', body: 'Soup orders picked up in your own bowls don’t need a deposit.' },
  { title: 'Pickup or delivery', body: 'Pick up in Laurel, MD, or ask us about delivery to your area.' },
  { title: 'Your way', body: 'Add notes for spice level, allergies or how you like it cooked.' },
];

export default function PolicyCard({ compact = false }: { compact?: boolean }) {
  const list = (
    <ul className={`grid gap-x-8 gap-y-5 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
      {POLICIES.map((policy) => (
        <li key={policy.title} className="flex gap-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf-light text-leaf">
            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
          </span>
          <span>
            <span className="block font-semibold text-ink">{policy.title}</span>
            <span className="mt-0.5 block text-[0.9375rem] leading-relaxed text-ink-muted">{policy.body}</span>
          </span>
        </li>
      ))}
    </ul>
  );

  if (compact) {
    return <div id="policy" className="rounded-2xl border border-ink/[0.08] bg-white p-5 sm:p-6">{list}</div>;
  }

  return (
    <section id="policy" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="section-eyebrow">Good to know</p>
        <h2 className="section-title mt-2 mb-10">Before you order</h2>
        {list}
      </div>
    </section>
  );
}
