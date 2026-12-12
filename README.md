# Mohit Yadav — Portfolio & S&M Industries

Personal portfolio of **Mohit Yadav** — B.Tech IT student at PSIT Kanpur (2023–2027), AI Developer & Full-Stack Engineer, and aspiring founder of **S&M INDUSTRIES**.

**Live Site (Vercel):** https://my2004.vercel.app/  
**GitHub Pages Mirror:** https://2k23it2311549-droid.github.io/MYCOMPANY/

<p align="center">
  <img src="public/images/portfolio-qr.png" alt="Portfolio QR Code" width="180" />
</p>

## Key Features & Effects

- **Indian Languages Preloader**: Cycles through 13 Indian language greetings (`नमस्ते`, `Hello`, `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ`, `નમસ્તે`, `নমস্কার`, `नमस्कार`, `வணக்கம்`, `నమస్కారం`, `ನಮಸ್ಕಾರ`, `നമസ്കാരം`, `ନମସ୍କାର`, `নমস্কাৰ`, `آداب`) and finishes with a bold Sanskrit **`नमो नमः`** before a curved SVG curtain reveal.
- **Smooth Scroll & Velocity Marquee**: Lenis inertia scrolling synced with GSAP `ScrollTrigger`, including an infinite marquee that reacts to scroll direction.
- **Magnetic Buttons & Liquid Fill**: Cursor-tracking magnetic pull physics with a rising circular fill animation on hover.
- **Cursor-Following Project Preview**: Hovering project rows animates a floating preview modal with AI-generated project visuals and a `View` cursor pill; clicking opens a full case-study modal.
- **Curved SVG Navigation Drawer & Footer**: Scroll-triggered floating hamburger button with a morphing SVG curve drawer, plus a footer with live **IST** local time and **S&M INDUSTRIES** vision card.
- **Background Audio Player**: Persistent spinning miniature disc player with smooth volume fade-in/out and mute toggle (`Sound On` by default, with automatic first-gesture unlock).
- **Direct Gmail Contact Form**: Delivers inquiries directly to `2k23.it2311549@gmail.com` via FormSubmit.
- **Multi-Page Experience**: Dedicated routes for `/` (Home), `/work` (Filterable List & Grid views), `/about` (Experience, Education, Skills & Achievements), and `/contact`.

## Tech Stack

- **Framework**: Next.js 15 (App Router, Static Export)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: GSAP + ScrollTrigger, Lenis
- **Icons**: Lucide React

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages auto-deploy workflow
├── public/
│   ├── audio/theme.mp3            # Background audio track
│   └── images/                    # Hero poster, portrait, QR code & AI project visuals
└── src/
    ├── app/
    │   ├── page.tsx               # Home page
    │   ├── work/page.tsx          # Filterable Work showcase (List & Grid)
    │   ├── about/page.tsx         # Bio, Vardhman Group internship, Education & Skills
    │   └── contact/page.tsx       # Direct-to-Gmail inquiry form
    ├── components/
    │   ├── AudioContext.tsx       # Persistent spinning disc audio player
    │   ├── Footer.tsx             # Curved footer with live IST clock
    │   ├── Header.tsx             # Navbar + curved SVG slide-out drawer
    │   ├── Magnetic.tsx           # GSAP magnetic cursor pull
    │   ├── Preloader.tsx          # Indian languages + Sanskrit preloader
    │   ├── ProjectDetailModal.tsx # Case-study modal
    │   ├── ProjectModal.tsx       # Cursor-following project preview
    │   ├── RoundedButton.tsx      # Magnetic button with rising fill
    │   ├── SmoothScroll.tsx       # Lenis + GSAP ScrollTrigger sync
    │   └── TransitionContext.tsx  # Full-screen route transition curtain
    └── data/
        └── portfolio.ts           # Profile, projects, education & highlights data
```

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Deployment

Every push to `main` automatically builds the static export (`./out` with `/MYCOMPANY` `basePath`) and deploys to **GitHub Pages** via `.github/workflows/deploy.yml`.
