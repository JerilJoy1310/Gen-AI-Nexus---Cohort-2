# GenAI Nexus Fellowship – Cohort 2

A standalone copy of the GenAI Nexus Fellowship page from the CareerTiQ website ([JerilJoy1310/CareerTiQ](https://github.com/JerilJoy1310/CareerTiQ), `dist/genai-nexus.html` at commit `4e3fc19`), so Cohort 2 can be hosted on its own.

The design is the main site's: same stylesheet, scripts, fonts and images, and every GenAI Nexus section is exactly as it is on the main site. The page shows only the GenAI Nexus Fellowship:

- **Header:** the CareerTiQ logo only. The menu (Programs, Partners, For Institutions, Hire From Us, Resources, About Us), the program search, Get in Touch and the mobile menu were removed.
- **Breadcrumb:** Home › GenAI Nexus Fellowship.
- **Related programs:** the cards for other programs at the bottom were removed.
- **Phones:** the photos don't pan while scrolling on touch screens (they still do with a mouse or trackpad), so scrolling stays smooth.
- **Footer:** the main site's footer design and logos, without other programs: the Schools, Program types and Popular programs columns and the For Institutions link were removed, and the company line keeps the partner logos but no longer lists other programs. The contact column (phone, email, address) is headed Contact.

The logo and the footer's company links (About Us, Work with us, Partners, UNITEC, Hire From Us, Events, Blog, Contact Us, legal pages) go to the main site at `https://ctiq.vercel.app/`.

## Files

- `index.html` – the page.
- `assets/` – only the CSS, scripts, fonts and images this page uses.
- `vercel.json` – serves the folder as it is (no build step), sends `/genai-nexus.html` to `/`, and sets the same browser caching as the main site.

## Hosting on Vercel

In Vercel, add a new project, import this repository and deploy. Leave the framework preset on "Other" with no build command. Every push to `main` goes live.

On a Hobby (free) Vercel account, keep this repository public. If it's private, Vercel only deploys commits written by the account owner.

## Forms (Web3Forms)

Both forms send to the Web3Forms form "CareerTiQ – GenAI Nexus Fellowship | Cohort 2 Enquiry Form":

- `assets/js/config.js` sets `formEndpoint` to `https://api.web3forms.com/submit`.
- Each form carries the public access key in a hidden `access_key` field, an email subject (`GenAI Nexus Fellowship Cohort 2: new enquiry` or `…: brochure request`), a sender name and a hidden `botcheck` spam trap.
- **Apply for Cohort 2** sends: first and last name, email, country, mobile number with dial code, "I am" (Student, Early-career professional, Corporate / GCC, Institution), college or company, and an optional message.
- **Request Brochure** sends: full name, email, mobile number and "I am a". The page tells the person the brochure will be emailed to them; Web3Forms only notifies your team, so someone needs to send it (or turn on Web3Forms' autoresponder, a Pro feature).

Submissions are in the Web3Forms dashboard under Submissions and arrive by email. The free plan allows 250 a month.

## Editing for Cohort 2

- Edit the text in `index.html`.
- If you change `assets/css/site.css` or a script in `assets/js/`, change the `?v=` value (now `d8f0a22d`) to a new value everywhere in `index.html`. Browsers keep those files for a year (see `vercel.json`), so a new value makes them fetch the changed file.
- To send the links to another main-site address (for example `https://careertiq.com/` once it serves the new site), replace `https://ctiq.vercel.app/` in `index.html`.

## Check before launch

- The canonical link and `og:url` still point to `https://careertiq.com/genai-nexus.html`, so search engines treat this page as a copy of the main site's page. Change them to this site's address if Cohort 2 should be indexed on its own.
- After deploying, send one test enquiry from the live page and check it appears under Submissions in Web3Forms.
