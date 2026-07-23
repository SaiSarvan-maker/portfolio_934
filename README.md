# Ch Sai Sarvan — Cinematic Portfolio (Obsidian Core Edition)

A cinematic, story-driven portfolio web application for **Ch Sai Sarvan**, an AI & Data Science engineering student. Designed with React, Three.js (@react-three/fiber), Framer Motion, and custom Vanilla CSS design tokens.

---

## 🚀 Features

- **3D Evolution Scene ("The Evolution Axis")**: Morphing point-cloud nucleus rendered in Three.js with mouse tilting and scroll-driven camera movements.
- **Cinematic Boot Sequence**: Custom terminal preloader simulating system initialization.
- **Chapter-Driven Narrative Structure**:
  1. **Cold Open (Hero)**: High-impact positioning & live telemetry metrics.
  2. **Origin**: Interactive milestone timeline depicting Sarvan's self-taught journey from zero to builder.
  3. **Capabilities**: Evidence-based capability matrix with interactive tabbed filters (Programming, Web Dev, Data Science, AI Engineering).
  4. **Body of Work**: Structured project chapters (START PACK, FinWing, Jarvis Lite) with interactive case study modals (Problem → Thinking → Building → Outcome → Learning).
  5. **Trajectory & Proof**: Growth momentum timeline and verified certifications (Red Hat Academy, freeCodeCamp, EthnoTech).
  6. **Closing Scene**: Interactive contact form with confetti trigger, direct email/phone links, and social connections.

---

## 🛠️ Tech Stack

- **Framework**: React 18 + Vite
- **3D Graphics**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animations**: `framer-motion`, `canvas-confetti`
- **Icons**: `lucide-react`
- **Styling**: Vanilla CSS Design System with CSS Tokens (`src/index.css`)

---

## 📖 How to Update & Add New Projects (CMS Data Guide)

All content, project details, skills, certifications, and contact information are decoupled from UI components and stored in `src/data/portfolioData.js`.

### Adding a New Project

1. Open `src/data/portfolioData.js`.
2. Locate the `projects` array.
3. Append a new project object using the schema below:

```javascript
{
  id: "new-project-id",
  title: "PROJECT TITLE",
  subtitle: "One-line subtitle",
  tagline: "Short impact summary sentence.",
  role: "Founder / Lead Developer",
  timeline: "2026",
  category: "AI & Software",
  problem: "Detailed explanation of the challenge faced by users.",
  thinking: "Product architecture and UX decisions.",
  building: "Tech implementation, frameworks, and APIs used.",
  outcome: "Current status, achievements, or user impact.",
  learning: "Key technical takeaways and engineering insights gained.",
  techStack: ["React", "Python", "FastAPI"],
  metricsPlaceholder: {
    status: "Active / Shipped",
    stage: "V1 Production",
    keyFeatures: ["Feature 1", "Feature 2", "Feature 3"]
  },
  links: {
    demo: "https://your-demo-link.com", // Or null
    github: "https://github.com/SaiSarvan-maker/repo-name",
    paper: null
  }
}
```

4. Save the file. The portfolio will automatically update and render your new project card and case study modal!

### Updating Resume

To link your PDF resume:
1. Place your `resume.pdf` file into the `public/` directory.
2. In `src/data/portfolioData.js`, update `contact.resumeUrl`:
   ```javascript
   resumeUrl: "/resume.pdf",
   resumeAvailable: true
   ```

---

## 💻 Local Development Setup

```bash
# Install dependencies
npm install

# Run Vite dev server
npm run dev

# Build production bundle
npm run build
```
