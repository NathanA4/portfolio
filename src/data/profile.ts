// Single source of truth for portfolio content.
// Everything here comes from the public resume, the MDPI article, and public GitHub.

export const profile = {
  name: "Natnael Kebere",
  role: "Software Engineer",
  tagline:
    "I'm a full-stack software engineer building reliable systems end to end, from multi-agent energy simulators to real-time computer-vision tools for city data.",
  location: "Toronto, Ontario",
  school: "Ontario Tech University",
  graduation: "April 2027",
  links: {
    github: "https://github.com/NathanA4",
    linkedin: "https://www.linkedin.com/in/nathanielkebere",
    githubUser: "NathanA4",
    email: "Keberenatnael@gmail.com",
  },
  siteUrl: "https://nathana4.github.io/portfolio/",
};

export const about = [
  "I'm a Software Engineering student at Ontario Tech University, graduating in April 2027. I like building software end to end: backend services, REST APIs and databases, plus front ends in React and Vue.",
  "Since 2024 I've been a Research Intern at the Energy Systems Lab, where I built a full-stack simulation platform from scratch with Python, Flask, React and MySQL. My Flask APIs and data pipelines cut the time for each cost analysis from about 2 hours to 15 minutes, and that work led to a paper I co-wrote in MDPI Smart Cities.",
  "Now I'm turning that platform into a multi-agent system. Four independent agents talk to each other through async messages stored in a database and negotiate how to share resources, with timeouts and fallbacks so the system keeps running if one fails. I also built a machine learning forecaster in scikit-learn that cut forecast error by up to 17.5%. A second paper on this work is under review.",
  "I also worked as a Software Developer Intern on CityWatch, a real-time city monitoring platform used by about 250 students. I built backend services in TypeScript, Express and PostgreSQL, made database queries about 70% faster, and automated our AWS setup with CloudFormation. I also set up CI/CD with GitHub Actions and tests, and built an AI parking tool that tracks about 70 spots from live campus cameras.",
  "I care about software that is reliable and solves real problems. I'm looking for full-time roles in backend, full-stack or applied AI engineering.",
];

export type Experience = {
  id: string;
  role: string;
  org: string;
  place: string;
  start: string;
  end: string;
  kind: "Research" | "Industry";
  stack: string[];
  summary: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    id: "esl",
    role: "Research Intern",
    org: "Energy Systems Lab",
    place: "Ontario Tech University",
    start: "Apr 2024",
    end: "Present",
    kind: "Research",
    stack: ["Python", "Flask", "React", "SQLAlchemy", "MySQL", "scikit-learn", "pytest"],
    summary:
      "Built a full-stack simulation platform, then extended it into a multi-agent system where independent agents negotiate shared resources.",
    points: [
      "Developed a Flask/React web app for designing and simulating systems from 12 configurable components over 25 years.",
      "Built a 30-endpoint Flask REST API and data pipelines, cutting per-scenario cost analysis from ~2 hours to ~15 min.",
      "Architected a 4-agent system that negotiates resource allocation over async, database-backed messaging with timeouts and fallbacks; wrote 40 pytest unit tests reaching 94% coverage of the core modules.",
      "Developed a scikit-learn forecaster (gradient boosting, random forest, ridge), retrained yearly on 3 years of data, that cut 24-hour forecast error by up to 17.5% vs. a same-hour baseline.",
    ],
  },
  {
    id: "citywatch",
    role: "Software Developer Intern",
    org: "CityWatch",
    place: "Ontario Tech University",
    start: "Feb 2024",
    end: "Mar 2026",
    kind: "Industry",
    stack: ["TypeScript", "Express.js", "PostgreSQL", "AWS (EC2, RDS, CloudFormation)", "GitHub Actions"],
    summary:
      "Built backend services for a real-time city monitoring platform used by about 250 students.",
    points: [
      "Developed TypeScript/Express.js backend services for a real-time city monitoring platform used by ~250 students.",
      "Cut query latency ~70% on an AWS RDS (MariaDB) database by adding indexes and restructuring the schema.",
      "Automated AWS provisioning of EC2, Elastic IPs, and RDS with CloudFormation YAML and set up GitHub Actions CI/CD with unit, integration, and Postman API tests.",
      "Integrated IESO, OpenWeather, and natural-gas data via REST APIs, improving gas forecast accuracy by 5% over baseline.",
    ],
  },
];

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  status: "Published" | "Under review";
  doi?: string;
  url?: string;
  abstract?: string;
  bibtex?: string;
};

