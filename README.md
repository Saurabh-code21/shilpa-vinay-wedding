# Vinay & Shilpa — Wedding Invitation

A single-page wedding invitation built with React, Vite and Tailwind CSS, hosted on GitHub Pages.

**Kalyanam:** Thursday, 11 February 2027 · Valura, Bengaluru

## Run it

```bash
npm install
npm run dev       # local development
npm test          # page, button and form tests
npm run build     # production build in dist/
npm run preview   # serve the build locally
```

## Edit the details

Names, date, venue, parents' names and events are in `src/data.js`. Some wording is written directly in `src/App.jsx`.

## Deploy

The live site is built from the `react-app` branch. `main` holds a separate plain HTML version.

1. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. "Deploy from a branch" would publish the unbuilt source and show a blank page.
2. Push to `react-app`. The workflow in `.github/workflows/deploy.yml` tests, builds and publishes the site.
3. If GitHub rejects the deployment because of branch rules, allow `react-app` under **Settings → Environments → github-pages**.
4. A custom domain is set under **Settings → Pages → Custom domain**.

There is no router: the page uses `#events`, `#venue` and `#rsvp` anchors, so refreshing or sharing those links works without a `404.html` or `HashRouter`.

## RSVP

GitHub Pages cannot store form responses. Until a service is connected, guests who submit the form see a message that online RSVP is not set up.

To connect one, add a repository variable named `VITE_RSVP_ENDPOINT` (**Settings → Secrets and variables → Actions → Variables**) with a URL that accepts a JSON `POST`, such as a Formspree form. The URL is visible to anyone who views the site.
