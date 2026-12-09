# TBAgri – Landing page (ES)

Static one-page website for TBAgri, built from the approved landing page design (Spanish, phase 1).

## Structure
- `index.html` – the page (sections: hero, introducción, solución integral, filosofía, modelo de servicio, productos, mecanización, poscosecha, digitalización, beneficios, footer)
- `assets/css/styles.css` – styles (desktop + mobile)
- `assets/js/main.js` – mobile menu, carousel arrows, footer year
- `assets/css/motion.css`, `assets/js/motion.js` – motion layer adapted from the rules of [Taste Skill](https://github.com/Leonxlnx/taste-skill) (MIT): hero entrance on load, two moments (intro statement lights up word by word; digitalization photo develops once), hover/press/focus on buttons, links and arrows. Respects `prefers-reduced-motion`; the page reads fully without JavaScript. Bump the `?v=` query in `index.html` when CSS/JS changes.
- `assets/img/` – images, icons and logo extracted from the design PDF

No build step. Open `index.html` locally, or deploy the folder as-is (e.g. Vercel, "Other" framework preset, no build command).

## Placeholders to replace
Links marked `data-placeholder` in `index.html` have no final destination yet:
- WhatsApp (`https://wa.me/5350509999`), Facebook, "Nuestras tiendas"
- Footer links (Empleo, Noticias y blog, …)

Images were extracted from a flattened PDF; replace with original high‑resolution files and a vector logo when available (same file names).
