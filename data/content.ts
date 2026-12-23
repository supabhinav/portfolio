// All site content lives here. Edit this file to update the portfolio.

// Change this to your real domain once it is live.
export const siteUrl = "https://portfolio-teal-zeta-39q6eualbp.vercel.app";

export const profile = {
  name: "Abhinav Jha",
  short: "AJ",
  headline: "I build ML systems that ship, and I measure them.",
  roles: ["Software Development Engineer", "Machine Learning Engineer", "GenAI Developer"],
  focus: [
    { n: "01", title: "Software engineering", short: "SDE", desc: "Backends in Java/Spring Boot, Flask and FastAPI, React front ends, C/C++ systems work, Docker and cloud deploys." },
    { n: "02", title: "Machine learning", short: "ML", desc: "Recommenders, classifiers and multimodal models, with honest baselines and evaluation on unseen data." },
    { n: "03", title: "Generative AI", short: "GenAI", desc: "RAG pipelines, LLM assistants, embeddings and vector search, LoRA fine-tuning." },
  ],
  intro:
    "M.Tech CSE student at NIT Silchar building recommenders, retrieval-augmented assistants and multimodal models, from raw data to a deployed product, each one evaluated on data it has never seen.",
  location: "Silchar, Assam, India",
  email: "cseabhinav2344@gmail.com",
  resume: "/resume.pdf",
  photo: "/profile.jpg",
  status: "M.Tech CSE Â· NIT Silchar",
  links: {
    github: "https://github.com/supabhinav",
    linkedin: "https://linkedin.com/in/supabhinav",
    leetcode: "https://leetcode.com/u/supabhinav/",
  },
  about: [
    "I'm an ML engineer in training who likes the unglamorous half of machine learning as much as the models: clean data, honest baselines and evaluations that would survive a reviewer. I did my B.Tech in CSE at Motihari College of Engineering (CGPA 8.38), qualified GATE 2025, and I'm now doing my M.Tech at NIT Silchar.",
    "My projects sit where ML meets real software. NewsSphere recommends news without trapping readers in a bubble. PrepDesk answers questions about your resume and cites the exact page. TRIAGE, my research, teaches fake-news detectors when to trust pattern models and when to ask an LLM fact-checker.",
    "Every number on this site comes from a held-out day, a time-based split or a labelled evaluation set, and the code is public. When I'm not building, I'm a TA for 200+ undergraduates in OS, DBMS and OOP labs.",
  ],
  principles: [
    { t: "Baselines first", d: "Random, popularity and keyword baselines before any neural model, so every gain is earned." },
    { t: "No leakage", d: "Time-based splits, held-out days and leave-one-domain-out. Test data stays untouched." },
    { t: "Ship it", d: "CI, tests, auth and a live URL. A model nobody can use doesn't count." },
  ],
  openTo: "Open to SDE, ML Engineer and GenAI roles",
};

export const metrics = [
  { value: 0.966, decimals: 3, label: "AUC", note: "TRIAGE Â· in-domain" },
  { value: 0.911, decimals: 3, label: "MRR", note: "PrepDesk retrieval" },
  { value: 17, decimals: 0, suffix: "%", prefix: "+", label: "Diversity", note: "NewsSphere MMR" },
  { value: 6, decimals: 0, suffix: "Ã—", label: "Top-decile lift", note: "Customer CLV" },
  { value: 200, decimals: 0, suffix: "+", label: "Students", note: "Mentored as TA" },
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  accent: string;
  tech: string[];
  metrics: { label: string; value: string }[];
  highlights: string[];
  live?: string;
  code: string;
  image?: string;
  gallery?: { src: string; caption: string }[];
  architecture: string[];
  problem: string;
  approach: string[];
  results: { headers: string[]; rows: string[][] };
  next: string[];
};

