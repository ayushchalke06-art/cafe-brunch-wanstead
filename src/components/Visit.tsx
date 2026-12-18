import { Clock, Instagram, MapPin, Phone } from 'lucide-react';
import { Reveal } from './Reveal';

const mapQuery = encodeURIComponent("40 High St, Wanstead, London E11 2RJ");

export function Visit() {
  return (
    <section id="visit" className="scroll-mt-20 bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Visit Us
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-espresso sm:text-4xl">
              Find us on Wanstead High Street
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <Reveal delay={100}>
            <div className="flex h-full flex-col justify-between gap-8 rounded-[2rem] border border-espresso/10 bg-white p-7 shadow-card sm:p-9 lg:col-span-2">
              <div className="space-y-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-terracotta/10">
                    <MapPin className="h-5 w-5 text-terracotta" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-espresso-soft">
                      Address
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-espresso">
                      40 High St, Wanstead
                    </p>
                    <p className="text-sm text-espresso-soft">London E11 2RJ</p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm font-semibold text-terracotta underline-offset-4 hover:underline"
                    >
                      Get directions →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-terracotta/10">
                    <Phone className="h-5 w-5 text-terracotta" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-espresso-soft">
                      Phone
                    </p>
                    <p className="mt-1 text-sm text-espresso">
                      <span className="font-semibold">Café:</span>{' '}
                      <a href="tel:+442089897059" className="hover:text-terracotta">
                        020 8989 7059
                      </a>
                    </p>
                    <p className="mt-0.5 text-xs text-espresso-soft">
                      Walk-ins welcome all day
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-terracotta/10">
                    <Clock className="h-5 w-5 text-terracotta" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-espresso-soft">
                      Opening Hours
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-espresso">
                      7:00 AM – 4:00 PM
                    </p>
                    <p className="text-sm text-espresso-soft">
                      Mon – Sat (Sun 8:00 AM – 4:00 PM)
                    </p>
                  </div>
                </div>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-gold/40 bg-gold-50 px-4 py-3 transition-colors hover:border-gold"
                >
                  <Instagram className="h-5 w-5 text-gold-dark" />
                  <span className="text-sm font-semibold text-espresso">
                    Follow @_cafebrunch
                  </span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={180} className="lg:col-span-3">
            <div className="h-full min-h-[320px] overflow-hidden rounded-[2rem] border border-espresso/10 shadow-card lg:min-h-full">
              <iframe
                title="Map — Cafe Brunch, 40 High St, Wanstead, London E11 2RJ"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="h-full min-h-[320px] w-full border-0 lg:min-h-[460px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
