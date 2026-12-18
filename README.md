# Dutch Steps

Dutch Steps is a speaking-first Dutch learning workspace for moving from B1 toward B2. Its daily workout helps the learner speak about a real topic, practise one grammar target aloud, notice and repair an error, and build confidence through regular output. Reading, listening, writing, grammar study, habit tracking, spaced recall, and optional AI voice-coach prompts support that central goal.

## Feature checklist

- [ ] **Speaking-first daily workout:** answer a rotating Dutch prompt, practise for ten focused minutes, and save a sentence plus one correction.
- [ ] **Grammar in spoken use:** select a Nedaca grammar target, use it in three spoken sentences, and track the topic as practising.
- [ ] **Four-skill support routine:** keep reading, listening, speaking, and writing check-ins available under the main speaking workout.
- [ ] **Duolingo habit tracker:** log practice manually; view today’s check-in, current and best streak, and weekly minutes.
- [ ] **Brulingua habit tracker:** the same manual log, with a direct link to Brulingua.
- [ ] **Grammar map:** track 21 topics from the Nedaca reference as not started, practising, review again, or secure. The private PDF is not included in this repository.
- [ ] **Baseline check:** answer ten grammar prompts, write a short sample, and self-rate language skills.
- [ ] **Roadmap:** work through four practical stages from B1 foundations toward B2 and continued fluency.
- [ ] **Free resources:** links to BRUZZ, NedBox, NT2 TaalMenu, Oefenen.nl, and NOS easy-news resources.
- [ ] **Progress journal:** record sessions, minutes, focus, notes, recurring errors, and next steps.
- [ ] **Spaced recall:** save Dutch prompts and answers, then review them on a simple 1/3/7/14-day schedule.
- [ ] **Voice-coach prompts:** copy a learner-contextual prompt into the voice assistant of your choice for a guided Dutch conversation; the app does not record audio or call an AI API.
- [ ] **Writing coach prompt:** prepare learner-contextual feedback prompts when you want to extend a speaking topic into writing.
- [ ] **Backup and restore:** export progress as JSON or import a backup, including progress from the earlier static version.
- [ ] **PWA shell:** install the hosted app to a phone’s home screen and cache the app shell for offline access.
- [ ] **LinkedIn draft:** prepare and review a project post, then publish it yourself.

## Start using the app