export const publications: Publication[] = [
  {
    title: "Integrated Simulation and Resiliency Assessment of Hybrid Energy Systems",
    authors: "Hossam A. Gabbar, Natnael Kebere",
    venue: "Smart Cities (MDPI), 9(11), 181",
    year: "2026",
    status: "Published",
    doi: "10.3390/smartcities9110181",
    url: "https://doi.org/10.3390/smartcities9110181",
    abstract:
      "Presents the Resilient Hybrid Energy System Simulator (RHES), an integrated framework for chronological carrier balancing, storage-state tracking, resilience metrics, and multi-criteria design evaluation. Electricity, hydrogen, and thermal energy are modelled as distinct carriers, coupled through electrolyzers, hydrogen storage, fuel cells, heat recovery, hydrogen-to-heat, and power-to-heat devices. Published Utsira, Northern Italy, Salaspils, and UK district-heating systems serve as source-based engineering benchmarks.",
    bibtex: `@article{gabbar2026rhes,
  title   = {Integrated Simulation and Resiliency Assessment of Hybrid Energy Systems},
  author  = {Gabbar, Hossam A. and Kebere, Natnael},
  journal = {Smart Cities},
  volume  = {9},
  number  = {11},
  pages   = {181},
  year    = {2026},
  doi     = {10.3390/smartcities9110181}
}`,
  },
  {
    title: "Multi-Agent Collaboration for Integrated Simulation of Resilient Hybrid Energy Systems",
    authors: "Natnael Kebere, Hossam A. Gabbar",
    venue: "Co-authored manuscript",
    year: "2026",
    status: "Under review",
  },
];

export const researchHighlights = [
  {
    label: "Three energy carriers",
    text: "Electricity, hydrogen, and heat are balanced as separate carriers, so a surplus of one can be converted into another through electrolyzers, fuel cells, and power-to-heat devices.",
  },
  {
    label: "Explicit dispatch order",
    text: "When generation falls short, the deficit is met by battery first, then hydrogen, then the grid, with state-of-charge and power limits enforced at every hour.",
  },
  {
    label: "Resilience you can compare",
    text: "Designs are scored on unmet demand, storage performance, cost, and emissions, which makes trade-offs between configurations visible instead of anecdotal.",
  },
  {
    label: "Benchmarked against published systems",
    text: "Utsira (Norway), Northern Italy, Salaspils (Latvia), and UK district heating serve as reference cases, with measured evidence kept separate from illustrative assumptions.",
  },
];

export type Project = {
  id: string;
  title: string;
  period: string;
  blurb: string;
  stack: string[];
  repo?: string;
  context: string;
  problem: string;
  approach: string[];
  outcome: string[];
  visual: "payments" | "parking" | "detection" | "parts";
  inProgress?: boolean;
};

