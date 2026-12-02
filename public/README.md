# 🚀 Personal Portfolio Website

> **OASIS INFOBYTE — Web Development Internship · Level 1**

A **premium, production-quality personal portfolio website** built entirely with **HTML5, CSS3, and Vanilla JavaScript** — no frameworks, no Bootstrap, no Tailwind. Designed to look and feel like it belongs to a FAANG-level software engineer, inspired by Apple, Linear, Vercel, Stripe, and Framer.

---

## ✨ Live Demo

🌐 [View Portfolio](https://sri-dev.github.io/portfolio) *(update link after deploying)*

---

## 🖼️ Screenshots

| Hero Section | Projects | Dark Mode |
|---|---|---|
| *Open index.html in browser* | *12 full sections* | *Toggle in navbar* |

---

## 📋 Project Overview

This portfolio is a comprehensive showcase of my skills, experience, projects, and achievements as a Full Stack Developer and AI Engineer. It was built as part of the **OASIS INFOBYTE Web Development Internship (Level 1)** and intentionally exceeds the minimum requirements by a significant margin.

---

## ⚡ Features

### 🎨 Design & UI
- ✅ Premium glassmorphism design inspired by Apple, Linear, Vercel
- ✅ Dark mode toggle with `localStorage` persistence and system preference detection
- ✅ Custom colour palette with CSS design tokens (full variable system)
- ✅ Google Fonts: **Poppins** (headings) + **Inter** (body)
- ✅ Custom scrollbar styling
- ✅ Custom cursor with smooth following animation (desktop)
- ✅ Glassmorphic navbar — transparent → solid on scroll
- ✅ Morphing hero image shape animation
- ✅ Floating badges with animation

### 🔧 Sections
| # | Section | Features |
|---|---|---|
| 1 | **Hero** | Particles canvas, typing animation, gradient bg, social links, scroll indicator, parallax |
| 2 | **About** | Bio, statistics with animated counters, interests, info grid |
| 3 | **Skills** | 4 category tabs (Frontend / Backend / Languages / Tools), progress bars, animated percentages |
| 4 | **Projects** | 6 project cards, filter by category, hover overlay, tech badges |
| 5 | **Achievements** | Animated counter cards with icons |
| 6 | **Education** | Vertical timeline with animated dots |
| 7 | **Experience** | Timeline with internship, freelance, open source entries |
| 8 | **Certificates** | Responsive grid with 6 certificate cards |
| 9 | **Services** | 6 service cards with feature lists, featured card with badge |
| 10 | **Testimonials** | Auto-sliding carousel, swipe support, dot navigation |
| 11 | **Contact** | Contact info + validated form with success state |
| 12 | **Footer** | Logo, navigation links, social icons, copyright |

### 🎬 Animations
- ✅ Loading screen with progress bar
- ✅ Page fade-in
- ✅ Particle canvas (custom, no library)
- ✅ Typing / deleting animation (custom typewriter — no library)
- ✅ Scroll reveal (fade-up, fade-left, fade-right, zoom) via `IntersectionObserver`
- ✅ Animated counters (ease-out cubic)
- ✅ Skill progress bar fill animations
- ✅ Ripple effect on buttons
- ✅ Hero image tilt on hover (3D perspective)
- ✅ Hero shapes parallax on mouse move
- ✅ Floating badge animations
- ✅ Morphing image shape animation
- ✅ Testimonial auto-slider with smooth transitions
- ✅ Hamburger → X animation

### ♿ Accessibility
- ✅ ARIA labels on all interactive elements
- ✅ `role` attributes on navigation, lists, tabs, sliders
- ✅ `aria-live` on form error/success messages
- ✅ Keyboard navigation (Tab, Enter, Escape)
- ✅ Proper heading hierarchy (`h1` → `h2` → `h3` → `h4`)
- ✅ Colour contrast compliant (WCAG AA)
- ✅ Alt text on all images
- ✅ Focus indicators visible
- ✅ Reduced motion via `@media (prefers-reduced-motion: reduce)`

### 🔍 SEO
- ✅ `<title>` and `<meta description>`
- ✅ Keywords, author meta tags
- ✅ Open Graph tags (og:title, og:description, og:image, og:type)
- ✅ Twitter Card meta tags
- ✅ Inline SVG favicon
- ✅ Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)