1. Install [Node.js](https://nodejs.org/).
2. Open a terminal in `app/` and run:

   ```sh
   npm install
   npm run dev
   ```

3. Open the local URL printed by Vite.
4. Complete the baseline check and choose a weekly target that fits your schedule.
5. Start with the speaking workout: say your answer aloud, practise the grammar target, and save one sentence or correction. Use the supporting four-skill routine and log Duolingo or Brulingua after practising there.
6. Export a backup before moving to a new browser, device, or deployed URL.

## Deploy for free

The app builds to a static `app/dist/` folder. It does not need a backend, server process, account system, environment variables, or paid API. On Vercel or Netlify, import the repository, set the project root to `app`, run `npm run build`, and publish `dist`. For GitHub Pages, use an Actions workflow that builds `app/` and publishes `app/dist/`.

| Host | Settings |
|---|---|
| [Vercel Hobby](https://vercel.com/docs/plans/hobby) | Root `app`, framework `Vite`, build `npm run build`, output `dist`. Hobby is free for personal, non-commercial use within plan limits. |
| [Netlify](https://docs.netlify.com/manage/billing/) | Base directory `app`, build `npm run build`, publish `dist`. Review the current free-plan limits. |
| [GitHub Pages](https://docs.github.com/en/pages) | Build `app/` with GitHub Actions and publish the generated `app/dist/` folder. Hash-based routes support static hosting without server rewrites. |

Each origin keeps its own browser data. Export progress from one origin and import it at the new one if you want to move it.

## Technical structure

| Tool | What it does here |
|---|---|
| React | Composes the shell, reusable UI, and focused page components. |
| TypeScript | Gives the learning data, sessions, review cards, and store actions explicit types. |
| Zustand | Keeps progress in one separate store and persists it to browser storage. |
| React Router | Provides five pages; `HashRouter` works on static hosting such as GitHub Pages. |
| Vite | Provides local development and builds optimized static assets for free hosting. |
| CSS | Mobile-first interface, installed with no component library or icon dependency. |

```text
app/
├── index.html                 # Vite app entry and metadata
├── package.json               # Scripts and dependencies
├── vite.config.ts             # Static build configuration
├── public/                    # PWA manifest, icons, social preview, service worker
└── src/
    ├── main.tsx               # React entry and router
    ├── App.tsx                # Route composition, import/export, notifications
    ├── types.ts               # Shared domain types
    ├── styles.css             # Responsive application styles
    ├── constants/             # Routes, options, defaults, and external resources
    ├── components/            # App shell, page heading, notifications
    ├── data/learning.ts        # Grammar, baseline, and roadmap content
    ├── lib/                    # Dates, streak calculations, and AI-prompt helpers
    ├── pages/                  # Today, Roadmap, Grammar, Baseline, Progress
    └── store/learningStore.ts # Zustand actions, persistence, and migration
```

App-wide choices and defaults are centralized in `src/constants/app.ts`. Every external learning-resource URL is kept in `src/constants/resources.ts`, while lesson content remains in `src/data/learning.ts`.

React keeps each screen and shared component focused. TypeScript makes the state shape and page data easier to change safely. Zustand gives the screens a small shared store without introducing a server or a larger data framework. Vite keeps the local workflow and production build straightforward. This stack adds a build step, but the deployed output remains a plain static site.

## Data and AI workflow

Progress is stored in this browser. It is not synced to another device or sent to a Dutch Steps server. The store retains the same local key and imports the previous version’s progress. Backups are ordinary JSON files.

Duolingo and Brulingua activity is entered manually; the app does not connect to those services. Streaks reflect the dates you log, not verified service records.

The AI coach prepares a prompt from selected local progress. You review and choose what to paste into an AI assistant. The app makes no model API call and does not receive the assistant’s reply. Keep sensitive details out of prompts you choose to share.

## Learning approach

- Retrieval practice and distributed practice are among the higher-utility strategies in a broad review of learning techniques. [Dunlosky et al. (2013)](https://pubmed.ncbi.nlm.nih.gov/26173288/)
- Nation’s four-strands framework balances meaning-focused input, meaning-focused output, language-focused learning, and fluency development. Dutch Steps makes spoken output and grammar noticing the daily centre, with reading and listening as supporting input. The ten-minute workout is a practical routine, not a proven universal dose. [Nation (2007)](https://www.wgtn.ac.nz/lals/resources/paul-nations-resources/paul-nations-publications/publications/documents/2007-Four-strands.pdf)
- A meta-analysis found positive outcomes for task-based language teaching in long-term classroom programmes, with outcomes depending on context. [Bryfonski & McKay (2019)](https://journals.sagepub.com/doi/full/10.1177/1362168817744389)
- Spaced retrieval in adult second-language vocabulary has promising support; the 1/3/7/14-day schedule here is a simple heuristic, not an adaptive memory model. [Nakata & Webb (2019)](https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/review-of-laboratory-studies-of-adult-second-language-vocabulary-training/18F0A5D1FFC829CE05931B2EEE83124A)

## How the project is built with AI

The learner brings the goal, chooses the features and resources, reviews the interface, and steers each iteration. The AI coding assistant helps plan, research, implement, and document the changes. The learner decides what is ready to publish. For language study, the app also creates optional prompts from the learner’s saved progress; the learner chooses what to share with an AI tutor.

## LinkedIn post draft

> I built Dutch Steps, a speaking-first Dutch learning companion to help me move from B1 toward B2. Its daily workout gives me a topic to talk about, a grammar target to use aloud, and a short reflection to help me notice and repair mistakes.
>
> The app also includes supporting reading, listening, and writing practice, a grammar roadmap, Duolingo and Brulingua habit tracking, spaced recall, and an optional voice-coach prompt I can use with an AI assistant. It is built with React, TypeScript, Zustand, and Vite, and can be deployed as a static site.
>
> The project is learner-led: I set the goal, shape the features, and review each iteration with an AI coding assistant. The in-app AI coach prepares prompts from local progress; I choose what to share with an assistant.
>
> #LanguageLearning #AI #Dutch
