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
  "I'm a Software Engineering student at Ontario Tech University, graduating in April 2027, with experience in full-stack development, applied AI, and multi-agent systems. I enjoy building software end to end, from designing backend architectures, REST APIs, and databases to developing interactive front ends with React and Vue. More recently, I've been exploring how large language models and collaborative AI agents can solve complex, real-world problems.",
  "Since 2024, I've been a Research Intern at the Energy Systems Lab, where I designed and developed a full-stack hybrid energy system simulator from the ground up. My work spans simulation algorithms, backend services, database architecture, and user interface development, contributing to a co-authored research paper published in MDPI Smart Cities.",
  "My current research focuses on extending this platform into a distributed multi-agent system, where independent agents communicate, negotiate, and coordinate shared energy resources through an asynchronous, database-backed communication framework. This work is the subject of a second co-authored research paper currently under review. I'm also exploring the integration of LLM-powered agents to automate scenario configuration, execution, and evaluation while making complex engineering decisions easier to understand.",
  "Beyond research, I've contributed to CityWatch, a smart city platform, working on data pipelines, database performance optimization, and AI-assisted parking solutions.",
  "I'm particularly interested in building scalable and reliable software that solves meaningful problems. I'm currently seeking software engineering opportunities in full-stack development, backend engineering, applied AI, and LLM-based systems.",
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
    stack: ["Python", "Flask", "React", "SQLAlchemy", "MySQL"],
    summary:
      "Built a full-stack hybrid energy system simulator, then extended it into a multi-agent system where independent agents negotiate shared resources.",
    points: [
      "Developed a full-stack hybrid energy system simulator supporting 12 component types and 25-year demand forecasting.",
      "Engineered RESTful APIs using Flask and MySQL, reducing scenario analysis time by 87.5%, from 2 hours to 15 minutes.",
      "Designed a multi-agent architecture and explored LLM integration using AutoGen to interpret and explain autonomous agent decisions.",
      "Developed an asynchronous, database-backed communication protocol with resource negotiation, timeouts, and fault-tolerant fallback mechanisms.",
      "Implemented energy dispatch and optimization algorithms, achieving simulation accuracy within 5% of four published benchmarks.",
      "Co-authored a published research paper in MDPI Smart Cities and co-authored a second manuscript on multi-agent coordination, currently under review.",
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
    stack: ["Flask", "React", "AWS RDS"],
    summary:
      "Built backend and data components for a platform that tracks a city's daily activity in real time.",
    points: [
      "Built backend and data components for CityWatch, a platform that tracks a city's daily activity in real time, including weather and natural-gas consumption.",
      "Piped live OpenWeather data into a real-time pipeline, improving natural-gas forecast accuracy by 5% over baseline.",
      "Cut query latency ~70% on an AWS RDS (MariaDB) database by adding indexes and restructuring the schema.",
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
  visual: "dispatch" | "parking" | "detection" | "parts";
};

export const projects: Project[] = [
  {
    id: "rhes",
    title: "Hybrid Energy System Simulator",
    period: "2024 to present",
    blurb:
      "Chronological simulator that balances electricity, hydrogen, and heat across 12 component types and scores each design for resilience.",
    stack: ["Python", "Flask", "SQLAlchemy", "MySQL", "React"],
    context: "Energy Systems Lab, Ontario Tech University",
    problem:
      "Planning a resilient hybrid energy system means comparing many designs across electricity, hydrogen, and heat over long horizons. Costing out a single scenario took around two hours, which limited how many designs could be compared.",
    approach: [
      "Modelled 12 component types across renewables, nuclear, batteries, hydrogen, and thermal systems, with demand projected over 25-year horizons.",
      "Wrote the dispatch and energy-balancing loop: surplus charges storage, and deficits draw from battery, then hydrogen, then grid, within state-of-charge and power limits.",
      "Exposed the engine through Flask APIs backed by MySQL, with a React front end for configuring scenarios and reading results.",
    ],
    outcome: [
      "Per-scenario cost analysis went from about 2 hours to about 15 minutes.",
      "Benchmarked against 4 published case studies, matching their results within 5%.",
      "Results are reported in a co-authored paper in MDPI Smart Cities (2026).",
    ],
    visual: "dispatch",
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
  Python: ["esl", "rhes", "yolo", "parking"],
  SQL: ["rhes", "parts", "citywatch"],
  JavaScript: ["parts", "parking"],
  TypeScript: ["portfolio"],
  Flask: ["rhes", "yolo", "parts", "citywatch", "esl"],
  React: ["rhes", "parts", "citywatch", "esl", "portfolio"],
  "Vue.js": ["parking", "citywatch"],
  SQLAlchemy: ["rhes", "esl"],
  "REST APIs": ["rhes", "parts"],
  OpenCV: ["yolo"],
  YOLO: ["parking", "yolo"],
  "Tailwind CSS": ["parts", "portfolio"],
  MySQL: ["rhes", "parts", "esl"],
  MariaDB: ["citywatch"],
  MongoDB: ["yolo"],
  "AWS RDS": ["citywatch"],
  "CI/CD": ["parking", "portfolio"],
  Git: ["rhes", "yolo", "parts", "portfolio"],
};

export const evidenceLabels: Record<string, string> = {
  rhes: "Hybrid Energy System Simulator",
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
  { id: "education", label: "Education" },
] as const;
