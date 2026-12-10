# GenAI Nexus Fellowship – Cohort 2

A standalone site for Cohort 2 of the GenAI Nexus Fellowship, made from the GenAI Nexus page of the CareerTiQ website ([JerilJoy1310/CareerTiQ](https://github.com/JerilJoy1310/CareerTiQ), `dist/genai-nexus.html` at commit `4e3fc19`).

The design is the main site's: same stylesheet, scripts, fonts and images, and every GenAI Nexus section is exactly as it is on the main site. The site shows only the GenAI Nexus Fellowship, and no link leads to the main CareerTiQ site:

- **Header:** the CareerTiQ logo only (it links to this page). No menu, search or Get in Touch, on desktop or phone.
- **Banner:** from 900px wide up (including phones set to "Desktop site"), the text and the official film sit side by side in two equal columns, film on the right; on phones the film sits above the text.
- **Breadcrumb:** GenAI Nexus Fellowship only.
- **Related programs:** removed.
- **Footer:** the main site's footer design with GenAI Nexus section links (The fellowship, Outcomes, Admissions), the Contact column (phone, email, address), the company line with the partner logos, the social icons, and Terms, Privacy and Refund. The columns for other programs and the CareerTiQ links (About Us, Partners, Hire From Us, Events, Blog, Contact Us) were removed.
- "Hire from the fellowship" opens the enquiry form on this page.
- **Mentor talks row:** slides one video at a time every 3.5 seconds and loops; it holds while someone hovers, touches or plays a talk.
- **Phones:** the photos don't pan while scrolling on touch screens (they still do with a mouse or trackpad), so scrolling stays smooth.

The only links that leave the site are the phone number, the email address and the social profiles.

## Files

- `index.html` – the GenAI Nexus page.
- `terms.html`, `privacy.html`, `refund.html` – CareerTiQ's legal pages, copied from the main site with this site's header and footer, so the forms' Privacy Policy link stays on this site.
- `assets/` – only the CSS, scripts, fonts and images these pages use.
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
- If you change `assets/css/site.css` or a script in `assets/js/`, change the `?v=` value (now `0ac63212`) to a new value everywhere in the four HTML files. Browsers keep those files for a year (see `vercel.json`), so a new value makes them fetch the changed file.
- The header and footer are the same in all four HTML files; change them in each.

## Search and sharing

- Address: `https://genainexusfellowship.careertiq.com/` is the canonical address of the home page, and `robots.txt` and `sitemap.xml` point search engines at it. Requests to `genainexus.vercel.app` are redirected there permanently (`vercel.json`).
- Title: "GenAI Nexus Fellowship Cohort 2: Admissions Open | CareerTiQ"; the description, Open Graph and Twitter tags describe Cohort 2.
- Share image: `assets/brand/og-genai-nexus-cohort-2.jpg` (1200 × 630), used by LinkedIn, WhatsApp and X previews.
- Structured data: Course (on this address) and FAQPage.
- The Terms, Privacy and Refund pages are `noindex`, so only the main site's copies appear in search results.

## Google Analytics 4

The GA4 property "GenAI Nexus Fellowship – Cohort 2" (web stream "GenAI Nexus Cohort 2", measurement ID `G-0VCNGH0ZZ2`) is set in `ga4` in `assets/js/config.js`. Clear that value to switch analytics off. GA4 records page views, scrolling and outbound clicks (enhanced measurement), plus:

- `generate_lead` when the Apply for Cohort 2 form or the brochure form is sent (`lead_source`: `apply_cohort_2_form` or `brochure_form`). Mark it as a key event in GA4 (Admin › Events).
- `apply_click` on any Apply link, `brochure_open`, `video_play` (mentor talks and fellow stories, with the video title) and `contact_click` (phone or email).

## Check before launch

- After deploying, send one test enquiry from the live page and check it appears under Submissions in Web3Forms.
- In Google Search Console, add the site and submit `https://genainexusfellowship.careertiq.com/sitemap.xml`.
