export interface Profile {
  name: string;
  role: string;
  headline: string;
  bio: string;
  phone: string;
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
  role: "Full Stack Developer & Technical Lead",
  headline: "Senior Software Engineer • Amazon Ads, Kuiper & Cisco Veteran",
  bio: "Full stack developer and technical lead with 9 years of experience architecting large-scale ad systems, streaming satellite ground services, real-time IoT firmware, and low-latency health platforms across Amazon, Cisco, and T-Mobile.",
  phone: "(425) 988-4101",
  aboutLong: [
    "I am a Full Stack Developer and Technical Lead based in NYC with 9 years of professional engineering experience building high-scale consumer and enterprise systems at Amazon (Ads, Kuiper, Halo), Cisco, and T-Mobile.",
    "Currently at Amazon Ads (Sponsored Brands), I lead technical initiatives integrating AI chatbots (Alexa for Shopping / Rufus) into brand-forward ad experiences, architecting audience segment bidding that contributed to $50M in revenue, and optimizing operational workflows with AI tools like Claude and Kiro.",
    "My background spans full-stack web and mobile (TypeScript, React Native, SwiftUI), distributed backend services (Java, Python, AWS CDK, Kafka, Akka Streams), and embedded IoT firmware (CircuitPython, CoreNFC, LED matrix displays)."
  ],
  location: "New York, NY",
  email: "nikhil_ihs@hotmail.com",
  github: "https://github.com/nikhilgrover",
  githubUsername: "nikhilgrover",
  linkedin: "https://tinyurl.com/nikgrovlinkedin",
  status: "Senior Software Engineer • Open to Opportunities",
  stats: [
    { label: "Total Experience", value: "9 YOE", helper: "Amazon, Cisco, T-Mobile" },
    { label: "Direct Revenue Impact", value: "$50M", helper: "Amazon Ads Segment Bidding" },
    { label: "Deployment SLA Reduction", value: "2w → 3h", helper: "Backend-driven models" },
    { label: "Op-Ex Optimization", value: "95%", helper: "AI-driven resolution reduction" }
  ]
};