export const projects: Project[] = [
  {
    id: "transactionhub",
    title: "TransactionHub",
    period: "Dec 2026 to present",
    blurb:
      "Payment processing platform designed so that a retried request never charges twice. In progress, using simulated funds only.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "Docker", "Next.js", "TypeScript"],
    repo: "https://github.com/NathanA4/transactionhub",
    context: "Public repository on GitHub",
    problem:
      "Payment systems have to stay correct when things go wrong: clients retry, gateways time out, and messages arrive twice. TransactionHub is a sandbox for building a platform that handles those cases, without touching real money or card data.",
    approach: [
      "Set up a Spring Boot payment engine on PostgreSQL, with versioned database migrations for currencies, merchants, and users.",
      "Wrote a money type that stores exact integer amounts, never rounds, and refuses to mix currencies.",
      "Gave every request an ID for tracing and every API error the same response format.",
      "Added database tests that run against a real PostgreSQL server, a Docker Compose setup, and a GitHub Actions workflow that builds and tests each push.",
    ],
    outcome: [
      "In progress: the backend foundation, database, and CI are in place.",
      "Next: payment flow, idempotency, double-entry ledger, and gateway routing.",
    ],
    visual: "payments",
    inProgress: true,
  },
  {
    id: "parking",
    title: "AI-Assisted Parking Availability",
    period: "Jan 2025 to May 2026",
    blurb:
      "Uses YOLO detection on live campus camera feeds to classify about 70 parking spots as occupied or available.",
    stack: ["YOLO", "MS COCO", "Vue.js", "CI/CD"],
    context: "CityWatch, Ontario Tech University",
    problem:
      "The goal was to turn live campus camera feeds into spot-level parking availability for CityWatch.",
    approach: [
      "Used YOLO with the MS COCO dataset to detect vehicles, then checked each detection against the boundary of each parking spot.",
      "Classified roughly 70 spots as occupied or available from live campus camera feeds.",
      "Built a Vue.js interface that shows the whole pipeline from camera frame to spot availability, with CI/CD handling builds and deployment.",
    ],
    outcome: [
      "Spot-level availability for about 70 spots from live camera feeds.",
      "Integrated into the wider CityWatch platform.",
    ],
    visual: "parking",
  },
  {
    id: "yolo",
    title: "YOLOv8 Multi-Feed Detection",
    period: "Jan 2024 to Mar 2025",
    blurb:
      "Real-time object detection across three concurrent video feeds at about 25 FPS, with every detection logged and queryable.",
    stack: ["Python", "YOLOv8", "OpenCV", "Flask", "MongoDB"],
    repo: "https://github.com/NathanA4/CarDetection",
    context: "Public repository on GitHub",
    problem:
      "Run real-time object detection on several video streams at once, and keep a queryable record of what was detected instead of discarding results frame by frame.",
    approach: [
      "Used OpenCV to read three concurrent video feeds and ran YOLOv8 inference on each.",
      "Served the detection pipeline through Flask.",
      "Logged detections to MongoDB so they could be queried by object class.",
    ],
    outcome: [
      "Sustained about 25 FPS across 3 concurrent feeds.",
      "Logged more than 4,000 detection records, queryable by object class.",
    ],
    visual: "detection",
  },
  {
    id: "parts",
    title: "Airplane Parts Management System",
    period: "Jun 2024 to Dec 2024",
    blurb:
      "Full-stack app for selecting aircraft components, managing configurations, and comparing their physical-system metrics.",
    stack: ["Flask", "MySQL", "React", "Tailwind CSS"],
    repo: "https://github.com/NathanA4/Airplane-Parts-Management-System",
    context: "Public repository on GitHub",
    problem:
      "Aircraft configurations involve many components. The app needed to manage component selection and saved configurations, and compare their physical-system metrics.",
    approach: [
      "Designed a normalized MySQL schema for parts, categories, and saved configurations.",
      "Built Flask REST APIs for component selection and configuration management.",
      "Built a React and Tailwind interface to assemble configurations and compare them side by side.",
    ],
    outcome: [
      "Manages components and saved configurations end to end.",
      "Side-by-side comparison of physical-system metrics.",
    ],
    visual: "parts",
  },
];

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Python", "Java", "C++", "JavaScript", "TypeScript", "SQL", "MATLAB"],
  },
  {
    label: "Frameworks & libraries",
    items: [
      "Flask",
      "React",
      "Vue.js",
      "Node.js",
      "Express",
      "SQLAlchemy",
      "REST APIs",
      "OpenCV",
      "YOLO",
      "Tailwind CSS",
    ],
  },
  { label: "Cloud & DevOps", items: ["AWS RDS", "Docker", "Git", "CI/CD"] },
  { label: "Databases", items: ["MySQL", "MariaDB", "PostgreSQL", "MongoDB"] },
];

// Where each skill shows up in real work. Used by the skills map to link a skill to evidence.
export const skillEvidence: Record<string, string[]> = {
  Python: ["esl", "yolo", "parking"],
  SQL: ["parts", "citywatch"],
  JavaScript: ["parts", "parking"],
  Java: ["transactionhub"],
  TypeScript: ["transactionhub", "citywatch", "portfolio"],
  Flask: ["yolo", "parts", "esl"],
  React: ["parts", "esl", "portfolio"],
  "Vue.js": ["parking"],
  Express: ["citywatch"],
  SQLAlchemy: ["esl"],
  "REST APIs": ["parts", "esl", "citywatch"],
  OpenCV: ["yolo"],
  YOLO: ["parking", "yolo"],
  "Tailwind CSS": ["parts", "portfolio"],
  MySQL: ["parts", "esl"],
  MariaDB: ["citywatch"],
  PostgreSQL: ["transactionhub", "citywatch"],
  Docker: ["transactionhub"],
  MongoDB: ["yolo"],
  "AWS RDS": ["citywatch"],
  "CI/CD": ["transactionhub", "citywatch", "parking", "portfolio"],
  Git: ["yolo", "parts", "portfolio"],
};

export const evidenceLabels: Record<string, string> = {
  transactionhub: "TransactionHub",
  parking: "AI-Assisted Parking Availability",
  yolo: "YOLOv8 Multi-Feed Detection",
  parts: "Airplane Parts Management System",
  esl: "Research Intern, Energy Systems Lab",
  citywatch: "Software Developer Intern, CityWatch",
  portfolio: "This portfolio",
};

export const education = {
  degree: "Bachelor of Engineering (Honours), Software Engineering",
  school: "Ontario Tech University",
  place: "Oshawa, Ontario",
  period: "Expected April 2027",
  courses: [
    "Mobile Application Development",
    "Web Programming",
    "Distributed Systems",
    "Software Design & Architecture",
    "Data Structures",
    "Design & Analysis of Algorithms",
    "Introduction to Artificial Intelligence",
    "Operating Systems",
    "Computer Networks",
    "Embedded Systems",
    "Capstone Systems Design",
  ],
  notes: [
    "Co-authored a peer-reviewed journal article in MDPI Smart Cities as an undergraduate.",
    "Research internship in the Energy Systems Lab running alongside coursework since April 2024.",
  ],
};

export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
] as const;
