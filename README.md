# GenAI Nexus Fellowship – Cohort 2

A standalone copy of the GenAI Nexus Fellowship page from the CareerTiQ website ([JerilJoy1310/CareerTiQ](https://github.com/JerilJoy1310/CareerTiQ), `dist/genai-nexus.html` at commit `4e3fc19`), so Cohort 2 can be hosted on its own.

The design is unchanged. The page markup, stylesheet, scripts, fonts and images are exact copies, at the same paths. Only link targets differ:

- Links to other CareerTiQ pages (header, menus, footer, program search) go to the main site at `https://ctiq.vercel.app/`.
- Links to the GenAI Nexus page itself stay on this site.

## Files

- `index.html` – the page.
- `assets/` – only the CSS, scripts, fonts and images this page uses.
- `vercel.json` – serves the folder as it is (no build step), sends `/genai-nexus.html` to `/`, and sets the same browser caching as the main site.

## Hosting on Vercel

In Vercel, add a new project, import this repository and deploy. Leave the framework preset on "Other" with no build command. Every push to `main` goes live.

On a Hobby (free) Vercel account, keep this repository public. If it's private, Vercel only deploys commits written by the account owner.

## Editing for Cohort 2

- Edit the text in `index.html`.
- If you change `assets/css/site.css` or a script in `assets/js/`, change `?v=56406ba0` to a new value everywhere in `index.html`. Browsers keep those files for a year (see `vercel.json`), so a new value makes them fetch the changed file.
- To send the links to another main-site address (for example `https://careertiq.com/` once it serves the new site), replace `https://ctiq.vercel.app/` in `index.html` and `assets/js/site.js`.

## Check before launch

- The canonical link and `og:url` still point to `https://careertiq.com/genai-nexus.html`, so search engines treat this page as a copy of the main site's page. Change them to this site's address if Cohort 2 should be indexed on its own.
- Forms don't send anywhere yet. `formEndpoint` in `assets/js/config.js` is empty, so the interest and brochure forms only show CareerTiQ's phone number and email. Set it to the same endpoint as the main site once you have one.
