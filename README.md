<div align="center">

# ORBIT

**A modern productivity and time management platform.**

**O**rganize your time · **R**each your goals · **B**uild better habits · **I**mprove every day · **T**hrive in life

![Status](https://img.shields.io/badge/status-early%20development-orange)
![License](https://img.shields.io/badge/license-MIT-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![PRs](https://img.shields.io/badge/PRs-welcome-brightgreen)

[Live demo](https://marwan645.github.io/ORBIT/) · [Report a bug](https://github.com/marwan645/ORBIT/issues/new?template=bug_report.md) · [Request a feature](https://github.com/marwan645/ORBIT/issues/new?template=feature_request.md)

</div>

---

## Table of contents

- [About](#about)
- [What ORBIT stands for](#what-orbit-stands-for)
- [Project status](#project-status)
- [Features](#features)
- [Color themes](#color-themes)
- [Planned pages](#planned-pages)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [CSS architecture](#css-architecture)
- [Internationalization and RTL](#internationalization-and-rtl)
- [Accessibility](#accessibility)
- [Browser support](#browser-support)
- [Getting started](#getting-started)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Git workflow](#git-workflow)
- [Known limitations](#known-limitations)
- [Author](#author)
- [License](#license)
- [Acknowledgments](#acknowledgments)

## About

ORBIT is a personal productivity space that brings the tools of a productive day into one place:
tasks and planning, focus sessions, habits and goals, lifestyle trackers, and a set of time utilities.

The project is built with **plain HTML, CSS and vanilla JavaScript**. There is no framework and no build step,
so anyone can open the files, read them, and change them. That makes ORBIT a good project to learn from
and to contribute to.

Design goals:

- **Simple.** No build tools. Open `index.html` and it works.
- **Beautiful.** A calm, modern interface with five carefully tuned color themes.
- **Global.** Arabic (RTL) and English from day one, with room for more languages.
- **Accessible.** Keyboard friendly, readable contrast, and respect for reduced-motion settings.

## What ORBIT stands for

| Letter | Meaning | Where it shows up |
|:------:|---------|-------------------|
| **O** | Organize your time | Tasks, Planner, Weekly Planner, Calendar |
| **R** | Reach your goals | Goals, Challenges, Achievements |
| **B** | Build better habits | Habits, Daily Routine |
| **I** | Improve every day | Statistics, Focus Sessions, Pomodoro |
| **T** | Thrive in life | Wellbeing, Sleep, Water and Mood trackers, Journal |

## Project status

ORBIT is an **active work-in-progress project under development**. The current version is an early UI foundation (v0.1), and development is ongoing.

| Area | State |
|------|-------|
| Header and navigation markup and styles | Done |
| Welcome hero and daily dashboard cards | Done |
| Five color themes (CSS) | Done |
| Arabic (RTL) layout styles | Done |
| Theme switcher, language switcher, live clock, mobile menu logic (JavaScript) | In progress |
| Inner pages (tasks, planner, habits, ...) | Planned |

The current homepage is primarily a static UI foundation. Interactive behavior and additional pages are being developed incrementally as part of the project roadmap. This is expected at the current development stage.

## Features

**Available now**

- Responsive header with grouped dropdown navigation (Productivity, Growth, Lifestyle, Explore)
- Welcome hero with the ORBIT acronym and a current-date card
- Daily dashboard with six cards: Next Up, Focus Session, Today's Habits, This Week, Quote of the Day, Suggestion
- Five color themes built on CSS custom properties
- Full Arabic (RTL) layout support using CSS logical properties
- Sticky header option, live clock badge and tooltips (markup and styles are ready)
- Smooth, subtle animations that switch off for users who prefer reduced motion

**Coming next**

- Working theme and language switchers that remember your choice
- Live clock and formatted date
- Tasks and planner with saving in the browser (`localStorage`)
- Pomodoro and focus sessions
- Habit tracking with streaks, and weekly statistics

## Color themes

Each theme is a block of CSS variables in `css/root.css`, selected with the `data-theme` attribute on the `<html>` element.

| Theme | Style | Type | `data-theme` value |
|-------|-------|------|--------------------|
| **Premium** (default) | Mist white, navy and copper | Light | `violet-light` |
| **Night** | Deep navy and electric blue | Dark | `emerald-light` |
| **Dark** | Charcoal and royal violet | Dark | `emerald-dark` |
| **Modern** | Ice blue and fresh turquoise | Light | `rose-light` |
| **Aurora** | Emerald, mint and sky blue | Dark | `sunset-dark` |

> The internal `data-theme` values are legacy names from an earlier draft. They will be renamed to
> `premium`, `night`, `dark`, `modern` and `aurora` in one change across HTML, CSS and JavaScript.

If `data-theme` is missing or invalid, the Premium theme is used.

## Planned pages

These are planned destinations for the navigation. Pages will be added incrementally; links to unfinished destinations may not be available yet.

| Group | Pages |
|-------|-------|
| **Productivity** | Tasks, Planner, Weekly Planner, Calendar, Focus Sessions, Pomodoro, Stopwatch, Countdown |
| **Growth** | Goals, Habits, Challenges, Statistics, Achievements |
| **Lifestyle** | Daily Routine, Wellbeing, Sleep Tracker, Water Tracker, Mood Tracker, Personal Journal |
| **Explore** | World Clock, Time Converter, Date Calculator, Inspiration (Quotes), Tips and Guides |
| **Account and tools** | Login, Sign Up, Settings, AI Center |

Pages live in the `pages/` folder, for example `pages/tasks.html`.

## Tech stack

| Technology | Use |
|------------|-----|
| HTML5 | Semantic structure |
| CSS3 | Custom properties, Grid, Flexbox, logical properties, `color-mix()` |
| Vanilla JavaScript | Behavior (in progress) |
| [Font Awesome 6](https://fontawesome.com/) | Icons |
| [DM Sans](https://fonts.google.com/specimen/DM+Sans) and [Tajawal](https://fonts.google.com/specimen/Tajawal) | English and Arabic typography |
| Git and GitHub Pages | Version control and hosting |

## Project structure

```
ORBIT/
├── index.html                  Home page
├── css/
│   ├── normalize.css           Browser reset and base styles
│   ├── root.css                Design tokens and the five themes
│   ├── features.css            Header, navigation, hero and dashboard
│   ├── responsive.css          Rules for new pages and components
│   └── animations.css          Entry animations and reduced-motion rules
├── images/
│   └── logo.svg                Brand logo
├── js/                         Behavior (coming soon)
│   ├── theme.js                Theme switcher
│   ├── language.js             Language switcher and translations
│   ├── time.js                 Live clock and date
│   └── main.js                 Menus, sticky header and shared behavior
├── pages/                      Inner pages (coming soon)
├── .github/                    Issue and pull request templates
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── LICENSE
└── README.md
```

## CSS architecture

The stylesheets must be loaded in this order (this is already done in `index.html`):

| Order | File | Responsibility |
|:-----:|------|----------------|
| 1 | `normalize.css` | Reset and base element styles |
| 2 | `root.css` | Variables: colors, spacing, radius, shadows, transitions, themes |
| 3 | `features.css` | Layout and components of the home page, including its breakpoints |
| 4 | `responsive.css` | Extra rules for new pages and components |
| 5 | `animations.css` | Animations (loaded last so it can refine other styles) |

**Rules used across the project**

- Colors always come from variables, for example `var(--primary)`, `var(--surface)`, `var(--text-secondary)`. Never write a hex color inside a component.
- Direction-aware spacing uses logical properties: `margin-inline-start`, `padding-inline`, `inset-inline-end`. This is what makes Arabic (RTL) work without a second stylesheet.
- Hover effects live inside `@media (hover: hover)` so touch screens do not get stuck hover states.
- Every animation respects `prefers-reduced-motion`.

**Main design tokens**

| Token | Purpose |
|-------|---------|
| `--bg`, `--surface`, `--surface-secondary` | Page and card backgrounds |
| `--text`, `--text-secondary`, `--text-muted` | Text levels |
| `--primary`, `--primary-soft`, `--accent` | Brand colors |
| `--border` | Dividers and outlines |
| `--gradient-main`, `--gradient-welcome` | Gradients |
| `--card-blue`, `--card-purple`, `--card-green`, `--card-orange`, `--card-pink`, `--card-teal` | Dashboard card backgrounds |
| `--shadow-sm`, `--shadow-md`, `--shadow-lg` | Elevation |
| `--radius-sm` ... `--radius-xl` | Corner radius |
| `--transition-fast`, `--transition-normal`, `--transition-slow` | Timing |

## Internationalization and RTL

- The page direction is controlled by `<html lang="..." dir="ltr|rtl">`. Arabic uses `dir="rtl"`.
- Visible text carries three attributes: `data-i18n` (a key), `data-en` and `data-ar` (the translations).
- A small script in the `<head>` applies the saved theme and language **before** the first paint, so there is no flash.
- Arabic text uses the Tajawal font and never uses letter-spacing (it breaks Arabic letter joins).

Example:

```html
<span data-i18n="tasks" data-en="Tasks" data-ar="المهام">Tasks</span>
```

The language menu already lists 11 languages. Today only English and Arabic have translations.
A move to one JSON file per language is planned so more languages can be added without touching the HTML.

## Accessibility

- Skip link to jump straight to the main content
- Semantic landmarks: `header`, `nav`, `main`, `section`, `article`
- `aria-expanded`, `aria-controls` and `aria-label` on interactive controls
- Visible focus styles for keyboard users
- Decorative icons hidden from screen readers with `aria-hidden="true"`
- Text sizes of 11px or larger, and contrast checked per theme
- Animations disabled with `prefers-reduced-motion`

## Browser support

ORBIT targets modern evergreen browsers.

| Browser | Minimum version |
|---------|-----------------|
| Chrome and Edge | 111 |
| Firefox | 113 |
| Safari | 16.2 |

This baseline comes from `color-mix()` and dynamic viewport units (`dvh`).

## Getting started

**Requirements:** a modern browser and any code editor. [Visual Studio Code](https://code.visualstudio.com/) with the
**Live Server** extension is recommended.

```bash
# 1. Clone the repository
git clone https://github.com/marwan645/ORBIT.git

# 2. Enter the project folder
cd ORBIT
```

Then either:

- Open the folder in VS Code and click **Go Live** (Live Server), or
- Start any static server, for example:
  ```bash
  python -m http.server 8000
  ```
  and open `http://localhost:8000`.

There are no dependencies to install and nothing to build.

## Deployment

ORBIT is hosted with **GitHub Pages**:

1. Open the repository **Settings**, then **Pages**
2. Under **Branch**, choose `main` and the `/ (root)` folder, then **Save**
3. The site is published at `https://marwan645.github.io/ORBIT/`

Use relative paths (`css/...`, `images/...`) because the site lives under the `/ORBIT/` sub-path.
File names are case-sensitive on GitHub Pages, so `css/root.css` is not the same as `CSS/Root.css`.

## Roadmap

- [x] **v0.1 UI foundation**: header, navigation, hero, dashboard, five themes, RTL styles
- [ ] **v0.2 Core behavior**: theme switcher, language switcher, live clock and date, dropdown and mobile menu logic, sticky header toggle
- [ ] **v0.3 Productivity**: tasks, planner, focus sessions and Pomodoro, with data saved in `localStorage`
- [ ] **v0.4 Growth**: habits with streaks, goals, statistics, achievements
- [ ] **v0.5 Lifestyle**: daily routine, sleep, water and mood trackers, journal
- [ ] **v0.6 Explore**: world clock, time converter, date calculator, quotes
- [ ] **v0.7 Accounts and settings**: login, sign up, settings page
- [ ] **v1.0 Release**: accessibility audit, performance pass, installable PWA

Have an idea? [Open a feature request](https://github.com/marwan645/ORBIT/issues/new?template=feature_request.md).

## Contributing

Contributions of every size are welcome: code, design, translations, documentation, and bug reports.

1. Read [CONTRIBUTING.md](CONTRIBUTING.md)
2. Fork the repository and create a branch such as `feat/tasks-page`
3. Make your change and test it in all five themes, in Arabic and English, and on mobile
4. Open a pull request using the template

Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Git workflow

- `main` always contains working code
- Work happens on short-lived branches: `feat/...`, `fix/...`, `style/...`, `docs/...`
- Commits follow [Conventional Commits](https://www.conventionalcommits.org/):

| Type | Use |
|------|-----|
| `feat` | A new feature or page |
| `fix` | A bug fix |
| `style` | CSS or visual changes |
| `refactor` | Code cleanup without new behavior |
| `docs` | Documentation only |
| `chore` | Maintenance and configuration |

Example: `feat: add theme switcher`

## Development notes

ORBIT is actively being built. The items below describe planned work, not unexpected defects in a finished release:

- JavaScript behavior for theme and language selection, live time, and shared navigation is still in progress.
- Inner pages are planned and will be added incrementally; some navigation destinations may remain unavailable until their pages are implemented.
- English and Arabic are currently supported; additional language options are planned.
- Internal `data-theme` values retain legacy identifiers for now. They will be updated consistently across the project in a dedicated change.

These limitations are intentional for the current development stage and do not change the existing visual direction.

## Author

**marwan645** · [GitHub profile](https://github.com/marwan645)

## License

Released under the [MIT License](LICENSE). You may use, copy, modify and distribute this project, including for commercial use, as long as the license notice is kept.

## Acknowledgments

- [Font Awesome](https://fontawesome.com/) for the icon set
- [Google Fonts](https://fonts.google.com/) for DM Sans and Tajawal
- [Conventional Commits](https://www.conventionalcommits.org/) for the commit convention