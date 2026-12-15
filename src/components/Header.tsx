import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RatingBadge } from './RatingBadge';

const navLinks = [
  { href: '#menu', label: 'Menu' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#about', label: 'About' },
  { href: '#catering', label: 'Catering' },
  { href: '#visit', label: 'Visit Us' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-espresso/10 bg-cream/95 shadow-sm backdrop-blur'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 md:h-20">
        <a href="#top" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta font-display text-lg font-bold text-cream">
            R
          </span>
          <span
            className={`font-display text-lg font-semibold tracking-tight transition-colors duration-300 ${
              scrolled ? 'text-espresso' : 'text-white'
            }`}
          >
            Roni's{' '}
            <span
              className={`hidden font-normal transition-colors duration-300 sm:inline ${
                scrolled ? 'text-espresso-soft' : 'text-white'
              }`}
            >
              Breakfast &amp; Brunch
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-espresso transition-colors hover:text-terracotta"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#catering"
            className="rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-cream shadow-card transition-all hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-lifted"
          >
            Get a Catering Quote
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso/15 bg-cream/80 text-espresso md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-espresso/10 bg-cream transition-[max-height] duration-300 ease-out md:hidden ${
          open ? 'max-h-[420px]' : 'max-h-0 border-t-0'
        }`}
      >
        <nav className="flex flex-col gap-1 px-4 py-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-base font-medium text-espresso transition-colors hover:bg-cream-dark"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#catering"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-terracotta px-4 py-3 text-center text-base font-semibold text-cream"
          >
            Get a Catering Quote
          </a>
          <div className="mt-3 flex justify-center pb-2">
            <RatingBadge compact />
          </div>
        </nav>
      </div>
    </header>
  );
}
