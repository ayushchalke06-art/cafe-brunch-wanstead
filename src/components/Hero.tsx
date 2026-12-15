import { ArrowRight, MapPin, UtensilsCrossed } from 'lucide-react';
import { RatingBadge } from './RatingBadge';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16 md:pt-20">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/9840182/pexels-photo-9840182.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/75 via-espresso/60 to-espresso/80" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center sm:px-6 md:py-32">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-espresso/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light backdrop-blur">
          <MapPin className="h-3.5 w-3.5" />
          Clerkenwell, London
        </span>

        <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.15] text-cream sm:text-5xl md:text-6xl">
          A New Look.{' '}
          <span className="italic text-gold-light">The Same Heart.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/90 sm:text-lg">
          Simple, homemade, irresistible English &amp; Mediterranean breakfast, brunch &amp; corporate
          catering in the heart of Clerkenwell, London. £10–20 per person.
        </p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href="#menu"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-cream shadow-lifted transition-all hover:-translate-y-0.5 hover:bg-terracotta-dark sm:text-base"
          >
            <UtensilsCrossed className="h-4 w-4" />
            Explore Menu
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#catering"
            className="inline-flex items-center justify-center rounded-full border border-cream/40 bg-cream/10 px-7 py-3.5 text-sm font-semibold text-cream backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-cream/20 sm:text-base"
          >
            Office &amp; Event Catering
          </a>
        </div>

        <div className="mt-10">
          <RatingBadge />
        </div>

        <p className="mt-8 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-cream/70">
          Open 6:00 AM – 4:00 PM · 39 Clerkenwell Rd, EC1M 5RS
        </p>
      </div>
    </section>
  );
}
