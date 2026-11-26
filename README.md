# Suganth G — Personal Portfolio

A personal portfolio website built to closely match the design of [sevdev.vercel.app](https://sevdev.vercel.app/) while replacing all content with Suganth G's resume information.

## ✨ Features

- **C++ Code Loader** — Animated typing effect before the main page loads
- **Sticky Navbar** — Smooth scroll navigation with active state
- **Left Sidebar** — GitHub & LinkedIn icon links (desktop)
- **Right Sidebar** — Vertical email text (desktop)
- **Hero Section** — Name, title, description, CTA buttons, stats
- **Experience Section** — Education timeline, Achievements, Certifications
- **Skills Section** — Categorized skill tags, Soft Skills cards
- **Projects Section** — Project cards with tabs (All / Currently Working On)
- **Contact Section** — Contact link cards + Footer
- **Fully Responsive** — Mobile hamburger menu, responsive layouts

## 🛠 Tech Stack

- React 18 + Vite 5
- Tailwind CSS 3
- Framer Motion (animations)

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Dev server runs at: http://localhost:5173/

## 📁 Project Structure

```
src/
├── App.jsx               # Root app with Loader + MainLayout
├── main.jsx              # React entry point
├── index.css             # Global styles + Tailwind directives
└── components/
    ├── Loader.jsx         # C++ typing animation loader
    ├── Navbar.jsx         # Sticky top nav with mobile menu
    ├── LeftSidebar.jsx    # Fixed left sidebar (GitHub, LinkedIn)
    ├── RightSidebar.jsx   # Fixed right sidebar (email vertical)
    ├── Hero.jsx           # Hero section
    ├── Experience.jsx     # Education / Achievements / Certifications
    ├── Skills.jsx         # Technical & Soft Skills
    ├── Projects.jsx       # Projects + Currently Working On tabs
    └── Contact.jsx        # Contact links + Footer
```

## 👤 Personal Info

- **Name:** Suganth G
- **GitHub:** https://github.com/suganth--g
- **LinkedIn:** https://www.linkedin.com/in/suganth--g/
- **Email:** Suganthg.al24@bitsathy.ac.in
