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
    title: "Programming Languages",
    skills: [
      { name: "Java", level: "Expert", years: "9 yrs", description: "JVM internals, concurrency, Spring, microservices, Brazil" },
      { name: "Python", level: "Expert", years: "8 yrs", description: "Backend APIs, AI workflows, PyTest, CircuitPython hardware" },
      { name: "Swift / SwiftUI", level: "Advanced", years: "4 yrs", description: "SwiftUI, ARKit, RealityKit, CoreNFC, Screen Time API, TestFlight" },
      { name: "TypeScript / Node.js", level: "Expert", years: "7 yrs", description: "Full stack web & mobile, asynchronous runtimes, type safety" },
      { name: "Kotlin", level: "Advanced", years: "4 yrs", description: "Coroutines, Android / Halo platforms, MockK unit testing" },
      { name: "Rust", level: "Proficient", years: "2 yrs", description: "Memory-safe systems programming, Kuiper device firmware" },
      { name: "Go", level: "Advanced", years: "4 yrs", description: "Goroutines, channels, high-throughput network daemons" },
      { name: "SQL", level: "Expert", years: "8 yrs", description: "Relational query optimization, schema migration, index tuning" }
    ]
  },
  {
    title: "Mobile, Web & Frontend Architecture",
    skills: [
      { name: "SwiftUI & Apple Frameworks", level: "Advanced", years: "4 yrs", description: "CoreNFC, Screen Time / ManagedSettings, ARKit, RealityKit" },
      { name: "React Native", level: "Expert", years: "5 yrs", description: "Cross-platform mobile architecture, Amazon Halo health dashboard" },
      { name: "React 19 & Vite", level: "Expert", years: "7 yrs", description: "Modern React architecture, hooks, concurrent rendering" },
      { name: "Tailwind CSS", level: "Expert", years: "5 yrs", description: "Modern utility styling, dark mode interfaces, responsive layouts" },
      { name: "Web Audio API", level: "Advanced", years: "3 yrs", description: "Real-time synthetic chimes, audio synthesis nodes" }
    ]
  },
  {
    title: "Cloud Infrastructure & DevOps",
    skills: [
      { name: "AWS (CDK, ECS, S3)", level: "Expert", years: "7 yrs", description: "Infrastructure as Code (CDK), ECS containers, S3 experimentation" },
      { name: "Docker & Compose", level: "Expert", years: "7 yrs", description: "Multi-stage builds, container isolation, Pi 4 GitOps homelab" },
      { name: "Firebase (Hosting & Firestore)", level: "Expert", years: "5 yrs", description: "Global edge CDN, Firestore catalog sync, SPA rewrites, SSL" },
      { name: "Jenkins & CI/CD", level: "Expert", years: "6 yrs", description: "Automated pipelines, build validation, deployment automation" },
      { name: "Brazil (Amazon Build System)", level: "Expert", years: "4 yrs", description: "Amazon internal package management, deployments, build pipelines" }
    ]
  },
  {
    title: "Distributed Messaging & Telemetry",
    skills: [
      { name: "Kafka & Akka Streams", level: "Advanced", years: "4 yrs", description: "Cisco WebEx signaling, stream processing, Brexit data obfuscation" },
      { name: "Protocol Buffers", level: "Advanced", years: "4 yrs", description: "MTA GTFS-Realtime binary wire decoding, schema efficiency" },
      { name: "Redis Streams & Pub/Sub", level: "Advanced", years: "5 yrs", description: "Low-latency stream fanout, consumer groups, cache invalidation" },
      { name: "WebSockets", level: "Expert", years: "6 yrs", description: "Bidirectional framing, connection lifecycle, sub-50ms glass-to-glass" }
    ]
  },
  {
    title: "AI, Testing & Developer Tooling",
    skills: [
      { name: "Claude & Kiro", level: "Expert", years: "2 yrs", description: "Generative AI workflow automation, 95% ops ticket reduction" },
      { name: "Jest & PyTest", level: "Expert", years: "7 yrs", description: "Comprehensive test suites, mocking, automated code coverage" },
      { name: "JUnit & MockK", level: "Expert", years: "8 yrs", description: "Unit & integration test suites across JVM and Kotlin services" },
      { name: "Xcode & TestFlight", level: "Advanced", years: "4 yrs", description: "iOS app lifecycle, testing distributions, provisioning profiles" },
      { name: "Shell / Bash", level: "Expert", years: "9 yrs", description: "Automation scripting, CLI tooling, Linux system diagnostics" }
    ]
  }
];
