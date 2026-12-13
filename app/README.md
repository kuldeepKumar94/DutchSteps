# Dutch Steps

A small, mobile-first Dutch learning SPA built with plain HTML, CSS, and JavaScript. A separate `theme.css` layer holds the neutral-bright palette. It has no build step and no account or server requirement.

The app includes separate daily session logs, minutes, current and best streaks, weekly activity calendars, and one-tap check-ins for Duolingo and Brulingua; a free-resource hub for NedBox, NT2 TaalMenu, Oefenen.nl, NOS easy-language news, and a top-of-dashboard four-skill daily panel with 8-minute starter sessions, plus an optional expandable spaced-recall deck; a daily BRUZZ reading/listening routine with separate one-tap logs for all four skills; an interactive grammar map and baseline check; contextual AI coach prompt generation; and a LinkedIn post draft helper.

## Use it locally

Serve this folder from a local web server (service workers and installable app features require localhost or HTTPS):

```powershell
cd "path\to\Dutch Learning Project\app"
python -m http.server 8000
```

Open `http://localhost:8000` in a browser. To install it on a phone, deploy it to an HTTPS host, open the site in the phone's browser, then use that browser's “Add to Home Screen” or install option.

## Deploy as a static site

The contents of this `app` folder are the site. No build command is needed.

- **GitHub Pages:** put these files at the root of a dedicated repository, or publish them with a GitHub Actions workflow. GitHub Free requires the Pages repository to be public.
- **Vercel:** import the repository and leave the framework preset as “Other”; set the project root to this `app` folder. No build command or output directory is required for these static files. The Hobby plan is for personal, non-commercial use.
- **Netlify:** import the repository and set the publish directory to `app`, with no build command; or deploy the folder manually. The Free plan currently has usage limits, so check the plan page before relying on it for higher traffic.

## Data and privacy

Progress is saved to `localStorage` in the browser on the device where you use the app. It is not sent to a server and does not automatically sync between devices. Use the app's JSON export/import for a backup or move. A cloud account would be a separate future feature.

The AI coach creates a prompt from locally stored progress and copies it for you to use with an AI assistant. This frontend does not call an AI API. The LinkedIn helper copies a draft and opens LinkedIn; you review and publish the post yourself.

The app uses system fonts and makes no third-party requests while you use it. External learning resources open only when selected; the app does not transfer session details to those providers. BRUZZ links point to its current simple-Dutch articles, English page, and listening page; a matching English version is not available for every Dutch story. The service worker caches the app shell after the first visit over HTTPS or localhost.

Learning cards use a simple 1/3/7/14-day retrieval schedule after successful recall and next-day retry after a miss. See the root README for the research basis and limitations.

## Current limitation

There is no login or cloud database. Entries stay on the device/browser and site origin where they were created. Opening the local copy and the deployed URL creates separate browser storage; use JSON export/import to move a backup. A later cross-device version could add Supabase Auth + Postgres, but that means handling account credentials and private learning data, so it is intentionally outside this first version.