export const research = {
  slug: "triage",
  title: "TRIAGE",
  full: "Trust-aware Routing between Image-text pattern experts And Grounded-Evidence fact-checkers for Multimodal Fake News Detection",
  status: "Paper under review",
  authors: "Abhinav Jha, Ujwala Baruah Â· NIT Silchar",
  code: "https://github.com/supabhinav/triage-fakenews",
  summary:
    "Detectors trained to spot fake posts on one platform often fail on another. TRIAGE combines image-text pattern models with zero-shot LLM fact-checkers, and decides for every post how far to trust each one, using only label-free signals.",
  headline: { from: 0.753, to: 0.812, label: "Mean cross-domain AUC" },
  tech: ["PyTorch", "CLIP", "SigLIP", "DeBERTa-v3", "Qwen2.5-VL", "LoRA", "Calibration"],
  table: {
    headers: ["System", "Train posts", "Acc", "F1", "AUC"],
    rows: [
      ["Base paper, CLIP+LoRA (reported)", "4k", "0.833", "0.794", "â€“"],
      ["CLIP+LoRA (our reproduction, 5 seeds)", "4k", "0.838", "0.810", "0.908"],
      ["Late-fusion stack", "4k", "0.884", "0.865", "0.952"],
      ["Stack + Qwen2.5-VL-3B LoRA (3 seeds)", "20k", "0.906", "0.891", "0.966"],
    ],
  },
  crossDomain: [
    { label: "Snopes AUC", from: "0.617", to: "0.832" },
    { label: "Mean AUC (3 datasets)", from: "0.753", to: "0.812" },
    { label: "Fakeddit AUC (kept)", from: "0.940", to: "0.940" },
  ],
  findings: [
    "The base paper's Snopes accuracy (0.714) equals the majority-class rate (0.709): it had not learned to transfer.",
    "Unfiltered web evidence leaks Snopes labels, so retrieved evidence must be filtered before it can be trusted.",
    "Negated prompts invert vision-language model judgements: a measurable yes-bias.",
    "With an LLM evidence ensemble, Snopes AUC reaches 0.842 zero-shot, where the best Fakeddit-trained model scores 0.54â€“0.68.",
  ],
  points: [
    "Reproduced a 2025 PLoS ONE baseline, then beat it: F1 0.794 â†’ 0.891.",
    "Pattern experts: CLIP/SigLIP fusion, LoRA-tuned CLIP-L, SigLIP, DeBERTa-v3 and Qwen2.5-VL.",
    "Knowledge experts: zero-shot Qwen2.5 fact-checkers (3Bâ€“32B), optionally with retrieved evidence.",
    "A gate routes each post using OOD scores, confidence and expert disagreement, evaluated leave-one-domain-out on Fakeddit, Snopes and MediaEval 2016.",
  ],
};

