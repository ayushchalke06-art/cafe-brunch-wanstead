import { Coffee, Heart, Sun, Utensils } from 'lucide-react';
import { Reveal } from './Reveal';

const amenities = [
  { icon: Utensils, label: 'All-day breakfast & brunch' },
  { icon: Heart, label: 'Family-friendly & welcoming' },
  { icon: Sun, label: 'High Street terrace seating' },
  { icon: Coffee, label: 'Freshly brewed coffee & tea' },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-20 overflow-hidden bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/17104305/pexels-photo-17104305.jpeg?auto=compress&cs=tinysrgb&h=750&w=1100"
                alt="Inside Cafe Brunch on Wanstead High Street"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-lifted sm:aspect-[3/2] lg:aspect-[4/5]"
              />
              <div className="absolute -bottom-6 -right-2 rounded-3xl border border-gold/30 bg-cream p-5 shadow-lifted sm:-right-6">
                <p className="font-display text-3xl font-semibold text-terracotta">Local Staple</p>
                <p className="mt-1 text-sm font-medium text-espresso-soft">
                  A Wanstead E11 favourite
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal delay={100}>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
                About Us
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-espresso sm:text-4xl">
                A much-loved Wanstead High Street tradition
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-5 text-base leading-relaxed text-espresso-soft sm:text-lg">
                Right in the heart of Wanstead High Street, Cafe Brunch has been a go-to
                neighbourhood spot for generous traditional English fry-ups, fluffy pancake stacks,
                Eggs Benedict, and freshly cooked lunches.
              </p>
              <p className="mt-4 text-base leading-relaxed text-espresso-soft sm:text-lg">
                Warm, bustling, and unpretentious. Whether you're grabbing an early morning flat
                white before the Central line or lingering over weekend brunch with family, there's
                always a welcoming table waiting for you.
              </p>
            </Reveal>
            <Reveal delay={260}>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {amenities.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-2xl border border-espresso/10 bg-white/70 px-4 py-3.5 transition-colors hover:border-terracotta/30"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-terracotta" />
                    <span className="text-sm font-medium text-espresso">{label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
