export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Full-time' | 'Contract' | 'Open Source';
  description: string;
  achievements: string[];
  skills: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  honors?: string;
}

export interface ResumeData {
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  competencies: string[];
}

export const RESUME_DATA: ResumeData = {
  summary: "Senior Software Engineer and Systems Architect with 8+ years of experience engineering high-concurrency distributed systems, real-time data pipelines, and low-latency streaming infrastructure. Proven track record architecting event-driven backends handling millions of events daily with sub-50ms latency, designing resilient edge delivery systems, and driving senior-level system design standards.",
  
  competencies: [
    "Distributed Systems Architecture",
    "Real-Time Streaming & Telemetry (WebSockets, WebRTC, Redis Streams)",
    "High-Throughput Microservices (Go, Java, Node.js/TypeScript)",
    "Binary Serialization & Compression (Protocol Buffers, FlatBuffers)",
    "Edge Delivery & Caching (CDN, Nginx, CloudFront, Firebase)",
    "Concurrency Primitives & Lock-Free Data Structures",
    "Staff-Level System Design & Architectural Governance"
  ],

  experience: [
    {
      id: "exp-1",
      role: "Senior Distributed Systems Engineer",
      company: "Distributed Tech & Real-Time Infrastructure",
      location: "New York, NY",
      period: "2022 — Present",
      type: "Full-time",
      description: "Leading the architecture and execution of high-throughput real-time telemetry platforms, streaming audio ingestion pipelines, and event-driven distributed backends.",
      achievements: [
        "Architected an end-to-end real-time transit telemetry platform processing live GTFS-Realtime Protocol Buffer streams for 496 subway station platforms, achieving 88.8% payload size reduction compared to JSON REST alternatives.",
        "Engineered PulseVoice, a low-latency speech streaming platform combining client-side circular ring buffers, Voice Activity Detection (VAD), and Redis 7 Streams with sub-50ms glass-to-glass latency.",
        "Designed edge routing topology utilizing Nginx reverse proxies and CloudFront edge CDN to coalesce 30s wayside sensor polling, maintaining O(1) origin load under heavy concurrent user spikes.",
        "Mentored junior and mid-level engineers on distributed systems fundamentals, thread-safe memory models, and Staff-level System Design Interview (SDI) preparation."
      ],
      skills: ["Go", "TypeScript", "Node.js", "Redis 7 Streams", "WebSockets", "Protocol Buffers", "Docker", "Nginx", "Firebase"]
    },
    {
      id: "exp-2",
      role: "Software Engineer — Backend & Real-Time Platforms",
      company: "Enterprise Cloud Platforms",
      location: "New York, NY",
      period: "2019 — 2022",
      type: "Full-time",
      description: "Designed and scaled backend microservices, pub/sub messaging infrastructure, and real-time collaborative applications for distributed enterprise customers.",
      achievements: [
        "Built and scaled distributed WebSocket messaging gateway supporting 10,000+ concurrent connections per instance with Redis Pub/Sub multi-node message fanout.",
        "Implemented high-throughput Token Bucket and Sliding Window rate limiting algorithms alongside lock-striped TTL caches, sustaining over 1M ops/second with sub-microsecond latency.",
        "Refactored relational storage pipelines to utilize SQLite Write-Ahead Logging (WAL) and PostgreSQL connection pools, reducing database lock contention by 65%.",
        "Pioneered automated end-to-end integration test harnesses verifying binary stream synchronization, synthetic 440Hz tone simulation, and network backoff jitter."
      ],
      skills: ["Java", "Kotlin", "Go", "PostgreSQL", "Redis Pub/Sub", "AWS (EC2, S3, CloudFront)", "Docker", "RESTful APIs"]
    },
    {
      id: "exp-3",
      role: "Software Engineer — Systems & Applications",
      company: "Digital Systems Solutions",
      location: "New York, NY",
      period: "2017 — 2019",
      type: "Full-time",
      description: "Developed customer-facing web applications, internal tooling, and IoT hardware integration prototypes.",
      achievements: [
        "Engineered physical LED matrix arrivals display on Adafruit MatrixPortal M4 hardware using CircuitPython, delivering real-time transit alerts within strict 192KB micro-controller memory limits.",
        "Delivered responsive Single Page Applications (SPAs) with modern React, TypeScript, and Tailwind CSS, achieving 98+ Lighthouse performance scores.",
        "Automated CI/CD pipelines with GitHub Actions, reducing release cycle deployment times from 45 minutes to under 5 minutes."
      ],
      skills: ["Python", "JavaScript", "React", "CircuitPython", "Git", "Linux / Unix", "CI/CD"]
    }
  ],

  education: [
    {
      institution: "State University of New York",
      degree: "Bachelor of Science in Computer Science",
      period: "2013 — 2017",
      location: "New York, USA",
      honors: "Dean's List • Focus in Distributed Systems & Operating Systems"
    }
  ]
};
