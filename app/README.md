# Dutch Steps app

A static, mobile-first Dutch learning SPA built with plain HTML, CSS, and JavaScript. There is no framework, package install, build step, account, or server requirement.

For the feature checklist, first-use steps, free-host comparison, privacy details, research notes, and LinkedIn draft, see the [project README](../README.md).

## Run locally

Serve this folder from localhost (PWA installation and service workers require localhost or HTTPS):

```powershell
cd "path\to\Dutch Learning Project\app"
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy as a static site

Publish the contents of this folder as the site root. No build command or environment variables are needed.

- **Vercel Hobby:** import the repository, set Root Directory to `app`, select `Other`, and leave build/output commands empty. Hobby is free for personal, non-commercial use; usage caps apply. [Plan details](https://vercel.com/docs/plans/hobby)
- **Netlify Free:** set publish directory to `app` and leave the build command empty. The current Free plan has a 300-credit monthly limit and a hard stop when exhausted. [Credit plan details](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/)
- **GitHub Pages:** available for public repositories on GitHub Free. Because this source is in `app/`, publish with a GitHub Actions Pages workflow or copy the site files to the publishing root. [Publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Privacy and storage

Progress is saved in browser `localStorage` on the current device and origin. It is not sent to a Dutch Steps server and does not sync automatically. Export a JSON backup before switching from the local copy to a hosted URL or another device.

The AI coach builds prompts from local data but does not call an LLM API. The learner chooses an AI assistant and pastes the generated prompt there. Duolingo and Brulingua activity is manually logged; neither service is connected to Dutch Steps.
