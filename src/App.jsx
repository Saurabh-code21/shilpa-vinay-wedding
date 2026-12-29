import { Fragment, useEffect, useRef, useState } from 'react';
import {
  CalendarHeart,
  ChevronDown,
  Clock,
  MapPin,
  Minus,
  Navigation,
  Plus,
  Send,
} from 'lucide-react';
import templeFrame from './assets/temple-frame.jpg';
import couple from './assets/couple.jpg';
import { Divider, Lamp, Lotus, Monogram, Reveal, SectionHeading } from './components.jsx';
import { EVENTS, WEDDING } from './data.js';
import useCountdown from './useCountdown.js';
import { saveRsvp } from './rsvp.js';
import Petals from './Petals.jsx';

export default function App() {
  let countdown = useCountdown(WEDDING.weddingISO),
    [name, setName] = useState(''),
    [phone, setPhone] = useState(''),
    [attending, setAttending] = useState('yes'),
    [guests, setGuests] = useState(2),
    [selected, setSelected] = useState(['Kalyanam']),
    [message, setMessage] = useState(''),
    [sending, setSending] = useState(false),
    [sent, setSent] = useState(false),
    [error, setError] = useState(null),
    requestId = useRef(null);
  // Deep links such as /#rsvp: the section exists only after React has rendered.
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;
    // Wait for the web fonts, which change the height of everything above the target.
    requestAnimationFrame(() =>
      document.fonts.ready.then(() => target.scrollIntoView({ behavior: 'instant' })),
    );
  }, []);
  let toggleEvent = (x) =>
      setSelected((FA) => (FA.includes(x) ? FA.filter((Qr) => Qr !== x) : [...FA, x])),
    submit = async () => {
      if ((setError(null), !name.trim())) {
        setError('Please enter your name.');
        return;
      }
      if (phone.replace(/\D/g, '').length < 7) {
        setError('Please enter a valid phone number.');
        return;
      }
      if (attending === 'yes' && selected.length === 0) {
        setError('Please choose at least one event.');
        return;
      }
      if (!requestId.current)
        requestId.current =
          typeof crypto < 'u' && 'randomUUID' in crypto
            ? crypto.randomUUID()
            : `rsvp-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      setSending(true);
      try {
        (await saveRsvp({
          id: requestId.current,
          name: name.trim(),
          phone: phone.trim(),
          attending: attending,
          guests: attending === 'yes' ? guests : 0,
          events: attending === 'yes' ? selected : [],
          message: message.trim(),
          submitted_at: new Date().toISOString(),
        }),
          (requestId.current = null),
          setSent(true));
      } catch (x) {
        setError(
          x instanceof Error
            ? `Could not save your RSVP (${x.message}). Please try again.`
            : 'Could not save your RSVP. Please try again.',
        );
      } finally {
        setSending(false);
      }
    },
    reset = () => {
      (setSent(false),
        setName(''),
        setPhone(''),
        setAttending('yes'),
        setGuests(2),
        setSelected(['Kalyanam']),
        setMessage(''),
        setError(null));
    },
    fieldClass =
      'w-full rounded-lg border-2 border-[#b98d3e] bg-[var(--cream)] px-4 py-3 text-[17px] font-semibold text-[var(--ink)] placeholder:font-medium placeholder:italic placeholder:text-[#6b4c26] transition',
    labelClass =
      'mb-1.5 block text-[14px] font-bold uppercase tracking-[0.2em] text-[var(--maroon)]';
  return (
    <div className="min-h-screen overflow-x-clip">
      <header className="sticky top-0 z-30 border-b-2 border-[#c9a24d] bg-[#f7ecd2]">
        <div className="mx-auto flex max-w-[620px] items-center justify-between gap-3 px-4 py-1.5">
          <a
            href="#top"
            aria-label="Vinay and Shilpa — back to top"
            className="flex items-center gap-2.5 text-[var(--maroon)]"
          >
            <Monogram className="h-11 w-11 shadow-sm" alt="Vinay and Shilpa monogram" />
            <span className="hidden text-[13px] font-semibold uppercase tracking-[0.24em] text-[var(--brass)] sm:inline">
              11 · 02 · 2027
            </span>
          </a>
          <nav className="flex items-center gap-0.5 text-[13.5px] font-bold uppercase tracking-[0.16em] text-[var(--maroon)]">
            <a href="#events" className="rounded-full px-2.5 py-1.5 hover:bg-[var(--gold-pale)]/50">
              Events
            </a>
            <a href="#venue" className="rounded-full px-2.5 py-1.5 hover:bg-[var(--gold-pale)]/50">
              Venue
            </a>
            <a
              href="#rsvp"
              className="rounded-full border border-[var(--gold)] bg-[var(--maroon)] px-4 py-1.5 text-[var(--ivory)] hover:bg-[var(--maroon-deep)]"
            >
              RSVP
            </a>
          </nav>
        </div>
      </header>
      <Petals />
      <main id="top" className="mx-auto max-w-[620px] shadow-[0_0_70px_rgba(71,50,20,0.45)]">
        <section className="hero relative">
          <div className="hero-frame relative w-full [container-type:inline-size]">
            <img
              src={templeFrame}
              alt="Watercolour South Indian temple frame with carved pillars, banana leaves, hanging brass lamps, a gopuram and pink lotus flowers"
              className="block aspect-[2/3] w-full object-cover"
            />
            <div
              className="cover-panel pointer-events-none absolute left-1/2 top-[2.5%] h-[74%] w-[82%] -translate-x-1/2"
              aria-hidden="true"
            />
            <div className="hero-halo absolute inset-0 flex flex-col items-center px-[15%] pt-[5%] text-center">
              <p className="whitespace-nowrap text-[clamp(0.86rem,3.9cqw,1.08rem)] font-bold uppercase tracking-[0.3em] text-[#66470b]">
                Save The Date
              </p>
              <p className="mt-1 max-w-[17rem] text-balance text-[clamp(0.98rem,4.4cqw,1.22rem)] font-semibold italic leading-snug text-[#4a0c1a]">
                United in devotion, with the blessings of all guardians of dharma
              </p>
              <h1 className="cover-name mt-[6%] font-script leading-[0.98]">
                <span className="block text-[clamp(2.9rem,13.5cqw,4.9rem)]">{WEDDING.groom}</span>
                <span className="block text-[clamp(1.4rem,6.5cqw,2.2rem)] leading-[0.9] text-[#66470b]">
                  &
                </span>
                <span className="block text-[clamp(2.9rem,13.5cqw,4.9rem)]">{WEDDING.bride}</span>
              </h1>
              <p className="mt-[2.5%] whitespace-nowrap text-[clamp(0.92rem,4.2cqw,1.15rem)] font-bold uppercase tracking-[0.34em] text-[#1f4519]">
                {WEDDING.eventName}
              </p>
              <div className="mt-[3.5%] w-full max-w-[210px]">
                <Divider />
              </div>
              <p className="mt-[3.5%] whitespace-nowrap text-[clamp(1.6rem,7.6cqw,2.3rem)] font-bold leading-none tracking-[0.1em] text-[#4a0c1a]">
                11 · 02 · 2027
              </p>
              <p className="mt-2 whitespace-nowrap text-[clamp(1.02rem,4.6cqw,1.32rem)] font-semibold italic leading-snug text-[#3a2210]">
                {WEDDING.dateLabel}
              </p>
              <p className="mt-2 whitespace-nowrap text-[clamp(0.9rem,4.1cqw,1.14rem)] font-bold uppercase tracking-[0.18em] text-[#4a0c1a]">
                {WEDDING.venueName}
                {' · Bengaluru'}
              </p>
              <a
                href="#rsvp"
                className="mt-[4.5%] rounded-full border-2 border-[#c9a24d] bg-[#4a0c1a] px-9 py-3 text-[14px] font-bold uppercase tracking-[0.24em] text-[#fff7e6] shadow-[0_8px_22px_rgba(74,12,26,0.45)] transition hover:bg-[#3d0a16]"
                style={{
                  textShadow: 'none',
                }}
              >
                RSVP
              </a>
            </div>
            <a
              href="#invitation"
              aria-label="Scroll to the invitation"
              className="floaty absolute bottom-[2.5%] left-1/2 -translate-x-1/2 rounded-full bg-[#fff6de] p-1 text-[#66470b] shadow-md"
            >
              <ChevronDown className="h-6 w-6" />
            </a>
          </div>
        </section>
        <div className="paper relative">
          <div
            className="pointer-events-none absolute inset-y-0 left-2 w-px bg-[var(--gold)]/35"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-2 w-px bg-[var(--gold)]/35"
            aria-hidden="true"
          />
          <section id="invitation" className="scroll-mt-16 px-6 pt-14 sm:px-12">
            <Reveal className="invitation-words">
              <SectionHeading>The Invitation</SectionHeading>
              <p className="mx-auto mt-6 max-w-[460px] text-center text-[20px] font-semibold leading-relaxed text-[var(--ink)]">
                {
                  'Together with their families, we joyfully invite you to share in the celebration of the '
                }
                {WEDDING.eventName}
                {' of'}
              </p>
              <p className="mt-4 text-center font-script text-[clamp(2.2rem,9vw,3.1rem)] leading-snug text-[var(--maroon)]">
                {WEDDING.groom} <span className="text-[var(--gold)]">&</span> {WEDDING.bride}
              </p>
            </Reveal>
            <Reveal className="invitation-picture mt-8">
              <figure className="relative mx-auto max-w-[500px]">
                <div
                  className="pointer-events-none absolute -inset-2 border border-[var(--gold)]/60"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -inset-2 m-[5px] border border-[var(--gold-pale)]"
                  aria-hidden="true"
                />
                <img
                  src={couple}
                  alt="Divine hands held above a South Indian bride and groom seen from behind, with banana plant, brass lamps and marapachi dolls"
                  className="block aspect-[3/4] w-full object-cover object-[50%_72%]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-[#f7ead0]/15"
                  aria-hidden="true"
                />
              </figure>
              <p className="mt-5 text-center text-[16px] italic text-[var(--muted)]">
                United in devotion, beneath the blessings of all guardians of dharma, two hearts
                begin as one.
              </p>
            </Reveal>
            <Reveal className="invitation-parents">
              <div className="mx-auto mt-9 grid max-w-[500px] gap-6 text-center sm:grid-cols-2 sm:gap-0">
                <div className="px-4 sm:border-r sm:border-[var(--gold-pale)]">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[var(--brass)]">
                    Groom’s Parents
                  </p>
                  <p className="mt-2 text-[18px] font-semibold leading-snug">
                    {WEDDING.groomParents}
                  </p>
                  <p className="mt-1 text-[16px] italic text-[var(--muted)]">
                    request your gracious presence
                  </p>
                </div>
                <div className="px-4">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[var(--brass)]">
                    Bride’s Parents
                  </p>
                  <p className="mt-2 text-[18px] font-semibold leading-snug">
                    {WEDDING.brideParents}
                  </p>
                  <p className="mt-1 text-[16px] italic text-[var(--muted)]">
                    request your gracious presence
                  </p>
                </div>
              </div>
              <p className="mx-auto mt-8 max-w-[440px] text-center text-[18px] italic leading-relaxed text-[var(--muted)]">
                Your presence and blessings will make this auspicious day complete. Please join us
                as two hearts and two families become one.
              </p>
            </Reveal>
          </section>
          <section className="relative mt-16 px-6 sm:px-12">
            <Lamp className="sway pointer-events-none absolute left-5 top-0 h-24 w-9 opacity-80 sm:left-9" />
            <Lamp className="sway pointer-events-none absolute right-5 top-0 h-24 w-9 opacity-80 [animation-delay:1.4s] sm:right-9" />
            <Reveal>
              <SectionHeading>Counting the Days</SectionHeading>
              {countdown.done ? (
                <p className="mt-6 text-center text-2xl font-semibold text-[var(--maroon)]">
                  The auspicious day is here.
                </p>
              ) : (
                <div className="countdown-grid mx-auto mt-8 grid max-w-[470px] grid-cols-4 gap-2.5 sm:gap-4">
                  {[
                    {
                      v: countdown.days,
                      label: 'Days',
                    },
                    {
                      v: countdown.hours,
                      label: 'Hours',
                    },
                    {
                      v: countdown.minutes,
                      label: 'Minutes',
                    },
                    {
                      v: countdown.seconds,
                      label: 'Seconds',
                    },
                  ].map((x) => (
                    <div
                      key={x.label}
                      className="arch border border-[var(--gold)] bg-gradient-to-b from-[var(--cream)] to-[var(--parchment)] px-1 pb-4 pt-6 text-center shadow-[inset_0_0_0_3px_rgba(255,250,240,0.7),0_6px_16px_rgba(138,100,32,0.18)]"
                    >
                      <p className="text-[clamp(1.7rem,7.5vw,2.6rem)] font-bold leading-none tabular-nums text-[var(--maroon)]">
                        {String(x.v).padStart(2, '0')}
                      </p>
                      <Lotus className="mx-auto mt-2 h-3.5 w-6 opacity-80" />
                      <p className="mt-1 text-[11.5px] font-bold uppercase tracking-[0.18em] text-[var(--brass)]">
                        {x.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              <p className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[17px] italic text-[var(--muted)]">
                <CalendarHeart className="h-[18px] w-[18px] text-[var(--gold)]" />
                {'Until '}
                {WEDDING.dateLabel}
                {' · '}
                {WEDDING.timeLabel}
              </p>
            </Reveal>
          </section>
          <section id="events" className="mt-16 scroll-mt-16 px-6 sm:px-12">
            <Reveal>
              <SectionHeading>Wedding Events</SectionHeading>
            </Reveal>
            <div className="events-list relative mx-auto mt-10 max-w-[470px]">
              <div
                className="events-line absolute bottom-4 left-[13px] top-2 w-px"
                aria-hidden="true"
                style={{
                  background:
                    'repeating-linear-gradient(180deg, var(--gold) 0 5px, transparent 5px 11px)',
                }}
              />
              <div className="events-grid space-y-10">
                {EVENTS.map((x) => (
                  <Reveal key={x.name}>
                    <article className="relative pl-12">
                      <span
                        className="absolute left-0 top-2 flex h-7 w-7 items-center justify-center rounded-full border bg-[var(--cream)]"
                        style={{
                          borderColor: x.color,
                        }}
                        aria-hidden="true"
                      >
                        <span
                          className="h-2 w-2 rotate-45"
                          style={{
                            background: x.color,
                          }}
                        />
                      </span>
                      <h3
                        className="font-script text-[clamp(2.3rem,9vw,3rem)] leading-tight"
                        style={{
                          color: x.color,
                        }}
                      >
                        {x.name}
                      </h3>
                      <p className="text-[17.5px] font-semibold italic text-[var(--muted)]">
                        {x.note}
                      </p>
                      <div className="mt-2.5 space-y-1 text-[17px] font-semibold text-[var(--ink)]">
                        <p className="flex items-center gap-2.5">
                          <CalendarHeart className="h-4 w-4 shrink-0 text-[var(--gold)]" />
                          {x.date}
                        </p>
                        <p className="flex items-center gap-2.5">
                          <Clock className="h-4 w-4 shrink-0 text-[var(--gold)]" />
                          {x.time}
                        </p>
                        <p className="flex items-start gap-2.5">
                          <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--gold)]" />
                          <span className="[overflow-wrap:anywhere]">{x.place}</span>
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
          <section id="venue" className="mt-16 scroll-mt-16 px-6 text-center sm:px-12">
            <Reveal>
              <SectionHeading>The Venue</SectionHeading>
              <div className="venue-card relative mx-auto mt-9 max-w-[470px] px-6 py-10">
                <div
                  className="pointer-events-none absolute inset-0 arch border border-[var(--gold)]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 arch m-[6px] border border-[var(--gold-pale)]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 arch opacity-50"
                  aria-hidden="true"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle, rgba(169,122,42,.22) 1.3px, transparent 1.4px)',
                    backgroundSize: '28px 28px',
                  }}
                />
                <div className="relative">
                  <Lamp className="sway mx-auto -mt-4 h-20 w-8" />
                  <h3 className="mt-1 font-script text-[clamp(2.6rem,10vw,3.4rem)] leading-tight text-[var(--maroon)]">
                    {WEDDING.venueName}
                  </h3>
                  <p className="mx-auto mt-2 max-w-[350px] text-[18.5px] font-semibold italic leading-relaxed text-[#4a2c10]">
                    {WEDDING.venueAddress}
                  </p>
                  <div className="mx-auto mt-5 max-w-[200px]">
                    <Divider />
                  </div>
                  <p className="mt-5 text-[18px] font-bold text-[var(--maroon)]">
                    {WEDDING.dateLabel}
                  </p>
                  <p className="text-[17px] font-semibold italic text-[var(--muted)]">
                    {WEDDING.timeLabel}
                  </p>
                  <a
                    href={WEDDING.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 rounded-full border border-[var(--gold-light)] bg-[var(--green)] px-7 py-3 text-[13px] font-semibold uppercase tracking-[0.22em] text-white shadow-md transition hover:brightness-110"
                  >
                    <Navigation className="h-4 w-4" />
                    {' Get Directions'}
                  </a>
                </div>
              </div>
            </Reveal>
          </section>
          <section id="rsvp" className="mt-16 scroll-mt-16 px-6 sm:px-12">
            <Reveal>
              <SectionHeading>RSVP</SectionHeading>
              <p className="mx-auto mt-4 max-w-[430px] text-center text-[18px] italic leading-relaxed text-[var(--muted)]">
                Kindly respond so we may make arrangements for your gracious presence.
              </p>
              {sent ? (
                <div className="rsvp-card relative mx-auto mt-9 max-w-[470px] px-6 py-10 text-center">
                  <div
                    className="pointer-events-none absolute inset-0 border border-[var(--gold)]"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 m-[6px] border border-[var(--gold-pale)]"
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <Lotus className="mx-auto h-8 w-14" />
                    <h3 className="mt-3 font-script text-5xl text-[var(--maroon)]">Thank You</h3>
                    <p className="mx-auto mt-3 max-w-[360px] text-[18px] leading-relaxed">
                      {attending === 'yes'
                        ? 'Your RSVP has been received. We look forward to celebrating with you.'
                        : 'Your RSVP has been received. You will be missed — thank you for your blessings.'}
                    </p>
                    <button
                      type="button"
                      onClick={reset}
                      className="mt-7 rounded-full border border-[var(--gold)] px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-[var(--maroon)] transition hover:bg-[var(--parchment)]"
                    >
                      Send Another RSVP
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rsvp-card relative mx-auto mt-9 max-w-[470px] px-5 py-8 sm:px-8">
                  <div
                    className="pointer-events-none absolute inset-0 border border-[var(--gold)]/80"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 m-[6px] border border-[var(--gold-pale)]"
                    aria-hidden="true"
                  />
                  <div className="relative space-y-6">
                    <div>
                      <label htmlFor="rsvp-name" className={labelClass}>
                        Your Name *
                      </label>
                      <input
                        id="rsvp-name"
                        value={name}
                        onChange={(x) => setName(x.target.value)}
                        placeholder="Full name"
                        autoComplete="name"
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="rsvp-phone" className={labelClass}>
                        Phone Number *
                      </label>
                      <input
                        id="rsvp-phone"
                        value={phone}
                        onChange={(x) => setPhone(x.target.value)}
                        placeholder="+91 …"
                        inputMode="tel"
                        autoComplete="tel"
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <p className={labelClass}>Will You Attend?</p>
                      <div className="grid grid-cols-2 gap-2.5" role="group" aria-label="Attending">
                        <button
                          type="button"
                          aria-pressed={attending === 'yes'}
                          onClick={() => setAttending('yes')}
                          className={`rounded-full border-2 px-3 py-3 text-[13.5px] font-bold uppercase tracking-[0.12em] transition ${attending === 'yes' ? 'border-[var(--maroon)] bg-[var(--maroon)] text-[#fff7e6]' : 'border-[#b98d3e] bg-[#fffaf0] text-[#4a2c10] hover:border-[var(--gold)]'}`}
                        >
                          Joyfully Accepts
                        </button>
                        <button
                          type="button"
                          aria-pressed={attending === 'no'}
                          onClick={() => setAttending('no')}
                          className={`rounded-full border-2 px-3 py-3 text-[13.5px] font-bold uppercase tracking-[0.12em] transition ${attending === 'no' ? 'border-[var(--maroon)] bg-[var(--maroon)] text-[#fff7e6]' : 'border-[#b98d3e] bg-[#fffaf0] text-[#4a2c10] hover:border-[var(--gold)]'}`}
                        >
                          Regretfully Declines
                        </button>
                      </div>
                    </div>
                    {attending === 'yes' && (
                      <Fragment>
                        <div className="flex items-center justify-between gap-4">
                          <p className={`${labelClass} mb-0`}>Number of Guests</p>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              aria-label="Fewer guests"
                              onClick={() => setGuests((x) => Math.max(1, x - 1))}
                              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--gold)] bg-[var(--cream)] text-[var(--maroon)] transition hover:bg-[var(--parchment)] disabled:opacity-40"
                              disabled={guests <= 1}
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="min-w-[2ch] text-center text-2xl font-bold tabular-nums">
                              {guests}
                            </span>
                            <button
                              type="button"
                              aria-label="More guests"
                              onClick={() => setGuests((x) => Math.min(20, x + 1))}
                              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--gold)] bg-[var(--cream)] text-[var(--maroon)] transition hover:bg-[var(--parchment)] disabled:opacity-40"
                              disabled={guests >= 20}
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                        <div>
                          <p className={labelClass}>Events You’ll Attend</p>
                          <div className="flex flex-wrap gap-2">
                            {EVENTS.map((x) => {
                              let FA = selected.includes(x.name);
                              return (
                                <button
                                  key={x.name}
                                  type="button"
                                  aria-pressed={FA}
                                  onClick={() => toggleEvent(x.name)}
                                  className={`rounded-full border-2 px-4 py-2 text-[15.5px] font-bold transition ${FA ? 'border-[var(--green)] bg-[var(--green)] text-white' : 'border-[#b98d3e] bg-[#fffaf0] text-[#4a2c10] hover:border-[var(--gold)]'}`}
                                >
                                  {x.name}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </Fragment>
                    )}
                    <div>
                      <label htmlFor="rsvp-message" className={labelClass}>
                        Message / Blessings
                      </label>
                      <textarea
                        id="rsvp-message"
                        value={message}
                        onChange={(x) => setMessage(x.target.value)}
                        rows={3}
                        placeholder="Wishes for the couple…"
                        className={`${fieldClass} resize-none`}
                      />
                    </div>
                    {error && (
                      <p
                        role="alert"
                        className="rounded-lg border border-[var(--pink)] bg-[var(--pink-soft)]/60 px-4 py-3 text-[15.5px] text-[var(--maroon)] [overflow-wrap:anywhere]"
                      >
                        {error}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={submit}
                      disabled={sending}
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-[var(--gold-light)] bg-[var(--maroon)] px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.24em] text-[var(--ivory)] shadow-md transition hover:bg-[var(--maroon-deep)] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" /> {sending ? 'Sending…' : 'Send RSVP'}
                    </button>
                  </div>
                </div>
              )}
            </Reveal>
          </section>
          <footer className="mt-20 px-6 pb-14 text-center sm:px-12">
            <Reveal>
              <div className="mx-auto max-w-[320px]">
                <Divider />
              </div>
              <Monogram
                className="mx-auto mt-8 h-40 w-40 shadow-[0_8px_28px_rgba(138,100,32,0.28)] ring-2 sm:h-44 sm:w-44"
                alt="Vinay and Shilpa monogram"
              />
              <p className="mt-6 font-script text-[clamp(2.4rem,9vw,3.2rem)] leading-tight text-[var(--maroon)]">
                {WEDDING.groom}
                {' & '}
                {WEDDING.bride}
              </p>
              <p className="mt-2 text-[13px] font-semibold uppercase tracking-[0.34em] text-[var(--brass)]">
                {'11 · 02 · 2027 · '}
                {WEDDING.venueName}
              </p>
              <p className="mx-auto mt-5 max-w-[400px] text-[18px] italic leading-relaxed text-[var(--muted)]">
                Thank you for being a part of our beginning. We can’t wait to celebrate with you.
              </p>
              <Lotus className="mx-auto mt-8 h-7 w-12" />
            </Reveal>
          </footer>
        </div>
      </main>
    </div>
  );
}
