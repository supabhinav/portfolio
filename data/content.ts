// All site content lives here. Edit this file to update the portfolio.

// Change this to your real domain once it is live.
export const siteUrl = "https://abhinav-jha-dev.vercel.app";

export const profile = {
  name: "Abhinav Jha",
  short: "AJ",
  headline: "I build ML systems that ship, and I measure them.",
  roles: ["Software Development Engineer", "Machine Learning Engineer", "GenAI Developer"],
  focus: [
    { n: "01", title: "Software engineering", short: "SDE", desc: "Backends in Java/Spring Boot, Flask and FastAPI, React front ends, C/C++ systems work, Docker and cloud deploys." },
    { n: "02", title: "Machine learning", short: "ML", desc: "Recommenders, classifiers and multimodal models, evaluated honestly on data they have never seen." },
    { n: "03", title: "Generative AI", short: "GenAI", desc: "RAG pipelines, tool-using agents over MCP with guardrails and evals, embeddings and vector search, LoRA fine-tuning." },
  ],
  intro:
    "M.Tech CSE student at NIT Silchar building recommenders, retrieval-augmented assistants and multimodal models, from raw data to a deployed product, each one evaluated on data it has never seen.",
  location: "Silchar, Assam, India",
  email: "cseabhinav2344@gmail.com",
  resume: "/resume.pdf",
  photo: "/profile.jpg",
  status: "M.Tech CSE · NIT Silchar",
  links: {
    github: "https://github.com/supabhinav",
    linkedin: "https://linkedin.com/in/supabhinav",
    leetcode: "https://leetcode.com/u/supabhinav/",
  },
  about: [
    "I'm an ML engineer in training who likes the unglamorous half of machine learning as much as the models: clean data and evaluations that would survive a reviewer. I did my B.Tech in CSE at Motihari College of Engineering (CGPA 8.38), qualified GATE 2025, and I'm now doing my M.Tech at NIT Silchar.",
    "My projects sit where ML meets real software. NewsSphere recommends news without trapping readers in a bubble. PrepDesk answers questions about your resume and cites the exact page. PennyWise is a self-hosted money manager whose AI agent can only act through guarded MCP tools. TRIAGE, my research, teaches fake-news detectors when to trust pattern models and when to ask an LLM fact-checker.",
    "Every number on this site comes from a held-out day, a time-based split or a labelled evaluation set, and the code is public. When I'm not building, I'm a TA for 200+ undergraduates in OS, DBMS and OOP labs.",
  ],
  principles: [
    { t: "Measure everything", d: "Every model is judged on held-out data with clear metrics, so the numbers mean something." },
    { t: "No leakage", d: "Time-based splits, held-out days and leave-one-domain-out. Test data stays untouched." },
    { t: "Ship it", d: "CI, tests, auth and a live URL. A model nobody can use doesn't count." },
  ],
  openTo: "Open to SDE, ML Engineer and GenAI roles",
};

