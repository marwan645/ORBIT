# Contributing to ORBIT

Thank you for your interest in ORBIT. Anyone can help: fix a bug, improve the design, add a page,
translate text, or improve the documentation. This guide keeps the project clean and consistent.

By taking part you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Table of contents

- [Ways to contribute](#ways-to-contribute)
- [Project setup](#project-setup)
- [Making a change](#making-a-change)
- [Branch names](#branch-names)
- [Commit messages](#commit-messages)
- [Code guidelines](#code-guidelines)
- [Recipes](#recipes)
- [Pull request checklist](#pull-request-checklist)
- [Review process](#review-process)
- [Reporting bugs](#reporting-bugs)
- [Suggesting features](#suggesting-features)
- [Good first contributions](#good-first-contributions)
- [License](#license)

## Ways to contribute

- Report a bug or suggest an idea by opening an **Issue**
- Improve the code, design or accessibility with a **Pull Request**
- Write or fix translations
- Improve the documentation
- Test the site on different browsers and devices and report what you find

## Project setup

1. **Fork** the repository using the button at the top right of the GitHub page
2. Clone your fork
   ```bash
   git clone https://github.com/<your-username>/ORBIT.git
   cd ORBIT
   ```
3. Add the original repository as `upstream` so you can stay up to date
   ```bash
   git remote add upstream https://github.com/marwan645/ORBIT.git
   ```
4. Open the folder in VS Code and run `index.html` with the **Live Server** extension

There is nothing to install and no build step.

## Making a change

1. Update your local `main`
   ```bash
   git checkout main
   git pull upstream main
   ```
2. Create a branch
   ```bash
   git checkout -b feat/short-description
   ```
3. Make your changes and test them (see the [checklist](#pull-request-checklist))
4. Commit with a clear message
   ```bash
   git add <files>
   git commit -m "feat: add tasks page"
   ```
5. Push the branch to your fork
   ```bash
   git push -u origin feat/short-description
   ```
6. Open a **Pull Request** to `main` and fill in the template

Keep each pull request focused on **one thing**. Small pull requests are reviewed faster.

## Branch names

| Prefix | Use |
|--------|-----|
| `feat/` | A new feature or page |
| `fix/` | A bug fix |
| `style/` | CSS or visual changes |
| `docs/` | Documentation only |
| `refactor/` | Code cleanup without new behavior |
| `chore/` | Maintenance and configuration |

Example: `feat/tasks-page`

## Commit messages

Use the [Conventional Commits](https://www.conventionalcommits.org/) format:

```
type: short description in lower case
```

Rules:
- One logical change per commit
- Present tense, lower case, no full stop at the end
- Keep the first line under about 70 characters

Examples:
- `feat: add tasks page`
- `fix: close dropdown on outside click`
- `style: improve card spacing on mobile`
- `docs: explain how to add a theme`

## Code guidelines

### HTML
- Use semantic elements (`header`, `nav`, `main`, `section`, `article`)
- Every icon-only button needs an `aria-label`
- Decorative icons get `aria-hidden="true"`
- Every visible text needs `data-i18n`, `data-en` and `data-ar`
- Use one `<h1>` per page and keep heading levels in order
- Give images meaningful `alt` text, or `alt=""` when they are decorative

### CSS
- **Never hard-code colors.** Use the variables in `css/root.css` (`var(--primary)`, `var(--surface)`, ...)
- Use logical properties so Arabic (RTL) works automatically:
  `margin-inline-start`, `padding-inline`, `inset-inline-end` instead of `left` and `right`
- Do not use `letter-spacing` on Arabic text
- Keep text at 11px or larger
- Put hover effects inside `@media (hover: hover)`
- Respect `prefers-reduced-motion`
- Page-specific rules go in `responsive.css` or in a new file such as `css/pages/tasks.css`
- Keep selectors short and use class names, not IDs, for styling

### JavaScript
- Vanilla JavaScript only, no frameworks or libraries
- One responsibility per file (`theme.js`, `language.js`, ...)
- Use `const` and `let`, never `var`
- Never put user-provided text into `innerHTML`; use `textContent`
- Wrap `localStorage` access in `try/catch`
- Do not leave `console.log` calls in finished code

## Recipes

### Add a new page

1. Create `pages/<name>.html`
2. Copy the `<head>` and the header from `index.html`
3. Because the page is one folder deeper, change every path: `../css/...`, `../images/...`, `../js/...`, and links to other pages
4. Add page-specific styles in `css/pages/<name>.css` and link it after `animations.css`
5. Make sure the page has one `<h1>` and all text has `data-i18n`, `data-en` and `data-ar`
6. Check that the navigation link in `index.html` points to your page

### Add a color theme

1. In `css/root.css`, copy an existing theme block and change the `data-theme` value
2. Fill in **every** variable (backgrounds, text, borders, primary, accent, gradients, the six `--card-*` values, shadows, scrollbar and icon colors)
3. Check contrast: normal text needs at least **4.5:1** against its background
4. Add the new theme name to the allowed list in the inline script in `index.html`
5. Add a button with `data-theme-choice` to `#themeMenu` and a color circle class in `features.css` (section "Theme color circles")
6. Test the whole page in the new theme

### Add or fix a translation

1. Find the element with the `data-i18n` key you want to change
2. Edit the `data-en` or `data-ar` attribute
3. For Arabic, read the sentence aloud to be sure it sounds natural, and check that the layout still looks right in RTL
4. When the JSON translation files are introduced, each language will have its own file; the keys stay the same

## Pull request checklist

- [ ] Works in all five themes
- [ ] Works in Arabic (RTL) and in English
- [ ] Works on mobile (360px), tablet and desktop
- [ ] Usable with the keyboard only
- [ ] No errors in the browser console
- [ ] No hard-coded colors
- [ ] Commit messages follow the format above
- [ ] Documentation updated if behavior changed

## Review process

1. A maintainer reviews your pull request, usually within a few days
2. You may get comments asking for changes. This is normal and part of the process
3. Push more commits to the same branch to update the pull request
4. When approved, the maintainer merges it into `main`

Be patient and kind. Everyone here is learning.

## Reporting bugs

Use the **Bug report** template when you open an Issue and include:

- What you expected and what happened instead
- Steps to reproduce
- Browser, operating system, device and screen size
- Theme and language in use
- A screenshot or screen recording if it is a visual problem

## Suggesting features

Use the **Feature request** template and explain:

- The problem you want to solve
- Your proposed solution
- Alternatives you considered

## Good first contributions

If you are new to open source, these are friendly places to start:

- Fix typos or improve wording in the documentation
- Review Arabic translations
- Test the site on another browser and report issues
- Check color contrast in one of the themes
- Add missing `alt` text or `aria-label` attributes
- Create one of the planned inner pages from the roadmap

## License

By contributing, you agree that your contributions are released under the [MIT License](LICENSE).