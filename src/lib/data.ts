import {
  Bot,
  Brain,
  Building2,
  Cpu,
  Database,
  Factory,
  FileSearch,
  HeartPulse,
  Landmark,
  LineChart,
  MessageSquare,
  Network,
  Package,
  Shield,
  ShoppingBag,
  Sparkles,
  Truck,
  Workflow,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const contactInfo = {
  email: "info@aikkon.net",
  hrEmail: "hr@aikkon.net",
  address: "Hyderabad, India",
  company: "Aikkon Labs",
  emails: [
    {
      address: "info@aikkon.net",
      label: "General inquiries — demos, partnerships, custom AI products",
    },
    {
      address: "hr@aikkon.net",
      label: "HR & careers — jobs, internships, recruitment",
    },
  ],
};

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Trainings", href: "#tech-stack" },
  { label: "Custom Build", href: "#custom-build" },
  { label: "Industries", href: "#industries" },
  { label: "Process", href: "#process" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Insights", href: "#insights" },
  { label: "Contact Us", href: "#contact" },
];

export const customBuildFeatures = [
  {
    title: "Your Vision, Our Engineering",
    description:
      "Share your requirements — we architect, build, and deploy a production AI product tailored to your workflows, data, and compliance needs.",
  },
  {
    title: "End-to-End Delivery",
    description:
      "From discovery and prototyping to launch, monitoring, and iteration — one team owns the full product lifecycle.",
  },
  {
    title: "You Own the IP",
    description:
      "Full source code, documentation, and deployment handoff. Your product, your infrastructure, your competitive advantage.",
  },
  {
    title: "Any AI Stack",
    description:
      "LLMs, agents, RAG, vision, or automation — we select and integrate the right models and tools for your use case.",
  },
];

export const trustedBy = [
  "Fortune 500",
  "Global Banks",
  "Health Systems",
  "Retail Leaders",
  "Defense Tech",
  "SaaS Unicorns",
];

export const services: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Generative AI",
    description:
      "Custom LLM applications, fine-tuning, and production-grade generative pipelines for enterprise scale.",
    icon: Sparkles,
  },
  {
    title: "AI Agents & Agentic AI",
    description:
      "Autonomous multi-agent systems that plan, reason, and execute complex workflows across your stack.",
    icon: Bot,
  },
  {
    title: "AI SaaS Engineering",
    description:
      "End-to-end AI-native SaaS platforms with billing, multi-tenancy, observability, and rapid iteration.",
    icon: Cpu,
  },
  {
    title: "Enterprise Automation",
    description:
      "Intelligent process automation that connects legacy systems with modern AI decision layers.",
    icon: Workflow,
  },
  {
    title: "RAG & Knowledge AI",
    description:
      "Retrieval-augmented generation with vector search, enterprise knowledge graphs, and grounded answers.",
    icon: Database,
  },
  {
    title: "AI Copilots",
    description:
      "Context-aware copilots embedded in CRM, ERP, support, and developer tools your teams already use.",
    icon: MessageSquare,
  },
  {
    title: "LLM App Development",
    description:
      "Production LLM apps with guardrails, evals, caching, and cost optimization built in from day one.",
    icon: Brain,
  },
  {
    title: "AI Consulting",
    description:
      "Strategic roadmaps, AI maturity assessments, and executive workshops to accelerate transformation.",
    icon: LineChart,
  },
  {
    title: "Custom AI Products",
    description:
      "Bespoke AI products engineered on your request — from concept to production with full IP ownership.",
    icon: Package,
  },
];

