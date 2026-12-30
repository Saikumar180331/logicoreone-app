import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: 1,
    name: "AI-Powered HR Assistant",
    problem:
      "Employees needed faster access to internal policies, benefits information, and HR documentation.",
    solution:
      "Developed an AI assistant powered by an enterprise knowledge base and Retrieval-Augmented Generation.",
    technologies: ["Python", "FastAPI", "LLM", "RAG", "React"],
    impact:
      "Improved access to HR information and reduced repetitive support requests.",
  },

  {
    id: 2,
    name: "Intelligent Document Processing",
    problem:
      "Teams were manually reviewing large numbers of business documents and extracting important information.",
    solution:
      "Built an intelligent document processing workflow to classify documents and extract structured information.",
    technologies: ["Python", "AI", "OCR", "FastAPI"],
    impact:
      "Reduced manual document review and improved data processing efficiency.",
  },

  {
    id: 3,
    name: "Customer Support AI Agent",
    problem:
      "Customer support teams needed faster access to product and support knowledge.",
    solution:
      "Created an AI support agent capable of retrieving knowledge and generating contextual responses.",
    technologies: ["LLM", "LangChain", "RAG", "React"],
    impact:
      "Enabled faster access to support information and improved response consistency.",
  },

  {
    id: 4,
    name: "Sales Analytics Dashboard",
    problem:
      "Business teams lacked a centralized view of sales performance and important KPIs.",
    solution:
      "Developed an interactive analytics dashboard combining multiple business data sources.",
    technologies: ["Power BI", "SQL", "Data Analytics"],
    impact:
      "Improved visibility into sales performance and business trends.",
  },

  {
    id: 5,
    name: "AI Business Automation",
    problem:
      "Repetitive business workflows required significant manual coordination.",
    solution:
      "Implemented AI-assisted automation integrating enterprise workflows, APIs, and intelligent processing.",
    technologies: ["Python", "AI Agents", "APIs", "Automation"],
    impact:
      "Reduced manual workflow steps and improved operational efficiency.",
  },
];