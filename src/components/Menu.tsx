import { useState } from 'react';
import { Flame, Leaf } from 'lucide-react';
import { menuCategories } from '../data/menu';
import { Reveal } from './Reveal';

function PopularBadge() {
  return (
    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-terracotta px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-cream shadow-card">
      <Flame className="h-3 w-3" />
      Popular
    </span>
  );
}

export function Menu() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);
  const category = menuCategories.find((c) => c.id === activeCategory) ?? menuCategories[0];

  return (
    <section id="menu" className="scroll-mt-20 bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Our Menu
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-espresso sm:text-4xl md:text-5xl">
              Homemade, every single morning
            </h2>
            <p className="mt-4 text-base leading-relaxed text-espresso-soft">
              From proper English fry-ups to Mediterranean plates and fresh-baked sweets — everything
              priced between £10–20 per person.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="no-scrollbar -mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
            {menuCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveCategory(c.id)}
                className={`whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-semibold transition-all ${
                  activeCategory === c.id
                    ? 'border-terracotta bg-terracotta text-cream shadow-card'
                    : 'border-espresso/15 bg-white/60 text-espresso hover:border-terracotta/40 hover:text-terracotta'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div key={category.id} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {category.items.map((item, index) => (
            <article
              key={item.name}
              className="group flex flex-col overflow-hidden rounded-3xl border border-espresso/8 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted"
              style={{ animation: `fade-up 0.5s ease-out ${index * 60}ms both` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.popular && <PopularBadge />}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-espresso/40 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold leading-snug text-espresso">
                    {item.name}
                  </h3>
                  <span className="whitespace-nowrap rounded-full bg-gold-50 px-3 py-1 font-display text-sm font-semibold text-gold-dark">
                    {item.price}
                  </span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-espresso-soft">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <Reveal delay={150}>
          <div className="mx-auto mt-12 max-w-2xl rounded-3xl border border-gold/30 bg-gold-50 p-6 text-center sm:p-8">
            <Leaf className="mx-auto h-6 w-6 text-gold-dark" />
            <p className="mt-3 font-display text-lg font-medium text-espresso">
              Vegan, vegetarian &amp; gluten-free options available every day
            </p>
            <p className="mt-2 text-sm text-espresso-soft">
              Just ask our team — we're happy to adapt almost any dish.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