export const products = [
  {
    name: "AikkonGPT",
    tagline: "Enterprise conversational intelligence",
    description:
      "Secure, domain-tuned GPT layer with RBAC, audit logs, and on-prem deployment options.",
    gradient: "from-primary/40 via-secondary/30 to-accent/20",
  },
  {
    name: "AgentFlow AI",
    tagline: "Visual agent orchestration",
    description:
      "Design, deploy, and monitor multi-agent workflows with real-time tracing and human-in-the-loop.",
    gradient: "from-secondary/40 via-primary/30 to-accent/20",
  },
  {
    name: "VisionMind Analytics",
    tagline: "Multimodal insight engine",
    description:
      "Computer vision and NLP fusion for document intelligence, video analytics, and anomaly detection.",
    gradient: "from-accent/30 via-primary/40 to-secondary/20",
  },
  {
    name: "AutoPilot AI",
    tagline: "Autonomous operations",
    description:
      "Self-healing automation bots for IT ops, supply chain, and customer operations at scale.",
    gradient: "from-primary/35 via-accent/25 to-secondary/30",
  },
  {
    name: "InsightForge",
    tagline: "Decision intelligence platform",
    description:
      "Unified dashboards, predictive models, and executive narratives powered by live data streams.",
    gradient: "from-secondary/35 via-primary/35 to-accent/25",
  },
];

export const industries: {
  name: string;
  description: string;
  icon: LucideIcon;
  stat: string;
}[] = [
  {
    name: "Healthcare",
    description: "Clinical copilots, prior auth automation, and HIPAA-compliant AI pipelines.",
    icon: HeartPulse,
    stat: "40% faster triage",
  },
  {
    name: "Finance",
    description: "Fraud detection, KYC automation, and regulatory-grade model governance.",
    icon: Landmark,
    stat: "$2M+ fraud prevented",
  },
  {
    name: "Retail",
    description: "Personalization engines, demand forecasting, and conversational commerce.",
    icon: ShoppingBag,
    stat: "28% lift in conversion",
  },
  {
    name: "Manufacturing",
    description: "Predictive maintenance, quality vision systems, and digital twin analytics.",
    icon: Factory,
    stat: "35% downtime reduction",
  },
  {
    name: "Logistics",
    description: "Route optimization, warehouse agents, and real-time supply chain intelligence.",
    icon: Truck,
    stat: "22% cost savings",
  },
  {
    name: "Cybersecurity",
    description: "Threat hunting copilots, SOC automation, and AI-driven incident response.",
    icon: Shield,
    stat: "60% faster MTTR",
  },
];

export const metrics = [
  { value: 150, suffix: "+", label: "AI Engineers" },
  { value: 40, suffix: "+", label: "Enterprise Clients" },
  { value: 95, suffix: "%", label: "Client Retention" },
  { value: 300, suffix: "+", label: "AI Deployments" },
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Stakeholder workshops, use-case prioritization, and ROI modeling aligned to business outcomes.",
  },
  {
    step: "02",
    title: "Data Strategy",
    description:
      "Data audit, pipeline design, governance frameworks, and vector store architecture.",
  },
  {
    step: "03",
    title: "Model Development",
    description:
      "Prototype, fine-tune, evaluate with human feedback, and harden with safety guardrails.",
  },
  {
    step: "04",
    title: "Deployment",
    description:
      "CI/CD for ML, blue-green releases, monitoring, and integration with enterprise IAM.",
  },
  {
    step: "05",
    title: "Optimization",
    description:
      "Continuous evals, cost tuning, drift detection, and iterative feature expansion.",
  },
];

export const caseStudies = [
  {
    client: "Global Health Network",
    industry: "Healthcare",
    problem:
      "Clinicians spent 3+ hours daily on documentation, delaying patient care and increasing burnout.",
    solution:
      "Deployed AikkonGPT clinical copilot with EHR integration, specialty-tuned models, and nurse review workflows.",
    impact: "Reduced documentation time by 62% across 12 hospital systems.",
    metrics: ["62% time saved", "98.2% accuracy", "4.8/5 clinician NPS"],
  },
  {
    client: "Tier-1 Investment Bank",
    industry: "Finance",
    problem:
      "Manual KYC reviews created 5-day onboarding delays and compliance risk at scale.",
    solution:
      "AgentFlow AI orchestrated document extraction, risk scoring, and analyst escalation paths.",
    impact: "Cut onboarding from 5 days to 8 hours with full audit trails.",
    metrics: ["85% faster onboarding", "Zero compliance gaps", "$4.2M annual savings"],
  },
  {
    client: "National Retail Chain",
    industry: "Retail",
    problem:
      "Generic recommendations failed to reflect local inventory and seasonal demand patterns.",
    solution:
      "InsightForge + RAG over real-time inventory feeds powered hyper-personalized experiences.",
    impact: "Drove 28% conversion lift and 19% increase in average order value.",
    metrics: ["28% conversion lift", "19% AOV increase", "2.1M daily inferences"],
  },
];

