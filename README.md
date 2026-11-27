# Ayyas Ahmed — portfolio

A single-page portfolio built with React and Vite. The design is content-driven: every name, project, skill, and timeline entry lives in `src/content/`, so you can add, edit, or delete content without touching the components.

**Live site:** https://ayyasamd.github.io/ayyasamd.portfolio/

## Run it locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To check the production build:

```bash
npm run check
npm run build
npm run preview
```

`npm run check` validates the JSON content before a build. It runs automatically in the GitHub Actions deploy workflow.

## Edit content

All content is in `src/content/`:

| File | What it controls |
|---|---|
| `site.json` | Name, role, tagline, location, availability, email, phone, LinkedIn, GitHub, resume, photo, about paragraphs, facts |
| `projects.json` | Project cards and the full case file behind each one |
| `skills.json` | Skill groups and items |
| `timeline.json` | Education entries |
| `achievements.json` | Achievement strip |

Edit the file, commit, and GitHub Actions rebuilds the site. You can do this directly on github.com: open the file, click the pencil, make the change, and commit to `main`.

### Add a project

Append an object to the array in `src/content/projects.json`:

```json
{
  "slug": "my-project",
  "title": "My Project",
  "subtitle": "What it is in one line",
  "year": "2026",
  "motif": "records",
  "cover": "",
  "summary": "A short summary shown on the card.",
  "role": "Full-stack developer",
  "timeline": "2026",
  "team": "Solo",
  "stack": ["React", "Node.js"],
  "links": { "demo": "", "repo": "" },
  "problem": "The problem the project solves.",
  "features": ["Feature one", "Feature two"],
  "architecture": "How the pieces fit together.",
  "diagram": "",
  "decisions": [{ "choice": "A decision", "why": "Why you made it." }],
  "challenges": [{ "problem": "The hard part", "fix": "How you solved it." }],
  "result": "The honest outcome.",
  "next": ["What you would improve next"],
  "learned": ["What you learned"],
  "gallery": []
}
```

- `slug` becomes the URL hash, e.g. `#my-project`. Keep it unique and lowercase.
- `motif` picks the generated cover: `records`, `routes`, or `courses`.
- Empty `links.demo` / `links.repo` hide those buttons.
- Empty `decisions`, `challenges`, and `gallery` hide those sections automatically.
- `cover` and `gallery` are optional. Add a real screenshot when you have one.

### Add screenshots

Put images in `public/projects/<slug>/`, then reference them from `projects.json`:

```json
"cover": "projects/my-project/cover.jpg",
"gallery": [
  {
    "src": "projects/my-project/dashboard.jpg",
    "alt": "Dashboard with appointment list",
    "caption": "Appointment dashboard"
  }
]
```

The site prepends the correct base path automatically.

### Replace the CV

Replace `public/Ayyas_Ahmed_CV.pdf` with the new PDF. Keep the same filename, or update `resume` in `site.json`.

### Change the theme

Light and dark themes are driven by CSS variables in `src/styles/tokens.css`. The accent is `--accent` (`#0EA5E9` in light, `#38BDF8` in dark). The toggle stores the choice in `localStorage`.

## Deploy

The workflow at `.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`.

One-time setup on GitHub:

1. Open the repository.
2. Go to **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. Push to `main` and wait for the workflow to finish.

If you rename the repository, update `base` in `vite.config.js` to match the new repository name.

## Notes

- No database, backend, or contact form. Contact links use `mailto:` and `tel:`.
- Fonts are self-hosted through Fontsource: Bricolage Grotesque, Newsreader, and JetBrains Mono.
- Content gaps and things to review are listed in `CONTENT_TODO.md`.
