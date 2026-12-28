import { Icons } from "@/components/common/icons";

export interface skillsInterface {
  name: string;
  description: string;
  rating: number;
  icon: any;
}

export const skillsUnsorted: skillsInterface[] = [
  {
    name: "Golang",
    description:
      "Compiled language known for simplicity, concurrency, and high-performance backend services.",
    rating: 4,
    icon: Icons.golang,
  },
  {
    name: "Shopify",
    description:
      "Building custom Shopify apps, themes, and ecommerce experiences for scalable online stores.",
    rating: 5,
    icon: Icons.shopify,
  },
  {
    name: "React.js",
    description:
      "Component-driven library for building fast, interactive user interfaces and SPAs.",
    rating: 5,
    icon: Icons.react,
  },
  {
    name: "Next.js",
    description:
      "Full-stack React framework for server-rendered, statically generated, and API-driven web apps.",
    rating: 5,
    icon: Icons.nextjs,
  },
  {
    name: "Node.js",
    description:
      "Run JavaScript on the server to build scalable and high-performance applications.",
    rating: 5,
    icon: Icons.nodejs,
  },
  {
    name: "TypeScript",
    description:
      "Typed superset of JavaScript that improves maintainability and catches errors early.",
    rating: 4,
    icon: Icons.typescript,
  },
  {
    name: "JavaScript (ES6+)",
    description:
      "Modern JavaScript used to create dynamic, interactive web and backend applications.",
    rating: 5,
    icon: Icons.javascript,
  },
  {
    name: "Tailwind CSS",
    description:
      "Utility-first CSS framework for rapidly building custom and responsive designs.",
    rating: 5,
    icon: Icons.tailwindcss,
  },
  {
    name: "PHP",
    description:
      "Server-side scripting language powering dynamic web applications and CMS platforms.",
    rating: 4,
    icon: Icons.php,
  },
  {
    name: "PHP Laravel",
    description:
      "Elegant PHP framework for building robust, secure, and scalable web applications.",
    rating: 4,
    icon: Icons.laravel,
  },
  {
    name: "Express.js",
    description:
      "Minimal and flexible Node.js web application framework for building APIs and web apps.",
    rating: 5,
    icon: Icons.express,
  },
  {
    name: "Remix",
    description:
      "Full-stack web framework focused on web standards, fast data loading, and resilient UX.",
    rating: 4,
    icon: Icons.remix,
  },
  {
    name: "GraphQL",
    description:
      "Query language for your API that lets clients request exactly the data they need.",
    rating: 4,
    icon: Icons.graphql,
  },
  {
    name: "MongoDB",
    description:
      "NoSQL database designed for scalability and flexibility with JSON-like documents.",
    rating: 4,
    icon: Icons.mongodb,
  },
  {
    name: "MySQL",
    description:
      "Reliable relational database management system for storing structured data.",
    rating: 4,
    icon: Icons.mysql,
  },
  {
    name: "C++",
    description:
      "General-purpose programming language known for performance and system programming.",
    rating: 5,
    icon: Icons.cpp,
  },
  {
    name: "HTML5",
    description:
      "The standard markup language for creating modern and structured web pages.",
    rating: 5,
    icon: Icons.html5,
  },
  {
    name: "CSS3",
    description:
      "Style and layout web pages using modern features like flexbox, grid, and animations.",
    rating: 5,
    icon: Icons.css3,
  },
  {
    name: "Responsive Web Design",
    description:
      "Crafting layouts that adapt seamlessly across mobile, tablet, and desktop screens.",
    rating: 5,
    icon: Icons.laptop,
  },
  {
    name: "Shopify Theme Development",
    description:
      "Designing and customizing Liquid themes, sections, and blocks for conversion-focused storefronts.",
    rating: 5,
    icon: Icons.layers,
  },
  {
    name: "Shopify App Development",
    description:
      "Building embedded Shopify applications that extend store functionality and merchant workflows.",
    rating: 5,
    icon: Icons.boxes,
  },
  {
    name: "Shopify Admin API",
    description:
      "Automating store operations, products, orders, and customers through the Admin API.",
    rating: 4,
    icon: Icons.server,
  },
  {
    name: "Shopify Storefront API",
    description:
      "Delivering headless commerce experiences backed by Shopify's Storefront API.",
    rating: 4,
    icon: Icons.backend,
  },
  {
    name: "Shopify GraphQL API",
    description:
      "Querying and mutating Shopify data efficiently with GraphQL Admin and Storefront APIs.",
    rating: 4,
    icon: Icons.graphql,
  },
  {
    name: "Shopify CLI",
    description:
      "Scaffolding, developing, and deploying Shopify apps and themes from the command line.",
    rating: 4,
    icon: Icons.terminal,
  },
  {
    name: "Shopify Theme Extensions",
    description:
      "Extending storefront themes with app-owned blocks and dynamic UI extensions.",
    rating: 4,
    icon: Icons.puzzle,
  },
  {
    name: "Shopify App Bridge",
    description:
      "Integrating embedded apps natively into the Shopify Admin experience.",
    rating: 4,
    icon: Icons.code,
  },
  {
    name: "Shopify Billing API",
    description:
      "Implementing subscription plans, one-time charges, and app billing workflows.",
    rating: 4,
    icon: Icons.gauge,
  },
  {
    name: "Shopify App Embeds",
    description:
      "Adding configurable app features directly into the theme editor via app embeds.",
    rating: 4,
    icon: Icons.settings,
  },
  {
    name: "Liquid",
    description:
      "Shopify's templating language for building dynamic, customizable storefront themes.",
    rating: 5,
    icon: Icons.code,
  },
  {
    name: "Custom Shopify Sections",
    description:
      "Building reusable, merchant-configurable theme sections and custom blocks.",
    rating: 5,
    icon: Icons.layout,
  },
  {
    name: "Shopify Checkout & Cart Customization",
    description:
      "Tailoring cart and checkout flows to support custom product configuration and upsells.",
    rating: 4,
    icon: Icons.workflow,
  },
  {
    name: "Shopify Metafields",
    description:
      "Modeling custom product, collection, and store data with Shopify metafields.",
    rating: 4,
    icon: Icons.database,
  },
  {
    name: "REST API Development",
    description:
      "Designing, building, and consuming REST APIs for web and ecommerce integrations.",
    rating: 5,
    icon: Icons.server,
  },
  {
    name: "Microservices Architecture",
    description:
      "Decomposing applications into independently deployable, scalable services.",
    rating: 3,
    icon: Icons.boxes,
  },
  {
    name: "Webhooks",
    description:
      "Event-driven integrations that keep external systems in sync in real time.",
    rating: 4,
    icon: Icons.zap,
  },
  {
    name: "API Integration",
    description:
      "Connecting third-party platforms, CRMs, marketplaces, and payment/services APIs.",
    rating: 5,
    icon: Icons.link2,
  },
  {
    name: "Authentication & Authorization",
    description:
      "Securing applications with session management, OAuth, and role-based access control.",
    rating: 4,
    icon: Icons.shield,
  },
  {
    name: "Database Design",
    description:
      "Structuring schemas, relationships, and indexes for reliable and scalable data storage.",
    rating: 4,
    icon: Icons.database,
  },
  {
    name: "Database Optimization",
    description:
      "Improving query performance, indexing, and data access across relational and NoSQL stores.",
    rating: 4,
    icon: Icons.gauge,
  },
  {
    name: "jQuery",
    description:
      "Lightweight DOM scripting library used for interactive front-end behavior and AJAX.",
    rating: 4,
    icon: Icons.jquery,
  },
  {
    name: "Python (Basic)",
    description:
      "Working knowledge of Python for scripting, automation, and backend tasks.",
    rating: 3,
    icon: Icons.python,
  },
  {
    name: "Git & GitHub",
    description:
      "Version control, branching workflows, pull requests, and collaborative code review.",
    rating: 5,
    icon: Icons.git,
  },
  {
    name: "Docker",
    description:
      "Containerizing applications for consistent development, testing, and deployment.",
    rating: 3,
    icon: Icons.docker,
  },
  {
    name: "Postman",
    description:
      "Testing, documenting, and automating API requests during development and integration.",
    rating: 4,
    icon: Icons.postman,
  },
  {
    name: "VS Code",
    description:
      "Primary editor for development, debugging, and extension-driven workflows.",
    rating: 5,
    icon: Icons.vscode,
  },
  {
    name: "AWS (Fundamentals)",
    description:
      "Foundational knowledge of cloud infrastructure, hosting, and core AWS services.",
    rating: 3,
    icon: Icons.amazonaws,
  },
  {
    name: "Render",
    description:
      "Deploying and hosting web services and applications in the cloud.",
    rating: 4,
    icon: Icons.render,
  },
  {
    name: "Linux Fundamentals",
    description:
      "Comfortable working with the Linux shell, permissions, processes, and server basics.",
    rating: 3,
    icon: Icons.linux,
  },
  {
    name: "Data Structures & Algorithms",
    description:
      "Solved 200+ data structures and algorithms questions, strong problem-solving skills.",
    rating: 4,
    icon: Icons.algorithm,
  },
  {
    name: "Object-Oriented Programming",
    description:
      "Designing modular, reusable systems using encapsulation, inheritance, and polymorphism.",
    rating: 4,
    icon: Icons.cpu,
  },
  {
    name: "Operating Systems Fundamentals",
    description:
      "Understanding processes, memory, concurrency, and core OS concepts.",
    rating: 3,
    icon: Icons.terminal,
  },
  {
    name: "System Design Fundamentals",
    description:
      "Designing scalable, reliable systems with caching, queues, and load balancing.",
    rating: 3,
    icon: Icons.workflow,
  },
];

export const skills = skillsUnsorted;

export const featuredSkills = skills.slice(0, 6);

export const currentlyLearning: skillsInterface[] = [
  {
    name: "Generative AI",
    description: "Exploring generative models and practical AI application patterns.",
    rating: 2,
    icon: Icons.sparkles,
  },
  {
    name: "LLM Application Development",
    description: "Building applications powered by large language models and APIs.",
    rating: 2,
    icon: Icons.cpu,
  },
  {
    name: "RAG Architecture",
    description: "Learning retrieval-augmented generation for grounded AI answers.",
    rating: 2,
    icon: Icons.layers,
  },
  {
    name: "LangChain",
    description: "Experimenting with orchestration of LLM chains, tools, and agents.",
    rating: 2,
    icon: Icons.workflow,
  },
  {
    name: "Vector Databases",
    description: "Understanding embeddings and similarity search for AI applications.",
    rating: 2,
    icon: Icons.database,
  },
  {
    name: "GoLang Backend Development",
    description: "Deepening backend development skills with Go services and APIs.",
    rating: 2,
    icon: Icons.golang,
  },
  {
    name: "Advanced System Design",
    description: "Studying large-scale architecture, distributed systems, and reliability.",
    rating: 2,
    icon: Icons.server,
  },
];