export const projects: Project[] = [
  {
    slug: "newssphere",
    name: "NewsSphere",
    tagline: "Personalised news that doesn't trap you in a bubble",
    summary:
      "A live news site with a neural recommender (NRMS + fine-tuned DistilBERT) trained on Microsoft MIND, MMR diversity re-ranking, English and Hindi feeds, story clustering and a cited news assistant.",
    accent: "from-accent to-accent",
    tech: ["PyTorch", "DistilBERT", "NRMS", "FAISS", "Flask", "Gemini", "GitHub Actions"],
    metrics: [
      { label: "AUC", value: "0.684" },
      { label: "NDCG@10", value: "0.431" },
      { label: "Diversity", value: "+17%" },
    ],
    highlights: [
      "Fine-tuned DistilBERT news encoder beats popularity and hybrid baselines on an unseen MIND day.",
      "MMR re-ranking (Î» = 0.2) makes the top 10 ~17% more diverse with no measurable NDCG loss.",
      "Groups reports of one event across publishers (F1 0.614 vs Google News); assistant finds the right story in top-6 for 95% of questions.",
    ],
    live: "https://supabhinav-newssphere.hf.space",
    image: "/projects/ns-live_for_you.png",
    gallery: [
      { src: "/projects/ns-live_home.png", caption: "Top stories from 9+ English and Hindi publishers, refreshed hourly" },
      { src: "/projects/ns-live_for_you.png", caption: "For you: neural recommendations, each with a reason" },
      { src: "/projects/ns-live_story.png", caption: "One event, every publisher: coverage comparison and timeline" },
      { src: "/projects/ns-live_assistant.png", caption: "Ask the news: answers with numbered sources" },
      { src: "/projects/ns-live_model.png", caption: "Public model demo page" },
    ],
    architecture: ["Google News + 9 RSS feeds", "Hourly ingest & dedupe", "DistilBERT news encoder", "NRMS user model", "MMR re-rank (w=0.2)", "Flask app on HF Spaces"],
    code: "https://github.com/supabhinav/NewsSphere-Diversified-News-Recommendation-System",
    problem:
      "Recommenders that only optimise clicks narrow what people read. I wanted one that learns your interests but keeps the feed varied, and that works on live Indian and international news in two languages.",
    approach: [
      "Trained NRMS with a DistilBERT news encoder on Microsoft MIND-small, compared against random, popularity, hybrid and word-embedding baselines.",
      "Added Maximal Marginal Relevance re-ranking and swept the weight to find the point where diversity rises without hurting ranking quality.",
      "Ingests Google News and nine RSS feeds hourly, clusters reports of the same event, and builds timelines and coverage comparisons.",
      "A Gemini-powered assistant answers questions about the news with cited sources, using semantic search over recent articles.",
      "Flask app with auth, profiles, topic follow, daily digest, tests in CI, deployed on Hugging Face Spaces.",
    ],
    results: {
      headers: ["Model", "AUC", "MRR", "NDCG@10"],
      rows: [
        ["Random", "0.501", "0.219", "0.287"],
        ["Popularity", "0.580", "0.263", "0.339"],
        ["Hybrid (CF + content)", "0.554", "0.249", "0.327"],
        ["Neural, word embeddings", "0.663", "0.314", "0.411"],
        ["Neural, DistilBERT (shipped)", "0.684", "0.333", "0.431"],
      ],
    },
    next: ["Train on MIND-large", "Online A/B of the diversity weight", "Hindi-specific news encoder"],
  },
  {
    slug: "prepdesk",
    name: "PrepDesk",
    tagline: "Resume checks and interview prep, grounded in your own documents",
    summary:
      "Full-stack career platform: ATS-style scoring across six categories, missing-skill detection, job-match reports, tailored interview questions and a RAG assistant that cites file and page.",
    accent: "from-accent to-accent",
    tech: ["React", "FastAPI", "PostgreSQL", "pgvector", "LangChain", "Gemini", "JWT", "Tailwind"],
    metrics: [
      { label: "MRR", value: "0.911" },
      { label: "Top-1 hit", value: "88%" },
      { label: "vs keyword", value: "+32 pts" },
    ],
    highlights: [
      "RAG over resume, job post and prep material with page-level citations.",
      "Labelled evaluation set chose the retrieval method and chunk size that ships: embeddings rank the right page first 88% of the time vs 56% for keyword search.",
      "pgvector in production, cosine similarity locally, BM25 fallback when embeddings are unavailable. JWT auth and per-user isolation.",
    ],
    live: "https://prepdesk-pink.vercel.app",
    code: "https://github.com/supabhinav/Prepdesk-Resume-Analyser-Assistant",
    image: "/projects/pd-dashboard.jpg",
    gallery: [
      { src: "/projects/pd-dashboard.jpg", caption: "Dashboard with score history across every check" },
      { src: "/projects/pd-ats.jpg", caption: "ATS analysis across six categories with missing skills" },
      { src: "/projects/pd-assistant.jpg", caption: "Document assistant with file-and-page citations" },
    ],
    architecture: ["PDF parsed in memory", "Page-tagged chunks", "Gemini embeddings", "pgvector â†’ cosine â†’ BM25", "FastAPI + JWT", "React on Vercel"],
    problem:
      "Candidates get vague resume feedback and AI answers they can't verify. PrepDesk gives specific, measurable feedback and makes every answer traceable to a page.",
    approach: [
      "Resumes are parsed in memory and never stored; only extracted text is kept.",
      "Documents are split into page-tagged passages, embedded with Gemini and stored in Supabase pgvector.",
      "Retrieval falls back gracefully: pgvector â†’ local cosine â†’ BM25 keyword scoring.",
      "Built a labelled question set to compare search methods and chunk sizes; the evaluation decides the production config.",
      "React 18 + Vite + Tailwind frontend on Vercel; async FastAPI + SQLAlchemy backend on Render; CI on GitHub Actions.",
    ],
    results: {
      headers: ["Retrieval method", "Right page ranked first"],
      rows: [
        ["Keyword (BM25)", "56%"],
        ["Gemini embeddings (shipped)", "88%"],
      ],
    },
    next: ["Hybrid re-ranking with a cross-encoder", "Mock interview mode with voice", "Team accounts for placement cells"],
  },
  {
    slug: "customer-analytics",
    name: "Customer Analytics",
    tagline: "Churn, lifetime value and next-best action from raw transactions",
    summary:
      "Turns two years of retail transactions into RFM segments, churn risk, 90-day CLV and recommended actions, with SHAP explanations, served by FastAPI and explored in Streamlit.",
    accent: "from-accent to-accent",
    tech: ["XGBoost", "scikit-learn", "BG/NBD", "SHAP", "FastAPI", "Streamlit", "SQL"],
    metrics: [
      { label: "Churn AUC", value: "0.808" },
      { label: "CLV lift", value: "6Ã—" },
      { label: "Spearman", value: "0.576" },
    ],
    highlights: [
      "Strict time-based splits: four validation periods choose the model, the final 90 days only report.",
      "Top 10% of customers by predicted CLV went on to spend ~6Ã— the average.",
      "Campaign planner with budget, break-even win-back rate and a control group; what-if simulator rescoring customers live.",
    ],
    code: "https://github.com/supabhinav/Ecommerce-Customer-Analytics",
    image: "/projects/ec-dashboard.png",
    gallery: [{ src: "/projects/ec-dashboard.png", caption: "Executive dashboard: revenue, orders, countries and revenue at risk" }],
    architecture: ["2 years of transactions", "RFM features + SQL checks", "BG/NBD Â· LogReg Â· XGBoost", "Time-based validation", "SHAP explanations", "FastAPI + Streamlit"],
    problem:
      "Marketing teams need to know who is about to leave, who is worth saving, and what to offer them, with reasons they can trust.",
    approach: [
      "Built RFM features and five segments: Champions, Loyal, New, At Risk, Lost.",
      "Compared BG/NBD, logistic regression, XGBoost and random forest on rolling time-based splits to avoid leakage.",
      "BG/NBD + Gamma-Gamma for CLV; SHAP for per-customer explanations.",
      "SQL reports answering nine business questions with data-quality checks; a feature store cut scoring latency.",
    ],
    results: {
      headers: ["Task", "Metric", "Validation", "Final 90 days"],
      rows: [
        ["Churn", "ROC-AUC", "0.788", "0.808"],
        ["CLV", "Spearman", "0.505", "0.576"],
        ["CLV", "Top-decile lift", "6.00Ã—", "5.98Ã—"],
      ],
    },
    next: ["Uplift modelling for campaign targeting", "Streaming feature updates", "Deploy the dashboard publicly"],
  },
];

