/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT — the single source of truth for every word on the site.
 *  Edit copy here; components never hard-code text.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const site = {
  /** Change this to your custom domain after you connect one on Vercel.
   *  It drives canonical URLs, sitemap.xml, robots.txt and Open Graph. */
  url: "https://rohiteswar.vercel.app",

  name: "Rohiteswar Velagapudi",
  shortName: "Rohiteswar",
  monogram: "RV",
  jobTitle: "Applied AI & Full-Stack Engineer",
  location: "San Francisco Bay Area",

  /** <title> + meta description */
  title: "Rohiteswar Velagapudi — Applied AI & Full-Stack Engineer",
  description:
    "Engineer building LLM agents that do real operational work — MCP servers, RAG pipelines, evals and guardrails — on top of high-throughput backends, payments infrastructure, and on-chain systems. A life story told in seven chapters.",
  keywords: [
    "Rohiteswar Velagapudi",
    "Applied AI engineer San Francisco",
    "AI engineer Bay Area",
    "AI engineer",
    "LLM agents",
    "MCP servers",
    "RAG",
    "LLM evals",
    "Full-stack engineer",
    "TypeScript",
    "Python",
    "Rust",
    "Payments infrastructure",
    "Blockchain engineer",
    "Solana",
  ],

  /** The ONLY résumé access point, per design. */
  resumeUrl: "https://clickda.sh/Rohiteswar",

  contact: {
    email: "rohiteswar.hire@gmail.com",
    linkedin: "https://www.linkedin.com/in/rohiteswar-v",
    linkedinLabel: "linkedin.com/in/rohiteswar-v",
    github: "https://github.com/Rohiteswar",
    githubLabel: "github.com/Rohiteswar",
  },

  hero: {
    kicker: "AI × Full-Stack × a lifelong respect for machines",
    /** One-line identity statement under the name. */
    tagline:
      "I build LLM agents that do real operational work — and the full-stack, high-throughput infrastructure they run on. An engineer shaped by robots, sharpened by code.",
    availability:
      "Open to Applied AI · AI Infrastructure · Full-Stack + AI roles",
    /** Shown in the macOS-style chip that follows the cursor over the name. */
    cursorTag: "~ lives in san francisco",
    scrollPrompt: "Scroll — the story starts with a curious kid",
  },

  nav: [
    { label: "Journey", href: "#journey" },
    { label: "Skills", href: "#skills" },
    { label: "Work", href: "#work" },
    { label: "Research", href: "#research" },
    { label: "Contact", href: "#contact" },
  ],

  /** ── The seven chapters of the 3D journey ─────────────────────────── */
  journey: {
    heading: "The Journey",
    subheading: "Seven chapters, one continuous line.",
    chapters: [
      {
        id: "spark",
        year: "Origins",
        title: "The Spark",
        body: "Before the languages and the ledgers, there was a kid taking machines apart to ask them questions. How does a thing decide? How does it move? Everything since has been an attempt to answer well.",
      },
      {
        id: "robots",
        year: "2016 – 2017",
        title: "Choosing Robots",
        body: "After tenth grade I told my parents I wanted robotics as a career — and I meant it. Not a phase. A direction. The first deliberate decision of my life pointed straight at machines.",
      },
      {
        id: "electronic-city",
        year: "2017 – 2020",
        title: "Electronic City",
        body: "Mechatronics engineering at NTTF, Bangalore — in a place literally called Electronic City. I met code there, C first, then Java, and drowned a little before I learned to swim. Hard study, real friendships, and a slow realization: software was where the machines actually thought.",
      },
      {
        id: "pivot",
        year: "2020",
        title: "The Pivot",
        body: "COVID arrived and the world shrank. My parents worried about me being far from home for a full degree, so the plan bent. The drive didn't. A pivot is not a retreat — it's a change of vector.",
      },
      {
        id: "cse",
        year: "2020 – 2023",
        title: "Computer Science",
        body: "B.Tech in CSE. I fell deep into DSA with Python, then moved to C++ for raw speed. Led the design team in the IRP cell, running alumni sessions with engineers placed at top companies. Studied backend craft under Harkirat Singh — the door that opened onto blockchain.",
      },
      {
        id: "founder-mode",
        year: "2023 – 2024",
        title: "Founder Mode",
        body: "Degree in hand, I didn't wait for permission. I ran my own agency-startup for a year — four client projects shipped end to end, from first call to final deploy. Scope, speed, invoices, uptime: the crash course no classroom sells.",
      },
      {
        id: "ocean",
        year: "2024",
        title: "Crossing an Ocean",
        body: "August 2024 — a one-way flight to the United States for a Master's in Computer Science. New continent, higher gears. The distance my parents once feared became the distance I had to grow into.",
      },
      {
        id: "now",
        year: "Today",
        title: "Now",
        body: "Applied AI + data engineer. I work on an in-house data ingestion platform and built the LLM agent that debugs it — when a pipeline fails, the agent reads the metadata and logs and points to the exact spot. Forty minutes of digging became two or three. Underneath it all: high-throughput backends, payments infrastructure, and on-chain systems. What comes next lives where agents meet real infrastructure, and I'm looking for the teams building there.",
      },
    ],
  },

  /** ── Skills ────────────────────────────────────────────────────────── */
  skills: {
    heading: "What I Do",
    subheading:
      "Plain and technical. The poetry stays in the story — this is the toolbox.",
    groups: [
      {
        label: "AI / LLM Systems",
        items: [
          "LLM agents",
          "LangChain",
          "MCP servers",
          "RAG pipelines",
          "Vector search",
          "Evals",
          "Context engineering",
          "Guardrails",
          "LLM observability & tracing",
        ],
      },
      {
        label: "Languages",
        items: ["Python", "TypeScript", "Rust", "Go", "Solidity", "C++"],
      },
      {
        label: "Web / Full-Stack",
        items: ["Next.js", "React", "Node.js"],
      },
      {
        label: "Blockchain",
        items: [
          "Solana (Pinocchio / native Rust)",
          "Smart contracts",
          "On-chain systems",
          "Cross-chain rails",
          "Wallet infra",
        ],
      },
      {
        label: "Systems / Infra",
        items: [
          "Distributed systems",
          "Event-driven pipelines",
          "Kafka",
          "Redis",
          "Docker",
          "Kubernetes",
          "Prometheus",
          "Grafana",
        ],
      },
      {
        label: "Focus Areas",
        items: [
          "AI agents for operations",
          "Data pipelines",
          "Payments infrastructure",
          "Trading / exchange systems",
          "High-throughput backends",
        ],
      },
    ],
  },

  /** ── Selected work — systems, never logos ─────────────────────────── */
  work: {
    heading: "Selected Work",
    subheading: "Described by what they are — not who they were built for.",
    projects: [
      {
        index: "01",
        title: "L1 Agent for Data-Pipeline Operations",
        description:
          "An operations agent that tells engineers exactly where an ingestion job failed. A Python MCP server connects it to the platform's job metadata, connection details, and logs; caching keeps token costs down. Tested with evals and fitted with input guardrails before rollout. Debugging that took ~40 minutes now takes 2–3. Anonymized by design: systems, not logos.",
        tags: ["Python", "LangChain", "MCP", "RAG", "LLM agents", "Evals", "Guardrails"],
        links: [],
      },
      {
        index: "02",
        title: "Blockchain Payments MCP Server",
        description:
          "An MCP server for blockchain payments and asset digitalization — the connective tissue that lets AI agents drive on-chain payment workflows end to end.",
        tags: ["MCP", "TypeScript", "AI agents", "Payments", "On-chain"],
        links: [],
      },
      {
        index: "03",
        title: "Open Source — Alchemy MCP",
        description:
          "Contributed graceful error handling for missing agent-wallet configuration to Alchemy's open-source MCP server. A small surface area covering a very real failure mode.",
        tags: ["Open source", "TypeScript", "MCP", "Wallets"],
        links: [
          {
            label: "View PR",
            url: "https://github.com/alchemyplatform/alchemy-mcp-server/pull/40",
          },
        ],
      },
      {
        index: "04",
        title: "Payments & Trading Infrastructure",
        description:
          "Multi-chain crypto payment rails, transaction orchestration, matching-engine and order-book logic, and high-concurrency pipelines in TypeScript/Node.js and Rust — reliability work sustaining 99.9% uptime. Anonymized by design: systems, not logos.",
        tags: ["Rust", "Node.js", "Kafka", "Redis", "Kubernetes", "99.9% uptime"],
        links: [],
      },
      {
        index: "05",
        title: "On-chain Orderbook DEX",
        description:
          "A fully on-chain order-book decentralized exchange on Solana, written natively with Pinocchio. Ships with a WebSocket indexer, a Postgres backend, a REST API, and a published npm SDK.",
        tags: ["Solana", "Rust", "Pinocchio", "WebSockets", "PostgreSQL", "npm SDK"],
        links: [
          { label: "Live Demo", url: "https://p2p-three-sigma.vercel.app/" },
        ],
      },
    ],
  },

  /** ── Published research ────────────────────────────────────────────── */
  research: {
    heading: "Writing / Research",
    label: "Published research",
    paperTitle: "Life Saver Technology Using a Drone",
    summary:
      "A drone-based women's-safety and night-patrol system. A PixHawk 2.4.8 (PX4) flight controller carries a camera whose feed drives a Fast R-CNN object-detection model to recognize suspicious activity and distress cues; a SIM900A GSM module with GPS then transmits the captured image and location coordinates to the nearest police station for rapid response.",
    url: "https://www.researchgate.net/publication/358948207_Life_Saver_Technology_Using_a_Drone",
    linkLabel: "View on ResearchGate",
    tags: [
      "Women Safety",
      "Deep Learning",
      "Machine Learning",
      "Object Detection",
      "Flight Controller",
      "Drones",
    ],
  },

  contactSection: {
    heading: "Contact",
    lede: "The next chapter gets written with a team. If you're putting LLM agents to work on real infrastructure — or need someone who treats production systems like a craft — let's talk.",
  },
} as const;

export type Chapter = (typeof site.journey.chapters)[number];
