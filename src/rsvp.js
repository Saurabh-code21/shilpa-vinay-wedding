// GitHub Pages only serves static files, so RSVPs are sent to a service you choose.
// Set VITE_RSVP_ENDPOINT to a URL that accepts a POST with a JSON body (see README).
const endpoint = import.meta.env.VITE_RSVP_ENDPOINT;

export async function saveRsvp(rsvp) {
  if (!endpoint) throw new Error('online RSVP is not set up yet');
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(rsvp),
  });
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
}