export const metrics = [
  { value: 0.966, decimals: 3, label: "AUC", note: "TRIAGE · in-domain" },
  { value: 0.911, decimals: 3, label: "MRR", note: "PrepDesk retrieval" },
  { value: 17, decimals: 0, suffix: "%", prefix: "+", label: "Diversity", note: "NewsSphere MMR" },
  { value: 6, decimals: 0, suffix: "×", label: "Top-decile lift", note: "Customer CLV" },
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
  authors: "Abhinav Jha, Ujwala Baruah · NIT Silchar",
  code: "https://github.com/supabhinav/triage-fakenews",
  summary:
    "Detectors trained to spot fake posts on one platform often fail on another. TRIAGE combines image-text pattern models with zero-shot LLM fact-checkers, and decides for every post how far to trust each one, using only label-free signals.",
  headline: { from: 0.753, to: 0.812, label: "Mean cross-domain AUC" },
  tech: ["PyTorch", "CLIP", "SigLIP", "DeBERTa-v3", "Qwen2.5-VL", "LoRA", "Calibration"],
  table: {
    headers: ["System", "Train posts", "Acc", "F1", "AUC"],
    rows: [
      ["Base paper, CLIP+LoRA (reported)", "4k", "0.833", "0.794", "–"],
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
    "With an LLM evidence ensemble, Snopes AUC reaches 0.842 zero-shot, where the best Fakeddit-trained model scores 0.54–0.68.",
  ],
  points: [
    "Reproduced a 2025 PLoS ONE baseline, then beat it: F1 0.794 → 0.891.",
    "Pattern experts: CLIP/SigLIP fusion, LoRA-tuned CLIP-L, SigLIP, DeBERTa-v3 and Qwen2.5-VL.",
    "Knowledge experts: zero-shot Qwen2.5 fact-checkers (3B–32B), optionally with retrieved evidence.",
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
      "Fine-tuned DistilBERT news encoder reaches AUC 0.684 and NDCG@10 0.431 on an unseen MIND day.",
      "MMR re-ranking (λ = 0.2) makes the top 10 ~17% more diverse with no measurable NDCG loss.",
      "Groups reports of one event across publishers (F1 0.614 against Google News story groups); assistant finds the right story in top-6 for 95% of questions.",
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
      "Trained NRMS with a fine-tuned DistilBERT news encoder on Microsoft MIND-small and evaluated it on a held-out day.",
      "Added Maximal Marginal Relevance re-ranking and swept the weight to find the point where diversity rises without hurting ranking quality.",
      "Ingests Google News and nine RSS feeds hourly, clusters reports of the same event, and builds timelines and coverage comparisons.",
      "A Gemini-powered assistant answers questions about the news with cited sources, using semantic search over recent articles.",
      "Flask app with auth, profiles, topic follow, daily digest, tests in CI, deployed on Hugging Face Spaces.",
    ],
    results: {
      headers: ["Metric", "Held-out MIND day"],
      rows: [
        ["AUC", "0.684"],
        ["MRR", "0.333"],
        ["NDCG@10", "0.431"],
        ["Top-10 diversity (MMR, w = 0.2)", "+17%"],
        ["Story grouping F1", "0.614"],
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
      { label: "ATS checks", value: "6" },
    ],
    highlights: [
      "RAG over resume, job post and prep material with page-level citations.",
      "Tuned on a labelled question set: the assistant ranks the right page first 88% of the time (MRR 0.911).",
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
    architecture: ["PDF parsed in memory", "Page-tagged chunks", "Gemini embeddings", "pgvector → cosine → BM25", "FastAPI + JWT", "React on Vercel"],
    problem:
      "Candidates get vague resume feedback and AI answers they can't verify. PrepDesk gives specific, measurable feedback and makes every answer traceable to a page.",
    approach: [
      "Resumes are parsed in memory and never stored; only extracted text is kept.",
      "Documents are split into page-tagged passages, embedded with Gemini and stored in Supabase pgvector.",
      "Retrieval falls back gracefully: pgvector → local cosine → BM25 keyword scoring.",
      "Built a labelled question set to tune retrieval and chunk size; the evaluation decides the production config.",
      "React 18 + Vite + Tailwind frontend on Vercel; async FastAPI + SQLAlchemy backend on Render; CI on GitHub Actions.",
    ],
    results: {
      headers: ["Metric", "Labelled question set"],
      rows: [
        ["Right page ranked first", "88%"],
        ["MRR", "0.911"],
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
    tech: ["XGBoost", "scikit-learn", "BG/NBD", "SHAP", "MLflow", "FastAPI", "Streamlit", "Postgres", "Docker"],
    metrics: [
      { label: "Churn AUC", value: "0.808" },
      { label: "CLV lift", value: "6×" },
      { label: "Spearman", value: "0.576" },
    ],
    highlights: [
      "Strict time-based splits: four validation periods choose the model, the final 90 days only report.",
      "Top 10% of customers by predicted CLV went on to spend ~6× the average.",
      "Campaign planner with budget, break-even win-back rate and a control group; what-if simulator rescoring customers live.",
      "Product picks: 37.9% of customers who bought something new bought one of their 10 suggestions, against 29.7% for best sellers.",
    ],
    live: "https://abhinavjha-customer-intelligence.streamlit.app",
    code: "https://github.com/supabhinav/Ecommerce-Customer-Analytics",
    image: "/projects/ec-dashboard.png",
    gallery: [{ src: "/projects/ec-dashboard.png", caption: "Executive dashboard: revenue, orders, countries and revenue at risk" }],
    architecture: ["2 years of transactions", "RFM features + SQL checks", "BG/NBD · LogReg · XGBoost", "Time-based validation", "SHAP explanations", "FastAPI + Streamlit"],
    problem:
      "Marketing teams need to know who is about to leave, who is worth saving, and what to offer them, with reasons they can trust.",
    approach: [
      "Built RFM features and five segments: Champions, Loyal, New, At Risk, Lost.",
      "XGBoost for churn, validated on rolling time-based splits to avoid leakage.",
      "BG/NBD + Gamma-Gamma for CLV; SHAP for per-customer explanations.",
      "SQL reports answering nine business questions with data-quality checks; a feature store cut scoring latency.",
      "Live orders through POST /v1/orders on a durable queue: with 3,000 orders and one of two workers killed partway, none were lost.",
      "A Model Health page replays a year of drift and accuracy checks; training runs are tracked in MLflow; CI on GitHub Actions.",
    ],
    results: {
      headers: ["Task", "Metric", "Validation", "Final 90 days"],
      rows: [
        ["Churn", "ROC-AUC", "0.788", "0.808"],
        ["CLV", "Spearman", "0.505", "0.576"],
        ["CLV", "Top-decile lift", "6.00×", "5.98×"],
        ["Product picks", "Hit rate vs best sellers", "–", "37.9% vs 29.7%"],
      ],
    },
    next: ["Uplift modelling for campaign targeting", "Streaming feature updates", "Calibrate churn probabilities"],
  },
  {
    slug: "pennywise",
    name: "PennyWise",
    tagline: "A free, self-hosted money manager with a guarded AI agent",
    summary:
      "A family money manager: budgets, bills, goals, shared expenses, a paper-style notebook and bank statement import, stored in one SQLite file. An optional AI agent works through a 12-tool MCP server, behind guardrails, scored on a 22-prompt eval set.",
    accent: "from-accent to-accent",
    tech: ["Python", "Starlette", "SQLite", "React", "MCP", "Claude", "Ollama", "pytest"],
    metrics: [
      { label: "MCP tools", value: "12" },
      { label: "Agent evals", value: "22" },
      { label: "Local model", value: "21/22" },
    ],
    highlights: [
      "Optional AI agent, on Claude or a free local Qwen3 model via Ollama, acts only through a per-user MCP server with 12 tools.",
      "Guardrails block card numbers, ask before deleting or saving large amounts, and hide any ₹ figure that no tool returned; the local model passes 21 of 22 eval prompts.",
      "Every query is scoped to the logged-in user, and tests try every API route without a login and as another user. Passwords, PINs and recovery codes are scrypt hashes.",
    ],
    live: "https://pennywise-10ht.onrender.com",
    code: "https://github.com/supabhinav/pennywise",
    image: "/projects/pw-dashboard.jpg",
    gallery: [
      { src: "/projects/pw-dashboard.jpg", caption: "Dashboard: balances, spending and upcoming bills (sample data)" },
      { src: "/projects/pw-transactions.jpg", caption: "Transactions with search, filters and payment methods" },
      { src: "/projects/pw-budgets.jpg", caption: "Budgets with carry-forward and 80/90/100% warnings" },
      { src: "/projects/pw-reports.jpg", caption: "Reports by week, month or financial year; PDF, Excel, CSV" },
      { src: "/projects/pw-insights.jpg", caption: "Insights: month-end forecast and unusual expenses" },
      { src: "/projects/pw-notebook.jpg", caption: "Notebook: write \"Milk 60\" per line, save as transactions" },
    ],
    architecture: ["React pages", "Starlette API + login check", "Python modules", "SQLite file", "Rules assistant or Claude/Ollama agent", "Guardrails → per-user MCP server"],
    problem:
      "Families want to track shared money without a subscription, a cloud account or handing their records to someone else, and an AI assistant over financial data has to be safe before it is clever.",
    approach: [
      "Everything lives in one SQLite file on the computer that runs it; each person has their own login and sees only their own records.",
      "Imports bank and UPI statements (PDF, Excel, CSV), pasted bank SMS and receipt photos (Tesseract OCR), and recognises rows saved before as duplicates.",
      "Predictions are plain statistics on your own records, so each one can be explained; categories come from a small naive Bayes classifier that learns from corrections.",
      "The free assistant follows rules; the optional agent runs on Claude or a local Ollama model and can act only through an MCP server with 12 tools, behind guardrails.",
      "An eval harness scores the chosen model on 22 test prompts against temporary data; pytest covers auth, isolation between users and every API route.",
    ],
    results: {
      headers: ["Check", "Result"],
      rows: [
        ["Agent eval prompts, local Qwen3-4B", "21 / 22"],
        ["MCP tools exposed to the agent", "12"],
        ["API routes tested without a login and cross-user", "All"],
        ["Budget warnings", "80 · 90 · 100%"],
      ],
    },
    next: ["Encrypt the data file at rest", "More bank statement layouts", "Multi-currency reports"],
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
    tech: ["Spring Boot 3", "React", "AWS S3 · DynamoDB · Lambda", "OpenAI", "JWT"],
    code: "https://github.com/supabhinav/AI-Knowledege-Base-Internal-Search-Assistant",
  },
  {
    name: "Device Monitor (C++ / TCP)",
    category: "Systems",
    desc: "TCP server and simulated sensors in C++17 with Boost.Asio, exchanging CRC16-checked binary packets from a portable C protocol layer. Rejects damaged packets, raises alerts, and is tested against split, slow and disconnecting clients on Linux and Windows CI.",
    tech: ["C++17", "Boost.Asio", "CMake", "CRC16", "GitHub Actions"],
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
    desc: "Room search by date, booking and cancellation, and an admin dashboard with occupancy and revenue. Row locks prevent double bookings: of 6 simultaneous requests for one room, exactly 1 succeeds.",
    tech: ["Spring Boot 3", "React", "MySQL", "JWT"],
    code: "https://github.com/supabhinav/Hotel-Booking-Applications",
    live: "https://luminous-haven.vercel.app",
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
    step: "02", title: "Model", kicker: "The right model for the job",
    body: "Pick the architecture the problem needs: transformers, LoRA fine-tuning, neural recommenders, gradient boosting or retrieval pipelines.",
    example: "NewsSphere: a fine-tuned DistilBERT NRMS recommender.",
    stat: "AUC 0.684",
  },
  {
    step: "03", title: "Evaluate", kicker: "Numbers that survive review",
    body: "Labelled evaluation sets, multiple seeds, significance tests and honest negative results. The evaluation decides what goes to production.",
    example: "PrepDesk: a labelled question set tunes retrieval; right page first 88% of the time.",
    stat: "MRR 0.911",
  },
  {
    step: "04", title: "Ship", kicker: "If nobody can use it, it doesn't count",
    body: "FastAPI or Flask services, auth, background jobs, monitoring, CI with tests, and a live URL on Vercel, Render or Hugging Face Spaces.",
    example: "NewsSphere, PrepDesk, PennyWise and Customer Analytics are all live, with CI on every push.",
    stat: "4 live apps",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "C++", "Java", "C", "SQL", "JavaScript", "TypeScript"] },
  { group: "Machine Learning", items: ["PyTorch", "scikit-learn", "XGBoost", "Deep Learning", "NLP", "Recommender Systems", "Statistics", "SHAP"] },
  { group: "GenAI / LLMs", items: ["Transformers", "LangChain", "RAG", "LoRA", "Embeddings", "FAISS", "pgvector", "Hugging Face", "AI Agents", "MCP", "LLM Evals", "Ollama"] },
  { group: "Backend & Data", items: ["FastAPI", "Flask", "Starlette", "Spring Boot", "REST APIs", "PostgreSQL", "MySQL", "SQLite", "Pandas", "NumPy", "MLflow"] },
  { group: "Frontend", items: ["React", "Tailwind CSS", "Streamlit", "Vite"] },
  { group: "Tools & Core CS", items: ["Docker", "Git", "GitHub Actions", "pytest", "CMake", "Boost.Asio", "DSA", "System Design", "OS", "DBMS", "Networks"] },
];

export const timeline = [
  {
    when: "Aug 2025 – Present",
    title: "Teaching Assistant",
    org: "Dept. of CSE, NIT Silchar",
    desc: "Mentor 200+ undergraduates in Operating Systems, DBMS and OOP labs; assist with evaluations.",
    type: "work",
  },
  {
    when: "Aug 2025 – Present",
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
    when: "Dec 2021 – May 2025",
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
  { name: "Joy of Computing Using Python", issuer: "NPTEL · IIT Madras", url: "https://drive.google.com/file/d/1O3trSjpui09UDhhB06G7WleqULh0kUFn/view?usp=drivesdk" },
  { name: "Database Management System", issuer: "NPTEL · IIT Kharagpur", url: "https://drive.google.com/file/d/1NujVd7UIkYBEws_1H1HqGsfBee00JFXo/view?usp=drivesdk" },
  { name: "Developer Superset", issuer: "Salesforce", url: "https://drive.google.com/file/d/1Mvx3FWZwhiLFYteFV_WdxhEeNBLapZ-s/view?usp=sharing" },
  { name: "200+ DSA problems", issuer: "LeetCode · HackerRank · GfG", url: "https://leetcode.com/u/supabhinav/" },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "process", label: "Approach" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];
