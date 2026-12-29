import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const ENDPOINT = 'https://forms.example.test/rsvp';
let fetchMock;

// The endpoint is read when the module loads, so load the app fresh each time.
async function open(endpoint = ENDPOINT) {
  vi.resetModules();
  vi.stubEnv('VITE_RSVP_ENDPOINT', endpoint);
  const { default: App } = await import('../src/App.jsx');
  render(<App />);
  return userEvent.setup();
}

beforeEach(() => {
  fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
  vi.stubGlobal('fetch', fetchMock);
});

const button = (name) => screen.getByRole('button', { name });
const send = (user) => user.click(button(/send rsvp/i));
const sentBody = (call = 0) => JSON.parse(fetchMock.mock.calls[call][1].body);
async function fillIn(user) {
  await user.type(screen.getByLabelText(/your name/i), '  Asha  ');
  await user.type(screen.getByLabelText(/phone number/i), '+91 98765 43210');
}

describe('checks before sending', () => {
  it('asks for a name', async () => {
    const user = await open();
    await send(user);
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter your name.');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('asks for a valid phone number', async () => {
    const user = await open();
    await user.type(screen.getByLabelText(/your name/i), 'Asha');
    await user.type(screen.getByLabelText(/phone number/i), '12345');
    await send(user);
    expect(screen.getByRole('alert')).toHaveTextContent('valid phone number');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('asks an attending guest to pick an event', async () => {
    const user = await open();
    await fillIn(user);
    await user.click(button('Kalyanam'));
    await send(user);
    expect(screen.getByRole('alert')).toHaveTextContent('at least one event');
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe('buttons', () => {
  it('keeps the guest count between 1 and 20', async () => {
    const user = await open();
    await user.click(button('Fewer guests'));
    expect(button('Fewer guests')).toBeDisabled();
    for (let i = 0; i < 19; i++) await user.click(button('More guests'));
    expect(screen.getByText('20')).toBeInTheDocument();
    expect(button('More guests')).toBeDisabled();
  });

  it('switches events on and off', async () => {
    const user = await open();
    expect(button('Kalyanam')).toHaveAttribute('aria-pressed', 'true');
    await user.click(button('Haldi'));
    expect(button('Haldi')).toHaveAttribute('aria-pressed', 'true');
    await user.click(button('Haldi'));
    expect(button('Haldi')).toHaveAttribute('aria-pressed', 'false');
  });

  it('hides guests and events for someone who declines', async () => {
    const user = await open();
    await user.click(button('Regretfully Declines'));
    expect(screen.queryByText('Number of Guests')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Haldi' })).not.toBeInTheDocument();
  });
});

describe('sending', () => {
  it('posts what the guest entered and thanks them', async () => {
    const user = await open();
    await fillIn(user);
    await user.click(button('More guests'));
    await user.click(button('Reception'));
    await user.type(screen.getByLabelText(/message/i), 'Congratulations!');
    await send(user);

    expect(await screen.findByRole('heading', { name: 'Thank You' })).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe(ENDPOINT);
    expect(sentBody()).toMatchObject({
      name: 'Asha',
      phone: '+91 98765 43210',
      attending: 'yes',
      guests: 3,
      events: ['Kalyanam', 'Reception'],
      message: 'Congratulations!',
    });
  });

  it('sends no guests or events for a decline', async () => {
    const user = await open();
    await fillIn(user);
    await user.click(button('Regretfully Declines'));
    await send(user);
    expect(await screen.findByText(/you will be missed/i)).toBeInTheDocument();
    expect(sentBody()).toMatchObject({ attending: 'no', guests: 0, events: [] });
  });

  it('gives an empty form for the next RSVP', async () => {
    const user = await open();
    await fillIn(user);
    await send(user);
    await user.click(await screen.findByRole('button', { name: /send another/i }));
    expect(screen.getByLabelText(/your name/i)).toHaveValue('');
    expect(screen.getByLabelText(/phone number/i)).toHaveValue('');
  });

  it('cannot be sent twice while sending', async () => {
    fetchMock.mockReturnValue(new Promise(() => {}));
    const user = await open();
    await fillIn(user);
    await send(user);
    expect(button(/sending/i)).toBeDisabled();
    await user.click(button(/sending/i));
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('keeps the answers after a failure and retries with the same id', async () => {
    fetchMock.mockResolvedValueOnce({ ok: false, status: 500 });
    const user = await open();
    await fillIn(user);
    await send(user);
    expect(await screen.findByRole('alert')).toHaveTextContent('Request failed (500)');
    expect(screen.getByLabelText(/your name/i)).toHaveValue('  Asha  ');
    await send(user);
    await screen.findByRole('heading', { name: 'Thank You' });
    expect(sentBody(1).id).toBe(sentBody(0).id);
  });

  it('says so when no RSVP service is connected', async () => {
    const user = await open('');
    await fillIn(user);
    await send(user);
    expect(await screen.findByRole('alert')).toHaveTextContent('online RSVP is not set up yet');
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