export const otherWork = [
  {
    name: "Linux CFS Scheduler Simulation",
    category: "Systems",
    desc: "C++ simulation of Linux's Completely Fair Scheduler: a vruntime-ordered run queue, priority weights, CPU- and I/O-bound tasks, and a plotted timeline of every turn.",
    tech: ["C++", "CMake", "Python"],
    code: "https://github.com/supabhinav/Linux-Task-Scheduler-Simulation",
    kind: "cfs",
  },
  {
    name: "Legal Aid",
    category: "Full-stack",
    desc: "Platform that makes Indian law approachable: searchable IPC sections, common legal Q&A, know-your-rights guides and a community forum, with an admin panel.",
    tech: ["Full-stack", "Vercel", "Render"],
    code: "https://github.com/supabhinav/Legal-Assistance",
    live: "https://legal-aid-six.vercel.app",
  },
  {
    name: "AI Knowledge Base Assistant",
    category: "GenAI",
    desc: "Semantic search and cited Q&A over company documents. Uploads go to S3, an SNS-triggered Lambda chunks and embeds them, and answers come back with sources.",
    tech: ["Spring Boot 3", "React", "AWS S3 Â· DynamoDB Â· Lambda", "OpenAI", "JWT"],
    code: "https://github.com/supabhinav/AI-Knowledege-Base-Internal-Search-Assistant",
  },
  {
    name: "Device Monitor (C++ / TCP)",
    category: "Systems",
    desc: "TCP telemetry server and simulated sensor clients in C++17 with Boost.Asio. Parses and validates messages, raises temperature and pressure alerts, and logs results.",
    tech: ["C++17", "Boost.Asio", "Networking"],
    code: "https://github.com/supabhinav/CPP-Device-Monitoring",
  },
  {
    name: "CPU Cache Simulator",
    category: "Systems",
    desc: "Single-level cache simulator in C with configurable size, associativity and block size, LRU replacement, and write-through, no-write-allocate policy over a 24-bit address space.",
    tech: ["C", "Computer Architecture"],
    code: "https://github.com/supabhinav/CPU-Cache-Simulator",
  },
  {
    name: "Document Chat Assistant",
    category: "GenAI",
    desc: "Upload a PDF and ask questions about it. Chunks are embedded with Gemini, and the top-3 passages ground every answer, which says so when it doesn't know.",
    tech: ["React", "Express", "LangChain", "Gemini"],
    code: "https://github.com/supabhinav/Document-Chat-Assistant",
  },
  {
    name: "Hotel Booking Application",
    category: "Full-stack",
    desc: "Room search by date, bookings by confirmation code, booking history and an admin dashboard, secured with Spring Security and JWT roles.",
    tech: ["Spring Boot 3", "React", "MySQL", "JWT"],
    code: "https://github.com/supabhinav/Hotel-Booking-Applications",
  },
  {
    name: "Hindi Geopolitics Chatbot",
    category: "ML / NLP",
    desc: "A conversational assistant that answers geopolitics questions in Hindi, with custom NLU intents, stories and rules on the Rasa framework, plus a web chat UI.",
    tech: ["Rasa", "NLU", "Python"],
    code: "https://github.com/supabhinav/RASAChatbot",
  },
];

