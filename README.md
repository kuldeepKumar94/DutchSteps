# Dutch Steps

**An AI-assisted Dutch learning companion for learners progressing from A2 toward B2 and confident fluency.**

Dutch Steps turns a grammar reference, structured practice, and learner reflection into one continuous progress loop. It supports an A2-to-B2 learning path using the 21-topic Nedaca grammar booklet as a checklist, with Brulingua as a complementary source for lessons and conversation practice.

## Screenshots

### Learning dashboard

![Dutch Steps learning dashboard](screenshots/overview.jpg)

### Grammar map

![Dutch Steps grammar map](screenshots/grammar-map.jpg)

## Functional overview

- **Daily four-skill panel:** puts reading, listening, speaking, and writing practice at the top of the home screen, with a short task and one-tap log for each. The starter plan is 8 minutes per skill; adjust the time to fit your day.
- **Free resource hub:** links to NedBox, NT2 TaalMenu, Oefenen.nl, NOS Journaal in Makkelijke Taal, and BRUZZ live reading/listening pages for extra Belgian Dutch, structured NT2, everyday language, and four-skill practice.
- **Research-informed learning loop:** supports spaced retrieval, meaningful input, spoken/written output, and feedback. A longer 35-minute guided loop and due-card queue remain available below the four-skill panel.
- **Daily article routine:** opens BRUZZ simple Dutch articles and listening, with prompts to retell and write about what you read. BRUZZ hosts and controls the article content; English summaries or matching translations vary by story.
- **Roadmap:** organizes learning into a starting diagnostic, B1 foundations, B1-to-B2 range, and continued fluency practice.
- **Grammar map:** tracks all 21 booklet topics as not started, practising, review again, or secure; topics can be filtered by suggested study group.
- **Baseline check:** provides ten grammar prompts, a short writing task, and self-ratings for reading, listening, speaking, writing, grammar, and conversational repair.
- **Spaced-retrieval deck:** save a Dutch prompt and answer; retrieve before revealing, then rate recall. Successful cards return after 1, 3, 7, and 14 days; missed cards return the next day.
- **Session journal:** records date, minutes, activity, notes, recurring errors, and next focus. Duolingo and Brulingua lessons feed their own daily streak and minute totals. Dashboard check-in buttons make those sessions quick to record and show the active week at a glance. Daily BRUZZ reading can also be logged with one tap.
- **Context-aware AI coach:** generates either a short interactive drill prompt or a writing-feedback prompt from the learner’s level, self-ratings, topic statuses, baseline results, recent sessions, and both platform habits. The learner copies the prompt into an AI assistant to continue practice.
- **LinkedIn project sharing:** prepares a portfolio post, includes the deployed app URL when available, copies the draft, and opens LinkedIn for the learner to review and publish it. An Open Graph description and social preview image are included.
- **Data portability:** exports and imports the complete learning state as JSON.
- **Mobile PWA:** responsive layout, install metadata, and a service worker that caches the app shell for offline use after the first online visit.

## Free learning resources

These links open the providers in a new tab. Dutch Steps does not sign in to them or automatically import activity; record a session manually in Progress log if you want it in your weekly practice history.

