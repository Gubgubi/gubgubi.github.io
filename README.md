# Satyaki Maitra’s research website

A static Astro homepage with a research overview and links to projects, source code, and talks.

## Local development

Use Node.js 24 LTS, then run:

```sh
npm ci
npm run dev
```

Run `npm run check` to check the Astro and TypeScript files. Run `npm run build` to generate the static site in `dist/`. Preview that build locally with `npm run preview`.

## Content and publishing

Edit the introduction and research interests in `src/pages/index.astro`. Add or update Markdown entries in `src/content/research/` to change the selected work. Each entry has a date, a current or earlier status, collaborator credits, links, and a short description. For current work, the first link appears under the project and any subsequent links appear in Research links.

The homepage portrait was supplied by Satyaki Maitra. The VAMAI social preview comes from [Shah & Maitra Research](https://www.shahmaitraresearch.com/). The Frontiers figure is Figure 7 from the author manuscript by Maitra and Orzechowski. The [journal page](https://www.frontiersin.org/journals/robotics-and-ai/articles/10.3389/frobt.2026.2040897/abstract) hosts the abstract. For VAMAI, the F450 photo and the worked navigation diagram both come from the [IWAI 2026 poster](https://www.shahmaitraresearch.com/IWAI_2026_Poster.pdf) by Maitra and Shah. The CoppeliaSim screenshot comes from the [2025 project poster](https://github.com/jojicoding/Active-Inference-AutoNav-2025/blob/main/An%20Active%20Inference%20Approach%20to%20Autonomus%20Navigation%20Trifold%20copy.pdf) by Shah, Maitra, and Shenoy.

GitHub Actions builds and publishes the site to [gubgubi.github.io](https://gubgubi.github.io/) on each push to `main`. The workflow reads `SITE_URL` and `SITE_BASE` from GitHub Pages. For a local production build, set `SITE_URL` to the site origin and `SITE_BASE` to its path if the site is hosted in a subdirectory. Astro uses these settings for canonical URLs, share previews, and asset paths.

The visual direction and tokens are recorded in [DESIGN.md](DESIGN.md), using the [Google Stitch design specification](https://github.com/google-labs-code/design.md). The redesign followed [Impeccable’s critique and color workflow](https://impeccable.style/docs/improve-design/) and drew on the project typography of [Amelia Wattenberger’s personal site](https://wattenberger.com/) and the captioned figures at [Distill](https://distill.pub/2020/circuits/zoom-in/).
