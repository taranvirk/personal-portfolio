# Taranvir Khakh - Personal Portfolio

My personal portfolio, built with React and Vite. It brings together my projects, work experience, education, technical skills, and current resume.

[Visit my website](https://personal-website-woad-eight-17.vercel.app/)

## Features

- Responsive layout with an illustrated Toronto skyline
- Animated hero, scroll reveals, and reduced-motion support
- First-person descriptions of my work and projects
- GitHub links and interactive previews for Relay, Stock Strategy Dashboard, Snapshare, and ApplyIQ
- Current resume available from the navigation and contact sections

Project previews run locally in the browser with sample data. Messages, reactions, and job descriptions stay on the page and reset when you close the preview.

## Requirements

Node.js 24 and npm.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm install
npm run build
```

## Deploy

Import the repository into Vercel with the Vite framework preset. The included `vercel.json` sets the build command to `npm run build` and the output directory to `dist`.

## Resume

The site serves the resume from `public/Taranvir_Khakh_Resume.pdf`. Replacing that file updates both resume links while keeping their URLs stable.
