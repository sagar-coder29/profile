# Sagar Kumar Jha — Portfolio

Dark editorial / neo-brutalist portfolio. Pure HTML + CSS + vanilla JS — **zero build step, zero JS dependencies**. Animations are hand-rolled (CSS keyframes + IntersectionObserver + rAF), so it loads instantly anywhere, including GitHub Pages.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | All content — one page, 5 numbered sections |
| `styles.css` | Design system + all styling + animations |
| `script.js` | IST clock, scroll progress, reveals, custom cursor, name scramble, mobile menu |

## Run locally

```bash
python3 -m http.server 4173
# open http://localhost:4173
```

## Deploy to GitHub Pages

1. Create a new repo (or reuse your existing `profile` repo).
2. Push these three files to the `main` branch **root**:

```bash
git init
git add .
git commit -m "portfolio v2 — editorial dark"
git branch -M main
git remote add origin https://github.com/sagar-coder29/<repo-name>.git
git push -u origin main
```

3. Repo → **Settings → Pages** → Source: `Deploy from a branch` → Branch: `main` / `(root)` → Save.
4. Site goes live at `https://sagar-coder29.github.io/<repo-name>/` in ~1 minute.

> Your old site lives at `sagar-coder29.github.io/profile/profile.html`. If you push these files into that same repo's root, the new site replaces it at `sagar-coder29.github.io/profile/` — just delete the old `profile.html`.

## Content checklist (all real, nothing invented)

- [x] Name, age, program, institute, batch, semester
- [x] Faridabad, Haryana · Hindi/English
- [x] Goals: paid IT internship (end of Sem 4), SIH, GSoC 2027
- [x] Skills + currently-learning + next-up (exact lists you gave)
- [x] HireMate — live link, repo, full feature list, deployment status
- [x] MediTriage — repo, model details, roadmap clearly labeled **planned**, disclaimer
- [x] GitHub, LinkedIn, X, real email in contact

## Design notes

- **No glassmorphism** anywhere — solid panels, 1px borders, hairline rails, subtle noise texture
- Acid-lime accent (`#C8FF00`) on near-black; Space Grotesk + JetBrains Mono
- Animations: letter-rise hero intro, name scramble, marquee, hover-invert cards, scroll reveals with stagger, custom cursor, live IST clock, scroll progress
- Accessibility: `prefers-reduced-motion` fully respected, focus-visible outlines, aria labels, semantic markup
- GitHub stats cards use the `chartreuse-dark` theme to match the accent