export const workflow = [
  {
    step: "01", title: "Data", kicker: "Understand before modelling",
    body: "Clean, deduplicate and audit the data. Build SQL checks, find leakage, and set up the split that matches the real world: time-based, held-out day or leave-one-domain-out.",
    example: "Customer Analytics: four rolling validation periods, final 90 days untouched.",
    stat: "0 leaks",
  },
  {
    step: "02", title: "Model", kicker: "Baselines, then neural",
    body: "Start with random, popularity and keyword baselines, then earn every gain with transformers, LoRA fine-tuning, two-tower recommenders or retrieval pipelines.",
    example: "NewsSphere: 5 models compared, DistilBERT NRMS ships.",
    stat: "AUC 0.684",
  },
  {
    step: "03", title: "Evaluate", kicker: "Numbers that survive review",
    body: "Labelled evaluation sets, multiple seeds, significance tests and honest negative results. The evaluation decides what goes to production.",
    example: "PrepDesk: labelled questions picked embeddings over BM25 (88% vs 56%).",
    stat: "MRR 0.911",
  },
  {
    step: "04", title: "Ship", kicker: "If nobody can use it, it doesn't count",
    body: "FastAPI or Flask services, auth, background jobs, monitoring, CI with tests, and a live URL on Vercel, Render or Hugging Face Spaces.",
    example: "NewsSphere and PrepDesk are live with CI on every push.",
    stat: "2 live apps",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "C++", "Java", "C", "SQL", "JavaScript", "TypeScript"] },
  { group: "Machine Learning", items: ["PyTorch", "scikit-learn", "XGBoost", "Deep Learning", "NLP", "Recommender Systems", "Statistics", "SHAP"] },
  { group: "GenAI / LLMs", items: ["Transformers", "LangChain", "RAG", "LoRA", "Embeddings", "FAISS", "pgvector", "Hugging Face"] },
  { group: "Backend & Data", items: ["FastAPI", "Flask", "Spring Boot", "REST APIs", "PostgreSQL", "MySQL", "Pandas", "NumPy"] },
  { group: "Frontend", items: ["React", "Tailwind CSS", "Streamlit", "Vite"] },
  { group: "Tools & Core CS", items: ["Docker", "Git", "GitHub Actions", "pytest", "DSA", "System Design", "OS", "DBMS", "Networks"] },
];

