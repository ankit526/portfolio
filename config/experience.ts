import { ValidSkills } from "./constants";

export interface ExperienceInterface {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: Date;
  endDate: Date | "Present";
  description: string[];
  achievements: string[];
  skills: ValidSkills[];
  companyUrl?: string;
  logo?: string;
}

export const experiences: ExperienceInterface[] = [
  {
    id: "keyideas",
    position: "Full Stack & Shopify Developer",
    company: "Keyideas Infotech",
    location: "",
    startDate: new Date("2026-06-01"),
    endDate: new Date("2026-10-01"),
    description: [
      "Worked on Shopify, full-stack, and custom application development for ecommerce clients.",
      "Built custom Shopify apps and themes using Shopify Admin API, Storefront API, GraphQL, Liquid, and theme extensions.",
      "Developed SPAs and backend services with React, Remix, Node.js, REST APIs, and MongoDB/MySQL.",
      "Collaborated with cross-functional teams to integrate custom applications into Shopify stores and web platforms.",
    ],
    achievements: [
      "Delivered 10+ custom Shopify applications and 3+ Shopify themes.",
    ],
    skills: [
      "Shopify",
      "Shopify App Development",
      "Shopify Theme Development",
      "Shopify Admin API",
      "Shopify Storefront API",
      "Shopify GraphQL API",
      "Liquid",
      "React",
      "Remix",
      "Node.js",
      "Express.js",
      "GraphQL",
      "REST API Development",
      "MongoDB",
      "MySQL",
      "Tailwind CSS",
      "Git & GitHub",
    ],
    companyUrl: "",
    logo: "",
  },
  {
    id: "zehntech",
    position: "Software Engineer (PHP / Laravel)",
    company: "Zehntech Technologies",
    location: "",
    startDate: new Date("2023-09-01"),
    endDate: new Date("2026-06-01"),
    description: [
      "Developed and maintained web applications using PHP and Laravel for client projects.",
      "Built REST APIs, relational database schemas, and backend workflows with MySQL.",
      "Learned and applied JavaScript, TypeScript, C++, Python, jQuery, and Tailwind CSS across web and backend work.",
      "Collaborated with frontend developers to integrate responsive interfaces with backend services.",
    ],
    achievements: [],
    skills: [
      "PHP",
      "PHP Laravel",
      "Laravel",
      "JavaScript",
      "TypeScript",
      "C++",
      "Python",
      "MySQL",
      "jQuery",
      "Tailwind CSS",
      "REST API Development",
      "Git & GitHub",
    ],
    companyUrl: "",
    logo: "",
  },
  {
    id: "odessa",
    position: "Pre-Hire Training Program",
    company: "Odessa Technologies Inc",
    location: "",
    startDate: new Date("2023-02-01"),
    endDate: new Date("2023-05-31"),
    description: [
      "Successfully completed Odessa's intensive online training program focused on RDBMS, SQL, and C# (.NET).",
      "Gained hands-on experience writing SQL queries, building basic C# applications, and understanding enterprise software practices.",
      "Earned a Certificate of Completion after successfully passing technical assessments.",
    ],
    achievements: [],
    skills: ["C# (.NET)", "RDBMS", "SQL"],
    companyUrl: "",
    logo: "",
  },
];
