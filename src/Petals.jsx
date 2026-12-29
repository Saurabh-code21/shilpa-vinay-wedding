import { useState } from 'react';

const COLOURS = ['#e8a33d', '#d96f83', '#f0a6b4', '#c9a24d'];

// Falling petals for wide screens. They are hidden on phones and for reduced motion (see desktop.css).
export default function Petals() {
  const [paused, setPaused] = useState(false);
  return (
    <div className={`petals ${paused ? 'is-paused' : ''}`}>
      {Array.from({ length: 24 }, (_, i) => (
        <span
          key={i}
          className="petal"
          aria-hidden="true"
          style={{
            left: `${(i * 41) % 100}%`,
            width: 9 + (i % 4) * 2,
            height: 9 + (i % 4) * 2,
            background: COLOURS[i % COLOURS.length],
            animationDuration: `${13 + (i % 7) * 2}s`,
            animationDelay: `-${(i * 5) % 23}s`,
          }}
        />
      ))}
      <button
        type="button"
        className="petal-toggle"
        aria-label={paused ? 'Play petals' : 'Pause petals'}
        onClick={() => setPaused(!paused)}
      >
        {paused ? '▶' : '❚❚'}
      </button>
    </div>
  );
}
