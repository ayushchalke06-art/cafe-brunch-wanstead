import { Coffee, Dog, Sun, Wheat } from 'lucide-react';
import { Reveal } from './Reveal';

const amenities = [
  { icon: Sun, label: 'Outdoor seating' },
  { icon: Wheat, label: 'Vegan options' },
  { icon: Dog, label: 'Dogs allowed inside' },
  { icon: Coffee, label: 'Fresh coffee all day' },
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
                alt="Inside Roni's Breakfast & Brunch"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-lifted sm:aspect-[3/2] lg:aspect-[4/5]"
              />
              <div className="absolute -bottom-6 -right-2 rounded-3xl border border-gold/30 bg-cream p-5 shadow-lifted sm:-right-6">
                <p className="font-display text-3xl font-semibold text-terracotta">Family-run</p>
                <p className="mt-1 text-sm font-medium text-espresso-soft">
                  A Clerkenwell favourite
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
                A family-run kitchen with a big heart
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-5 text-base leading-relaxed text-espresso-soft sm:text-lg">
                Tucked on Clerkenwell Road, Roni's is a family-run favourite serving fresh food made
                daily — proper English breakfasts, Mediterranean plates, homemade cakes and cookies
                straight from our oven.
              </p>
              <p className="mt-4 text-base leading-relaxed text-espresso-soft sm:text-lg">
                Small, cozy and always welcoming. Bring your laptop, bring your dog, bring the whole
                team — there's a seat and a warm plate waiting for you.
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