| Resource | Best for | Cost and access |
|---|---|---|
| [BRUZZ Eenvoudig Nederlands](https://www.bruzz.be/eenvoudig-nederlands) | Current Brussels stories in simpler Dutch for learners; open the newest article | Free to read; content stays on BRUZZ |
| [BRUZZ English](https://www.bruzz.be/?lang=en) | English context and English-language BRUZZ stories; translated summaries depend on the story | Free to read |
| [NedBox](https://www.nedbox.be/) | Belgian Dutch vocabulary, grammar, and skill practice using videos, articles, and exercises | Free; an account is optional |
| [NT2 TaalMenu](https://nt2taalmenu.nl/) | Structured NT2 exercises from beginner levels through B1 and B2, including exam preparation | Free online practice |
| [Oefenen.nl](https://oefenen.nl/) | Everyday language and practical life topics in self-paced activities | Free account required |
| [NOS Journaal in Makkelijke Taal](https://nos.nl/programmas) | Listening practice with calmer Dutch news, fewer topics, and more explanation | Public news; NPO playback availability may vary by region |
| [BRUZZ Luister](https://www.bruzz.be/luister) | Brussels radio and audio reports for extra listening exposure | Free to listen; live stream and archive vary by programme |


## A realistic B1-to-B2 study plan

There is no universal timeline for language learning. Cambridge University Press’s illustrative adult English-learning example estimates about **180–260 learning hours for B1 to B2**, and explicitly notes that outcomes vary with learner context and that its examples are not empirically validated. Use this only as a planning reference for Dutch, not a Dutch-specific promise or a guarantee of fluency. [Cambridge University Press: How long does it take to learn a language?](https://www.cambridge.org/elt/blog/wp-content/uploads/2018/10/How-long-does-it-take-to-learn-a-foreign-language.pdf)

| Time available | Approximate study total | What to expect |
|---|---:|---|
| 1 month at 60 minutes/day | 30 hours | Build consistency, expose gaps, and improve a few targeted skills; a full B1-to-B2 jump is unlikely. |
| 1 month at about 6–9 hours/day | 180–270 hours | Mathematically near the reference range, but an extreme schedule and not a realistic guarantee of B2. |
| 3 months at 60 minutes/day | 90 hours | Meaningful progress is realistic; reaching full B2 across all skills may take longer. |
| 3 months at 90 minutes/day | 135 hours | A strong, balanced study block with feedback and regular speaking; still below the 180–260-hour reference range. |
| 3 months near 2–3 hours/day | 180–270 hours | Roughly matches the reference range; intensive and not a guaranteed outcome. |

### Suggested 90-minute day

- 15 minutes: Duolingo for a lightweight daily habit; log the actual time spent.
- 30 minutes: Brulingua lesson or a targeted NT2 TaalMenu/NedBox activity.
- 25 minutes: read a current BRUZZ story in simple Dutch; check English context where available, then listen to a related BRUZZ report or NOS item.
- 20 minutes: retell the story aloud, write five sentences, and review three useful phrases. Seek correction from a teacher, language partner, or AI coach.

Aim for five or six focused days each week and one lighter review/rest day. Rotate the main emphasis across reading, listening, speaking, and writing so all four skills receive active practice. Keep the minutes honest: app streaks are a useful habit signal, not proof of CEFR progress. Revisit a baseline or get feedback every four weeks.
## Learning design

The app applies evidence-informed study behaviors rather than treating streaks or time logged as learning itself:

- **Retrieve before rereading:** the home screen surfaces a due recall prompt and hides its answer until you try. Practice testing and distributed practice are among the higher-utility techniques identified in a broad review of learning strategies. [Dunlosky et al. (2013)](https://pubmed.ncbi.nlm.nih.gov/26173288/)
- **Space review:** successful recall schedules a return after 1, 3, 7, then 14 days; a missed response returns tomorrow. Research reviews of adult L2 vocabulary find value in combining spaced practice with retrieval and learner-generated responses, while much of the underlying evidence comes from lab studies. [Nakata & Webb (2019)](https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/review-of-laboratory-studies-of-adult-second-language-vocabulary-training/18F0A5D1FFC829CE05931B2EEE83124A)
- **Use meaningful input to produce language:** the daily loop moves from reading/listening to retelling/writing and correction. This reflects the CEFR action-oriented view of learners using language in reception, production, interaction, and mediation activities. [Council of Europe CEFR overview](https://www.coe.int/en/web/portfolio/the-common-european-framework-of-reference-for-languages-learning-teaching-assessment-cefr-)
- **Balance input, output, form, and fluency:** Nation’s four-strands framework recommends roughly equal time across meaning-focused input, meaning-focused output, language-focused learning, and fluency development in a balanced course. The four equal 8-minute tiles are a practical daily entry point, not a research-prescribed minimum or a one-to-one mapping of the strands. [Nation (2007), The Four Strands](https://www.wgtn.ac.nz/lals/resources/paul-nations-resources/paul-nations-publications/publications/documents/2007-Four-strands.pdf)
- **Use tasks with a real communicative purpose:** the speaking tile asks the learner to explain and respond to a follow-up, reflecting task-based language learning’s use of interaction around authentic tasks. A meta-analysis of long-term classroom programmes found positive effects, while outcomes depend on programme context. [Bryfonski & McKay (2019)](https://journals.sagepub.com/doi/full/10.1177/1362168817744389)

The four-skill panel is visible before the roadmap and progress counters. Research supports balanced opportunities and meaningful practice, but does not establish that every learner must practise every skill every day or that exactly eight minutes is optimal. These are evidence-informed design choices; the spaced schedule is a simple local heuristic, not an adaptive memory model.
## AI-native workflow

AI is part of the learning loop: practice history and weak points shape the next tutor prompt, and feedback can become a recall card for spaced review. This implementation does **not** call an LLM API from the app. It does not contain API credentials, send learner data to an app server, or provide automatic cross-device sync. The learner chooses an AI assistant and copies in the generated context. An API-backed coach would require a secure serverless function, managed API key, and a separate privacy design.

## Technical overview

| Layer | Implementation |
|---|---|
| UI | Semantic HTML in `app/index.html` |
| Styling | Mobile-first CSS in `app/styles.css`, with a separate `app/theme.css` palette layer; system fonts and reduced-motion support |
| Application logic | Vanilla JavaScript in `app/app.js`; no framework, package install, or build step |
| Local persistence | Versioned browser `localStorage` object for sessions, cards, and review schedule; no network write for progress data |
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


