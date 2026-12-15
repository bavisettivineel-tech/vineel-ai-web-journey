# Content Inventory — Vineel Bavisetti Personal Portfolio

## Architecture & Stack
- **Framework:** Vite 5.4.19 + React 18.3.1 + TypeScript 5.8.3
- **Styling:** Tailwind CSS 3.4.17 + shadcn/ui (Radix primitives)
- **Routing:** `react-router-dom` v6 (`/` -> `Index`, `*` -> `NotFound`)
- **Package Manager:** npm (`package-lock.json`; also `bun.lockb` present)
- **Backend / API / DB:** None configured (client-side SPA; WhatsApp submission via `wa.me` deep link, resume asset metadata JSON, static certificate PDF & Python scripts in `public/`)

## Route Mapping (Preserved 1:1)
| Route / Anchor | Old Component | New Component | Status |
| :--- | :--- | :--- | :--- |
| `/` | `pages/Index.tsx` | `pages/Index.tsx` | Rebuilt |
| `*` | `pages/NotFound.tsx` | `pages/NotFound.tsx` | Rebuilt (light theme) |
| `#home` | `Hero.tsx` | `Hero.tsx` | Rebuilt to match reference hero structure |
| `#about` | `About.tsx` | `About.tsx` | Original editorial redesign |
| `#portfolio` | `Portfolio.tsx` | `Portfolio.tsx` | Original showcase + filter + detail modal |
| `#skills` | `Skills.tsx` | `Skills.tsx` | Original structured capability matrix |
| `#certifications` | `Certifications.tsx` | `Certifications.tsx` | Original credential layout |
| `#freelancing` | `Freelancing.tsx` | `Freelancing.tsx` | Original services (zero pricing) |
| `#contact` | `Contact.tsx` | `Contact.tsx` | Original accessible contact + WhatsApp form |
| Footer | `Footer.tsx` | `Footer.tsx` | Original light-theme footer |
| Chat Widget | `ChatAssistant.tsx` | `ChatAssistant.tsx` | Synced light-theme assistant |

## Preserved Verbatim Personal Content
- **Display Name:** Vineel Bavisetti
- **Full Name:** Bavisetti Veera Ramakrishna Jogiyya
- **Brand / Venture:** Founder of VRK Solutions
- **Tagline:** Exploring AI, Creating Web Experiences
- **Bio:** Passionate Computer Engineering student at KIET Group of Institutions (Diploma in CME, 1st Year; 10th Grade: 65%). Editor, thumbnail designer, and AI tools researcher for X-Factor Company (founded by Rajesh Adapa). Python Programming Intern at CodSoft & CodeAlpha.
- **Quick Stats:** `3+` Years, `5+` Technologies, `18+` Major Projects
- **Flagship Projects (4):**
  1. AI AgriGold – AI-Powered Smart Farming Assistant (Jan 2026 – Present)
  2. B2B E-Commerce Platform (Admin & User Panels) (Freelancing Project, 10,000+ daily users)
  3. Premium Car Travels — Fleet Booking Website (Freelancing Project)
  4. Real Estate Listings Website (Freelancing Project)
- **Technical Skills (5 categories):** Frontend (React, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Flutter), Backend (Node.js, REST API Design, Server-side Logic), Database (MongoDB, Supabase (PostgreSQL), Database Schema Design), Languages (Python, JavaScript, TypeScript, Java, Dart), Tools & Practices (Git, Agile/Scrum, Responsive Design, Performance Optimisation, API Integration)
- **Soft Skills (6):** Problem Solving, Teamwork, Creativity, Research, Communication, Critical Thinking
- **Certification:** Python Programming Internship — CodSoft (Aug 20, 2025 – Sep 20, 2025, ID: `26efef0`, 4 weeks virtual). Download link preserved: `/certificates/codealpha-internship-certificate.pdf` (flagged in report as mismatched filename for user follow-up).
- **Resume Asset:** `src/assets/resume.pdf.asset.json` (`/__l5e/assets-v1/...` — preserved as-is; flagged for local hosting outside Lovable).
- **Freelancing Services (no pricing displayed):** Web Development, Python Development, Full Stack Projects.
- **Contact Details:** Email `vineelbavisettiwork@gmail.com`, Phone/WhatsApp `+91 93988 45947`, LinkedIn `https://linkedin.com/in/vineel-bavisetti`, GitHub `https://github.com/bavisettivineel-tech`, Location `Andhra Pradesh, India`, IST (UTC +5:30), Response Time `Within 24 hours`.
- **Static Public Assets Preserved:** `public/python-projects/*.py` (6 scripts), `public/certificates/codealpha-internship-certificate.pdf`, `public/lovable-uploads/*`.
- **Uploaded Portrait:** `public/images/vineel-portrait-master.jpg` (master preserved) + alpha-matted cutout `public/images/vineel-portrait-cutout.png` / `.webp`.
