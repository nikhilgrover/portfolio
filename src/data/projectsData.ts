export interface Project {
  id: string;
  title: string;
  tagline: string;
  category:
    | 'Full-Stack & Tools'
    | 'IoT & Hardware'
    | 'Infrastructure & DevOps'
    | 'Real-Time Telemetry'
    | 'Mobile & iOS'
    | 'Distributed Systems'
    | 'Audio & AI';
  description: string;
  architectureHighlights: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  metrics: { label: string; value: string }[];
}

export const PROJECTS: Project[] = [
  {
    id: "dialforge",
    title: "DialForge: Custom Watch Builder & Compatibility Engine",
    tagline: "Horologically accurate custom watch configurator with mechanical rule validation, 2D visualizer & automated price scanner",
    category: "Full-Stack & Tools",
    description: "An open-source custom watchmaking platform inspired by PC Part Picker that guides builders across 7 mechanical and quartz calibers (Seiko NH34/NH35/NH36/NH38, PT5000, VH31, Ronda 515) with real-time mechanical compatibility validation. Combines a concentric animated 2D watch visualizer, 3-tier vendor sourcing matrix, Markdown BOM exports, base64 URL build sharing, and a Cloud Firestore price-scanning pipeline.",
    architectureHighlights: [
      "Real-time mechanical rule engine validating pinion arbor diameters, NH34 GMT 5.70mm crystal clearance, crown/dial-feet geometry, ghost-date clicks, and 1-click casing spacer fixes.",
      "Interactive 2D concentric WatchCanvas rendering live sweeping or ticking hands and flippable exhibition caseback views for decorated rotors and quartz shields.",
      "Zero-cost Cloud Firestore catalog synced every 6 hours by a headless GitHub Actions supplier scanner with structured Google Cloud Logging telemetry and SLA-breach alerting.",
      "Unified TypeScript deployment pipeline targeting Firebase Hosting with immutable asset caching, 15%+ deal badging, and automated Nodemailer scan summary reports."
    ],
    technologies: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Firebase Firestore", "Firebase Hosting", "GitHub Actions", "GCP Monitoring"],
    githubUrl: "https://github.com/nikhilgrover/dialforge",
    liveUrl: "https://dial-forge.web.app",
    featured: true,
    metrics: [
      { label: "Calibers Supported", value: "7 Movements" },
      { label: "Catalog Sync", value: "6h CI Cron" },
      { label: "Vendor Sourcing", value: "3 Vetted Tiers" }
    ]
  },
  {
    id: "fantasy-football-simulator",
    title: "Fantasy Football Simulator & Monte Carlo Strategy Lab",
    tagline: "Interactive 15-round snake draft engine and 500-season Monte Carlo H2H strategy benchmark suite",
    category: "Full-Stack & Tools",
    description: "A high-performance fantasy football drafting simulator and full 14-week head-to-head season engine built for evaluating draft philosophies under realistic scoring variance. Pairs an interactive 8/10/12-team snake draft room across Standard, Half-PPR, and Full-PPR formats with a Monte Carlo lab that benchmarks 6 strategies across up to 500 complete simulated seasons.",
    architectureHighlights: [
      "Models weekly scoring variance using Box-Muller Gaussian transforms calibrated with position-specific standard deviations for boom/bust receivers and steady-floor backs.",
      "Monte Carlo strategy lab benchmarking Hero RB, Zero RB, Robust RB, BPA, Elite QB Early, and Elite TE Early across 25–500 seasons with championship and playoff qualification rates.",
      "Automated weekly start/sit lineup optimizer enforcing NFL bye weeks, balanced round-robin 14-week schedule generation, and Weeks 15–16 single-elimination playoffs.",
      "Strict TypeScript architecture with 194+ player projections and multi-year historical stats, rookie filtering, expandable starter-vs-starter box scores, and Firebase Hosting."
    ],
    technologies: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Monte Carlo Sim", "Box-Muller Math", "Firebase Hosting", "Oxlint"],
    githubUrl: "https://github.com/nikhilgrover/fantasy-football-simulator",
    liveUrl: "https://fantasy-football-sim.web.app",
    featured: true,
    metrics: [
      { label: "Monte Carlo Runs", value: "Up to 500 Seasons" },
      { label: "Player Database", value: "194+ Players" },
      { label: "Draft Strategies", value: "6 Benchmarks" }
    ]
  },
  {
    id: "pi-homelab",
    title: "Raspberry Pi 4 GitOps Edge Homelab",
    tagline: "Declarative Docker Compose homelab stack with Caddy TLS, AdGuard DNS sinkhole & full observability",
    category: "Infrastructure & DevOps",
    description: "A production-grade, declarative GitOps homelab infrastructure engineered for a Raspberry Pi 4 (256 GB). Consolidates local edge reverse proxying, network-wide DNS ad and telemetry blocking, real-time container log streaming, uptime alerting, and a unified service portal managed through idempotent Makefile and rsync workflows.",
    architectureHighlights: [
      "Orchestrates 5 containerized services over an isolated Docker bridge network: Caddy 2 reverse proxy, AdGuard Home DNS sinkhole, Homepage dashboard, Uptime Kuma, and Dozzle.",
      "Automated SSH provisioning and bootstrap scripts applying Linux kernel microSD endurance tuning (vm.swappiness=10) and bounded Docker log rotation.",
      "Makefile-driven GitOps CLI (copy-key, bootstrap, sync, deploy, status, logs) enabling repeatable remote rollouts and live CPU/memory/container diagnostics.",
      "Central ecosystem hub monitoring the Kindle Weather Display 24/7 via Uptime Kuma and exposing live host metrics to the Car Thing DeskThing companion."
    ],
    technologies: ["Docker Compose", "Caddy", "AdGuard Home", "Uptime Kuma", "Dozzle", "Homepage", "Bash / Makefile", "Raspberry Pi OS"],
    githubUrl: "https://github.com/nikhilgrover/pi-homelab",
    featured: true,
    metrics: [
      { label: "Stack Services", value: "5 Containers" },
      { label: "DNS Protection", value: "Network-Wide" },
      { label: "Deployment Model", value: "GitOps Makefile" }
    ]
  },
  {
    id: "car-thing-deskthing",
    title: "Spotify Car Thing DeskThing & BridgeThing Kiosk",
    tagline: "Repurposed Superbird hardware transformed into a desktop media controller, macro pad & 800×480 IPS kiosk",
    category: "IoT & Hardware",
    description: "Transforms discontinued Spotify Car Thing (Superbird) hardware running BridgeThing mainline Linux into a high-utility desktop companion. Combines universal media playback controls, tactile rotary dial and hardware preset macOS macros, and a live 800×480 IPS dashboard displaying Brooklyn weather and real-time NYC MTA subway arrivals.",
    architectureHighlights: [
      "Integrates @bridgething/client SDK for universal track metadata, album art, progress scrubbing, and playback controls across Spotify, YouTube, Apple Music, and Podcasts.",
      "Maps the aluminum rotary dial, 4 hardware top preset buttons, and capacitive touchscreen keys to a local Node.js/Express macOS companion server executing AppleScript macros.",
      "Custom esbuild and archiver packager bundling assets for Chromium 100+ cast_shell into an installable WebUSB/WebBluetooth BridgeThing zip package.",
      "Renders real-time Open-Meteo Brooklyn weather and Atlantic Av–Barclays Ctr NYC MTA subway status on the 3.97-inch 60Hz IPS touchscreen."
    ],
    technologies: ["JavaScript", "Node.js", "Express", "@bridgething/client", "esbuild", "AppleScript", "Embedded Linux", "WebUSB"],
    githubUrl: "https://github.com/nikhilgrover/car-thing-deskthing",
    featured: true,
    metrics: [
      { label: "Display Panel", value: "800×480 IPS 60Hz" },
      { label: "Hardware Inputs", value: "Dial + 4 Presets" },
      { label: "Target Runtime", value: "BridgeThing Linux" }
    ]
  },
  {
    id: "kindle-weather-display",
    title: "Kindle 11th Gen E-Ink Weather & Transit Station",
    tagline: "300 PPI monochrome E-Ink weather, clock & MTA dashboard with ES5 web kiosk and native framebuffer daemon",
    category: "IoT & Hardware",
    description: "Converts an Amazon Kindle 11th Generation (6-inch 300 PPI E Ink Carta 1200, 1448×1072) into a dedicated high-contrast weather station, digital clock, and NYC MTA transit display. Engineered with dual deployment modes: a zero-jailbreak strict-ES5 Firebase web kiosk and a jailbroken native framebuffer renderer with hardware RTC deep-sleep power management.",
    architectureHighlights: [
      "Engineered the cloud web kiosk in strict ES5 without ES6/ES2017 APIs to ensure reliable rendering and auto-refresh on the legacy Kindle Experimental WebKit browser.",
      "Express and Puppeteer-Core backend rendering pixel-accurate 1448×1072 pure monochrome PNGs (/dashboard.png) with custom geometric SVG weather icons and Open-Meteo forecasts.",
      "Native Kindle shell daemon supporting USB-C continuous mode (60s updates) and hardware rtcwake deep-sleep cycles delivering 2–4 weeks of battery life via eips blitting.",
      "Includes automated macOS USB staging scripts alongside a complete LanguageBreak jailbreak guide and one-command GUI restore script."
    ],
    technologies: ["JavaScript (ES5)", "Node.js", "Express", "Puppeteer Core", "Firebase Hosting", "Open-Meteo API", "Shell / rtcwake", "E-Ink / eips"],
    githubUrl: "https://github.com/nikhilgrover/kindle-weather-display",
    liveUrl: "https://nikhil-kindle-weather.web.app",
    featured: true,
    metrics: [
      { label: "E-Ink Resolution", value: "1448×1072 300PPI" },
      { label: "Battery Autonomy", value: "2–4 Weeks (RTC)" },
      { label: "Access Modes", value: "ES5 Web + eips" }
    ]
  },
  {
    id: "md-to-pdf",
    title: "DocuCraft PDF: Markdown-to-PDF Studio & CLI",
    tagline: "Live split-screen GFM document studio & headless Puppeteer CLI for vector resumes, HLDs, and RFCs",
    category: "Full-Stack & Tools",
    description: "A high-fidelity Markdown-to-PDF converter and live split-screen studio engineered for generating crisp, ATS-friendly software engineering resumes, High-Level System Architecture specs (HLD), and RFC proposals. Pairs an interactive React 19 web studio with deterministic print pagination and a headless Puppeteer Node CLI for batch terminal rendering.",
    architectureHighlights: [
      "Generates selectable native vector PDFs via custom @media print pagination and jsPDF client export, eliminating fuzzy raster canvas artifacts and orphan header splits.",
      "Split-screen GitHub-Flavored Markdown editor powered by marked 15, highlight.js syntax highlighting, DOMPurify XSS sanitization, and visual <!-- pagebreak --> markers.",
      "Granular typography and layout controls supporting US Letter/A4 paper, 5mm–35mm margins, 6 curated font families, 7 accent themes, and 5 built-in engineering presets.",
      "Companion headless Node CLI (bin/cli.mjs) leveraging Puppeteer with automatic local browser detection and flag-driven formatting for terminal and CI conversions."
    ],
    technologies: ["React 19", "TypeScript", "Vite 6", "Tailwind CSS 4", "Puppeteer", "jsPDF", "marked", "DOMPurify"],
    githubUrl: "https://github.com/nikhilgrover/md-to-pdf",
    featured: true,
    metrics: [
      { label: "Output Fidelity", value: "Native Vector PDF" },
      { label: "Built-in Presets", value: "5 Eng Templates" },
      { label: "Execution Modes", value: "Web Studio + CLI" }
    ]
  },
  {
    id: "mta-feed",
    title: "NYC Subway Real-Time GTFS Telemetry & LED Sign",
    tagline: "Sub-second transit arrival tracker with authentic rotating LED platform countdown sign & firmware",
    category: "Real-Time Telemetry",
    description: "A production real-time NYC subway tracking platform ingesting official MTA General Transit Feed Specification (GTFS) and GTFS-Realtime Protocol Buffers across 496 station platforms. Replicates physical overhead LED matrix signs with authentic amber bloom, flip-page cycles, safety tickers, and synthesized Web Audio arrival chimes. Extended with CircuitPython firmware for physical home LED matrix displays.",
    architectureHighlights: [
      "Decodes binary Protocol Buffers directly in-browser using gtfs-realtime-bindings, achieving 88.8% payload compression over raw JSON (12KB vs 140KB).",
      "Dynamic line-sharding routing that only queries required feeds (e.g. gtfs-ace, gtfs-bdfm, gtfs-l) rather than monolithic 25MB system archives.",
      "12-second client-side TTL debouncing and clock-skew tolerance to handle subway wayside ATS transponder intervals.",
      "Engineered CircuitPython firmware to drive physical RGB LED matrix panels via Adafruit MatrixPortal M4 microcontrollers."
    ],
    technologies: ["React 19", "TypeScript", "Protocol Buffers", "Vite", "Tailwind CSS", "Firebase Hosting", "Web Audio API", "CircuitPython"],
    githubUrl: "https://github.com/nikhilgrover/mta-feed",
    liveUrl: "https://mta-feed.web.app",
    featured: true,
    metrics: [
      { label: "Station Coverage", value: "496 Platforms" },
      { label: "Bandwidth Reduction", value: "88.8% (Protobuf)" },
      { label: "Hardware Support", value: "MatrixPortal M4" }
    ]
  },
  {
    id: "deep-focus",
    title: "Deep Focus Mode: Physical NFC App Blocker",
    tagline: "Hardware-enforced doom-scrolling friction using Apple CoreNFC & Screen Time API",
    category: "Mobile & iOS",
    description: "An iOS application leveraging Apple's CoreNFC protocol and Screen Time API to establish a physical barrier against doom-scrolling. Tapping an NFC tag instantly locks distraction apps (TikTok, Instagram, etc.) at the operating system level, only re-enabling them upon another deliberate physical NFC tap.",
    architectureHighlights: [
      "Interfaces directly with Apple's CoreNFC framework to handle ISO 15693 and ISO 7816 NFC tag detection and payload verification.",
      "Leverages iOS Screen Time API (FamilyControls, ManagedSettings, and DeviceActivity) to shield applications at the system kernel level.",
      "Zero-cloud, privacy-first local architecture with biometric authentication fallback and cryptographic token validation.",
      "Constructed with declarative SwiftUI and Swift Concurrency (async/await, actors) for seamless, hitch-free hardware scans."
    ],
    technologies: ["Swift", "SwiftUI", "CoreNFC", "Screen Time API", "ManagedSettings", "DeviceActivity", "iOS"],
    featured: true,
    metrics: [
      { label: "Friction Model", value: "100% Physical NFC" },
      { label: "OS Shielding", value: "ManagedSettings API" },
      { label: "Privacy Model", value: "100% On-Device" }
    ]
  },
  {
    id: "amazon-ads-platform",
    title: "Amazon Sponsored Brands: Rufus AI & Segment Bidding",
    tagline: "Alexa for Shopping (Rufus) ad continuation, AI operational pipelines, and $50M segment bidding",
    category: "Distributed Systems",
    description: "Architectural lead initiatives across Amazon Sponsored Brands. Led cross-org engineering to integrate Alexa for Shopping into brand-forward top-of-search placements, built automated AI operational workflows that slashed ticket resolution by 95%, and implemented audience segment bidding contributing to $50M in revenue.",
    architectureHighlights: [
      "Integrated Alexa for Shopping conversational continuation within high-traffic top-of-search Sponsored Brand ads.",
      "Architected S3 configuration-based experimentation pipeline allowing line-item live updates to experimental ad placements in minutes.",
      "Engineered pre-built audience segment bidding engine for vendors/sellers, rolling out new-to-brand shopper targeting with 5-day SLA for new segments.",
      "Optimized recurring engineering operational workflows with generative AI (Claude, Kiro), reducing resolution times by 95%."
    ],
    technologies: ["Java", "Python", "AWS CDK", "TypeScript", "Amazon S3", "Claude", "Kiro", "Markdown"],
    featured: true,
    metrics: [
      { label: "Revenue Impact", value: "$50M Revenue" },
      { label: "Resolution Speedup", value: "95% Reduction" },
      { label: "Segment Onboarding", value: "≤ 5 Dev Days" }
    ]
  },
  {
    id: "project-kuiper-services",
    title: "Project Kuiper: Satellite eCommerce & Device APIs",
    tagline: "B2B2X ISP self-service onboarding & hardware firmware communication for LEO satellites",
    category: "IoT & Hardware",
    description: "Full stack and systems engineering for Amazon's Project Kuiper low Earth orbit satellite constellation. Rebuilt the global eCommerce and ISP onboarding strategy and developed low-level firmware communication APIs between Kuiper user terminals and client interfaces.",
    architectureHighlights: [
      "Rebuilt eCommerce and Networking service layers enabling B2B2X sales and self-service ISP onboarding.",
      "Designed and implemented robust firmware APIs bridging Kuiper satellite terminal hardware with mobile and web client interfaces.",
      "Created cross-organizational customer experience localization framework used across the entire Kuiper ecosystem.",
      "Built AR/3D satellite line-of-sight pointing prototypes using SwiftUI, ARKit, and RealityKit."
    ],
    technologies: ["SwiftUI", "ARKit", "RealityKit", "Rust", "Java", "TestFlight", "Embedded APIs"],
    featured: true,
    metrics: [
      { label: "Target Market", value: "Global ISPs & B2B2X" },
      { label: "Team Velocity", value: "1 CR / 1.5 Days" },
      { label: "Hardware Stack", value: "Satellite Terminal APIs" }
    ]
  },
  {
    id: "voice-dictation",
    title: "PulseVoice: Distributed Streaming Speech-to-Text",
    tagline: "Low-latency streaming ASR pipeline with WebSockets, VAD ring buffers, and Redis 7 Streams",
    category: "Audio & AI",
    description: "An enterprise-grade, distributed streaming voice dictation platform built as an architectural reference implementation for Senior and Staff System Design. Streams 16kHz mono PCM chunks through WebSocket edge gateways into Redis 7 Stream consumer groups with client-side Voice Activity Detection.",
    architectureHighlights: [
      "Client-side circular ring buffer (Float32Array) with RMS energy computation and silence hangover stabilization.",
      "Nginx reverse proxy enforcing HTTP/1.1 connection upgrade, sub-10ms buffer proxying, and distributed session sticky routing.",
      "Redis 7 Streams architecture for decoupled message ingestion, consumer group failover, and event fanout.",
      "Embedded SQLite with Write-Ahead Logging (WAL) and automated E2E synthetic 440Hz audio verification harness."
    ],
    technologies: ["Node.js", "Express", "Redis 7 Streams", "WebSockets", "Web Audio API", "Docker Compose", "Nginx", "SQLite WAL"],
    githubUrl: "https://github.com/nikhilgrover/voice-dictation",
    featured: true,
    metrics: [
      { label: "Audio Sampling", value: "16kHz Mono PCM" },
      { label: "Stream Latency", value: "< 50ms" },
      { label: "Buffer Window", value: "300ms Ring Buffer" }
    ]
  }
];
