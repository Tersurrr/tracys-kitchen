import Link from 'next/link';

const STEPS = [
  {
    title: 'Pick your dishes',
    body: 'Browse the menu, choose half or full pans, and add any cooking notes, like spice level.',
  },
  {
    title: 'Send your order on WhatsApp',
    body: 'Checkout opens WhatsApp with your order filled in. We reply to confirm the date, time and total.',
  },
  {
    title: 'Pay the deposit, we start cooking',
    body: 'Once your deposit is in, Tracy cooks your order fresh. Pick it up in Laurel or have it delivered.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="section-eyebrow">How ordering works</p>
          <h2 className="section-title mt-2">Order ahead in three easy steps</h2>
        </div>

        <ol className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
          {STEPS.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-ink/[0.08] bg-white p-6 sm:p-7">
              <span className="font-display text-5xl font-extrabold leading-none tracking-[-0.04em] text-pepper">
                {index + 1}
              </span>
              <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-ink">{step.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink-muted">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Link href="/menu" className="btn-primary">Start your order</Link>
          <p className="text-sm text-ink-muted">All orders are pre-order only. A deposit confirms your spot.</p>
        </div>
      </div>
    </section>
  );
}
