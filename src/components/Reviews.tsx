import { Quote, Star } from 'lucide-react';
import { Reveal } from './Reveal';

const reviews = [
  {
    quote: 'Enjoyed brunch, tasty food, good service and good environment.',
    author: 'S.',
    tag: 'Google Review',
  },
  {
    quote: 'Small but cozy and comfortable place, delicious food and quality great prices.',
    author: 'F.',
    tag: 'Google Review',
  },
  {
    quote: 'Popped in for a coffee, stayed for the conversation and atmosphere!',
    author: 'Local Guide',
    tag: 'Google Review',
  },
];

function Stars() {
  return (
    <span className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" strokeWidth={1} />
      ))}
    </span>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-espresso py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
              Guest Reviews
            </span>
            <div className="mt-4 flex items-center justify-center gap-3">
              <span className="font-display text-5xl font-semibold text-cream sm:text-6xl">4.9</span>
              <div className="text-left">
                <Stars />
                <p className="mt-1 text-sm font-medium text-cream/80">532 Google Reviews</p>
              </div>
            </div>
            <p className="mt-5 text-base leading-relaxed text-cream/85 sm:text-lg">
              Known for delicious English and Mediterranean breakfasts, vegan choices, homemade cakes,
              reasonable prices, and friendly, attentive staff.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal key={review.author} delay={index * 100}>
              <figure className="flex h-full flex-col rounded-3xl border border-cream/10 bg-cream/5 p-6 backdrop-blur transition-colors duration-300 hover:bg-cream/10 sm:p-7">
                <Quote className="h-7 w-7 text-gold" />
                <blockquote className="mt-4 flex-1 font-display text-lg font-medium leading-relaxed text-cream">
                  “{review.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between border-t border-cream/10 pt-4">
                  <div>
                    <p className="text-sm font-semibold text-cream">{review.author}</p>
                    <p className="text-xs text-cream/60">{review.tag}</p>
                  </div>
                  <Stars />
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
