import { Clock, Instagram, MapPin, Phone } from 'lucide-react';
import { RatingBadge } from './RatingBadge';

const navLinks = [
  { href: '#menu', label: 'Menu' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#about', label: 'About' },
  { href: '#catering', label: 'Catering' },
  { href: '#visit', label: 'Visit Us' },
];

export function Footer() {
  return (
    <footer className="bg-espresso text-cream">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta font-display text-lg font-bold text-cream">
                R
              </span>
              <span className="font-display text-lg font-semibold">
                Roni's Breakfast &amp; Brunch
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70">
              Simple, homemade, irresistible English &amp; Mediterranean breakfast, brunch &amp;
              corporate catering in the heart of Clerkenwell, London.
            </p>
            <div className="mt-5">
              <RatingBadge />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream/75 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm text-cream/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                39 Clerkenwell Rd, London EC1M 5RS
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <span>
                  020 7689 0657 · 07307 900486
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-gold" />
                Open 6:00 AM – 4:00 PM
              </li>
              <li>
                <a
                  href="https://www.instagram.com/ronisbreakfastbrunch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-gold-light"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-gold" />
                  @ronisbreakfastbrunch
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-6 sm:flex-row">
          <p className="text-xs text-cream/50">
            © {new Date().getFullYear()} Roni's Breakfast &amp; Brunch. All rights reserved.
          </p>
          <p className="text-xs text-cream/50">Made with love in Clerkenwell</p>
        </div>
      </div>
    </footer>
  );
}
