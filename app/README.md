# Dutch Steps app

React and TypeScript single-page app for Dutch learning, using Zustand for browser-persisted learner progress.

The Today screen gives reading, listening, speaking, and writing separate visible practice cards and date-based logs, all connected by a shared daily topic and a selected grammar target. Fluency and grammar awareness guide the whole routine. Optional coach prompts can be pasted into an AI assistant; the app itself does not capture audio or call an AI API.

## Run locally

```sh
npm install
npm run dev
```

Vite prints a local URL to open in a browser. Run `npm run build` to create the static `dist/` folder.

## Structure

- `src/pages/` — Today, Roadmap, Grammar, Baseline, and Progress screens.
- `src/components/` — shared navigation shell, headings, and notifications.
- `src/components/DailyPractice.tsx` — shared daily topic, grammar cue, four visible skill cards, coach prompts, and practice logging.
- `src/constants/app.ts` — routes, navigation, practice options, defaults, and review intervals.
- `src/constants/resources.ts` — external learning, habit-tracking, and sharing URLs.
- `src/store/learningStore.ts` — Zustand state, actions, persistence, and previous-version data migration.
- `src/data/learning.ts` — grammar topics, daily prompts and grammar cues, baseline questions, and roadmap content.
- `src/lib/` — date and streak calculations, answer normalization, and contextual coach prompts.
- `public/` — install icons, manifest, social preview, and service worker.

## Stack and hosting

React composes the screens, TypeScript makes domain data explicit, Zustand manages local progress, React Router provides page navigation, and Vite creates the static production build. There is no backend or direct AI API call. Deploy with project root `app`, build command `npm run build`, and output directory `dist` on Vercel, Netlify, or GitHub Pages Actions.

For full features, privacy notes, learning design, deployment details, and the AI-assisted project workflow, read the [project README](../README.md).

Daily skill check-ins are toggleable. Their latest state, minutes, and timestamps are stored by date and skill in the same versioned browser storage as learner progress; the Progress page shows completed and undone records. JSON export/import includes these records. No learner data is sent to a server.