export const testimonials = [
  {
    quote:
      "Aikkon Labs transformed our AI strategy from experiments to production in under six months. Their engineering depth is unmatched.",
    author: "Sarah Chen",
    role: "Chief Digital Officer",
    company: "Meridian Health Systems",
  },
  {
    quote:
      "AgentFlow gave us the control plane we needed for regulated finance. Governance, observability, and speed — all in one platform.",
    author: "James Okonkwo",
    role: "VP of Engineering",
    company: "Atlas Capital Partners",
  },
  {
    quote:
      "We've partnered with many vendors. Aikkon Labs is the only team that ships enterprise-grade AI without compromising security.",
    author: "Elena Vasquez",
    role: "CTO",
    company: "NexGen Logistics",
  },
];

export type TechStackCourse = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  duration: string;
  level: string;
  modules: { title: string; topics: string[] }[];
  outcomes: string[];
};

export const techStackCourses: TechStackCourse[] = [
  {
    id: "openai",
    name: "OpenAI",
    tagline: "GPT-4, Assistants API & enterprise deployments",
    description:
      "Master production OpenAI integrations — from prompt engineering and function calling to assistants, batch APIs, and cost-optimized enterprise rollouts.",
    duration: "4 weeks",
    level: "Beginner → Expert",
    modules: [
      {
        title: "Foundations",
        topics: [
          "API architecture & authentication",
          "Model selection (GPT-4o, o-series, embeddings)",
          "Token economics & rate limits",
        ],
      },
      {
        title: "Production Patterns",
        topics: [
          "Structured outputs & JSON mode",
          "Function calling & tool use",
          "Assistants API & thread management",
        ],
      },
      {
        title: "Enterprise Hardening",
        topics: [
          "Guardrails, moderation & PII handling",
          "Evals, regression testing & observability",
          "On-prem gateways & compliance workflows",
        ],
      },
    ],
    outcomes: [
      "Ship secure GPT-powered features to production",
      "Reduce inference cost by 30–50% with caching & routing",
      "Pass enterprise security reviews for LLM integrations",
    ],
  },
  {
    id: "claude",
    name: "Claude",
    tagline: "Anthropic models for safe, long-context AI",
    description:
      "Build with Claude for document-heavy workflows, agentic reasoning, and constitutional AI patterns that meet enterprise trust requirements.",
    duration: "3 weeks",
    level: "Beginner → Expert",
    modules: [
      {
        title: "Claude API Essentials",
        topics: [
          "Messages API & system prompts",
          "200K+ context window strategies",
          "Vision & multimodal inputs",
        ],
      },
      {
        title: "Agentic Workflows",
        topics: [
          "Tool use & computer-use patterns",
          "Multi-step reasoning chains",
          "Human-in-the-loop approval flows",
        ],
      },
      {
        title: "Safety & Governance",
        topics: [
          "Constitutional AI principles in practice",
          "Red-teaming & adversarial testing",
          "Audit logs & model versioning",
        ],
      },
    ],
    outcomes: [
      "Deploy Claude for legal, finance & research copilots",
      "Design safe agent loops with escalation paths",
      "Meet regulatory requirements for AI transparency",
    ],
  },
  {
    id: "langchain",
    name: "LangChain",
    tagline: "Composable LLM chains & agent frameworks",
    description:
      "Learn LangChain and LangGraph to orchestrate chains, agents, memory, and tools — the backbone of most enterprise LLM applications.",
    duration: "5 weeks",
    level: "Beginner → Expert",
    modules: [
      {
        title: "Core Abstractions",
        topics: [
          "LCEL & runnable pipelines",
          "Prompts, parsers & output schemas",
          "Memory types & session management",
        ],
      },
      {
        title: "Agents & Tools",
        topics: [
          "ReAct, plan-and-execute agents",
          "Custom tool development",
          "LangGraph state machines",
        ],
      },
      {
        title: "Production Ops",
        topics: [
          "LangSmith tracing & debugging",
          "Streaming & async execution",
          "Deployment patterns on K8s",
        ],
      },
    ],
    outcomes: [
      "Architect multi-agent systems with LangGraph",
      "Debug production chains with full trace visibility",
      "Integrate 10+ enterprise data sources via tools",
    ],
  },
  {
    id: "llamaindex",
    name: "LlamaIndex",
    tagline: "Data frameworks for RAG & knowledge agents",
    description:
      "Index, query, and reason over enterprise documents with LlamaIndex — from ingestion pipelines to agentic RAG over complex knowledge bases.",
    duration: "4 weeks",
    level: "Beginner → Expert",
    modules: [
      {
        title: "Ingestion & Indexing",
        topics: [
          "Document loaders & chunking strategies",
          "Vector, tree & knowledge-graph indexes",
          "Metadata filtering & hybrid search",
        ],
      },
      {
        title: "Query Engines",
        topics: [
          "Retriever fusion & re-ranking",
          "Sub-question decomposition",
          "Structured data + unstructured RAG",
        ],
      },
      {
        title: "Agentic RAG",
        topics: [
          "Query engines as agent tools",
          "Multi-document reasoning",
          "Evaluation with LlamaDatasets",
        ],
      },
    ],
    outcomes: [
      "Build RAG systems with 90%+ answer relevance",
      "Scale ingestion to millions of documents",
      "Combine SQL, APIs & PDFs in unified agents",
    ],
  },
  {
    id: "pinecone",
    name: "Pinecone",
    tagline: "Managed vector search at enterprise scale",
    description:
      "Operate Pinecone for high-throughput semantic search — namespaces, hybrid search, metadata filters, and MLOps integration for RAG platforms.",
    duration: "2 weeks",
    level: "Beginner → Expert",
    modules: [
      {
        title: "Vector Fundamentals",
        topics: [
          "Embedding models & dimensionality",
          "Upsert, query & delete operations",
          "Namespaces & multi-tenancy",
        ],
      },
      {
        title: "Advanced Retrieval",
        topics: [
          "Sparse-dense hybrid search",
          "Metadata filtering & faceted search",
          "Index lifecycle & pod scaling",
        ],
      },
      {
        title: "MLOps Integration",
        topics: [
          "CI/CD for index migrations",
          "Monitoring latency & recall",
          "Cost optimization strategies",
        ],
      },
    ],
    outcomes: [
      "Serve sub-100ms queries at millions of vectors",
      "Design multi-tenant RAG architectures",
      "Operate vector infra with SRE-grade SLAs",
    ],
  },
  {
    id: "aws",
    name: "AWS",
    tagline: "Bedrock, SageMaker & cloud AI infrastructure",
    description:
      "Deploy AI workloads on AWS — Bedrock foundation models, SageMaker pipelines, Lambda inference, and secure VPC architectures.",
    duration: "5 weeks",
    level: "Beginner → Expert",
    modules: [
      {
        title: "Bedrock & Foundation Models",
        topics: [
          "Model access & fine-tuning on Bedrock",
          "Knowledge bases & agents",
          "Guardrails & responsible AI",
        ],
      },
      {
        title: "ML Infrastructure",
        topics: [
          "SageMaker training & endpoints",
          "S3 data lakes for AI pipelines",
          "IAM, KMS & network isolation",
        ],
      },
      {
        title: "Serverless AI",
        topics: [
          "Lambda + API Gateway patterns",
          "Step Functions for ML workflows",
          "Cost monitoring with Cost Explorer",
        ],
      },
    ],
    outcomes: [
      "Pass AWS Well-Architected AI reviews",
      "Run hybrid cloud + on-prem AI gateways",
      "Achieve 99.9% uptime for inference APIs",
    ],
  },
  {
    id: "azure",
    name: "Azure",
    tagline: "Azure OpenAI & enterprise AI services",
    description:
      "Implement Azure OpenAI Service, AI Search, and Entra ID-integrated copilots for regulated industries and Microsoft-centric enterprises.",
    duration: "4 weeks",
    level: "Beginner → Expert",
    modules: [
      {
        title: "Azure OpenAI Service",
        topics: [
          "Private endpoints & VNet integration",
          "Content filtering & abuse monitoring",
          "PTU vs pay-as-you-go capacity",
        ],
      },
      {
        title: "Azure AI Search",
        topics: [
          "Semantic ranker & vector search",
          "Indexer pipelines from SharePoint/Blob",
          "Skillsets for enrichment",
        ],
      },
      {
        title: "Copilot Integration",
        topics: [
          "Microsoft 365 Copilot extensibility",
          "Entra ID SSO & conditional access",
          "Purview compliance & data residency",
        ],
      },
    ],
    outcomes: [
      "Deploy GDPR/HIPAA-ready Azure AI stacks",
      "Integrate copilots into M365 & Dynamics",
      "Meet Microsoft security certification requirements",
    ],
  },
  {
    id: "docker",
    name: "Docker",
    tagline: "Containerize ML apps & inference services",
    description:
      "Package LLM apps, embedding workers, and GPU inference into reproducible Docker images for dev, staging, and production parity.",
    duration: "2 weeks",
    level: "Beginner → Expert",
    modules: [
      {
        title: "Container Basics",
        topics: [
          "Dockerfile best practices for Python/Node",
          "Multi-stage builds & image slimming",
          "Docker Compose for local AI stacks",
        ],
      },
      {
        title: "ML-Specific Patterns",
        topics: [
          "GPU runtime & CUDA base images",
          "Model artifact mounting & caching",
          "Health checks for inference servers",
        ],
      },
      {
        title: "CI/CD Integration",
        topics: [
          "Registry security scanning",
          "Tagged releases & rollbacks",
          "Secrets management in builds",
        ],
      },
    ],
    outcomes: [
      "Cut environment drift issues to zero",
      "Ship inference images 60% smaller",
      "Standardize local dev for AI teams",
    ],
  },
  {
    id: "kubernetes",
    name: "Kubernetes",
    tagline: "Orchestrate AI workloads at scale",
    description:
      "Run LLM inference, batch jobs, and vector DBs on Kubernetes — autoscaling, GPU scheduling, and GitOps for ML platforms.",
    duration: "5 weeks",
    level: "Beginner → Expert",
    modules: [
      {
        title: "K8s for ML",
        topics: [
          "Deployments, HPA & VPA for inference",
          "GPU node pools & fractional GPUs",
          "Init containers for model warm-up",
        ],
      },
      {
        title: "Platform Engineering",
        topics: [
          "Helm charts for AI microservices",
          "Istio/Linkerd for traffic management",
          "ArgoCD GitOps workflows",
        ],
      },
      {
        title: "Observability",
        topics: [
          "Prometheus metrics for LLM latency",
          "Distributed tracing with OpenTelemetry",
          "Chaos testing for AI pipelines",
        ],
      },
    ],
    outcomes: [
      "Autoscale inference from 10 to 10K RPS",
      "Operate multi-region AI clusters",
      "Implement zero-downtime model rollouts",
    ],
  },
  {
    id: "python",
    name: "Python",
    tagline: "The language of AI engineering",
    description:
      "Python fundamentals through advanced async, typing, and ML libraries — the essential skill layer for every AI engineer on your team.",
    duration: "6 weeks",
    level: "Beginner → Expert",
    modules: [
      {
        title: "Python for AI",
        topics: [
          "Async IO for concurrent API calls",
          "Pydantic v2 & type-safe configs",
          "pandas, numpy & data wrangling",
        ],
      },
      {
        title: "ML Ecosystem",
        topics: [
          "PyTorch & Hugging Face Transformers",
          "OpenAI/Anthropic SDK patterns",
          "pytest & property-based testing",
        ],
      },
      {
        title: "Engineering Excellence",
        topics: [
          "Packaging with uv/poetry",
          "Profiling & memory optimization",
          "Monorepo patterns for AI services",
        ],
      },
    ],
    outcomes: [
      "Write production-grade Python for LLM apps",
      "Onboard junior engineers in 2 weeks",
      "Maintain 90%+ test coverage on AI code",
    ],
  },
  {
    id: "fastapi",
    name: "FastAPI",
    tagline: "High-performance APIs for AI services",
    description:
      "Build blazing-fast REST and WebSocket APIs for inference, RAG, and agent endpoints — with OpenAPI docs, auth, and streaming built in.",
    duration: "3 weeks",
    level: "Beginner → Expert",
    modules: [
      {
        title: "API Design",
        topics: [
          "Path operations & dependency injection",
          "Pydantic models & validation",
          "OpenAPI & automatic client SDKs",
        ],
      },
      {
        title: "AI Endpoints",
        topics: [
          "SSE streaming for token generation",
          "WebSocket chat & agent sessions",
          "Background tasks & job queues",
        ],
      },
      {
        title: "Production Deploy",
        topics: [
          "Uvicorn/Gunicorn tuning",
          "JWT auth & API key middleware",
          "Rate limiting & circuit breakers",
        ],
      },
    ],
    outcomes: [
      "Ship inference APIs with <50ms overhead",
      "Stream LLM responses to 10K concurrent users",
      "Generate typed SDKs for frontend teams",
    ],
  },
];

