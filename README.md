# Vatsal Arya | Portfolio

Personal portfolio site built with React, Vite and CSS Modules.

## Getting started

Requires Node.js 20.19 or newer.

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build into dist/
npm run preview  # serve the production build locally
npm run lint     # check the code with ESLint
```

## Project structure

```
src/
  assets/          images imported by components
  components/
    layout/        Header, SideNav
    sections/      Intro, Projects, Skills, Contact
    ui/            Button, SectionHeading
  data/            all site content (see below)
  hooks/           useTheme, useTypewriter, usePrefersReducedMotion
  styles/          tokens.css (design tokens), base.css (reset)
public/assets/     Resume.pdf
```

## Editing content

Text and links live in `src/data/`, not in the components:

| File            | What it controls                                          |
| --------------- | --------------------------------------------------------- |
| `profile.js`    | name, intro text, rotating roles, email, phone, résumé path |
| `projects.js`   | portfolio categories and project cards                    |
| `skills.js`     | skill cards (`level` is 1 to 5)                           |
| `navigation.js` | side menu links                                           |

To replace the résumé, overwrite `public/assets/Resume.pdf`.

## Theming

Colours, shadows, radii and fonts are CSS variables in `src/styles/tokens.css`.
The theme is switched with `data-theme="dark|light"` on `<html>`. The first visit
follows the system preference, and the choice is remembered afterwards.
Text colours meet WCAG AA contrast in both themes.

## Contact form

The form needs somewhere to send messages. Two modes are supported:

- **Default:** the visitor's email app opens with the message prefilled.
- **Form backend:** copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT`
  to a service URL such as a [Formspree](https://formspree.io) endpoint. Messages
  are then sent as JSON and the visitor sees a confirmation.

## Deployment

**GitHub Pages**

```bash
npm run deploy   # builds, then publishes dist/ to the gh-pages branch
```

**Cloud Foundry / SAP BTP**

```bash
npm run build
cf push          # uses manifest.yml, which serves dist/
```

The build uses relative asset paths, so the same output works in both places.
