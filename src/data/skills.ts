export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Systems, scripting, typed web & relational queries',
    items: ['Java', 'Python', 'C', 'JavaScript (ES6+)', 'TypeScript', 'SQL'],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Asynchronous APIs, streaming pipelines & service contracts',
    items: [
      'FastAPI',
      'REST API Design',
      'Microservices',
      'Uvicorn',
      'HTTPX',
      'Server-Sent Events (SSE)',
      'Pydantic',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interactive interfaces, motion & modern bundling',
    items: [
      'React.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'Vite',
      'React Router',
      'Framer Motion',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational modeling, ORM audit trails & NoSQL sync',
    items: [
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'Firebase Firestore',
      'SQLAlchemy',
    ],
  },
  {
    id: 'ml-ai',
    title: 'ML & AI / GenAI',
    subtitle: 'Explainable tabular models & grounded multi-agent workflows',
    items: [
      'LightGBM',
      'SHAP',
      'scikit-learn',
      'pandas',
      'NumPy',
      'Llama 3.3 70B',
      'Gemini API',
      'Ollama',
      'Groq API',
      'Multi-Agent AI Pipelines',
      'Prompt Grounding',
    ],
  },
  {
    id: 'core-cs',
    title: 'Core CS & Tools',
    subtitle: 'Computer science fundamentals & engineering workflow',
    items: [
      'DSA',
      'OOD',
      'OS',
      'Computer Networking',
      'Git',
      'GitHub',
      'VS Code',
      'Streamlit',
    ],
  },
];
