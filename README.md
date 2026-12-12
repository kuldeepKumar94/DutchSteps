# Dutch Steps

**An AI-assisted Dutch learning companion for learners progressing from A2 toward B2 and confident fluency.**

Dutch Steps turns a grammar reference, structured practice, and learner reflection into one continuous progress loop. It supports an A2-to-B2 learning path using the 21-topic Nedaca grammar booklet as a checklist, with Brulingua as a complementary source for lessons and conversation practice.

## Screenshots

### Learning dashboard

![Dutch Steps learning dashboard](screenshots/overview.jpg)

### Grammar map

![Dutch Steps grammar map](screenshots/grammar-map.jpg)

## Functional overview

- **Learning dashboard:** shows total sessions and study time, grammar topics marked secure, weekly rhythm, and separate Duolingo and Brulingua streaks and minutes.
- **Free resource hub:** links to NedBox, NT2 TaalMenu, Oefenen.nl, and NOS Journaal in Makkelijke Taal for extra Belgian Dutch, structured NT2, everyday language, and listening practice.
- **Roadmap:** organizes learning into a starting diagnostic, B1 foundations, B1-to-B2 range, and continued fluency practice.
- **Grammar map:** tracks all 21 booklet topics as not started, practising, review again, or secure; topics can be filtered by suggested study group.
- **Baseline check:** provides ten grammar prompts, a short writing task, and self-ratings for reading, listening, speaking, writing, grammar, and conversational repair.
- **Session journal:** records date, minutes, activity, notes, recurring errors, and next focus. Duolingo and Brulingua lessons feed their own daily streak and minute totals.
- **Context-aware AI coach:** generates either a short interactive drill prompt or a writing-feedback prompt from the learner’s level, self-ratings, topic statuses, baseline results, recent sessions, and both platform habits. The learner copies the prompt into an AI assistant to continue practice.
- **LinkedIn project sharing:** prepares a portfolio post, includes the deployed app URL when available, copies the draft, and opens LinkedIn for the learner to review and publish it. An Open Graph description and social preview image are included.
- **Data portability:** exports and imports the complete learning state as JSON.
- **Mobile PWA:** responsive layout, install metadata, and a service worker that caches the app shell for offline use after the first online visit.

## Free learning resources

These links open the providers in a new tab. Dutch Steps does not sign in to them or automatically import activity; record a session manually in Progress log if you want it in your weekly practice history.

| Resource | Best for | Cost and access |
|---|---|---|
| [NedBox](https://www.nedbox.be/) | Belgian Dutch vocabulary, grammar, and skill practice using videos, articles, and exercises | Free; an account is optional |
| [NT2 TaalMenu](https://nt2taalmenu.nl/) | Structured NT2 exercises from beginner levels through B1 and B2, including exam preparation | Free online practice |
| [Oefenen.nl](https://oefenen.nl/) | Everyday language and practical life topics in self-paced activities | Free account required |
| [NOS Journaal in Makkelijke Taal](https://nos.nl/programmas) | Listening practice with calmer Dutch news, fewer topics, and more explanation | Public news; NPO playback availability may vary by region |

## AI-native workflow

AI is part of the learning loop: practice history and weak points shape the next tutor prompt, and feedback can be turned into the following study task. This implementation does **not** call an LLM API from the app. It does not contain API credentials, send learner data to an app server, or provide automatic cross-device sync. The learner chooses an AI assistant and copies in the generated context. An API-backed coach would require a secure serverless function, managed API key, and a separate privacy design.

## Technical overview

| Layer | Implementation |
|---|---|
| UI | Semantic HTML in `app/index.html` |
| Styling | Mobile-first CSS in `app/styles.css`, with a separate `app/theme.css` palette layer; system fonts and reduced-motion support |
| Application logic | Vanilla JavaScript in `app/app.js`; no framework, package install, or build step |
| Local persistence | Versioned browser `localStorage` object; no network write for progress data |
| Backup | JSON Blob download and validated JSON import |
| Offline/PWA | `app.webmanifest`, PNG icons, and `sw.js` shell cache; service workers require HTTPS or localhost |
| AI integration | Prompt builder derives context locally; model interaction happens in the user’s ChatGPT session |
| Hosting | Static hosting on GitHub Pages, Vercel, or Netlify; no server or environment variables required |

## Data and streak rules

- Duolingo and Brulingua minutes and streaks are calculated separately from sessions tagged **Duolingo lesson** or **Brulingua lesson**.
- Each current streak counts consecutive calendar days with a lesson logged for that platform. It remains active through the next day until that day ends; a missed full day resets it.
- Best streak is calculated from all saved dates for each platform. Multiple sessions on one date count as one streak day for that platform.
- All time values are manually logged by the learner; the app does not connect to or import activity from either service.
- Data belongs to a browser origin. The local copy, a deployed URL, and another device have separate storage. Use backup export/import to move data.

## Run locally

Serve `app/` from localhost so that PWA and offline features work:

```powershell
cd "path\to\Dutch Learning Project\app"
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy

The app is static: publish the contents of `app/` as the site root. Set no build command and no environment variables. Platform notes and current deployment settings are in [`app/README.md`](app/README.md).

## LinkedIn post draft

> I built Dutch Steps, a mobile-first Dutch learning companion that turns grammar resources and daily practice into a clear path from A2 toward B2.
>
> It brings together a 21-topic grammar map, baseline diagnostic, free Dutch resource hub, Duolingo and Brulingua streak and study-time tracking, progress journal, and an offline-capable PWA. Its AI coaching flow builds personalized prompts from a learner’s current goals, practice history, and recurring errors.
>
> The app is built with vanilla JavaScript, HTML, and CSS. Learner data stays in browser storage; the AI coach prepares context for use in ChatGPT rather than sending private progress to an app server.
>
> Try it: **add your deployed app link**

Review the draft and add your own perspective before publishing.