export const techStack = techStackCourses.map((c) => c.name);

export const demoEnquiryOptions = [
  ...techStackCourses.map((c) => ({
    value: `course-${c.id}`,
    label: `${c.name} Training Demo`,
  })),
  { value: "generative-ai", label: "Generative AI Solutions" },
  { value: "ai-agents", label: "AI Agents & Agentic AI" },
  { value: "enterprise-automation", label: "Enterprise AI Automation" },
  { value: "rag-copilot", label: "RAG & AI Copilots" },
  { value: "ai-consulting", label: "AI Consulting & Strategy" },
  { value: "aikkongpt", label: "AikkonGPT Product Demo" },
  { value: "agentflow", label: "AgentFlow AI Product Demo" },
  { value: "general", label: "General Enterprise Inquiry" },
  { value: "custom-ai-product", label: "Custom AI Product Build (On Request)" },
];

export const blogPosts = [
  {
    title: "The Agentic Enterprise: Beyond Chatbots",
    excerpt:
      "Why multi-agent orchestration is becoming the default architecture for Fortune 500 AI programs.",
    category: "Agentic AI",
    readTime: "8 min read",
    date: "May 12, 2026",
  },
  {
    title: "RAG at Scale: Lessons from 50 Production Deployments",
    excerpt:
      "Chunking strategies, hybrid search, and eval frameworks that separate pilots from platforms.",
    category: "RAG",
    readTime: "12 min read",
    date: "Apr 28, 2026",
  },
  {
    title: "Building AI Products Your CFO Will Fund",
    excerpt:
      "ROI frameworks, unit economics, and governance patterns that win executive buy-in.",
    category: "AI Product",
    readTime: "6 min read",
    date: "Apr 15, 2026",
  },
];

export const footerLinks = {
  services: [
    "Generative AI",
    "AI Agents",
    "RAG Systems",
    "AI Consulting",
    "LLM Apps",
    "Custom AI Products",
  ],
  solutions: [
    "AikkonGPT",
    "AgentFlow AI",
    "VisionMind",
    "AutoPilot AI",
    "InsightForge",
  ],
};

export const floatingCards = [
  { label: "LLM Apps", icon: Brain, delay: 0 },
  { label: "RAG Pipeline", icon: FileSearch, delay: 0.5 },
  { label: "Agent Mesh", icon: Network, delay: 1 },
  { label: "AI Copilot", icon: Zap, delay: 1.5 },
];

export const heroStats = [
  { icon: Building2, label: "Enterprise-ready" },
  { icon: Shield, label: "SOC 2 aligned" },
  { icon: Package, label: "Deploy anywhere" },
];
