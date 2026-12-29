import { act, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App from '../src/App.jsx';
import { EVENTS, WEDDING } from '../src/data.js';

describe('page content', () => {
  it('shows every event and the venue', () => {
    render(<App />);
    for (const event of EVENTS) {
      expect(screen.getByRole('heading', { name: event.name })).toBeInTheDocument();
    }
    expect(screen.getByText(WEDDING.venueAddress)).toBeInTheDocument();
  });

  it('has in-page links that all point to something on the page', () => {
    const { container } = render(<App />);
    const links = [...container.querySelectorAll('a[href^="#"]')];
    expect(links.length).toBeGreaterThanOrEqual(5);
    for (const link of links) {
      expect(container.querySelector(link.getAttribute('href')), link.outerHTML).not.toBeNull();
    }
  });

  it('opens directions in a new tab', () => {
    render(<App />);
    const link = screen.getByRole('link', { name: /get directions/i });
    expect(link).toHaveAttribute('href', WEDDING.mapsUrl);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });

  it('scrolls to the section named in the address', async () => {
    window.location.hash = '#venue';
    Object.defineProperty(document, 'fonts', { value: { ready: Promise.resolve() }, configurable: true });
    render(<App />);
    await vi.waitFor(() => expect(Element.prototype.scrollIntoView).toHaveBeenCalled());
    expect(Element.prototype.scrollIntoView.mock.contexts[0].id).toBe('venue');
    window.location.hash = '';
  });
});

describe('countdown', () => {
  const boxes = () =>
    ['Days', 'Hours', 'Minutes', 'Seconds'].map(
      (label) => within(screen.getByText(label).parentElement).getByText(/^\d+$/).textContent,
    );

  it('counts down every second', () => {
    vi.useFakeTimers({ now: new Date('2027-02-09T07:58:30+05:30') });
    render(<App />);
    expect(boxes()).toEqual(['02', '01', '01', '30']);
    act(() => vi.advanceTimersByTime(1000));
    expect(boxes()).toEqual(['02', '01', '01', '29']);
  });

  it('changes to a message once the time arrives', () => {
    vi.useFakeTimers({ now: new Date('2027-02-11T09:00:01+05:30') });
    render(<App />);
    expect(screen.getByText('The auspicious day is here.')).toBeInTheDocument();
    expect(screen.queryByText('Seconds')).not.toBeInTheDocument();
  });
});

describe('desktop petals', () => {
  it('can be paused and played again', () => {
    render(<App />);
    act(() => screen.getByRole('button', { name: 'Pause petals' }).click());
    act(() => screen.getByRole('button', { name: 'Play petals' }).click());
    expect(screen.getByRole('button', { name: 'Pause petals' })).toBeInTheDocument();
  });
});
