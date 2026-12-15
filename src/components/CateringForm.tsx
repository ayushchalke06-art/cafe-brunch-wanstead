import { FormEvent, useState } from 'react';
import { CalendarDays, CheckCircle2, Loader2, Mail, Users } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Reveal } from './Reveal';

const menuTypes = [
  'Office Breakfast Boxes',
  'Corporate Lunch Platters',
  'Seasonal Dinner Catering',
  'Hampers & Gift Boxes',
  'Not sure yet — advise me',
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  guestCount: string;
  menuType: string;
  message: string;
}

const initialState: FormState = {
  name: '',
  email: '',
  phone: '',
  eventDate: '',
  guestCount: '',
  menuType: menuTypes[0],
  message: '',
};

type Status = 'idle' | 'submitting' | 'success' | 'error';

const inputClass =
  'w-full rounded-2xl border border-espresso/15 bg-white px-4 py-3 text-sm text-espresso placeholder:text-espresso-soft/60 outline-none transition-all focus:border-terracotta focus:ring-2 focus:ring-terracotta/20';

export function CateringForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const update = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [field]: e.target.value }));

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const { error } = await supabase.from('catering_inquiries').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      event_date: form.eventDate,
      guest_count: Number(form.guestCount),
      menu_type: form.menuType,
      message: form.message.trim() || null,
    });

    if (error) {
      setErrorMsg(
        'Something went wrong sending your request. Please try again, or call us on 07307 900486.',
      );
      setStatus('error');
      return;
    }

    setForm(initialState);
    setStatus('success');
  }

  return (
    <section id="catering" className="scroll-mt-20 bg-cream-dark py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
                Corporate &amp; Event Catering
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-espresso sm:text-4xl md:text-5xl">
                Let us cater your office or event
              </h2>
              <p className="mt-5 text-base leading-relaxed text-espresso-soft sm:text-lg">
                From daily breakfast boxes to boardroom lunches and seasonal dinner receptions, we
                bring Roni's homemade food to you — anywhere in London.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  {
                    icon: CalendarDays,
                    title: 'Flexible delivery',
                    text: 'Breakfast, lunch or evening service, seven days a week.',
                  },
                  {
                    icon: Users,
                    title: 'Any size gathering',
                    text: 'From team breakfasts of 10 to receptions of 200+ guests.',
                  },
                  {
                    icon: Mail,
                    title: 'Fast quotes',
                    text: "We'll get back to you within one working day.",
                  },
                ].map(({ icon: Icon, title, text }) => (
                  <div key={title} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-terracotta/10">
                      <Icon className="h-5 w-5 text-terracotta" />
                    </span>
                    <div>
                      <p className="font-semibold text-espresso">{title}</p>
                      <p className="mt-0.5 text-sm text-espresso-soft">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-[2rem] border border-espresso/10 bg-cream p-6 shadow-lifted sm:p-8">
              {status === 'success' ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-terracotta/10">
                    <CheckCircle2 className="h-8 w-8 text-terracotta" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-espresso">
                    Request received!
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-espresso-soft">
                    Thank you — we've got your enquiry and will reply within one working day with a
                    tailored quote. For anything urgent, call 07307 900486.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-6 rounded-full border border-terracotta/40 px-6 py-2.5 text-sm font-semibold text-terracotta transition-colors hover:bg-terracotta hover:text-cream"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="catering-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-espresso-soft">
                        Name *
                      </label>
                      <input
                        id="catering-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={update('name')}
                        placeholder="Your name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="catering-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-espresso-soft">
                        Email *
                      </label>
                      <input
                        id="catering-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={update('email')}
                        placeholder="you@company.co.uk"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="catering-date" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-espresso-soft">
                        Event Date *
                      </label>
                      <input
                        id="catering-date"
                        type="date"
                        required
                        value={form.eventDate}
                        onChange={update('eventDate')}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="catering-guests" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-espresso-soft">
                        Guest Count *
                      </label>
                      <input
                        id="catering-guests"
                        type="number"
                        required
                        min={1}
                        max={1000}
                        value={form.guestCount}
                        onChange={update('guestCount')}
                        placeholder="e.g. 25"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="catering-menu" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-espresso-soft">
                      Menu Type *
                    </label>
                    <select
                      id="catering-menu"
                      required
                      value={form.menuType}
                      onChange={update('menuType')}
                      className={inputClass}
                    >
                      {menuTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="catering-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-espresso-soft">
                      Message
                    </label>
                    <textarea
                      id="catering-message"
                      rows={4}
                      value={form.message}
                      onChange={update('message')}
                      placeholder="Tell us about your event — location, dietary requirements, budget…"
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {status === 'error' && (
                    <p className="rounded-2xl border border-terracotta/30 bg-terracotta-50 px-4 py-3 text-sm text-terracotta-deep">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-cream shadow-card transition-all hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-lifted disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      'Request a Catering Quote'
                    )}
                  </button>
                  <p className="text-center text-xs text-espresso-soft">
                    We'll only use your details to reply to this enquiry.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
