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
  summary: "Full Stack Developer and Technical Lead with 9 years of professional engineering experience architecting high-scale consumer and enterprise systems at Amazon (Ads, Kuiper, Halo), Cisco, and T-Mobile. Proven track record leading cross-functional technical initiatives from AI chatbot ad integration and satellite network services to distributed backend microservices contributing $50M in revenue.",
  
  competencies: [
    "Full-Stack Web & Mobile Architecture (React Native, SwiftUI, TypeScript)",
    "Distributed Backend Microservices (Java, Python, AWS CDK, Kafka, Akka Streams)",
    "Generative AI & LLM Workflow Automation (Claude, Kiro, Prompt Engineering)",
    "Cloud Infrastructure & Experimentation Platforms (AWS S3, ECS, CloudFront)",
    "Embedded Systems, IoT & Real-Time Firmware (CircuitPython, CoreNFC, Screen Time API)",
    "Engineering Leadership, Mentorship & SCRUM Master (Agile/Sprint Optimization)"
  ],

  experience: [
    {
      id: "amazon-ads",
      role: "Software Engineer — Full Stack Developer & Technical Lead",
      company: "Amazon Ads (Sponsored Brands)",
      location: "New York, NY",
      period: "Dec 2024 — Present",
      type: "Full-time",
      description: "Technical Lead driving generative AI shopping integrations, multi-million dollar audience segment bidding, and experimentation infrastructure for high-visibility top-of-search ad formats.",
      achievements: [
        "Worked across organizations to integrate Alexa for Shopping (formerly Rufus) into brand-forward, top of search ads, enabling a brand-driven chatbot continuation experience.",
        "Conducted technical interviews for internal and external Software Development Engineer (SDE) candidates across Amazon.",
        "Optimized a recurring operational process using an AI-driven workflow, reducing ticket resolution time by 95%.",
        "Implemented a solution to enable pre-built audience segment bidding for vendors and sellers on Amazon. The initial launch rolled out a segment targeting new-to-brand shoppers, with flexibility to onboard newer segments in at most 5 developer days, contributing to $50M in revenue.",
        "Built an S3 configuration-based experimentation platform which allows for line-item updates to experimental ads in minutes."
      ],
      skills: ["Claude", "Kiro", "Java", "Python", "AWS CDK", "TypeScript", "Markdown"]
    },
    {
      id: "project-kuiper",
      role: "Software Engineer — Full Stack Developer",
      company: "Project Kuiper (Amazon)",
      location: "Redmond, WA / Remote",
      period: "Sep 2023 — Dec 2024",
      type: "Full-time",
      description: "Rebuilt eCommerce, ISP self-service onboarding, and device firmware communication APIs for Amazon's low Earth orbit (LEO) satellite telecommunications constellation.",
      achievements: [
        "Rebuilt Kuiper's eCommerce and Networking service strategy to enable B2B2X sales and self-service onboarding for any ISP.",
        "Created a localization strategy to be used across the entire Kuiper customer experience organization.",
        "Mentored multiple junior developers on the team, enabling them to publish ~1 code review every 1.5 days after 2 weeks of ramp-up.",
        "Served as an intern mentor, overseeing an engineering project to integrate server-side configuration for the Kuiper app.",
        "Designed and implemented firmware APIs to unblock communication between Kuiper devices and customer interfaces."
      ],
      skills: ["SwiftUI", "ARKit", "RealityKit", "TestFlight", "Rust", "Java"]
    },
    {
      id: "amazon-halo",
      role: "Lead Full Stack Developer / SCRUM Master",
      company: "Amazon Halo",
      location: "Seattle, WA / New York, NY",
      period: "Nov 2021 — Sep 2023",
      type: "Full-time",
      description: "Technical lead and SCRUM master for consumer health metrics, short-form sleep/mindfulness experiences, and backend-driven mobile UI architecture.",
      achievements: [
        "Integrated short form sleep and mindfulness content into the Halo app, reaching 250+ daily users with average page latency < 200 ms.",
        "Delivered a feature to move sleep metrics in front of the app paywall to be freely available to all Halo customers.",
        "Designed a solution to onboard all Halo domains to a presentable dashboard of health metrics to all customers, leveraging a backend-driven model and reducing app deployment SLA from ~2 weeks to ~3 hours.",
        "Led architectural redesign/refactor of common sleep computation logic, allowing automated test coverage to increase by 5%.",
        "Optimized SCRUM practices to streamline team rituals, saving ~8 developer hours per sprint.",
        "Mentored peer engineers on full stack development, design patterns, and engineering best practices."
      ],
      skills: ["React Native", "TypeScript", "Jest", "Python", "Java", "Kotlin", "Brazil", "ECS", "AWS CDK"]
    },
    {
      id: "cisco",
      role: "Software Engineer — Backend Engineer",
      company: "Cisco (WebEx Calendar & Signaling)",
      location: "San Jose, CA / Remote",
      period: "Sep 2019 — Oct 2021",
      type: "Full-time",
      description: "Engineered distributed signaling pipelines, cross-calendar sync services, and collaboration bots for Cisco WebEx enterprise platform.",
      achievements: [
        "Developed a feature to obfuscate customer signaling data in EU regions based upon strict Brexit compliance requirements.",
        "Designed and implemented a unified test suite to eliminate code duplication when testing different calendar providers (Office 365, Google Calendar, WebEx).",
        "Built a bot to integrate WebEx with Spotify, allowing enterprise meeting participants to play and queue music collaboratively using Spotify URLs/URIs."
      ],
      skills: ["Java", "Python", "Docker", "Jenkins", "Akka Streams", "Kafka", "Maven"]
    },
    {
      id: "t-mobile",
      role: "Software Engineer — Backend Engineer",
      company: "T-Mobile (eSIM Platform)",
      location: "Bellevue, WA",
      period: "Jan 2018 — Aug 2019",
      type: "Full-time",
      description: "Engineered core cellular eSIM provisioning systems and event-driven customer notification pipelines across nationwide subscriber services.",
      achievements: [
        "Led development of the eSIM provisioning solution for the Samsung Galaxy Watch nationwide commercial launch.",
        "Managed and modernized legacy infrastructure and CI/CD pipelines for the platform development team.",
        "Designed and implemented a notification management system for real-time changes in customer data, impacting all T-Mobile.com registered customers."
      ],
      skills: ["Java", "Spring", "Docker", "SQL"]
    }
  ],

  education: [
    {
      institution: "University of Washington",
      degree: "Bachelor of Science in Electrical Engineering",
      period: "2014 — 2017",
      location: "Seattle, WA",
      honors: "B.S. in Electrical Engineering • Focus in Embedded Systems & Software Architecture"
    }
  ]
};