export const timeline = [
  {
    when: "Aug 2025 â€“ Present",
    title: "Teaching Assistant",
    org: "Dept. of CSE, NIT Silchar",
    desc: "Mentor 200+ undergraduates in Operating Systems, DBMS and OOP labs; assist with evaluations.",
    type: "work",
  },
  {
    when: "Aug 2025 â€“ Present",
    title: "M.Tech, Computer Science & Engineering",
    org: "National Institute of Technology Silchar",
    desc: "Research in multimodal fake news detection (TRIAGE, paper under review).",
    type: "edu",
  },
  {
    when: "2025",
    title: "Qualified GATE 2025 (CS & IT)",
    org: "IISc / IITs",
    desc: "National graduate engineering exam.",
    type: "award",
  },
  {
    when: "Dec 2021 â€“ May 2025",
    title: "B.Tech, Computer Science & Engineering",
    org: "Motihari College of Engineering",
    desc: "CGPA 8.38.",
    type: "edu",
  },
];

export const certifications = [
  { name: "GATE 2025 Qualified", issuer: "CS & IT", url: "https://drive.google.com/file/d/1gbjgL8_AhI2htSNsDlNCMHIGyMOuPAfM/view?usp=sharing" },
  { name: "Introduction to Cybersecurity", issuer: "Cisco", url: "https://drive.google.com/file/d/1Q_yeFI0Zqc6YKyjeovUlVTdvKnrK5za9/view?usp=drivesdk" },
  { name: "Foundations of Cybersecurity", issuer: "Google", url: "https://drive.google.com/file/d/1WoDr9xSwUrxyf2IijJcff3yZBSS5wBxE/view?usp=drive_link" },
  { name: "Joy of Computing Using Python", issuer: "NPTEL Â· IIT Madras", url: "https://drive.google.com/file/d/1O3trSjpui09UDhhB06G7WleqULh0kUFn/view?usp=drivesdk" },
  { name: "Database Management System", issuer: "NPTEL Â· IIT Kharagpur", url: "https://drive.google.com/file/d/1NujVd7UIkYBEws_1H1HqGsfBee00JFXo/view?usp=drivesdk" },
  { name: "Developer Superset", issuer: "Salesforce", url: "https://drive.google.com/file/d/1Mvx3FWZwhiLFYteFV_WdxhEeNBLapZ-s/view?usp=sharing" },
  { name: "200+ DSA problems", issuer: "LeetCode Â· HackerRank Â· GfG", url: "https://leetcode.com/u/supabhinav/" },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "process", label: "Approach" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];
