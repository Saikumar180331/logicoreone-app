export interface ProjectFeature {
  title: string;
  description: string;
  icon:
    | "workflow"
    | "task"
    | "integration"
    | "orchestration"
    | "approval"
    | "monitoring"
    | "decision"
    | "rules"
    | "chat"
    | "knowledge"
    | "support"
    | "clock"
    | "document"
    | "scan"
    | "data"
    | "people"
    | "policy"
    | "chart"
    | "revenue"
    | "region"
    | "product"
    | "trend"
    | "cloud"
    | "sync"
    | "api";
}

export interface ProjectDetailData {
  slug: string;
  title: string;
  categories: string[];
  shortDescription: string;
  image: string;
  imageAlt: string;
  isIllustrativePreview: boolean;
  overview: string;
  challenge: string;
  solution: string;
  features: ProjectFeature[];
  technologiesNote: string;
  suggestedTechnologies: string[];
  benefitsHeading: string;
  benefitsNote: string;
  benefits: string[];
  accentGradient: string;
  glow: string;
}

export const projectDetailsList: ProjectDetailData[] = [
  {
    slug: "ai-powered-business-automation",
    title: "AI-Powered Business Automation",
    categories: ["Artificial Intelligence", "Workflow Automation"],
    shortDescription:
      "Automate repetitive business tasks, connect applications and streamline complex workflows through intelligent AI-powered automation.",
    image: `${import.meta.env.BASE_URL}images/projects/ai-business-automation.jpg`,
    imageAlt:
      "3D holographic AI workflow automation visualization showing a glowing crystalline neural brain core above a circular pedestal connected to floating analytics panels, workflow diagrams, gears, and approval nodes",
    isIllustrativePreview: true,
    overview:
      "An AI-powered automation solution designed to simplify business operations by automating repetitive tasks, connecting applications and managing intelligent workflows across business systems.",
    challenge:
      "Organizations often depend on manual processes, repetitive tasks and disconnected applications, resulting in operational delays, increased workload and reduced productivity.",
    solution:
      "An intelligent automation platform that combines artificial intelligence, workflow orchestration and system integration to automate routine activities, simplify complex processes and support efficient business operations.",
    features: [
      {
        title: "AI-Powered Workflow Automation",
        description:
          "Automates multi-step operational flows with context-aware intelligence.",
        icon: "workflow",
      },
      {
        title: "Automated Task Execution",
        description:
          "Executes routine tasks consistently across connected systems with reduced manual effort.",
        icon: "task",
      },
      {
        title: "Business Application Integration",
        description:
          "Connects business apps, databases, and external APIs for smooth data exchange.",
        icon: "integration",
      },
      {
        title: "Intelligent Process Orchestration",
        description:
          "Coordinates triggers, handoffs, and dependencies across complex workflows.",
        icon: "orchestration",
      },
      {
        title: "Automated Approvals & Notifications",
        description:
          "Routes approval gates and status alerts to the right stakeholders automatically.",
        icon: "approval",
      },
      {
        title: "Workflow Monitoring & Reporting",
        description:
          "Tracks run status, exceptions, and process visibility from a central view.",
        icon: "monitoring",
      },
    ],
    technologiesNote:
      "Suggested reference stack — final technologies and integrations are confirmed per client environment and project scope.",
    suggestedTechnologies: [
      "Artificial Intelligence",
      "Large Language Models (LLMs)",
      "Python",
      "React",
      "REST APIs",
      "Workflow Automation",
      "SQL Database",
    ],
    benefitsHeading: "Business Impact & Results",
    benefitsNote:
      "Our AI-powered business automation solution has streamlined business workflows, improved operational efficiency and enhanced productivity by transforming repetitive manual processes into intelligent automated operations.",
    benefits: [
      "Reduced repetitive manual work",
      "Improved operational efficiency",
      "Accelerated business processes",
      "Minimized human errors",
      "Enhanced employee productivity",
      "Improved connectivity across business systems",
      "Enabled scalable business operations",
    ],
    accentGradient: "linear-gradient(135deg, #2563EB 0%, #7C3AED 55%, #06B6D4 100%)",
    glow: "rgba(56, 189, 248, 0.30)",
  },
  {
    slug: "customer-support-ai-agent",
    title: "Customer Support AI Agent",
    categories: ["Agentic AI", "Customer Experience"],
    shortDescription:
      "An intelligent AI agent that automates customer support, delivers contextual responses and simplifies service workflows to improve customer experiences.",
    image: `${import.meta.env.BASE_URL}images/projects/customer-support-ai-agent.jpg`,
    imageAlt:
      "3D holographic customer support AI agent visualization showing a glowing assistant avatar inside a floating glass chat interface flanked by workflow nodes, analytics gauges, ticket queue panel, and holographic headset",
    isIllustrativePreview: false,
    overview:
      "LogicoreOne developed an intelligent Customer Support AI Agent to streamline customer interactions, automate routine inquiries and provide fast, contextual responses through AI-powered conversational technology.",
    challenge:
      "Customer support teams faced challenges in managing high volumes of repetitive inquiries, maintaining consistent responses and providing timely assistance. Manual support processes increased operational workloads and affected customer experiences.",
    solution:
      "LogicoreOne developed an AI-powered customer support agent capable of understanding customer inquiries, retrieving relevant information and delivering contextual responses. The solution streamlined support workflows and enabled customer service teams to focus on more complex requests.",
    features: [
      {
        title: "Intelligent Conversational AI",
        description:
          "Handles natural multi-turn customer conversations with accurate, helpful tone.",
        icon: "chat",
      },
      {
        title: "Automated Customer Query Resolution",
        description:
          "Resolves routine inquiries instantly without manual support intervention.",
        icon: "task",
      },
      {
        title: "Context-Aware Responses",
        description:
          "Delivers answers grounded in conversation history and enterprise context.",
        icon: "decision",
      },
      {
        title: "Knowledge Base Integration",
        description:
          "Retrieves up-to-date guidance from connected internal documentation and FAQs.",
        icon: "knowledge",
      },
      {
        title: "Automated Support Ticket Management",
        description:
          "Creates, categorizes, and routes support tickets across service workflows.",
        icon: "orchestration",
      },
      {
        title: "Human Agent Escalation",
        description:
          "Hands off complex or sensitive requests seamlessly to live support specialists.",
        icon: "support",
      },
    ],
    technologiesNote: "",
    suggestedTechnologies: [
      "Artificial Intelligence",
      "Large Language Models (LLMs)",
      "Natural Language Processing (NLP)",
      "Retrieval-Augmented Generation (RAG)",
      "Python",
      "React",
      "REST APIs",
      "Vector Database",
    ],
    benefitsHeading: "Business Impact & Results",
    benefitsNote:
      "The Customer Support AI Agent enhanced customer service operations by automating routine interactions, improving response efficiency and reducing repetitive workloads for support teams.",
    benefits: [
      "Accelerated customer response times",
      "Reduced repetitive support requests",
      "Improved customer service efficiency",
      "Enhanced customer experiences",
      "Improved consistency of responses",
      "Reduced manual support workload",
      "Enhanced support availability",
      "Enabled scalable customer service operations",
    ],
    accentGradient: "linear-gradient(135deg, #06B6D4 0%, #2563EB 55%, #7C3AED 100%)",
    glow: "rgba(34, 211, 238, 0.30)",
  },
  {
    slug: "intelligent-document-processing",
    title: "Intelligent Document Processing",
    categories: ["Document AI", "Natural Language Processing"],
    shortDescription:
      "Transform unstructured business documents into organized, accessible information through intelligent data extraction, classification and automated document processing.",
    image: `${import.meta.env.BASE_URL}images/projects/intelligent-document-processing.jpg`,
    imageAlt:
      "3D holographic document processing visualization showing a glowing translucent document illuminated by an OCR scan beam converting unstructured files into structured data nodes and verified workflow modules",
    isIllustrativePreview: false,
    overview:
      "LogicoreOne developed an intelligent document processing solution to automate the extraction, classification and organization of information from business documents, reducing manual effort and improving information accessibility.",
    challenge:
      "Organizations relied on manual document processing to extract and organize large volumes of information, resulting in processing delays, data entry errors and increased operational workloads.",
    solution:
      "We developed an AI-powered document processing system that understands document content, extracts relevant information and converts unstructured data into structured information for business workflows.",
    features: [
      {
        title: "Intelligent Document Classification",
        description:
          "Automatically identifies and sorts incoming documents by type and content.",
        icon: "document",
      },
      {
        title: "Automated Data Extraction",
        description:
          "Extracts key fields, entities, and values accurately without manual re-entry.",
        icon: "task",
      },
      {
        title: "Optical Character Recognition (OCR)",
        description:
          "Reads scanned files, PDFs, and imaged documents into machine-readable text.",
        icon: "scan",
      },
      {
        title: "AI-Powered Document Understanding",
        description:
          "Interprets context, tables, and complex document layouts with NLP intelligence.",
        icon: "decision",
      },
      {
        title: "Structured Data Generation",
        description:
          "Converts unstructured files into clean, organized formats ready for downstream use.",
        icon: "data",
      },
      {
        title: "Business Workflow Integration",
        description:
          "Feeds extracted records directly into connected applications and enterprise systems.",
        icon: "integration",
      },
    ],
    technologiesNote: "",
    suggestedTechnologies: [
      "Artificial Intelligence",
      "Generative AI",
      "Natural Language Processing",
      "OCR",
      "Python",
      "React",
      "REST APIs",
      "SQL Database",
    ],
    benefitsHeading: "Business Impact & Results",
    benefitsNote:
      "The intelligent document processing solution streamlined document-intensive operations and improved the efficiency of business information management.",
    benefits: [
      "Reduced manual data entry",
      "Accelerated document processing",
      "Improved information consistency",
      "Reduced operational workload",
      "Enhanced employee productivity",
      "Improved information accessibility",
    ],
    accentGradient: "linear-gradient(135deg, #7C3AED 0%, #EC4899 55%, #22D3EE 100%)",
    glow: "rgba(236, 72, 153, 0.28)",
  },
  {
    slug: "ai-powered-hr-assistant",
    title: "AI-Powered HR Assistant",
    categories: ["Conversational AI", "HR Automation"],
    shortDescription:
      "Simplify human resource operations through an intelligent AI assistant that provides employees with quick access to HR policies, benefits and organizational information.",
    image: `${import.meta.env.BASE_URL}images/projects/ai-powered-hr-assistant.jpg`,
    imageAlt:
      "Modern enterprise HR team collaborating around an illuminated holographic glass conference table beside a global analytics display",
    isIllustrativePreview: false,
    overview:
      "LogicoreOne developed an AI-powered HR assistant to simplify employee support, centralize HR knowledge and provide conversational access to organizational policies and information.",
    challenge:
      "Employees frequently depended on HR teams for routine inquiries related to company policies, benefits and internal procedures. This increased repetitive workloads and delayed access to essential information.",
    solution:
      "We developed an intelligent conversational AI assistant that retrieves relevant HR information and provides contextual responses to employee inquiries, enabling faster access to organizational knowledge.",
    features: [
      {
        title: "Intelligent HR Chatbot",
        description:
          "Delivers natural, conversational HR guidance directly to employees on demand.",
        icon: "chat",
      },
      {
        title: "Company Policy Retrieval",
        description:
          "Locates relevant policy, benefits, and procedure details in seconds.",
        icon: "policy",
      },
      {
        title: "Context-Aware Responses",
        description:
          "Answers questions accurately using organizational context and follow-up intent.",
        icon: "decision",
      },
      {
        title: "HR Knowledge Base Integration",
        description:
          "Connects securely to centralized HR handbooks, guidelines, and internal FAQs.",
        icon: "knowledge",
      },
      {
        title: "Automated Routine Inquiry Handling",
        description:
          "Resolves repetitive employee questions without manual HR intervention.",
        icon: "task",
      },
      {
        title: "Self-Service Employee Support",
        description:
          "Empowers employees to find timely answers independently across internal workflows.",
        icon: "people",
      },
    ],
    technologiesNote: "",
    suggestedTechnologies: [
      "Generative AI",
      "Large Language Models (LLMs)",
      "Retrieval-Augmented Generation (RAG)",
      "Natural Language Processing",
      "Python",
      "React",
      "Vector Database",
      "REST APIs",
    ],
    benefitsHeading: "Business Impact & Results",
    benefitsNote:
      "The AI-powered HR assistant simplified employee support and improved access to organizational knowledge while reducing repetitive responsibilities for HR teams.",
    benefits: [
      "Faster access to HR information",
      "Reduced repetitive HR inquiries",
      "Improved employee experience",
      "Enhanced HR team productivity",
      "Simplified internal communication",
      "Improved consistency of HR responses",
      "Strengthened employee self-service capabilities",
    ],
    accentGradient: "linear-gradient(135deg, #7C3AED 0%, #2563EB 55%, #06B6D4 100%)",
    glow: "rgba(124, 58, 237, 0.30)",
  },
  {
    slug: "sales-analytics-dashboard",
    title: "Sales Analytics Dashboard",
    categories: ["Data Analytics", "Business Intelligence"],
    shortDescription:
      "Transform complex sales data into meaningful business insights through interactive dashboards, performance monitoring and advanced data visualization.",
    image: `${import.meta.env.BASE_URL}images/projects/sales-analytics-dashboard.jpg`,
    imageAlt:
      "3D holographic sales analytics dashboard visualization showing glowing multi-color bar charts, ascending revenue trend curve, circular KPI gauges, and a regional insights globe over a dark reflective surface",
    isIllustrativePreview: false,
    overview:
      "LogicoreOne developed a centralized sales analytics dashboard to help organizations understand sales performance, monitor business metrics and identify meaningful trends through interactive data visualization.",
    challenge:
      "Business teams relied on fragmented data sources and manual reporting processes, making it difficult to monitor sales performance, identify trends and make timely business decisions.",
    solution:
      "We developed an interactive business intelligence platform that consolidates sales data, visualizes key performance indicators and provides actionable insights through centralized dashboards and reports.",
    features: [
      {
        title: "Interactive Sales Dashboards",
        description:
          "Explores live sales performance visually with intuitive drill-down views.",
        icon: "chart",
      },
      {
        title: "Revenue & Performance Tracking",
        description:
          "Monitors revenue streams, targets, and sales progress from a unified workspace.",
        icon: "revenue",
      },
      {
        title: "Key Performance Indicator Monitoring",
        description:
          "Tracks essential sales KPIs continuously for clear executive visibility.",
        icon: "monitoring",
      },
      {
        title: "Regional Sales Analysis",
        description:
          "Compares territory and regional contributions to highlight growth areas.",
        icon: "region",
      },
      {
        title: "Product-Wise Sales Analysis",
        description:
          "Breaks down category and product performance to uncover demand patterns.",
        icon: "product",
      },
      {
        title: "Historical Trend Analysis",
        description:
          "Visualizes multi-period sales shifts to support informed strategic planning.",
        icon: "trend",
      },
    ],
    technologiesNote: "",
    suggestedTechnologies: [
      "Microsoft Power BI",
      "Python",
      "SQL",
      "DAX",
      "Data Analytics",
      "Power Query",
      "Data Visualization",
      "Data Modeling",
    ],
    benefitsHeading: "Business Impact & Results",
    benefitsNote:
      "The sales analytics dashboard transformed fragmented business data into accessible insights, improving performance visibility and supporting informed business decisions.",
    benefits: [
      "Improved sales performance visibility",
      "Accelerated business reporting",
      "Reduced manual reporting efforts",
      "Enhanced data-driven decision-making",
      "Improved tracking of business metrics",
      "Better identification of sales opportunities",
      "Centralized access to business insights",
    ],
    accentGradient: "linear-gradient(135deg, #4F46E5 0%, #8B5CF6 55%, #22D3EE 100%)",
    glow: "rgba(139, 92, 246, 0.30)",
  },
  {
    slug: "ai-powered-enterprise-integration-platform",
    title: "AI-Powered Enterprise Integration Platform",
    categories: ["Cloud & AI Integration", "Enterprise Software"],
    shortDescription:
      "Connect enterprise applications, databases and cloud services through a unified AI-powered platform that enables seamless data exchange and intelligent business operations.",
    image: `${import.meta.env.BASE_URL}images/projects/ai-enterprise-integration.jpg`,
    imageAlt:
      "Enterprise API integration platform visualization showing connected mobile apps, web apps, cloud services, databases, SaaS platforms, analytics, and real-time monitoring dashboards",
    isIllustrativePreview: false,
    overview:
      "An intelligent enterprise integration platform designed to connect business applications, databases, cloud services and AI systems within a centralized digital environment.",
    challenge:
      "Organizations often operate multiple disconnected applications and legacy systems, resulting in data silos, inconsistent information, manual data transfers and inefficient business operations.",
    solution:
      "A unified integration platform that combines modern software engineering, API connectivity, cloud infrastructure and AI technologies to enable seamless communication between enterprise systems and streamline data exchange.",
    features: [
      {
        title: "Enterprise Application Integration",
        description:
          "Connects business applications and enterprise systems within one unified hub.",
        icon: "integration",
      },
      {
        title: "AI-Powered Data Processing",
        description:
          "Transforms, enriches, and routes cross-system data intelligently in transit.",
        icon: "workflow",
      },
      {
        title: "REST API Development & Integration",
        description:
          "Builds and connects secure, well-structured APIs across internal and partner services.",
        icon: "api",
      },
      {
        title: "Cloud Service Integration",
        description:
          "Links modern cloud infrastructure and SaaS tools with core business operations.",
        icon: "cloud",
      },
      {
        title: "Real-Time Data Synchronization",
        description:
          "Keeps records aligned continuously across databases and connected platforms.",
        icon: "sync",
      },
      {
        title: "Centralized System Monitoring",
        description:
          "Tracks traffic, endpoint health, latency, and integration status in one place.",
        icon: "monitoring",
      },
    ],
    technologiesNote: "",
    suggestedTechnologies: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "REST APIs",
      "PostgreSQL",
      "Docker",
      "Microsoft Azure",
      "Artificial Intelligence",
    ],
    benefitsHeading: "Business Impact & Results",
    benefitsNote: "",
    benefits: [
      "Improved connectivity between enterprise systems",
      "Reduced manual data transfers",
      "Eliminated disconnected information silos",
      "Enhanced data accessibility and consistency",
      "Improved operational efficiency",
      "Simplified enterprise application management",
      "Scalable cloud infrastructure",
      "Accelerated digital transformation",
    ],
    accentGradient: "linear-gradient(135deg, #7C3AED 0%, #3B82F6 55%, #22D3EE 100%)",
    glow: "rgba(139, 92, 246, 0.34)",
  },
];

export function getProjectBySlug(slug: string | undefined): ProjectDetailData | undefined {
  if (!slug) return undefined;
  return projectDetailsList.find((item) => item.slug === slug);
}
