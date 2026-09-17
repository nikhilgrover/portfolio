export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'Real-Time Telemetry' | 'Distributed Systems' | 'Audio & AI' | 'IoT & Hardware' | 'Algorithms';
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
    title: "MTA Real-Time GTFS Telemetry & Overhead Sign",
    tagline: "Sub-second transit arrival tracker with authentic rotating LED platform countdown sign",
    category: "Real-Time Telemetry",
    description: "A production real-time NYC subway tracking platform ingesting official MTA General Transit Feed Specification (GTFS) and GTFS-Realtime Protocol Buffers across 496 station platforms. Replicates physical overhead LED matrix signs with authentic amber bloom, flip-page cycles, safety tickers, and synthesized Web Audio arrival chimes.",
    architectureHighlights: [
      "Decodes binary Protocol Buffers directly in-browser using gtfs-realtime-bindings, achieving 88.8% payload compression over raw JSON (12KB vs 140KB).",
      "Dynamic line-sharding routing that only queries required feeds (e.g. gtfs-ace, gtfs-bdfm, gtfs-l) rather than monolithic 25MB system archives.",
      "12-second client-side TTL debouncing and clock-skew tolerance to handle subway wayside ATS transponder intervals.",
      "Deployed to Firebase Hosting CDN with zero-backend compute overhead and immutable asset caching."
    ],
    technologies: ["React 19", "TypeScript", "Protocol Buffers", "Vite", "Tailwind CSS", "Firebase Hosting", "Web Audio API"],
    githubUrl: "https://github.com/nikhilgrover/mta-feed",
    liveUrl: "https://mta-feed.web.app",
    featured: true,
    metrics: [
      { label: "Station Coverage", value: "496 Platforms" },
      { label: "Bandwidth Reduction", value: "88.8% (Protobuf)" },
      { label: "Polling Interval", value: "30s Wayside Cycle" }
    ]
  },
  {
    id: "voice-dictation",
    title: "PulseVoice: Distributed Streaming Speech-to-Text",
    tagline: "Low-latency streaming ASR pipeline with WebSockets, VAD ring buffers, and Redis 7 Streams",
    category: "Audio & AI",
    description: "An enterprise-grade, distributed streaming voice dictation platform built as an architectural reference implementation for Senior and Staff System Design Interviews. Streams 16kHz mono PCM chunks through WebSocket edge gateways into Redis 7 Stream consumer groups with client-side Voice Activity Detection.",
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
  },
  {
    id: "realtime-chat",
    title: "Distributed Real-Time Chat & Collaboration Engine",
    tagline: "High-concurrency messaging infrastructure with multi-room fanout and optimistic UI updates",
    category: "Distributed Systems",
    description: "A resilient distributed chat infrastructure engineered for high-concurrency real-time communication. Features sub-50ms message broadcast latency, Redis Pub/Sub cluster fanout, room isolation, distributed message de-duplication, and optimistic client-side message reconciliation.",
    architectureHighlights: [
      "Go/Node WebSocket gateway managing thousands of concurrent bidirectional connections with automatic heartbeat pings.",
      "Distributed Pub/Sub topic architecture partitioning channels across cluster nodes with zero message bleeding.",
      "Optimistic UI state machine providing instant local feedback while background delivery acks reconcile asynchronously.",
      "Graceful degradation with connection backoff retry queues and exponential reconnection jitter."
    ],
    technologies: ["Go", "Node.js", "WebSockets", "Redis Pub/Sub", "React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/nikhilgrover/realtime-chat",
    featured: true,
    metrics: [
      { label: "Broadcast Latency", value: "< 40ms" },
      { label: "Delivery Guarantees", value: "At-Least-Once" },
      { label: "Concurrency", value: "10k+ Connections" }
    ]
  },
  {
    id: "arrivals-board",
    title: "Adafruit MatrixPortal Transit Arrivals Board",
    tagline: "Embedded IoT hardware system rendering real-time transit telemetry on 64x32 RGB LED matrix",
    category: "IoT & Hardware",
    description: "Physical embedded hardware arrivals display built with CircuitPython and Adafruit MatrixPortal M4. Drives a physical 64x32 dual RGB LED panel suspended in real-world spaces, fetching live MTA and WMATA transit feeds with custom BDF bitmap font rasterization.",
    architectureHighlights: [
      "Custom MicroPython/CircuitPython memory management operating within strict 192KB micro-controller RAM limits.",
      "Bitmap font rendering engine with horizontal marquee scrolling for station announcements and live delay alerts.",
      "Dual transit network support covering both NYC Subway (MTA) and Washington D.C. Metro (WMATA).",
      "Wi-Fi power management and automated NTP clock synchronization across low-power cycles."
    ],
    technologies: ["CircuitPython", "MicroPython", "Adafruit MatrixPortal M4", "RGB LED Matrix", "REST APIs", "C/C++"],
    githubUrl: "https://github.com/nikhilgrover/arrivals-board",
    featured: false,
    metrics: [
      { label: "Hardware", value: "MatrixPortal M4" },
      { label: "Display", value: "64x32 RGB LED" },
      { label: "Networks", value: "MTA & WMATA" }
    ]
  },
  {
    id: "concurrency-engine",
    title: "High-Throughput Concurrency & Rate Limiting Engine",
    tagline: "Production-grade rate limiting algorithms and lock-striped TTL caches",
    category: "Algorithms",
    description: "A reference suite of high-throughput concurrent algorithms and distributed caching primitives designed for ultra-low latency system components. Includes thread-safe Token Bucket rate limiters, Sliding Window log counters, and lock-striped concurrent TTL caches.",
    architectureHighlights: [
      "Lock striping architecture dividing cache segments across 16 locks to minimize thread contention under heavy write load.",
      "Lock-free AtomicLong and CAS (Compare-And-Swap) operations for nanosecond-level rate token consumption.",
      "Background epoch-based expiration cleanup thread preventing memory leaks while eliminating read penalties.",
      "Comprehensive JMH benchmark verification proving sub-microsecond throughput across 64 concurrent threads."
    ],
    technologies: ["Java", "Concurrency Primitives", "Lock Striping", "JMH Benchmarks", "Atomic CAS"],
    githubUrl: "https://github.com/nikhilgrover/interview-prep",
    featured: false,
    metrics: [
      { label: "Throughput", value: "1M+ ops/sec" },
      { label: "Lock Contention", value: "< 2%" },
      { label: "Latency", value: "Sub-microsecond" }
    ]
  }
];
