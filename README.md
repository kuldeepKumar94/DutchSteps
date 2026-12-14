# Dutch Steps

A mobile-first Dutch learning companion for moving from B1 toward B2 and greater confidence. It combines a practical daily routine, a grammar map, personal progress tracking, and an AI-assisted coaching workflow.

## Explore the app

Use this checklist to see what is already included. Check items off as you try them.

- [ ] **Daily four-skill practice:** the Today screen gives one 5-minute task each for Reading, Listening, Speaking, and Writing (about 20 minutes total), with a one-tap log for each.
- [ ] **Duolingo habit tracker:** open Duolingo, practise there, then record minutes in Dutch Steps. See today’s check-in, weekly activity, current streak, best streak, and time.
- [ ] **Brulingua habit tracker:** the same manual check-in flow, with a direct Brulingua link and its own streak and time.
- [ ] **Spaced-recall cards:** add a prompt and answer in Progress log; try to remember before revealing. Remembered cards return after 1, 3, 7, and 14 days; missed cards return the next day.
- [ ] **Grammar map:** track 21 topics from the Nedaca reference as not started, practising, review again, or secure. The PDF itself is not included in this repository.
- [ ] **Baseline check:** try ten grammar questions, write a short sample, and rate your confidence across language skills.
- [ ] **Roadmap:** follow the suggested path from B1 foundations toward B2 and continued fluency.
- [ ] **Free resource links:** open BRUZZ, NedBox, NT2 TaalMenu, Oefenen.nl, and NOS listening resources.
- [ ] **Session journal:** record date, minutes, focus, notes, recurring errors, and next steps.
- [ ] **Contextual AI coach:** create a practice or writing-feedback prompt from your saved progress and paste it into ChatGPT or another AI assistant.
- [ ] **Backup and restore:** export your progress to JSON and import it later.
- [ ] **Installable PWA:** after hosting on HTTPS, add Dutch Steps to your phone’s home screen; the app shell can be cached for offline use.
- [ ] **LinkedIn draft helper:** prepare a project post in the app, review it, and publish it yourself.

## Start using Dutch Steps

