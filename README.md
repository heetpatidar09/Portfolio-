# Personal Developer Portfolio

A clean, modern, single-page personal portfolio website built with **HTML5** and **CSS3** only. Created for the **SkillMe Week 1 Web Development Internship Assignment**.

## 🌟 Overview

This portfolio introduces me as a developer, showcases three projects, and provides contact information. The design emphasizes clean typography, generous whitespace, subtle interactions, and a professional light-mode aesthetic.

## 🛠 Technologies Used

- **HTML5** - Semantic markup (header, nav, main, section, article, footer)
- **CSS3** - Custom properties, Flexbox, CSS Grid, transitions, transforms
- **Google Fonts** - Inter font family
- **No JavaScript frameworks** - Pure HTML & CSS implementation

## ✨ Features

- **Responsive Design** - Works on desktop, tablet, and mobile
- **Semantic HTML** - Proper heading hierarchy and accessibility attributes
- **CSS Variables** - Consistent color palette and design tokens
- **Smooth Scrolling** - Native smooth scroll between sections
- **Hover Effects** - Subtle transitions on cards, buttons, and links
- **Sticky Header** - Fixed navigation with backdrop blur
- **Project Cards** - Three projects with hover lift effect
- **Skills Tags** - Clean skill pills without progress bars
- **Contact Links** - LinkedIn and GitHub with external link indicators
- **Reduced Motion Support** - Respects `prefers-reduced-motion`

## 📁 Folder Structure

```
personal-portfolio/
│
├── index.html          # Main HTML file
├── style.css           # Stylesheet with CSS variables
├── README.md           # This file
│
└── images/
    └── profile.png     # Profile photo (add your own)
```

## 🚀 How to Run Locally

1. Clone or download this repository
2. Add your profile photo as `images/profile.png`
3. Open `index.html` in any modern web browser

No build steps, no dependencies, no server required.

## 🖼 Profile Image Instructions

The portfolio expects a profile image at `images/profile.png`:

- **Recommended dimensions**: 360×360px or larger (square aspect ratio)
- **Format**: PNG or JPG
- **The image will be displayed in a rounded frame** with `object-fit: cover`
- **Alt text**: "Portrait of Heet Patidar" (already set in HTML)

If you don't have a profile image yet, you can:
1. Use a placeholder service like `https://via.placeholder.com/360`
2. Add any square photo and name it `profile.png`
3. Place it in the `images/` folder

## 📱 Responsive Breakpoints

| Device | Width | Layout |
|--------|-------|--------|
| Mobile | < 768px | Single column, stacked navigation |
| Tablet | 768px - 1023px | Two-column projects, inline nav |
| Desktop | ≥ 1024px | Three-column projects, two-column hero |

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Navy | `#0B132B` | Headings, primary text |
| Secondary Navy | `#1C2541` | Navigation, dark accents |
| Slate Blue | `#3A506B` | Secondary text |
| Teal | `#5BC0BE` | Buttons, highlights, hover states |
| Background | `#F7F9FC` | Main page background |
| Surface | `#FFFFFF` | Cards, content surfaces |
| Border | `#E5EAF0` | Card and section borders |

## 📝 Sections Included

1. **Header & Navigation** - Sticky header with logo, nav links, CTA button
2. **Hero** - Introduction with profile photo, dual CTAs
3. **About** - Bio with three highlight cards (Education, Interests, Learning)
4. **Skills** - 8 technology tags
5. **Projects** - Three project cards with tech stacks and links
6. **Contact** - LinkedIn and GitHub links
7. **Footer** - Name, tagline, year, back-to-top link

## 📄 Project Information Accuracy

- **Project 1 (Umiya Sales & Service)**: Complete with live demo and GitHub links
- **Project 2 (Employee Leave & HR Management)**: Marked as "In Development" - no fake links
- **Project 3 (Flatmate Finder)**: Marked as "In Development" - no fake links
- **Contact**: Only verified LinkedIn and GitHub links included (no invented email)

## 📦 Git History (Suggested Commits)

```bash
git add index.html
git commit -m "Initial portfolio HTML structure"

git add style.css
git commit -m "Add responsive portfolio styling"

git add README.md
git commit -m "Add project and contact sections"

git commit -m "Add README and finalize portfolio"
```

## 🔗 Deploy to GitHub Pages

1. Push to a GitHub repository
2. Go to Settings → Pages
3. Select "Deploy from a branch" → `main` branch → `/ (root)`
4. Your site will be live at `https://yourusername.github.io/repository-name`

## 📄 License

This project is open source and available for personal use.

---

**Built with care for SkillMe Week 1 Internship** 🚀