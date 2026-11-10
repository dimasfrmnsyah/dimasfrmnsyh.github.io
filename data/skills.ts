import type { SkillGroup } from "@/lib/types";

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    icon: "server",
    skills: [
      "Node.js",
      "Express",
      "NestJS",
      "PHP",
      "Laravel",
      "CodeIgniter",
      "Golang",
      "Flask",
    ].map((name) => ({ name })),
  },
  {
    title: "Frontend",
    icon: "layout",
    skills: [
      "React",
      "Next.js",
      "Angular",
      "JavaScript",
      "jQuery",
      "HTML",
      "CSS",
      "Bootstrap",
    ].map((name) => ({ name })),
  },
  {
    title: "Databases",
    icon: "database",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "SQL", "NoSQL"].map((name) => ({
      name,
    })),
  },
  {
    title: "Architecture",
    icon: "cloud",
    skills: [
      "REST APIs",
      "Backend Services",
      "Microservices",
      "Kafka",
      "Event-Driven Architecture",
      "API Integration",
      "System Security",
    ].map((name) => ({ name })),
  },
  {
    title: "AI & LLM",
    icon: "brain",
    skills: [
      "LLM Integration",
      "Generative AI",
      "Prompt Engineering",
      "Chatbot Development",
      "Workflow Automation",
    ].map((name) => ({ name })),
  },
];
