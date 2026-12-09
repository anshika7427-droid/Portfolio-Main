export interface ProjectArchitectureNode {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  stack: string[];
  highlights: string[];
  architectureFlow: ProjectArchitectureNode[];
  metrics: { label: string; value: string }[];
  previewImage: string;
  repoUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'credit-engine',
    index: '01',
    title: 'AURA',
    subtitle: 'Alternative Data Credit Engine for the Invisible Customer',
    category: 'ML Pipeline · FastAPI · FinTech',
    summary:
      'Hybrid deterministic knockout rules paired with a LightGBM binary classifier to underwrite first-time and gig-economy borrowers lacking traditional bureau history, complete with local SHAP explainability and regulatory auditability.',
    stack: [
      'Python',
      'FastAPI',
      'Pydantic',
      'LightGBM',
      'SHAP',
      'scikit-learn',
      'pandas',
      'NumPy',
      'SQLAlchemy',
      'SQLite',
      'React',
      'TypeScript',
      'Vite',
      'Streamlit',
    ],
    highlights: [
      'Hybrid deterministic knockout rules + LightGBM binary classifier for first-time/gig-economy borrowers',
      'Per-prediction SHAP TreeExplainer local explainability for transparent underwriting decisions',
      '300–900 credit score mapping & Prime / Near-Prime / Subprime risk tiering',
      'Trained and evaluated on a 10,000+ synthetic borrower dataset (UPI velocity, cashflow volatility, utility bills, GST)',
      'Persistent SQLAlchemy + SQLite audit trail recording feature vectors, scores, and reason codes',
      'Dual React/TypeScript + Streamlit frontends aligned with India’s Account Aggregator (AA) & RBI Digital Lending frameworks',
    ],
    architectureFlow: [
      { label: 'AA Signals', detail: 'UPI, Utility, GST & Cashflow Volatility' },
      { label: 'Rule Engine', detail: 'Deterministic Policy Knockouts' },
      { label: 'LightGBM + SHAP', detail: 'Classifier & TreeExplainer Attributions' },
      { label: '300–900 Tiering', detail: 'Prime / Near-Prime / Subprime + SQLite Audit' },
    ],
    metrics: [
      { label: 'Dataset Scale', value: '10,000+ Borrowers' },
      { label: 'Score Range', value: '300 – 900' },
      { label: 'Compliance', value: 'AA & RBI Aligned' },
    ],
    previewImage: '/images/projects/aura.jpg',
  },
  {
    id: 'resolve-cybersec',
    index: '02',
    title: 'RESOLVE — AI-Powered Cybersecurity Decision Intelligence Platform',
    subtitle: 'Multi-Agent Incident Response & Real-Time SSE Streaming',
    category: 'Multi-Agent AI · FastAPI · Streaming',
    summary:
      'Four-stage autonomous security analysis pipeline transforming raw telemetry alerts into grounded, executive-ready incident-response briefs over real-time Server-Sent Events.',
    stack: [
      'Python',
      'FastAPI',
      'Uvicorn',
      'Pydantic',
      'HTTPX',
      'Server-Sent Events (SSE)',
      'Ollama',
      'Groq API',
      'React',
      'Vite',
      'React Router',
      'Framer Motion',
    ],
    highlights: [
      'Four-agent pipeline (Scout → Investigator → Impact → Commander) converting raw security alerts into structured incident-response briefs',
      'Grounded local CVE, asset-inventory, and playbook knowledge layer to eliminate hallucinated remediation steps',
      'Real-time /api/stream SSE streaming to a React/Framer Motion UI via custom useSSEPipeline hook',
      'Ollama-first, Groq-fallback LLM routing with strict Pydantic schema validation across every agent boundary',
    ],
    architectureFlow: [
      { label: 'Scout', detail: 'Alert Ingestion & Triage' },
      { label: 'Investigator', detail: 'Local CVE & Asset Grounding' },
      { label: 'Impact', detail: 'Blast Radius & Risk Scoring' },
      { label: 'Commander', detail: 'Playbook Brief via /api/stream' },
    ],
    metrics: [
      { label: 'Agent Topology', value: '4-Stage Pipeline' },
      { label: 'Transport', value: 'Real-Time SSE' },
      { label: 'LLM Routing', value: 'Ollama → Groq' },
    ],
    previewImage: '/images/projects/resolve.jpg',
  },
  {
    id: 'setu-relief',
    index: '03',
    title: 'SETU — Disaster Relief Coordination Platform',
    subtitle: 'Real-Time Emergency Triage & Geospatial Volunteer Dispatch',
    category: 'Microservices · Cloud · Google Solution Challenge',
    summary:
      'Co-developed for the Google Solution Challenge, uniting FastAPI microservices, Firestore persistence, Gemini natural-language triage, and Google Maps geospatial dispatch for rapid crisis response.',
    stack: [
      'FastAPI',
      'Firebase Firestore (NoSQL)',
      'Google Maps API',
      'Gemini API',
    ],
    highlights: [
      'Co-developed for the Google Solution Challenge (selected entry)',
      'Scalable FastAPI + Firestore microservices for volunteer, resource, and emergency management',
      'Gemini API natural-language triage and automated urgency prioritization for incoming distress reports',
      'Google Maps API geocoding and proximity-based volunteer matching and dispatch',
    ],
    architectureFlow: [
      { label: 'Distress Intake', detail: 'Unstructured Crisis Reports' },
      { label: 'Gemini Triage', detail: 'NLP Classification & Severity Ranking' },
      { label: 'Firestore Sync', detail: 'NoSQL Resource & Volunteer State' },
      { label: 'Maps Dispatch', detail: 'Geocoding & Proximity Matching' },
    ],
    metrics: [
      { label: 'Recognition', value: 'Google Solution Challenge' },
      { label: 'Datastore', value: 'Firestore NoSQL' },
      { label: 'Intelligence', value: 'Gemini + Maps API' },
    ],
    previewImage: '/images/projects/setu.jpg',
  },
  {
    id: 'sems-academic',
    index: '04',
    title: 'SEMS — AI-Powered Student Success Platform',
    subtitle: 'Adaptive Scheduling Engine & LLM Study Companion',
    category: 'Backend Systems · LLM · EdTech',
    summary:
      'Centralized academic workspace combining a deterministic priority-based timetable engine with Llama 3.3 70B powered flashcards, adaptive quizzes, and performance analytics.',
    stack: ['FastAPI', 'SQLite', 'JavaScript', 'Llama 3.3 70B'],
    highlights: [
      'Centralized AI academic workspace unifying schedules, mastery tracking, and study artifacts',
      'Priority-based timetable engine optimizing study blocks by subject difficulty, exam deadlines, and daily workload',
      'Llama 3.3 70B dynamic quizzes, flashcards, and learning analytics backed by SQLite persistence',
    ],
    architectureFlow: [
      { label: 'Syllabus & Deadlines', detail: 'Difficulty & Workload Inputs' },
      { label: 'Priority Engine', detail: 'Constraint-Aware Timetable Optimization' },
      { label: 'Llama 3.3 70B', detail: 'Dynamic Quizzes & Flashcards' },
      { label: 'SQLite Analytics', detail: 'Mastery & Progress Telemetry' },
    ],
    metrics: [
      { label: 'Inference Model', value: 'Llama 3.3 70B' },
      { label: 'Scheduler', value: 'Priority-Weighted' },
      { label: 'Persistence', value: 'FastAPI + SQLite' },
    ],
    previewImage: '/images/projects/sems.jpg',
  },
];
