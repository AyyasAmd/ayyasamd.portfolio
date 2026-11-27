# Content to review

The site is seeded from your CV. These are the gaps and assumptions to fix when you have the details. Empty fields hide themselves, so nothing looks broken in the meantime.

## Qualifications

- **NVQ Level 3** — add the field, awarding institution, and year. It currently appears in the achievements strip as "NVQ Level 3 Certificate / Vocational qualification".
- **HND Distinction** — added to the timeline and achievements. Confirm it is correct.
- **IT Diploma (2020, TVEC)** — kept as a separate education entry. If this is the NVQ Level 3, tell me and I will merge the two.
- **CV PDF** — exported from the existing docx as-is, so it does not mention the NVQ or the HND Distinction. Update the docx and re-export, or ask me to produce an updated copy.

## Projects

For each project, add:

- **Team** — solo, pair, or team size. The field is currently empty.
- **Timeline** — duration or semester. Currently just "2026".
- **Links** — live demo and repository URLs. Buttons stay hidden until you add them.
- **Decisions and tradeoffs** — two or three choices you made and why. This is the section that makes a case file feel like engineering rather than a feature list.
- **Hard parts** — the biggest challenge and how you solved it. This is the most useful thing an intern can show.
- **Screenshots** — 3–5 per project. Add them to `public/projects/<slug>/` and reference them in `projects.json`.
- **Review the drafted copy** — the "What I'd do next" and "What I learned" lines are written from the CV. Edit them so they sound like you.

## Optional

- **Work experience or internship** — none is on the CV, so the timeline is education only. Add an entry if you have one.
- **LeetCode or other profiles** — not on the CV, so they are not linked. Add them to `site.json` and the contact section if you want them shown.
- **Custom domain** — optional. A CNAME file and a DNS record would replace the github.io URL.
