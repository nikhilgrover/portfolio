export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    level: 'Expert' | 'Advanced' | 'Proficient';
    years: string;
    description?: string;
  }[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Backend & Systems Languages",
    skills: [
      { name: "Go (Golang)", level: "Advanced", years: "5+ yrs", description: "Goroutines, channels, low-latency network servers" },
      { name: "Java", level: "Expert", years: "8+ yrs", description: "JVM internals, concurrency, lock striping, Spring Boot" },
      { name: "TypeScript / Node.js", level: "Expert", years: "7+ yrs", description: "Event loop, streams, Express, Fastify, type safety" },
      { name: "Kotlin", level: "Advanced", years: "4+ yrs", description: "Coroutines, functional patterns, Android & backend" },
      { name: "Python", level: "Advanced", years: "6+ yrs", description: "Data scripting, CircuitPython/IoT, FastAPI, PyTorch" },
      { name: "SQL", level: "Expert", years: "8+ yrs", description: "Complex indexing, query plans, WAL tuning" }
    ]
  },
  {
    title: "Real-Time & Distributed Systems",
    skills: [
      { name: "WebSockets", level: "Expert", years: "6+ yrs", description: "Binary frames, connection heartbeats, connection scaling" },
      { name: "WebRTC & Audio", level: "Advanced", years: "3+ yrs", description: "16kHz PCM streaming, VAD algorithms, ring buffers" },
      { name: "Redis Streams & Pub/Sub", level: "Expert", years: "5+ yrs", description: "Consumer groups, stream fanout, distributed locks" },
      { name: "Protocol Buffers", level: "Advanced", years: "4+ yrs", description: "Binary proto3, varint serialization, wire efficiency" },
      { name: "Event-Driven Architecture", level: "Expert", years: "6+ yrs", description: "Idempotency, at-least-once delivery, dead-letter queues" },
      { name: "Rate Limiting & Caches", level: "Expert", years: "6+ yrs", description: "Token Bucket, Sliding Window, lock-striped LRU/TTL" }
    ]
  },
  {
    title: "Cloud, Containers & Infrastructure",
    skills: [
      { name: "Docker & Compose", level: "Expert", years: "7+ yrs", description: "Multi-stage builds, container networks, volume optimization" },
      { name: "Kubernetes", level: "Advanced", years: "4+ yrs", description: "Deployments, services, ingress, rolling updates" },
      { name: "AWS", level: "Advanced", years: "6+ yrs", description: "EC2, S3, CloudFront, ECS, Route 53, IAM" },
      { name: "Firebase Hosting", level: "Expert", years: "5+ yrs", description: "Global SSD CDN, SPA rewrites, automated SSL" },
      { name: "Nginx", level: "Advanced", years: "5+ yrs", description: "Reverse proxying, WebSocket upgrades, edge caching" },
      { name: "CI/CD & GitHub Actions", level: "Expert", years: "6+ yrs", description: "Automated test suites, security scans, automated releases" }
    ]
  },
  {
    title: "Databases & Storage",
    skills: [
      { name: "PostgreSQL", level: "Expert", years: "7+ yrs", description: "ACID transactions, JSONB, connection pooling, replication" },
      { name: "Redis", level: "Expert", years: "7+ yrs", description: "In-memory caching, hyperloglog, bitfields, persistence" },
      { name: "SQLite (WAL Mode)", level: "Advanced", years: "5+ yrs", description: "Embedded low-latency ACID, concurrency tuning" },
      { name: "DynamoDB", level: "Advanced", years: "4+ yrs", description: "Single-table design, partition keys, global secondary indexes" }
    ]
  },
  {
    title: "Frontend & Web Technologies",
    skills: [
      { name: "React 19", level: "Expert", years: "7+ yrs", description: "Hooks, concurrent rendering, state management, memoization" },
      { name: "Tailwind CSS", level: "Expert", years: "5+ yrs", description: "Utility-first design, responsive layouts, dark theme" },
      { name: "Vite", level: "Expert", years: "4+ yrs", description: "Rollup bundling, HMR, asset optimization" },
      { name: "Web Audio API", level: "Advanced", years: "3+ yrs", description: "Oscillators, gain nodes, audio context synthesis" }
    ]
  }
];
