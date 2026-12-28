# aravind.dev

Personal website and blog built with [Astro](https://astro.build).

## Tech Stack

- **Framework:** Astro 7
- **Styling:** Vanilla CSS (Brutalist theme)
- **Content:** Markdown + Astro components
- **Deployment:** Firebase Hosting
- **CI/CD:** GitHub Actions

## Quick Start

Use Node 24 and npm.

```bash
# Install dependencies
npm ci --ignore-scripts

# Start dev server (http://localhost:4321)
npm run dev

# Build for production
npm run build
npm test

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/astro/   # Reusable components (Nav, Footer)
├── content/
│   ├── posts/          # Blog posts (markdown)
│   └── guides/         # Technical guides (markdown)
├── layouts/            # Page layouts
├── pages/              # Routes (index, blog, about, archive)
└── style.css           # Global styles

public/
├── images/             # Static images
└── thumbnails/         # Post thumbnails
```

## Content

Blog posts and guides are written in Markdown with frontmatter:

```markdown
---
title: 'Post Title'
date: '2024-01-01'
tags: ['tag1', 'tag2']
thumbnail: '../thumbnails/image.png'
---

Content here...
```

## Deployment

Push to `main` triggers automatic deployment to Firebase Hosting via GitHub Actions.

The workflow builds and tests the static site without Firebase credentials. A separate job deploys only the tested output. Non-main branch pushes get a seven-day preview. Dependabot pushes only run checks.

The SVG optimizer uses scoped overrides for `css-select` and `css-what` to pull in patched selector and DOM utilities. Revisit these when SVGO updates its dependency ranges. The test suite covers SVG style handling.

## Local Development

The site uses a brutalist design with light/dark mode support. Theme colors are in `src/style.css`. The switch in `public/theme.js` honors the system theme until the reader chooses a preference.

## License

Content is copyrighted. Code is available for reference.
