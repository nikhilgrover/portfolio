export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'Real-Time Telemetry' | 'Mobile & iOS' | 'Distributed Systems' | 'IoT & Hardware' | 'Audio & AI';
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
