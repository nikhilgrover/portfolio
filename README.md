# Nikhil Grover • Senior & Staff Software Engineer Portfolio 🚀

Personal engineering portfolio, interactive resume, and systems architecture showcase for **Nikhil Grover** (Senior Software Engineer & Distributed Systems Architect).

Built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS**, optimized for global CDN edge deployment via **Firebase Hosting**.

---

## ✨ Key Features

- 🖥️ **Interactive Systems CLI Terminal**:
  - Embedded developer terminal (accessible by pressing `~` / backtick or clicking the `CLI` button in the navigation bar).
  - Supports commands: `about`, `projects`, `skills`, `experience`, `contact`, `status`, `clear`, and `sudo`.
  - Arrow key history traversal and full window controls (maximize, minimize, close).
- 🛠️ **Featured Engineering Showcase**:
  - Highlights production systems, interactive tools, edge infrastructure, and embedded hardware builds:
    - **DialForge** (`dialforge`): Custom watch builder & mechanical compatibility engine with 2D visualizer, Firestore price scanner, and GCP monitoring.
    - **Fantasy Football Simulator & Monte Carlo Strategy Lab** (`fantasy-football-simulator`): 15-round snake draft room & 500-season H2H strategy benchmark engine with Box-Muller scoring variance.
    - **Raspberry Pi 4 GitOps Edge Homelab** (`pi-homelab`): Declarative Docker Compose stack with Caddy reverse proxy, AdGuard Home DNS sinkhole, Uptime Kuma, Dozzle, and Homepage.
    - **Spotify Car Thing DeskThing & BridgeThing Kiosk** (`car-thing-deskthing`): Universal media controller, macOS hardware macro pad, and 800×480 IPS weather/MTA kiosk on BridgeThing Linux.
    - **Kindle 11th Gen E-Ink Weather & Transit Station** (`kindle-weather-display`): 300 PPI E-Ink weather & transit dashboard with strict ES5 Firebase kiosk and native `eips` / `rtcwake` framebuffer daemon.
    - **DocuCraft PDF** (`md-to-pdf`): Split-screen Markdown-to-PDF studio and headless Puppeteer CLI for vector resumes, HLDs, and RFCs.
    - **MTA Real-Time GTFS Telemetry & Overhead Sign** (`mta-feed`): Official MTA GTFS-Realtime Protocol Buffers stream decoder with 88.8% payload compression and rotating LED matrix sign.
    - **PulseVoice: Streaming Speech-to-Text** (`voice-dictation`): 16kHz mono PCM streaming ASR with WebSockets, VAD ring buffers, and Redis 7 Streams.
- 📄 **Interactive & Print-Ready Resume**:
  - Detailed chronological career history with bolded impact metrics.
  - One-click **"Print / Save as PDF"** button with custom print stylesheet (`@media print`) that formats an elegant, clutter-free printable document.
- ⚡ **Tech Arsenal Matrix**:
  - Categorized breakdown across Backend Languages (Go, Java, TypeScript, Kotlin, Python), Real-Time & Streaming, Cloud/DevOps, Databases, and Frontend.
- 📬 **Direct Contact & Curl Snippet**:
  - Click-to-copy curl command snippet (`curl -s .../profile.json | jq .`) and instant email copy with toast confirmation.
- 🧩 **Zero-Friction Content Editing**:
  - All data is cleanly separated in typed data files under `src/data/` for rapid updates.

---

## 📁 Project Structure

```
portfolio/
├── firebase.json               # Firebase Hosting configuration & SPA rewrites
├── .firebaserc                 # Firebase project mapping
├── index.html                  # HTML entry point with metadata
├── package.json                # Dependencies, scripts, and firebase-tools
├── vite.config.ts              # Vite configuration with Tailwind CSS plugin
├── tsconfig.json               # Strict TypeScript configuration
├── public/
│   └── profile.json            # Public JSON profile endpoint
└── src/
    ├── main.tsx                # React DOM root mounting
    ├── App.tsx                 # Root component and keyboard shortcuts
    ├── index.css               # Tailwind imports, typography, and print rules
    ├── data/
    │   ├── profileData.ts      # Bio, headline, stats, social links
    │   ├── projectsData.ts     # Detailed project descriptions and metrics
    │   ├── resumeData.ts       # Work experience, education, competencies
    │   └── skillsData.ts       # Categorized technical skills matrix
    └── components/
        ├── Navbar.tsx          # Navigation header with CLI trigger
        ├── Hero.tsx            # Introduction, status pill, curl snippet
        ├── ProjectsSection.tsx # Filterable project showcase cards
        ├── ResumeSection.tsx   # Interactive career timeline & print PDF
        ├── SkillsSection.tsx   # Technical capability cards
        ├── TerminalModal.tsx   # Interactive developer CLI terminal
        ├── ContactSection.tsx  # Get-in-touch card with copy-to-clipboard
        ├── Footer.tsx          # Copyright, branding, and scroll-to-top
        └── SocialIcons.tsx     # SVG icons for GitHub, LinkedIn
```

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build
```bash
npm run build
npm run preview
```

---

## 🌐 Deploy to Firebase Hosting

This repository is pre-configured with `firebase.json` for immediate deployment to Firebase Hosting.

### 1. Log in to Firebase (one-time setup)
```bash
npx firebase login
```

### 2. Connect Your Firebase Project
```bash
npx firebase use --add
```
*(Or specify your existing Firebase Project ID directly: `npx firebase use <your-project-id>`)*

### 3. Build & Deploy
```bash
npm run deploy
```
Your website will be live globally on Google's CDN with free SSL:
`https://<your-project-id>.web.app`

---

## ✏️ How to Customize Your Content

All website content is managed in simple, typed TypeScript files:
- **Bio, Headline & Links**: Edit [`src/data/profileData.ts`](src/data/profileData.ts)
- **Projects & Highlights**: Edit [`src/data/projectsData.ts`](src/data/projectsData.ts)
- **Work Experience & Education**: Edit [`src/data/resumeData.ts`](src/data/resumeData.ts)
- **Technical Skills**: Edit [`src/data/skillsData.ts`](src/data/skillsData.ts)

---

## 📜 License

MIT License. Designed & engineered by Nikhil Grover.