1. **Run it locally.** Install Python if needed, open PowerShell in the `app` folder, and run:

   ```powershell
   python -m http.server 8000
   ```

   Then open [http://localhost:8000](http://localhost:8000). Keep the terminal window open while you use the local preview.

2. **Make it yours.** Complete the baseline check and set a weekly target that fits your schedule.

3. **Try the daily four-skill set.** Start with the BRUZZ story, then follow the four short tasks on Today. Log each skill after you practise; the app stores check-ins in this browser.

4. **Start a recall deck.** In Progress log, add a useful Dutch phrase or grammar cue and its answer. Review due cards from the optional section on the dashboard.

5. **Record external practice.** Duolingo and Brulingua do not sync with Dutch Steps. Open those services separately and log the minutes you actually practised.

6. **Protect your progress.** Use Export a backup before moving to another browser, device, or deployed site.

## Deploy for free

This is a static site: the files in `app/` are the site. There is no build command, server, environment variable, or database to configure.

| Host | Free-plan notes | Project settings |
|---|---|---|
| [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) | Available on public repositories with GitHub Free. | This app lives in `app/`, so it needs a GitHub Actions Pages workflow or a site-root copy. Pages has not been configured for this repository yet. |
| [Vercel Hobby](https://vercel.com/docs/plans/hobby) | Free for personal, non-commercial use; usage limits apply. | Import `kuldeepKumar94/DutchSteps`; set Root Directory to `app`; Framework Preset `Other`; leave build and output commands empty. |
| [Netlify Free](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/) | Free plan currently includes 300 monthly credits with a hard limit; review the current limits before relying on it. | Import the repo; set Publish directory to `app`; leave the build command empty. |

After deployment, open the HTTPS URL on your phone and use the browser’s Add to Home Screen option. Each origin has its own local storage, so export your local backup and import it at the hosted URL if you want to move your progress.

**Suggested first deploy:** Vercel is the most direct setup for this repository because its Root Directory can point at `app`. If you prefer to keep hosting within GitHub, choose GitHub Pages and we can prepare its workflow as the next step.

## AI and data, clearly stated

Dutch Steps is AI-assisted by design, but it does **not** make an LLM API call from the app. Its prompt builder uses progress stored in your browser to prepare contextual tutor or writing-feedback prompts. You choose an AI assistant and paste the prompt there. Learner progress is not sent to a Dutch Steps server and does not sync across devices automatically.

The Duolingo and Brulingua streaks are based on your manual check-ins; they are not imported or verified from those services. Daily practice minutes and streaks are habit signals, not CEFR scores.

## Learning design and research

- Retrieval practice and distributed practice are among the higher-utility strategies in a broad review of learning techniques. [Dunlosky et al. (2013)](https://pubmed.ncbi.nlm.nih.gov/26173288/)
- For language courses, Nation’s four-strands framework recommends balancing meaning-focused input, meaning-focused output, language-focused learning, and fluency development. The app’s 5-minute tasks are a practical starter routine, not an experimentally established daily dose. [Nation (2007), The Four Strands](https://www.wgtn.ac.nz/lals/resources/paul-nations-resources/paul-nations-publications/publications/documents/2007-Four-strands.pdf)
- Task-based language teaching emphasizes meaningful interaction around authentic tasks; a meta-analysis found positive outcomes in long-term classroom programmes, with effects depending on programme context. [Bryfonski & McKay (2019)](https://journals.sagepub.com/doi/full/10.1177/1362168817744389)
- Spaced retrieval in adult second-language vocabulary has promising support, though much of the evidence is from laboratory studies. The app’s 1/3/7/14-day review schedule is a simple local heuristic, not an adaptive memory model. [Nakata & Webb (2019)](https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/review-of-laboratory-studies-of-adult-second-language-vocabulary-training/18F0A5D1FFC829CE05931B2EEE83124A)

## Technical overview

| Layer | Implementation | Why this choice |
|---|---|---|
| UI | Semantic HTML in `app/index.html` | Direct browser support, accessible structure, and no component framework to maintain. |
| Styling | Mobile-first CSS in `app/styles.css` and `app/theme.css` | Keeps the interface responsive and lets the neutral green visual theme evolve separately from layout rules. |
| Application logic | Vanilla JavaScript in `app/app.js` | The current workflows are small enough to work without a framework, build chain, or dependency updates. |
| Local persistence | Browser `localStorage` | Progress works without an account or backend and stays in the current browser. The trade-off is no automatic sync between devices. |
| Backup | JSON export and validated JSON import | Lets learners carry progress between browser origins without a database or account system. |
| Offline/PWA | `app.webmanifest`, icons, and `sw.js` shell cache | Supports home-screen installation and cached app files on HTTPS or localhost. |
| Hosting | Static hosting on GitHub Pages, Vercel, or Netlify | The app has no server process, build command, or environment variables, so it can fit free static-hosting plans. |

### Why there is no framework or server

Dutch Steps is a personal learning companion, not a multi-user service. A static site keeps the project easy to understand, inexpensive to host, and simple to deploy from the `app/` directory. It also avoids sending study history to a Dutch Steps backend. If the project later adds accounts, synchronized progress, or direct AI model calls, it will need a reviewed backend and a new privacy and security design.

### Repository structure

```text
DutchSteps/
├── README.md                  # Product guide, setup, hosting, research, and AI workflow
├── screenshots/               # App screenshots for the repository and portfolio
└── app/
    ├── index.html             # Today screen and the Roadmap, Grammar, Baseline, and Progress views
    ├── app.js                 # Navigation, study logs, streak calculations, backups, and AI prompt builder
    ├── styles.css             # Base layout and responsive component styles
    ├── theme.css              # Neutral green palette and focused Today-screen styles
    ├── app.webmanifest        # Installable PWA metadata
    ├── sw.js                  # Offline cache for the app shell
    ├── icon.svg               # Vector app icon
    ├── icon-192.png            # Android/PWA icon
    ├── icon-512.png            # High-resolution PWA icon
    ├── apple-touch-icon.png    # iOS home-screen icon
    ├── social-preview.png      # Social sharing preview image
    └── README.md               # App-specific run, deploy, and privacy notes
```

The private Nedaca grammar PDF is a learning reference, not a project asset, and is not included in this repository.

### How the learning and AI interaction works

1. **Choose a daily task.** The Today screen links to a BRUZZ easy-Dutch story list and suggests a short action for reading, listening, speaking, and writing. The learner chooses the story on BRUZZ; Dutch Steps links to the publisher and does not copy its articles.
2. **Practise and record it.** The learner marks a skill after practising. Duolingo and Brulingua are opened separately and checked in manually; Dutch Steps calculates streaks from those check-ins rather than reading activity from either service.
3. **Build useful context.** Baseline answers, grammar statuses, session notes, and recurring errors remain in the browser. The learner can export a JSON backup at any time.
4. **Ask an AI coach for help.** Dutch Steps assembles a prompt using selected local progress and a coaching goal. The learner reviews the prompt, copies it into an AI assistant they choose, and decides what to send. The AI assistant returns feedback in that separate chat; the app does not call a model API or receive the response automatically.
5. **Turn feedback into practice.** The learner can use the returned feedback to choose the next short task and record the recurring pattern in the session journal or recall deck.

In this version, “AI-native” describes a learning workflow designed to work with an AI coach. It does not mean that a model runs inside Dutch Steps. The prompt handoff is visible and learner-controlled.

### How the project is being built with AI

The learner owns the goal and product decisions: they describe the Dutch-learning needs, choose which resources and tracking matter, review the running screen, and steer changes with feedback. The AI coding assistant helps brainstorm and research options, implements the requested interface and documentation changes, and presents a preview for review. The learner decides whether a result is ready to publish. This is an iterative human-led workflow, not an autonomous agent publishing changes or making study decisions.

## LinkedIn post draft

Review and personalize this draft. Add your deployed link, then publish it yourself from LinkedIn.

> I’ve built my first AI-native personal learning project: Dutch Steps, a mobile-first companion for my Dutch learning journey from B1 toward B2.
>
> Dutch Steps puts a short daily practice task for reading, listening, speaking, and writing on one screen. It also includes a spaced-recall deck, a 21-topic grammar map, Duolingo and Brulingua habit tracking, and free Dutch learning resources.
>
> I designed the AI coaching workflow to use my locally stored progress and recurring errors to prepare focused tutor and writing-feedback prompts. The app does not call an LLM API itself; I choose an AI assistant and paste in the prompt. My learning data stays in my browser and does not sync to a Dutch Steps server.
>
> Built with HTML, CSS, and vanilla JavaScript as an installable PWA.
>
> Try it: **add your deployed app link**
>
> #AI #LanguageLearning #EdTech #Dutch

Before posting:

- [ ] Add the live app link.
- [ ] Review the AI description and feature claims.
- [ ] Personalize the post with what you learned building it.
- [ ] Publish it from your LinkedIn account.

