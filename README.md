# Wendy Afi Adeti · Portfolio

My personal portfolio website: who I am, the projects I've built, my skills, and my latest GitHub repositories (loaded live from the GitHub API).

Built with plain HTML, CSS and JavaScript, so there's no build step and no dependencies. Deployed on [Render](https://render.com) as a static site.

## Features

- Project gallery with category filters (Full-stack, Frontend, Backend, Java)
- "Latest on GitHub" section that pulls my public repos live
- Light and dark mode (remembers your choice)
- Responsive layout with a mobile menu
- Accessible: keyboard navigation, skip link, reduced-motion support

## Project structure

```
index.html        page layout
404.html          not-found page
css/styles.css    all styles
js/projects.js    content: name, contact links, projects, skills  <- edit this
js/main.js        rendering, filters, GitHub fetch, theme, menu
assets/           favicon
render.yaml       Render deployment config
```

## Adding or editing a project

Open `js/projects.js` and add an entry to `PROJECTS`:

```js
{
  title: "My New App",
  summary: "What it does in a sentence or two.",
  category: "frontend",          // fullstack | frontend | backend | java
  tags: ["React", "Vite"],
  repo: "https://github.com/Afi-1/my-new-app",
  live: "https://my-new-app.onrender.com",
  featured: false,
}
```

Commit and push. Render redeploys automatically.

## Run locally

Any static server works, for example:

```bash
npx serve .
```

Then open http://localhost:3000.

## Deploy on Render

1. Sign in at [render.com](https://render.com) with GitHub.
2. Click **New → Blueprint** and choose this repository. Render reads `render.yaml`.
3. Click **Apply**. The site is live at `https://<name>.onrender.com` in about a minute.

(Or: **New → Static Site**, pick the repo, leave the build command empty and set the publish directory to `.`.)
