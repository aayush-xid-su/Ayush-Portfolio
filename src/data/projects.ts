import { Project } from "../types";

/**
 * ============================================================================
 * SELECTED & ARCHIVED PROJECTS REPOSITORY
 * ============================================================================
 * 
 * HOW TO ADD A NEW PROJECT:
 * 
 * 1. Copy one of the project objects below inside the `projects` array.
 * 2. Paste it at the top of the `projects` array (or wherever you prefer).
 * 3. Update the fields:
 *    - id: A unique string identifier (e.g., "ai-firewall")
 *    - title: Project name (e.g., "Next-Gen AI Firewall")
 *    - description: A short summary of what the project does
 *    - image: Path to image in `/public/projects/` or external URL
 *    - tags: Array of badges (e.g., ["PYTHON", "SOCKETS", "ML"])
 *    - type: Category filter tab tag. Options used:
 *        "SECURITY" | "RESEARCH" | "NETWORK" | "ANALYTICS" | "FUN" | "DATA & ANALYTICS"
 *    - iconName: Lucide icon name ("Shield" | "BookOpen" | "Radio" | "BarChart3" | "Lock" | "Code")
 *    - liveUrl: URL to live demo or project site
 *    - githubUrl: URL to source repository
 * 
 * NOTE: The home page automatically displays the first 4 projects from this list!
 * ============================================================================
 */

export const projects: Project[] = [
  {
    id: "ids",
    title: "Intrusion Detection System",
    description: "A real-time ML-driven system for cyberattack detection and prediction with log analysis, anomaly detection, and automated threat response.",
    image: "/projects/ids.png",
    tags: ["MACHINE LEARNING", "THREAT INTEL", "PYTHON"],
    type: "SECURITY",
    iconName: "Shield",
    liveUrl: "https://github.com/aayush-xid-su/Naksh_IDS",
    githubUrl: "https://github.com/aayush-xid-su/Naksh_IDS"
  },
  {
    id: "incident-record",
    title: "Cybercrime Incident Record",
    description: "A web-based archive documenting India's cyber incidents from 2000-2025. Designed as a research resource for journalists and professionals.",
    image: "/projects/incident-record.png",
    tags: ["DATA ARCHIVE", "WEB DEV", "RESEARCH"],
    type: "RESEARCH",
    iconName: "BookOpen",
    liveUrl: "https://vidura-cybercrimelibrary.vercel.app/",
    githubUrl: "https://github.com/aayush-xid-su/vidura"
  },
  {
    id: "packet-sniffer",
    title: "Java Packet Sniffer",
    description: "Developed a network packet sniffer in Java to capture, analyze, and display real-time network traffic for network monitoring and security analysis.",
    image: "/projects/packet-sniffer.jpeg",
    tags: ["JAVA", "NETWORKING", "TCP/IP"],
    type: "NETWORK",
    iconName: "Radio",
    liveUrl: "https://github.com/aayush-xid-su/Packet-sniffer",
    githubUrl: "https://github.com/aayush-xid-su/Packet-sniffer"
  },
  {
    id: "Email-analyisi",
    title: "Email Threat Intelligence",
    description: "AI-powered email forensics platform for analyzing EML files, investigating phishing campaigns, extracting IOCs, validating SPF/DKIM/DMARC records, and generating security reports.",
    image: "/projects/email-analysis.png",
    tags: ["React", "Typescript", "Node js"],
    type: "ANALYTICS",
    iconName: "BarChart3",
    liveUrl: "https://github.com/aayush-xid-su/Email-Analysis",
    githubUrl: "https://github.com/aayush-xid-su/Email-Analysis"
  },
  {
    id: "Mobile Network Analyzer",
    title: "Mobile Network Analyzer",
    description: "Real-time telecom cell analyzer, signal coverage, SIM diagnostic, and tower intelligence dashboard.",
    image: "/projects/mobile-net-analyser.png",
    tags: ["Ts", "SOCKETS", "NMAP-API", "CYBERSECURITY"],
    type: "SECURITY",
    iconName: "Shield",
    liveUrl: "https://github.com/aayush-xid-su/Dhru-va",
    githubUrl: "https://github.com/aayush-xid-su/Dhru-va"
  },
  {
    id: "Advent of Code.",
    title: "Advent of Code 2025",
    description: "A collection of my daily solutions for Advent of Code 2025. Documenting my progress, approaches, and learning along the way.",
    image: "/projects/AOC.jpeg",
    tags: ["Coding challange", "Python", "DSA"],
    type: "SECURITY",
    iconName: "Lock",
    liveUrl: "https://github.com/aayush-xid-su/Advent-of-Code-2025",
    githubUrl: "https://github.com/aayush-xid-su/Advent-of-Code-2025"
  },
  {
    id: "C4Crypt",
    title: "Message encryption",
    description: "Chess styled message encrypting and decrypting data chunks locally, safeguarding secret system references offline.",
    image: "/projects/chess.jpeg",
    tags: ["CRYPTOGRAPHY", "AES-256", "TYPESCRIPT"],
    type: "SECURITY",
    iconName: "Lock",
    liveUrl: "https://aayush-xid-su.github.io/C4Crypt/",
    githubUrl: "https://github.com/aayush-xid-su/C4Crypt"
  },
  {
    id: "BATCH 23-26 ",
    title: "BATCH 23-26",
    description: "Fun project during my BCA to showcase some memories",
    image: "/projects/batch26.png",
    tags: ["BCA", "Ts", "College", "Ycat"],
    type: "FUN",
    iconName: "BookOpen",
    liveUrl: "https://batch-23-26.vercel.app/",
    githubUrl: "https://github.com/aayush-xid-su/Batch-23-26"
  },
  {
    id: "Ayush Terminal",
    title: "Ayush Terminal",
    description: "Ayush Terminal transforms a personal portfolio into a command-line experience. Visitors interact with the site just like a Linux shell typing commands to navigate and discover content.",
    image: "/projects/terminal.png",
    tags: ["Ayush", "Terminal", "OS"],
    type: "DATA & ANALYTICS",
    iconName: "BarChart3",
    liveUrl: "https://portfoliolinux.vercel.app/",
    githubUrl: "https://github.com/aayush-xid-su/Ayush-Terminal"
  }
];
