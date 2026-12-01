# Sarvan Challa — Portfolio V2

A React + Vite portfolio for **Challa T Sri Rama Chandra Sai Sarvan**, a second-year B.Tech Artificial Intelligence & Data Science student at Parul University. The portfolio focuses on evidence-backed product work, software engineering, data analytics, and applied AI experimentation.

## Featured work

- **Detsbee** — deployed full-stack product with PostgreSQL, authentication, API integration tests, and signed Android release artifacts.
- **E-commerce Analytics** — Python/Pandas analysis of 99,441 orders and customer/revenue KPIs.
- **LogiLens** — Python-based audit and validation scripts for a 2,000-row shipment dataset.
- **Jarvis Assistant** — local voice capture and faster-whisper transcription prototype.
- **FinWing** — early-stage mobile finance product concept and Expo/TypeScript scaffold.
- **PhishShield AI** — hackathon concept exploring WHOIS-based phishing-domain signals.
- **Aegis AI** — adaptive-learning system architecture and prototype work.

Project stages are explicitly labelled so shipped work, completed analysis, and early prototypes are not presented as equivalent.

## Tech stack

- React 18 + Vite
- Three.js / React Three Fiber for the ambient 3D background
- Framer Motion for motion and transitions
- Lucide React icons
- Custom CSS design system

## Run locally

```bash
npm ci
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Update content

Portfolio content lives in `src/data/portfolioData.js`. Update identity, contact details, skills, project case studies, proof points, certifications, and timeline there.

### Add a project

Add an object to `projects` using the existing schema: `id`, `title`, `subtitle`, `tagline`, `role`, `timeline`, `category`, `problem`, `thinking`, `building`, `outcome`, `learning`, `techStack`, `metricsPlaceholder`, and `links`. Set `demo` or `github` to `null` if no public link is available. Do not add unverified metrics or imply that a prototype is production-ready.

### Resume

The current HCLTech internship resume is stored at `public/resume.pdf`. The navbar and contact-section resume links open the PDF in a new browser tab. To update it, replace `public/resume.pdf` and keep `contact.resumeUrl` set to `'/resume.pdf'` in `src/data/portfolioData.js`.

## Deployment

The canonical portfolio URL is configured as `https://saisarvan934.dpdns.org/` in `index.html`. Deploy the built `dist/` directory using the hosting provider connected to the domain.
