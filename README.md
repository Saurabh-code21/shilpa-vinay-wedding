# Vinay & Shilpa — Wedding Invitation

A single-page online invitation for the wedding of Vinay and Shilpa.

**Kalyanam:** Thursday, 11 February 2027 (Muhurtham time to be announced)
**Venue:** Valura, Sy No: 189, BSF-STS Road, Bagalur Main Rd, Kattigenahalli, Bengaluru, Karnataka 560063 ([directions](https://maps.app.goo.gl/Y18ckFKyokkMYusV6))

## What's on the page

- Event details, including Haldi, Mehendi and Kalyanam
- Venue address with a directions link
- RSVP form (see the note below)

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The page content, base styles and compiled app |
| `theme.css` | Celebration theme: colours, toran garlands and subtle animations |
| `celebrate.js` | Falling petals, petal shower and the pause button |

There is no build step. The page is an exported, compiled React app, so the text lives inside the minified script in `index.html`.

## View it locally

Open `index.html` in a browser. An internet connection is needed for the Google Fonts.

## Publish with GitHub Pages

1. Push the `main` branch to GitHub.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`.
4. After a few minutes the site is available at <https://saurabh-code21.github.io/shilpa-vinay-wedding/>.

## Known limitation: RSVP

The RSVP form sends responses to a backend that was part of the original hosting platform. GitHub Pages only serves static files, so **RSVPs are not saved** there. The form needs to be connected to another service before guests use it.
