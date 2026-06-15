import type { DetailInfo } from "@/components/DetailRevealPanel";

export function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const interactiveDetails: Record<string, DetailInfo> = {
  // Services
  "service-generative-ai": {
    title: "Generative AI",
    subtitle: "Service Overview",
    description:
      "We build custom generative AI systems — from fine-tuned domain models to secure enterprise chat interfaces with full governance.",
    highlight: "Typical engagement: 8–16 weeks",
    bullets: [
      "Custom GPT/Claude integrations with your data",
      "Fine-tuning & RLHF for domain accuracy",
      "Prompt libraries, evals & regression suites",
      "Content moderation & compliance guardrails",
    ],
  },
  "service-ai-agents-agentic-ai": {
    title: "AI Agents & Agentic AI",
    subtitle: "Service Overview",
    description:
      "Multi-agent systems that plan, delegate, and execute complex workflows with human oversight and full observability.",
    highlight: "Deploy autonomous ops in 12 weeks",
    bullets: [
      "ReAct & plan-and-execute agent architectures",
      "Tool integrations across CRM, ERP & internal APIs",
      "Human-in-the-loop approval workflows",
      "LangGraph / custom orchestration layers",
    ],
  },
  "service-ai-saas-engineering": {
    title: "AI SaaS Engineering",
    subtitle: "Service Overview",
    description:
      "End-to-end AI-native SaaS platforms with multi-tenancy, billing, observability, and rapid feature iteration.",
    highlight: "MVP to Series B-ready in 6 months",
    bullets: [
      "Multi-tenant architecture & usage metering",
      "Stripe billing & subscription tiers",
      "Per-tenant model routing & cost controls",
      "SOC 2 aligned security from day one",
    ],
  },
  "service-enterprise-automation": {
    title: "Enterprise Automation",
    subtitle: "Service Overview",
    description:
      "Intelligent automation connecting legacy systems with AI decision layers — reducing manual work by 40–70%.",
    highlight: "ROI visible within first quarter",
    bullets: [
      "Process mining & automation opportunity maps",
      "RPA + LLM hybrid workflows",
      "Document processing & extraction pipelines",
      "Exception handling with AI escalation",
    ],
  },
  "service-rag-knowledge-ai": {
    title: "RAG & Knowledge AI",
    subtitle: "Service Overview",
    description:
      "Grounded AI answers from your enterprise knowledge — documents, wikis, tickets, and databases unified in one retrieval layer.",
    highlight: "90%+ answer relevance in production",
    bullets: [
      "Hybrid vector + keyword search",
      "Chunking strategy & metadata design",
      "Knowledge graph enrichment",
      "Citation & source attribution built-in",
    ],
  },
  "service-ai-copilots": {
    title: "AI Copilots",
    subtitle: "Service Overview",
    description:
      "Embedded copilots in the tools your teams already use — CRM, ERP, support desks, IDEs, and custom portals.",
    highlight: "Adoption rates above 75% in pilots",
    bullets: [
      "Context-aware suggestions from live data",
      "Role-based access & data isolation",
      "Inline actions & workflow triggers",
      "Usage analytics & feedback loops",
    ],
  },
  "service-llm-app-development": {
    title: "LLM App Development",
    subtitle: "Service Overview",
    description:
      "Production LLM applications with guardrails, caching, evals, and cost optimization engineered from the start.",
    highlight: "Sub-2s p95 latency at scale",
    bullets: [
      "Streaming UX & real-time responses",
      "Semantic caching & cost routing",
      "Automated eval pipelines in CI/CD",
      "A/B testing for prompts & models",
    ],
  },
  "service-custom-ai-products": {
    title: "Custom AI Products On Request",
    subtitle: "Bespoke Engineering",
    description:
      "Tell us your product vision — we scope, design, build, and deploy a production AI application owned by you, from copilots and agents to full SaaS platforms.",
    highlight: "Typical build: 8–20 weeks",
    bullets: [
      "Requirements workshop & technical spec",
      "MVP in 4–6 weeks, production in 8–20 weeks",
      "Full source code & IP transfer",
      "Post-launch support & iteration retainer",
    ],
  },
  "service-ai-consulting": {
    title: "AI Consulting",
    subtitle: "Service Overview",
    description:
      "Strategic guidance for executives — AI roadmaps, maturity assessments, vendor selection, and board-ready ROI models.",
    highlight: "Fortune 500 advisory experience",
    bullets: [
      "AI maturity assessment & gap analysis",
      "Use-case prioritization workshops",
      "Build vs buy decision frameworks",
      "Governance & responsible AI policies",
    ],
  },

  // Products
  "product-aikkongpt": {
    title: "AikkonGPT",
    subtitle: "Product Details",
    description:
      "Enterprise conversational AI with domain tuning, RBAC, audit trails, and flexible deployment — cloud, VPC, or on-prem.",
    highlight: "Used by 40+ enterprise teams",
    bullets: [
      "Custom knowledge bases per department",
      "SSO, SAML & fine-grained permissions",
      "Full conversation audit & export",
      "API & embeddable widget SDK",
    ],
  },
  "product-agentflow-ai": {
    title: "AgentFlow AI",
    subtitle: "Product Details",
    description:
      "Visual builder for multi-agent workflows with real-time tracing, versioning, and human approval gates.",
    highlight: "Reduce agent dev time by 60%",
    bullets: [
      "Drag-and-drop agent orchestration",
      "Live trace viewer & debug console",
      "Scheduled & event-triggered runs",
      "Integration marketplace (50+ connectors)",
    ],
  },
  "product-visionmind-analytics": {
    title: "VisionMind Analytics",
    subtitle: "Product Details",
    description:
      "Multimodal AI for documents, images, and video — extraction, classification, and anomaly detection at scale.",
    highlight: "Process 1M+ documents/month",
    bullets: [
      "OCR + NLP unified pipeline",
      "Video frame analysis & summarization",
      "Custom model training portal",
      "Real-time alerting on anomalies",
    ],
  },
  "product-autopilot-ai": {
    title: "AutoPilot AI",
    subtitle: "Product Details",
    description:
      "Self-healing automation for IT ops, supply chain, and customer operations — detects, decides, and acts autonomously.",
    highlight: "35% reduction in manual ops tasks",
    bullets: [
      "Incident auto-triage & remediation",
      "Supply chain exception handling",
      "Customer ticket auto-resolution",
      "Rollback & safety guardrails",
    ],
  },
  "product-insightforge": {
    title: "InsightForge",
    subtitle: "Product Details",
    description:
      "Executive decision intelligence — live dashboards, predictive models, and AI-generated narrative reports.",
    highlight: "Board-ready insights in minutes",
    bullets: [
      "Natural language query over data warehouse",
      "Automated weekly executive briefings",
      "Forecasting & scenario modeling",
      "Slack/Teams alert integrations",
    ],
  },

  // Process
  "process-discovery": {
    title: "Discovery Phase",
    subtitle: "How We Work",
    description:
      "We align stakeholders, prioritize use cases, and build a business case before writing a single line of code.",
    highlight: "Duration: 2–3 weeks",
    bullets: [
      "Executive & technical stakeholder workshops",
      "Use-case scoring matrix (impact vs effort)",
      "ROI modeling & success metrics definition",
      "Technical feasibility assessment",
    ],
  },
  "process-data-strategy": {
    title: "Data Strategy Phase",
    subtitle: "How We Work",
    description:
      "Your data foundation determines AI success. We audit, design pipelines, and architect vector stores for scale.",
    highlight: "Duration: 3–4 weeks",
    bullets: [
      "Data quality audit & remediation plan",
      "ETL/ELT pipeline design",
      "Vector DB & embedding strategy",
      "Governance & access control framework",
    ],
  },
  "process-model-development": {
    title: "Model Development Phase",
    subtitle: "How We Work",
    description:
      "Rapid prototyping through production hardening — fine-tuning, evals, and safety guardrails included.",
    highlight: "Duration: 4–8 weeks",
    bullets: [
      "Baseline model benchmarking",
      "Fine-tuning & prompt optimization",
      "Human feedback evaluation loops",
      "Red-teaming & safety testing",
    ],
  },
  "process-deployment": {
    title: "Deployment Phase",
    subtitle: "How We Work",
    description:
      "CI/CD for ML, blue-green releases, monitoring, and enterprise IAM integration — zero-downtime go-live.",
    highlight: "Duration: 2–4 weeks",
    bullets: [
      "Staging & production environment setup",
      "Automated deployment pipelines",
      "Load testing & capacity planning",
      "Runbooks & on-call playbooks",
    ],
  },
  "process-optimization": {
    title: "Optimization Phase",
    subtitle: "How We Work",
    description:
      "Post-launch continuous improvement — evals, cost tuning, drift detection, and feature expansion on a cadence.",
    highlight: "Ongoing retainer available",
    bullets: [
      "Weekly eval score reviews",
      "Cost & latency optimization sprints",
      "Model drift monitoring & alerts",
      "Quarterly roadmap planning",
    ],
  },

  // Hero
  "hero-llm-apps": {
    title: "LLM Apps",
    subtitle: "Capability",
    description:
      "Production-grade large language model applications with streaming, guardrails, and enterprise auth built in.",
    bullets: ["Chat interfaces", "Document Q&A", "Code assistants", "Custom workflows"],
  },
  "hero-rag-pipeline": {
    title: "RAG Pipeline",
    subtitle: "Capability",
    description:
      "Retrieval-augmented generation pipelines that ground every answer in your verified enterprise knowledge.",
    bullets: ["Hybrid search", "Source citations", "Multi-format ingestion", "Access controls"],
  },
  "hero-agent-mesh": {
    title: "Agent Mesh",
    subtitle: "Capability",
    description:
      "Interconnected AI agents that collaborate, delegate tasks, and report outcomes to human supervisors.",
    bullets: ["Multi-agent orchestration", "Tool use", "Parallel execution", "Audit trails"],
  },
  "hero-ai-copilot": {
    title: "AI Copilot",
    subtitle: "Capability",
    description:
      "Context-aware assistants embedded in your existing tools — surfacing insights and actions where work happens.",
    bullets: ["CRM/ERP integration", "Inline suggestions", "Workflow automation", "Team analytics"],
  },
  "hero-enterprise-ready": {
    title: "Enterprise-Ready",
    subtitle: "Trust & Scale",
    description:
      "Architecture designed for Fortune 500 requirements — multi-tenant, HA, and integration with enterprise IAM.",
    highlight: "99.9% uptime SLA available",
    bullets: ["SSO/SAML", "VPC deployment", "Dedicated support", "Custom SLAs"],
  },
  "hero-soc-2-aligned": {
    title: "SOC 2 Aligned",
    subtitle: "Trust & Scale",
    description:
      "Security controls aligned with SOC 2 Type II — encryption, access logs, penetration testing, and data residency options.",
    bullets: ["Encryption at rest & transit", "Audit logging", "Pen test reports", "Data residency"],
  },
  "hero-deploy-anywhere": {
    title: "Deploy Anywhere",
    subtitle: "Trust & Scale",
    description:
      "Run on AWS, Azure, GCP, or on-premises — same codebase, same observability, your infrastructure rules.",
    bullets: ["Cloud-native", "On-prem Kubernetes", "Hybrid mesh", "Air-gapped options"],
  },
  "hero-fortune-500": {
    title: "Fortune 500",
    subtitle: "Trusted By",
    description: "We serve global enterprises with complex compliance, scale, and integration requirements.",
    highlight: "12+ Fortune 500 clients",
  },
  "hero-global-banks": {
    title: "Global Banks",
    subtitle: "Trusted By",
    description: "Regulated finance AI — KYC automation, fraud detection, and compliant copilots for analysts.",
    highlight: "$4M+ annual savings delivered",
  },
  "hero-health-systems": {
    title: "Health Systems",
    subtitle: "Trusted By",
    description: "HIPAA-compliant clinical copilots, prior auth automation, and documentation assistants.",
    highlight: "62% documentation time saved",
  },
  "hero-retail-leaders": {
    title: "Retail Leaders",
    subtitle: "Trusted By",
    description: "Personalization engines, demand forecasting, and conversational commerce at scale.",
    highlight: "28% conversion lift achieved",
  },
  "hero-defense-tech": {
    title: "Defense Tech",
    subtitle: "Trusted By",
    description: "Secure, air-gapped AI deployments for classified and sensitive operational environments.",
    highlight: "FedRAMP-aligned patterns",
  },
  "hero-saas-unicorns": {
    title: "SaaS Unicorns",
    subtitle: "Trusted By",
    description: "AI-native features shipped fast — from MVP copilots to platform-scale agent infrastructure.",
    highlight: "2.1M daily inferences supported",
  },

  // Metrics
  "metric-ai-engineers": {
    title: "150+ AI Engineers",
    subtitle: "Our Team",
    description:
      "A global team of ML engineers, prompt architects, and platform specialists — not contractors, full-time Aikkon Labs talent.",
    bullets: ["PhD & MS-level researchers", "Ex-FAANG ML leads", "24/7 follow-the-sun support"],
  },
  "metric-enterprise-clients": {
    title: "40+ Enterprise Clients",
    subtitle: "Our Reach",
    description:
      "Fortune 500, global banks, health systems, and high-growth SaaS — across 6 industries and 12 countries.",
    bullets: ["Average engagement: 18+ months", "Net promoter score: 72", "Zero failed go-lives"],
  },
  "metric-client-retention": {
    title: "95% Client Retention",
    subtitle: "Our Track Record",
    description:
      "Clients stay because we ship production systems that deliver measurable ROI — not endless pilots.",
    highlight: "Industry average: ~70%",
  },
  "metric-ai-deployments": {
    title: "300+ AI Deployments",
    subtitle: "Our Experience",
    description:
      "From first copilot to full agent mesh — we've deployed hundreds of models, pipelines, and platforms to production.",
    bullets: ["LLM apps", "RAG systems", "Agent workflows", "Vision pipelines"],
  },

  // Blog
  "blog-agentic-enterprise": {
    title: "The Agentic Enterprise: Beyond Chatbots",
    subtitle: "Insight Preview",
    description:
      "Multi-agent orchestration is becoming the default architecture for Fortune 500 AI programs. Learn why chatbots alone aren't enough.",
    bullets: [
      "5 agent patterns enterprises adopt first",
      "Governance frameworks that scale",
      "Case study: bank ops automation",
    ],
  },
  "blog-rag-at-scale": {
    title: "RAG at Scale: Lessons from 50 Production Deployments",
    subtitle: "Insight Preview",
    description:
      "What separates RAG pilots from production platforms — chunking, hybrid search, and eval frameworks that actually work.",
    bullets: [
      "Chunk size sweet spots by document type",
      "When to use knowledge graphs",
      "Eval metrics that predict user satisfaction",
    ],
  },
  "industry-healthcare": {
    title: "Healthcare",
    subtitle: "Industry Solutions",
    description:
      "HIPAA-compliant AI for clinical workflows, revenue cycle, and patient engagement — built with clinician input.",
    highlight: "40% faster triage",
    bullets: ["Clinical documentation copilots", "Prior authorization automation", "Patient intake assistants", "FHIR/EHR integrations"],
  },
  "industry-finance": {
    title: "Finance",
    subtitle: "Industry Solutions",
    description:
      "Regulated AI for banking, insurance, and capital markets — audit trails, model governance, and explainability built in.",
    highlight: "$2M+ fraud prevented",
    bullets: ["KYC/AML automation", "Fraud detection models", "Analyst research copilots", "Regulatory reporting assist"],
  },
  "industry-retail": {
    title: "Retail",
    subtitle: "Industry Solutions",
    description:
      "Personalization, demand forecasting, and conversational commerce powered by real-time inventory and customer data.",
    highlight: "28% lift in conversion",
    bullets: ["Recommendation engines", "Dynamic pricing insights", "Chat commerce", "Returns prediction"],
  },
  "industry-manufacturing": {
    title: "Manufacturing",
    subtitle: "Industry Solutions",
    description:
      "Predictive maintenance, quality vision, and digital twin analytics for smart factory operations.",
    highlight: "35% downtime reduction",
    bullets: ["Equipment failure prediction", "Visual defect detection", "Supply chain optimization", "Worker safety monitoring"],
  },
  "industry-logistics": {
    title: "Logistics",
    subtitle: "Industry Solutions",
    description:
      "Route optimization, warehouse automation, and real-time supply chain intelligence across your network.",
    highlight: "22% cost savings",
    bullets: ["Dynamic route planning", "Warehouse agent systems", "Demand sensing", "Last-mile optimization"],
  },
  "industry-cybersecurity": {
    title: "Cybersecurity",
    subtitle: "Industry Solutions",
    description:
      "AI-powered threat hunting, SOC automation, and incident response that reduces mean time to resolution.",
    highlight: "60% faster MTTR",
    bullets: ["Alert triage copilots", "Threat intel summarization", "Playbook automation", "Vulnerability prioritization"],
  },

  "case-global-health-network": {
    title: "Global Health Network",
    subtitle: "Case Study",
    description:
      "12-hospital system reduced clinician documentation burden with AikkonGPT integrated into Epic EHR workflows.",
    highlight: "62% time saved · 98.2% accuracy",
    bullets: ["3+ hours daily documentation eliminated", "Nurse review workflow for safety", "4.8/5 clinician satisfaction"],
  },
  "case-tier-1-investment-bank": {
    title: "Tier-1 Investment Bank",
    subtitle: "Case Study",
    description:
      "AgentFlow AI automated KYC document processing and risk scoring for corporate onboarding at scale.",
    highlight: "85% faster onboarding",
    bullets: ["5-day to 8-hour onboarding", "Full compliance audit trails", "$4.2M annual cost savings"],
  },
  "case-national-retail-chain": {
    title: "National Retail Chain",
    subtitle: "Case Study",
    description:
      "InsightForge + RAG over live inventory powered hyper-personalized recommendations across 2,000+ stores.",
    highlight: "28% conversion · 19% AOV lift",
    bullets: ["2.1M daily inference volume", "Real-time stock-aware suggestions", "Seasonal demand adaptation"],
  },

  "testimonial-sarah-chen": {
    title: "Sarah Chen — Meridian Health Systems",
    subtitle: "Client Testimonial",
    description:
      "Chief Digital Officer at a 12-hospital network shares how Aikkon Labs accelerated their AI program from pilot to production in under six months.",
    bullets: [
      "End-to-end program ownership",
      "Clinical safety workflows included",
      "Ongoing partnership beyond go-live",
    ],
  },
  "testimonial-james-okonkwo": {
    title: "James Okonkwo — Atlas Capital Partners",
    subtitle: "Client Testimonial",
    description:
      "VP of Engineering at a tier-1 investment bank on why AgentFlow became their control plane for regulated finance AI.",
    bullets: [
      "Full audit trail compliance",
      "Real-time agent observability",
      "85% faster KYC onboarding",
    ],
  },
  "testimonial-elena-vasquez": {
    title: "Elena Vasquez — NexGen Logistics",
    subtitle: "Client Testimonial",
    description:
      "CTO perspective on shipping enterprise-grade AI without compromising security across global logistics operations.",
    bullets: [
      "Multi-region deployment",
      "Zero security incidents post-launch",
      "2.1M daily automated decisions",
    ],
  },

  "blog-ai-products-cfo": {
    title: "Building AI Products Your CFO Will Fund",
    subtitle: "Insight Preview",
    description:
      "ROI frameworks, unit economics, and governance patterns that win executive buy-in for AI investments.",
    bullets: [
      "Unit economics template for LLM features",
      "Board presentation structure",
      "Risk mitigation talking points",
    ],
  },
};

export function getDetailKey(prefix: string, name: string) {
  return `${prefix}-${slugify(name)}`;
}
