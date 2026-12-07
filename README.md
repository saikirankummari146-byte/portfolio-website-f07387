# Saikiran Kummari — Portfolio

Personal portfolio for Saikiran Kummari, Cloud & Infrastructure Engineer (AWS · Linux & Windows Server · VMware · Docker · GitLab CI/CD). It serves two audiences from one page: 

- **Recruiters and hiring managers**: a quick summary, the experience timeline, skills, education and a downloadable CV.
- **Freelance clients**: the services on offer, how engagements work (least-privilege access, written handover) and a project enquiry form.

A **Hiring / Freelance** switch in the header changes the headline, summary, calls to action and the default enquiry type. You can link straight to either view:

- `/?for=recruiter` for LinkedIn, job applications and email signatures
- `/?for=client` for Fiverr, Upwork and freelance proposals

## Features

- Interactive "Selected work" index with area filters (Cloud, DevOps, Systems, Support) and expandable entries
- Six service areas. Each "Ask about this" link pre-fills the contact form.
- Contact form handled by **Netlify Forms**: spam filtering, honeypot field, inline validation, AJAX submission with a `/thank-you` fallback
- Downloadable CV at `/assets/docs/Saikiran_Kummari_Portfolio.pdf`
- Custom 404 page, responsive layout and support for reduced motion

## Tech

Plain HTML, CSS and vanilla JavaScript, with no build step and no dependencies. It's hosted on Netlify, and the publish directory is `public/`. Fonts come from Google Fonts (Bricolage Grotesque, Instrument Sans, IBM Plex Mono).

## Run locally

```bash
netlify dev --port 8889     # emulates Netlify Forms locally
# or any static server:
npx serve public
```

## Editing content

All content is in `public/index.html`, and the sections are marked with comments (HERO, WORK, SERVICES, EXPERIENCE, SKILLS, CONTACT). To show something to only one audience, add `data-show="recruiter"` or `data-show="client"` to the element. To replace the CV, overwrite the PDF in `public/assets/docs/` and keep the same file name.

Form submissions appear in the Netlify dashboard under Forms. If you rename or add form fields, keep the field names in sync with the `<form name="contact">` markup.

## Ideas for later

- Add Fiverr, LinkedIn and GitHub profile links (the footer and contact list are ready for them)
- Add a profile photo
- Add client testimonials or certifications (for example, AWS certifications) as you earn them
- Write case-study pages with diagrams for your strongest projects
