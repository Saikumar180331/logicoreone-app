import type { QuickAction } from "../types/chat";

export const INITIAL_ASSISTANT_MESSAGE =
  "Hi, I'm LogicoreOne Assist. I can help you explore our AI solutions, services, projects, and intelligent automation capabilities. How can I help you today?";

export const INITIAL_QUICK_ACTIONS: QuickAction[] = [
  {
    id: "ai-solutions",

    label: "Explore AI Solutions",

    response:
      "LogicoreOne provides AI capabilities including Generative AI, AI Agents, Retrieval-Augmented Generation (RAG), Machine Learning, Natural Language Processing, AI Automation, Computer Vision, and Predictive Analytics.",

    followUps: [
      "Generative AI",
      "AI Agents",
      "RAG Solutions",
      "Machine Learning",
    ],
  },

  {
    id: "automation",

    label: "Automate My Business",

    response:
      "LogicoreOne can help automate repetitive workflows by combining AI, APIs, business rules, intelligent agents, and modern software integrations. What type of workflow are you interested in automating?",

    followUps: [
      "Customer Support",
      "Document Processing",
      "Internal Workflows",
      "Data & Reporting",
    ],
  },

  {
    id: "services",

    label: "Explore Our Services",

    response:
      "Our services include AI Application Development, Data Analytics, Power BI & Business Intelligence, AI Automation, Web Application Development, API Development, and Cloud & AI Integration.",

    followUps: [
      "AI Development",
      "Data Analytics",
      "Power BI",
      "Cloud Integration",
    ],
  },

  {
    id: "contact",

    label: "Talk to Our Team",

    response:
      "You can connect with the LogicoreOne team through our Contact Us page. Tell us about your project, business challenge, or AI initiative and our team can discuss the next steps.",

    followUps: [
      "Open Contact Page",
      "Ask About a Project",
    ],
  },
];

export const FOLLOW_UP_RESPONSES: Record<string, string> = {
  "Generative AI":
    "Generative AI can help organizations build intelligent assistants, generate and summarize content, improve knowledge access, and create natural-language business applications.",

  "AI Agents":
    "AI Agents can reason, use tools, call APIs, retrieve information, and complete multi-step business tasks with human oversight.",

  "RAG Solutions":
    "RAG connects large language models with trusted company documents, databases, policies, and enterprise knowledge so answers can be grounded in your organization's information.",

  "Machine Learning":
    "Machine Learning can support forecasting, classification, recommendation systems, pattern recognition, risk detection, and other data-driven business decisions.",

  "Customer Support":
    "A LogicoreOne customer-support solution could combine an AI Agent with RAG and business APIs to answer common questions, retrieve approved information, and assist support teams.",

  "Document Processing":
    "Intelligent Document Processing can extract, classify, validate, and route information from invoices, forms, contracts, PDFs, and other business documents.",

  "Internal Workflows":
    "We can automate internal workflows by connecting AI with APIs, approvals, notifications, business systems, and existing applications.",

  "Data & Reporting":
    "LogicoreOne can combine data analytics, Power BI, AI, APIs, and automated reporting to improve visibility and help teams make faster decisions.",

  "AI Development":
    "LogicoreOne builds AI-powered applications using technologies such as LLMs, RAG, AI Agents, Python, FastAPI, APIs, and modern frontend technologies.",

  "Data Analytics":
    "Our data analytics services help turn business data into dashboards, insights, trends, and information that supports better decision-making.",

  "Power BI":
    "LogicoreOne can build Power BI dashboards and business-intelligence solutions that bring together important metrics, reports, and operational insights.",

  "Cloud Integration":
    "Cloud & AI Integration connects AI services, APIs, cloud platforms, databases, and enterprise applications into scalable business solutions.",

  "Ask About a Project":
    "Tell me what business problem you are trying to solve. I can help identify which LogicoreOne capabilities may be relevant.",
};