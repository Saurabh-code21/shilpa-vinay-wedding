import { useEffect, useRef, useState } from 'react';
import monogram from './assets/monogram.jpg';

export function Reveal({ children: A, className: e = '' }) {
  let t = useRef(null),
    [n, r] = useState(false);
  return (
    useEffect(() => {
      let l = t.current;
      if (!l) return;
      let u = new IntersectionObserver(
        (i) =>
          i.forEach((o) => {
            if (o.isIntersecting) (r(true), u.disconnect());
          }),
        {
          threshold: 0.1,
        },
      );
      return (u.observe(l), () => u.disconnect());
    }, []),
    (
      <div ref={t} className={`reveal ${n ? 'is-visible' : ''} ${e}`}>
        {A}
      </div>
    )
  );
}

export function Monogram({ className: A = '', alt: e = '' }) {
  return (
    <img
      src={monogram}
      alt={e}
      className={`shrink-0 rounded-full bg-[#fffaf0] object-cover object-center ring-1 ring-[#c9a24d] ${A}`}
    />
  );
}

export function Lotus({ className: A = '' }) {
  return (
    <svg viewBox="0 0 48 28" className={A} aria-hidden="true" fill="none">
      <path
        d="M24 3 C28 9 28 16 24 21 C20 16 20 9 24 3 Z"
        fill="rgba(217,111,131,.55)"
        stroke="var(--lotus)"
        strokeWidth="1.2"
      />
      <path
        d="M10 8 C16 10 20 15 21 21 C15 20 11 15 10 8 Z"
        fill="rgba(217,138,148,.4)"
        stroke="var(--lotus)"
        strokeWidth="1.2"
      />
      <path
        d="M38 8 C32 10 28 15 27 21 C33 20 37 15 38 8 Z"
        fill="rgba(217,138,148,.4)"
        stroke="var(--lotus)"
        strokeWidth="1.2"
      />
      <path
        d="M4 17 C10 22 17 25 24 25 C31 25 38 22 44 17 C40 24 32 27 24 27 C16 27 8 24 4 17 Z"
        fill="rgba(82,122,58,.35)"
        stroke="var(--leaf)"
        strokeWidth="1.1"
      />
    </svg>
  );
}

export function Lamp({ className: A = '' }) {
  return (
    <svg viewBox="0 0 36 92" className={A} aria-hidden="true" fill="none">
      <line
        x1="18"
        y1="0"
        x2="18"
        y2="46"
        stroke="var(--brass)"
        strokeWidth="1.4"
        strokeDasharray="3 3"
      />
      <circle
        cx="18"
        cy="52"
        r="4"
        stroke="var(--brass)"
        strokeWidth="1.6"
        fill="rgba(201,162,77,.35)"
      />
      <path d="M18 56 L18 62" stroke="var(--brass)" strokeWidth="2" />
      <path
        d="M3 70 Q18 62 33 70 Q29 80 18 80 Q7 80 3 70 Z"
        fill="rgba(201,162,77,.45)"
        stroke="var(--brass)"
        strokeWidth="1.5"
      />
      <path
        d="M18 62 C20.5 66 20.5 68.5 18 70 C15.5 68.5 15.5 66 18 62 Z"
        fill="#e8a33d"
        stroke="var(--brass)"
        strokeWidth="0.8"
      />
      <path
        d="M14 82 Q18 86 22 82 L20 89 Q18 91 16 89 Z"
        fill="rgba(201,162,77,.5)"
        stroke="var(--brass)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function Divider() {
  return (
    <div className="flex items-center gap-3 px-2" aria-hidden="true">
      <div className="gold-rule flex-1" />
      <Lotus className="h-5 w-9 shrink-0" />
      <div className="gold-rule flex-1" />
    </div>
  );
}

export function SectionHeading({ children: A }) {
  return (
    <div className="text-center">
      <Lotus className="mx-auto h-6 w-11" />
      <h2 className="mt-1 font-script text-[clamp(2.5rem,10vw,3.6rem)] leading-tight text-[var(--maroon)]">
        {A}
      </h2>
      <div className="mx-auto mt-1 max-w-[230px]">
        <Divider />
      </div>
    </div>
  );
}
