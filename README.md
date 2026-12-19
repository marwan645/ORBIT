<div align="center">

# ORBIT

**A productivity dashboard concept for organizing time, goals, and daily habits.**

**O**rganize your time · **R**each your goals · **B**uild better habits · **I**mprove every day · **T**hrive in life

</div>

---

## About This Project

ORBIT is a personal front-end project designed and built by me around the idea of bringing everyday productivity tools into one place. The homepage introduces a dashboard concept for planning, focus, habits, wellbeing, and time utilities.

The current repository contains the homepage interface, its styling, and the visual foundations for the wider ORBIT concept.

## Homepage

The current homepage includes:

- A responsive header with grouped navigation menus.
- A welcome area introducing the ORBIT concept.
- A dashboard layout with cards for daily planning, focus, habits, weekly progress, inspiration, and suggestions.
- Five visual theme styles defined with CSS custom properties.
- English and Arabic text content, with right-to-left layout support for Arabic.
- Interface elements for theme selection, language selection, the clock, and the mobile menu.

The controls are part of the page interface. Their interactive behavior is not included in the current files.

## Color Themes

Five theme styles are defined in `css/root.css`:

| Theme | Appearance | Internal value |
|:---|:---|:---|
| **Premium** | Mist white, navy, and copper | `violet-light` |
| **Night** | Deep navy and electric blue | `emerald-light` |
| **Dark** | Charcoal and royal violet | `emerald-dark` |
| **Modern** | Ice blue and turquoise | `rose-light` |
| **Aurora** | Emerald, mint, and sky blue | `sunset-dark` |

The theme values are the identifiers currently used by the HTML and CSS.

## Planned Sections

The navigation groups the wider ORBIT concept into these areas:

| Area | Planned destinations |
|:---|:---|
| **Productivity** | Tasks, Planner, Weekly Planner, Calendar, Focus Sessions, Pomodoro, Stopwatch, Countdown |
| **Growth** | Goals, Habits, Challenges, Statistics, Achievements |
| **Lifestyle** | Daily Routine, Wellbeing, Sleep Tracker, Water Tracker, Mood Tracker, Personal Journal |
| **Explore** | World Clock, Time Converter, Date Calculator, Quotes, Tips and Guides |
| **Account and tools** | Login, Sign Up, Settings, AI Center |

These are planned destinations represented in the navigation; their page files are not part of the current repository contents.

## Technologies

- **HTML5** for the page structure and content.
- **CSS3** for layout, styling, responsive behavior, themes, and animations.
- **A small inline JavaScript snippet** in the document head restores saved theme and language attributes from local storage. Separate scripts for the page controls are not included in the current repository.

## Project Structure

```text
ORBIT/
├── index.html
├── css/
│   ├── normalize.css
│   ├── root.css
│   ├── features.css
│   ├── responsive.css
│   └── animations.css
├── images/
│   └── logo.svg
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── pull_request_template.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── LICENSE
└── README.md
```

## CSS Architecture

The stylesheets are linked in this order:

| File | Responsibility |
|:---|:---|
| `normalize.css` | Browser reset and base element styles |
| `root.css` | Design tokens and theme variables |
| `features.css` | Homepage layout and components |
| `responsive.css` | Responsive layout rules |
| `animations.css` | Interface animations and reduced-motion rules |

The styles use CSS custom properties for shared design values and logical properties to support both left-to-right and right-to-left layouts.

## Languages and RTL

The homepage contains English and Arabic text using `data-en` and `data-ar` attributes. Arabic uses right-to-left direction and the Tajawal font, while English uses DM Sans.

The language menu displays 11 language options, while translated page content currently exists in English and Arabic.

## Accessibility and Responsive Design

The page includes semantic HTML landmarks, a skip link, accessible labels and states on interface controls, visible keyboard focus styling, and a reduced-motion preference in the CSS.

Responsive rules are provided for different screen sizes.

## Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/marwan645/ORBIT.git
   ```

2. Open the project folder.
3. Open `index.html` in a browser, or use a local development server such as the Live Server extension in Visual Studio Code.

No package installation or build step is required.

## Contributing

Suggestions, bug reports, and contributions are welcome.

- [Report a bug](https://github.com/marwan645/ORBIT/issues/new?template=bug_report.md)
- [Request a feature](https://github.com/marwan645/ORBIT/issues/new?template=feature_request.md)
- Read the [contribution guidelines](CONTRIBUTING.md) before opening a pull request.

Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Author

**Marwan** · [GitHub profile](https://github.com/marwan645)

## License

This project is released under the [MIT License](LICENSE).

## Acknowledgments

- [Font Awesome](https://fontawesome.com/) for the icons.
- [Google Fonts](https://fonts.google.com/) for DM Sans and Tajawal.

---

<div align="center">

<sub>© 2026 Marwan. All rights reserved.</sub>

</div>
