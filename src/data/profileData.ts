export interface Profile {
  name: string;
  role: string;
  headline: string;
  bio: string;
  aboutLong: string[];
  location: string;
  email: string;
  github: string;
  githubUsername: string;
  linkedin: string;
  status: string;
  stats: { label: string; value: string; helper?: string }[];
}

export const PROFILE: Profile = {
  name: "Nikhil Grover",
  role: "Senior & Staff Software Engineer",
  headline: "Distributed Systems Architect & Real-Time Telemetry Engineer",
  bio: "Architecting high-concurrency distributed systems, real-time audio and transit telemetry pipelines, and resilient event-driven architectures.",
  aboutLong: [
    "I am a Senior Software Engineer with a deep passion for distributed architectures, low-latency streaming protocols, and high-performance engineering. Over the course of my career, I've designed and delivered mission-critical systems that scale to millions of concurrent requests while maintaining strict reliability and sub-second SLAs.",
    "My recent work focuses on real-time data pipelines—from binary Protocol Buffer ingestion across all 496 NYC subway platforms, to distributed voice dictation architectures powered by Redis 7 Streams, WebSockets, and VAD ring buffers.",
    "I thrive at the intersection of systems architecture, operational excellence, and developer experience. When I am not building distributed backends, I enjoy creating authentic hardware IoT displays and interactive web experiences."
  ],
  location: "New York, NY",
  email: "nikhil_ihs@hotmail.com",
  github: "https://github.com/nikhilgrover",
  githubUsername: "nikhilgrover",
  linkedin: "https://linkedin.com/in/nikhil-grover",
  status: "Open to Senior / Staff Engineering Roles",
  stats: [
    { label: "Engineering Experience", value: "8+ Yrs", helper: "Full lifecycle delivery" },
    { label: "Telemetry Latency", value: "< 50ms", helper: "Real-time edge streams" },
    { label: "MTA Feed Coverage", value: "496", helper: "Platforms tracked in real time" },
    { label: "Architecture Prototypes", value: "5+", helper: "Distributed reference stacks" }
  ]
};
