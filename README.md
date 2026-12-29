# Absolute Solution Engineering Pte. Ltd.

Official web application for **Absolute Solution Engineering Pte. Ltd.** (`Reg. No: 202349696G`), providing commercial, industrial, and residential **Plumbing & Electrical Services** in Singapore.

---

## Company & Contact Details

- **Company**: Absolute Solution Engineering Pte. Ltd.
- **Registration No.**: `202349696G`
- **Operation Manager**: Venkat
- **Phone / WhatsApp**: `+65 8120 2153`
- **Email**: `abssolution.vsj@gmail.com`
- **Office Address**: `68 Circular Road #02-01, Singapore 049422`

---

## Features

- **Plumbing & Electrical Services**: Dedicated service showcase covering DB box upgrades, rewiring, three-phase industrial systems, pipe installation, leak detection, choke clearing, water heaters, and booster pumps.
- **Interactive Load Estimator**: Estimate peak demand (Amps) and recommended panel capacity on the Services page.
- **Direct WhatsApp & Email Dispatch**: Quote modal, Contact page, Home inquiry form, and 24/7 Emergency page dispatch directly via WhatsApp (`+65 8120 2153`) or Email (`abssolution.vsj@gmail.com`).
- **Cyber UI & Lighting Effects**:
  - Interactive cyber-particle canvas background (`ElectricBackground`) with mouse and touch support.
  - Dual neon theme switcher (Electric Blue / Electric Orange).
  - Clean corporate top bar and glowing navbar with animated cyber lighting sweeps.
  - **Mobile Bottom Bar** with quick access to `Home`, `Services`, `Projects`, `SOS`, an expandable `Sections & Features` sheet, and a floating side **Quote** & **WhatsApp** action.
- **Multi-Page Experience**: Home, About, Services, Projects (with category filters & before/after slider), Gallery (lightbox), Testimonials, Careers, Contact, and 24/7 Emergency Dispatch.

---

## Tech Stack

- **Framework**: React 18 + Vite 5
- **Styling**: Tailwind CSS 3 + custom neon/cyber animations
- **Animations & Motion**: Framer Motion, GSAP, Lenis smooth scrolling
- **Icons**: Lucide React

---

## Project Structure

```text
d:\ELE\
├── index.html
├── package.json
├── public/
│   └── images/
│       ├── manager/       # Manager portrait photos
│       ├── services/      # Plumbing & electrical service photos
│       ├── projects/      # Completed project photos
│       └── gallery/       # Installation & field gallery photos
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── BackToTop.jsx
    │   ├── CustomCursor.jsx
    │   ├── ElectricBackground.jsx
    │   ├── FloatingWhatsApp.jsx
    │   ├── Footer.jsx
    │   ├── GetQuoteModal.jsx
    │   ├── MobileBottomBar.jsx
    │   ├── Navbar.jsx
    │   └── SkeletonLoader.jsx
    └── pages/
        ├── About.jsx
        ├── Careers.jsx
        ├── Contact.jsx
        ├── Emergency.jsx
        ├── Gallery.jsx
        ├── Home.jsx
        ├── Projects.jsx
        ├── Services.jsx
        └── Testimonials.jsx
```

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Development

```bash
npm install
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

---

## Replacing Images

1. Place your photos inside `public/images/` under the appropriate subfolder (`manager/`, `services/`, `projects/`, or `gallery/`).
2. Reference them using root-relative paths (for example, `/images/manager/venkat.jpg`).
3. Update the image paths in `src/pages/Home.jsx`, `src/pages/About.jsx`, `src/pages/Contact.jsx`, `src/pages/Projects.jsx`, or `src/pages/Gallery.jsx`.