### 📱 Responsive Design
- ✅ Mobile-first approach
- ✅ Breakpoints: 380px / 600px / 900px / 1100px / 1400px+
- ✅ Hamburger menu for mobile
- ✅ Full-screen nav overlay on mobile
- ✅ Touch swipe for testimonials
- ✅ Fluid typography with `clamp()`

---

## 📁 Folder Structure

```
WebDev-L1-Portfolio/
├── index.html          # Main HTML — all 12 sections
├── style.css           # Complete design system + animations
├── script.js           # All interactivity (Vanilla JS, no libraries)
├── README.md           # This file
└── assets/
    ├── images/
    │   └── profile.png         # Profile photo
    ├── icons/                  # (SVG icons — inline in HTML)
    ├── resume/
    │   └── resume.pdf          # Downloadable resume (add yours here)
    └── screenshots/            # Portfolio screenshots
```

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| **HTML5** | Semantic structure, 12 sections, SEO meta |
| **CSS3** | Design system, animations, responsive, dark mode |
| **Vanilla JavaScript** | All interactivity — no frameworks, no libraries |

> ⚠️ **Zero external dependencies** — no jQuery, no React, no Bootstrap, no Tailwind, no npm packages.

---

## 🚀 Installation & Usage

### Option 1 — Open Directly
Simply open `index.html` in any modern browser:
```
Double click index.html
```

### Option 2 — Local Server (recommended for best experience)
```bash
# Using Python
python -m http.server 8080

# Using Node.js
npx serve .

# Using VS Code
Install "Live Server" extension → Right click index.html → Open with Live Server
```
Then visit: `http://localhost:8080`

### Option 3 — Deploy to GitHub Pages
```bash
git init
git add .
git commit -m "Initial commit: Portfolio website"
git branch -M main
git remote add origin https://github.com/your-username/portfolio.git
git push -u origin main
# Go to repo Settings → Pages → Source: main branch → Save
```

---

## 🎨 Customisation

All design tokens are in `style.css` at the top under `:root {}`:

```css
:root {
  --color-primary:   #2563EB;   /* Change primary brand colour */
  --color-secondary: #7C3AED;   /* Change secondary colour */
  --font-heading:    'Poppins'; /* Change heading font */
  /* ... */
}
```

To personalise content, update these in `index.html`:
- **Name**: Replace "Sri" with your name
- **Titles**: Update the `strings[]` array in `script.js` (typed animation)
- **Projects**: Update the project card `article` elements
- **Social Links**: Update `href` on GitHub/LinkedIn/Email links
- **Contact Info**: Update the contact section details
- **Resume**: Add your `resume.pdf` to `assets/resume/`

---

## 🔮 Future Scope

- [ ] Blog / Articles section with Markdown rendering
- [ ] Project detail modal popups
- [ ] Contact form backend with EmailJS / Formspree
- [ ] GitHub API integration for live stats
- [ ] LeetCode API integration for problem counts
- [ ] PWA manifest + offline support
- [ ] Page transitions between sections
- [ ] 3D skills globe visualization
- [ ] CMS integration (Contentful / Sanity)

---

## 📊 Performance

- ⚡ **No external JS libraries** — zero bundle size overhead
- 🖼️ **Native lazy loading** on images
- 🎨 **CSS-first animations** — GPU-accelerated transforms
- 📦 **Inline SVG icons** — no icon font requests
- 🔤 **Google Fonts preconnect** — reduced font load time
- 📜 **CSS Custom Properties** — no CSS-in-JS overhead

---

## 👤 Author

**Sri**  
Full Stack Developer & AI Engineer  
📧 sri@example.com  
🔗 [LinkedIn](https://linkedin.com/in/sri-dev)  
🐙 [GitHub](https://github.com/sri-dev)

---

## 📄 License

This project is licensed under the **MIT License** — feel free to use, modify, and distribute.

```
MIT License — Copyright (c) 2025 Sri
```

---

## 🏢 Internship

Built as part of the **OASIS INFOBYTE Web Development Internship**  
**Task**: Personal Portfolio Website — Level 1  
**Internship Period**: July 2025

---

*Made with ❤️ using pure HTML, CSS & JavaScript. No frameworks. No shortcuts.*
