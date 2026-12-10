# Personal Developer Portfolio – Week 2 Enhancement

A responsive, single-page personal developer portfolio built with HTML5, CSS3, and Vanilla JavaScript for the SkillMe Remote Web Development Internship.

## Project Overview

This is an enhancement of the Week 1 portfolio, introducing full responsiveness across mobile, tablet, and desktop viewports, an interactive mobile hamburger navigation menu, dynamic project card rendering from a JavaScript data array, and interactive category filtering.

## Technologies Used

- **HTML5**: Semantic markup & accessibility tags (`aria-expanded`, `aria-label`, `aria-controls`)
- **CSS3**: CSS Custom Properties (design tokens), Flexbox, CSS Grid, Media Queries, transitions
- **Vanilla JavaScript**: ES6+ DOM manipulation, template literals, array methods (`filter`, `map`, `forEach`)

## Key Features Implemented in Week 2

1. **Responsive Layout**:
   - Seamless design adaptation across Mobile (375px–767px), Tablet (768px–1023px), and Desktop (1024px+).
   - Zero horizontal overflow at any viewport size.
   - Cards stack in 1 column on mobile, 2 columns on tablet, and 3 columns on desktop.

2. **Mobile Hamburger Navigation**:
   - Interactive hamburger menu button visible only on mobile screens (< 768px).
   - Smooth opening/closing dropdown menu with active accessibility attributes (`aria-expanded`).
   - Automatically closes when any navigation link is clicked.

3. **Dynamic Project Cards**:
   - Projects rendered dynamically from a `projects` JavaScript array in `script.js`.
   - Utility function `renderProjects(filteredProjects)` creates cards using ES6 template literals.
   - Modular architecture allows adding new projects by simply adding an object to the JS array.

4. **Category Filtering**:
   - Interactive category filter buttons: **All**, **HTML/CSS**, and **JavaScript**.
   - Data-driven filtering using `Array.filter()`.
   - Visual active state highlighting for selected filter buttons.

## Project Structure

```
├── index.html        # Main HTML structure with container for dynamic rendering
├── style.css         # CSS design system, media queries, and responsive styles
├── script.js        # Vanilla JS: Navigation toggle, project data, rendering & filtering
├── README.md         # Project documentation
└── images/
    └── profile.png   # Profile photo
```

## How to Run Locally

1. Clone or download the repository:
   ```bash
   git clone https://github.com/heetpatidar09/Portfolio-.git
   ```
2. Open `index.html` in any web browser. No build steps or external dependencies required!

## GitHub Repository

[https://github.com/heetpatidar09/Portfolio-](https://github.com/heetpatidar09/Portfolio-)

## Design Tokens (CSS Variables)

| Name | Hex Code | Usage |
|---|---|---|
| Primary Navy | `#0B132B` | Headers, primary text, footer background |
| Secondary Navy | `#1C2541` | Dark accent |
| Slate Blue | `#3A506B` | Secondary text, subtitles, icons |
| Teal | `#5BC0BE` | Primary button, active states |
| Teal Dark | `#167D8D` | Labels, tags, links, focus outlines |
| Background | `#F7F9FC` | Page background |
| Surface | `#FFFFFF` | Cards, headers, navigation menu |
| Border | `#E5EAF0` | Card borders & section dividers |
