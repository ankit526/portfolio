import { ValidCategory, ValidExpType, ValidSkills } from "./constants";

interface PagesInfoInterface {
  title: string;
  imgArr: string[];
  description?: string;
}

interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
}

export interface ProjectInterface {
  id: string;
  type: ValidExpType;
  companyName: string;
  category: ValidCategory[];
  shortDescription: string;
  websiteLink?: string;
  githubLink?: string;
  techStack: ValidSkills[];
  startDate: Date;
  endDate: Date;
  companyLogoImg: any;
  descriptionDetails: DescriptionDetailsInterface;
  pagesInfoArr: PagesInfoInterface[];
}

export const Projects: ProjectInterface[] = [
  {
    id: "shopify-ring-builder",
    companyName: "Shopify Ring Builder",
    type: "Professional",
    category: ["Shopify", "Shopify App", "E-commerce", "Full Stack"],
    shortDescription:
      "Custom Shopify app for ring configuration and product customization with theme-level integration, multi-theme appearance options, and dynamic UI and color configuration.",
    techStack: [
      "Shopify",
      "Shopify App Development",
      "Shopify API",
      "Shopify Theme Extensions",
      "Shopify App Embeds",
      "Liquid",
      "JavaScript",
      "REST API Development",
    ],
    startDate: new Date("2023-06-01"),
    endDate: new Date("2024-03-31"),
    companyLogoImg: "/projects/ring-builder/logo.svg",
    pagesInfoArr: [],
    descriptionDetails: {
      paragraphs: [
        "Built a custom Shopify Ring Builder application that lets customers configure rings and customize products directly on the storefront. Integrated the app at the theme level so merchants can control appearance across multiple themes without touching code.",
        "Implemented a dynamic UI with configurable colors, options, and real-time product updates synchronized with Shopify products and variants.",
      ],
      bullets: [
        "Developed custom ring configuration and product customization workflows.",
        "Integrated the app into storefront themes with multi-theme appearance customization.",
        "Built dynamic UI and color configuration controls for merchants.",
        "Used Shopify theme extensions and app embeds for seamless theme-level integration.",
      ],
    },
  },
  {
    id: "shopify-universal-product-filter",
    companyName: "Shopify Universal Product Filter",
    type: "Professional",
    category: ["Shopify", "Shopify App", "E-commerce", "Frontend"],
    shortDescription:
      "Advanced Shopify product filtering app supporting tags, collections, variants, and brands with dynamic filter configuration, AJAX filtering, and URL synchronization.",
    techStack: [
      "Shopify",
      "Shopify App Development",
      "Shopify Theme Extensions",
      "Shopify Storefront API",
      "Liquid",
      "JavaScript",
      "AJAX",
    ],
    startDate: new Date("2023-01-01"),
    endDate: new Date("2023-12-31"),
    companyLogoImg: "/projects/universal-product-filter/logo.svg",
    pagesInfoArr: [],
    descriptionDetails: {
      paragraphs: [
        "Built a universal product filtering solution for Shopify stores that lets merchants configure filters by tags, collections, variants, and brands from the admin.",
        "Implemented AJAX-based filtering with URL synchronization so filtered views are shareable, bookmarkable, and SEO-friendly, delivered through Shopify theme app extensions.",
      ],
      bullets: [
        "Supported filtering by tags, collections, variants, and brands.",
        "Added dynamic filter configuration for merchants.",
        "Implemented AJAX filtering with URL synchronization.",
        "Packaged the frontend as Shopify theme app extensions.",
      ],
    },
  },
  {
    id: "price-automation",
    companyName: "Price Automation – Luxury Resale Platform",
    type: "Professional",
    category: ["Web Dev", "Automation", "Full Stack", "E-commerce"],
    shortDescription:
      "Full-stack consignment platform with customer offers and acceptance workflows, inventory management, and automated email notifications for a luxury resale business.",
    websiteLink: "https://signofthetimeslondon.com/",
    techStack: [
      "Laravel",
      "PHP",
      "MySQL",
      "JavaScript",
      "jQuery",
      "Tailwind CSS",
      "Amazon SES",
    ],
    startDate: new Date("2021-07-01"),
    endDate: new Date("2022-07-01"),
    companyLogoImg: "/projects/automation/logo.webp",
    pagesInfoArr: [],
    descriptionDetails: {
      paragraphs: [
        "Built a full-stack application to streamline product consignment, offer management, and inventory uploads for a luxury resale platform. Developed and integrated automated email notifications for product submission, client offer communication, and customer offer acceptance.",
        "Gained hands-on experience in backend logic, form handling, email automation, and embedding business workflows into scalable web solutions.",
      ],
      bullets: [
        "Implemented consignment management and customer offer/acceptance workflows.",
        "Built inventory management and product intake processes.",
        "Integrated automated email notifications using Amazon SES.",
        "Developed the backend and database with Laravel, PHP, and MySQL.",
      ],
    },
  },
  {
    id: "trengo-zoho-migration",
    companyName: "Trengo to Zoho Migration",
    type: "Professional",
    category: ["Integration", "Migration", "CRM", "Automation"],
    shortDescription:
      "Platform data migration and CRM integration project handling data synchronization and workflow automation between Trengo and Zoho.",
    techStack: [
      "Node.js",
      "REST APIs",
      "API Integration",
      "Webhooks",
      "PHP",
      "MySQL",
    ],
    startDate: new Date("2022-08-01"),
    endDate: new Date("2023-02-28"),
    companyLogoImg: "/projects/trengo-zoho-migration/logo.svg",
    pagesInfoArr: [],
    descriptionDetails: {
      paragraphs: [
        "Executed a data migration and integration project moving platform data from Trengo into Zoho CRM while preserving records and keeping teams in sync.",
        "Automated synchronization workflows to reduce manual data entry and ensure consistent customer and ticket information across both systems.",
      ],
      bullets: [
        "Migrated platform data accurately between Trengo and Zoho.",
        "Implemented CRM integration and data synchronization workflows.",
        "Automated recurring sync and error handling through APIs and webhooks.",
      ],
    },
  },
  {
    id: "multi-channel-inventory-management",
    companyName: "Multi-Channel Inventory Management",
    type: "Professional",
    category: ["Backend", "E-commerce", "Inventory Management", "Integration"],
    shortDescription:
      "Backend and ecommerce system for managing inventory across multiple sales channels with real-time data synchronization and workflow integration.",
    techStack: [
      "Node.js",
      "Laravel",
      "MySQL",
      "REST APIs",
      "Cron Jobs",
      "Webhooks",
    ],
    startDate: new Date("2022-05-01"),
    endDate: new Date("2023-11-30"),
    companyLogoImg: "/projects/multi-channel-inventory/logo.svg",
    pagesInfoArr: [],
    descriptionDetails: {
      paragraphs: [
        "Built backend systems to manage inventory across multiple ecommerce channels, keeping stock levels and prices consistent to prevent overselling.",
        "Integrated automated synchronization jobs and ecommerce workflows so teams could manage products and orders from a single source of truth.",
      ],
      bullets: [
        "Managed inventory synchronization across multiple sales channels.",
        "Implemented automated stock and price updates using cron jobs and APIs.",
        "Integrated ecommerce workflows for accurate, centralized inventory control.",
      ],
    },
  },
  {
    id: "cartedo-edtech",
    companyName: "Cartedo – EdTech Platform",
    type: "Professional",
    category: ["Web Development", "Full Stack", "Frontend", "Backend"],
    shortDescription:
      "Full-stack online learning platform delivering educational application features and interactive learning workflows.",
    techStack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Tailwind CSS",
    ],
    startDate: new Date("2022-01-01"),
    endDate: new Date("2022-12-31"),
    companyLogoImg: "/projects/cartedo/logo.svg",
    pagesInfoArr: [],
    descriptionDetails: {
      paragraphs: [
        "Contributed to full-stack development of Cartedo, an online learning platform featuring educational tools and interactive learner experiences.",
        "Worked across frontend interfaces and backend services to support course content, user interactions, and platform workflows.",
      ],
      bullets: [
        "Built responsive frontend interfaces for an online learning experience.",
        "Developed backend APIs and data models supporting educational features.",
        "Collaborated on full-stack features from concept to deployment.",
      ],
    },
  },
  {
    id: "sott",
    companyName: "London E-Commerse Co.",
    type: "Professional",
    category: ["Web Dev", "Full Stack", "UI/UX"],
    shortDescription:
      "Conceptualized and developed a real-time web app enhancing customer experience using NodeJS, PHP, MySQL, HTML, and Tailwind CSS. Built over six applications to drive cross-selling and expand market reach by synchronizing product listings, pricing, and inventory across platforms. Automated data exchange to reduce manual effort and errors, while collaborating closely with clients and cross-functional teams to deliver user-friendly, business-aligned solutions that boost sales performance.",
    websiteLink: "https://signofthetimeslondon.com/",
    techStack: [
      "Node.js",
      "PHP",
      "AJAX",
      "Tailwind CSS",
      "GraphQL",
      "Laravel",
      "Liquid",
    ],
    startDate: new Date("2021-07-01"),
    endDate: new Date("2022-07-01"),
    companyLogoImg: "/projects/sott/logo.png",
    pagesInfoArr: [],
    descriptionDetails: {
      paragraphs: [
        "During my time at Builtdesign, I had the opportunity to work on a dynamic and user-focused project that involved designing and optimizing a website catering to a user base of over 4000 individuals. My role as a full-stack web developer was to ensure a seamless experience for users by creating an efficient and maintainable platform.",
        "I collaborated closely with the product team to integrate cutting-edge features, employing technologies like Next.js and React with TypeScript for captivating front-end experiences. Additionally, I contributed significantly to the backend by utilizing Node.js, MongoDB, and GraphQL to design robust APIs and ensure smooth system functionality.",
        "This experience allowed me to enhance my skills in various areas of web development and deliver a high-quality product. I gained proficiency in front-end technologies such as Material UI and Tailwind CSS, as well as backend technologies including Nest.js and MySQL. The project's success in catering to a large user base and providing an intuitive user interface has further motivated me to pursue excellence in web development.",
      ],
      bullets: [
        "Designed and customize pages for the campaign website, ensuring a cohesive and engaging user experience.",
        "Collaborated closely with the product team to implement cutting-edge features.",
        "Helped in increase the website traffic by 30% through SEO optimization and targeted marketing strategies.",
      ],
    },
  },
  {
    id: "car-rental",
    companyName: "Car-Rental",
    type: "Personal",
    category: ["Full Stack", "Rental System", "Inventory"],
    shortDescription:
      "Developed a robust Car Rental System from scratch with role-based Admin/Super Admin modules, core booking and management features, and efficient file-based data storage using OOP and file I/O techniques.",
    techStack: ["C++", "File System", "Console App", "Object-Oriented Programming"],
    startDate: new Date("2024-06-01"),
    endDate: new Date("2025-02-01"),
    companyLogoImg: "/projects/carRental/carRental.webp",
    pagesInfoArr: [
      {
        title: "Product Submission & Offer Flow",
        description:
          "Handled complete product intake with automated email workflows for price approval and inventory sync.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Developed a complete Car Rental System from scratch with distinct Admin and Super Admin modules featuring role-based access control. Implemented core features including vehicle booking, availability management, user registration, and rental history tracking. Designed an efficient file-based data storage system ensuring data integrity and fast retrieval. Applied strong object-oriented programming and file I/O techniques to create a robust, maintainable application.",
      ],
      bullets: [
        "Developed a full-featured Car Rental System in C++ with separate Admin and Super Admin modules implementing role-based access control.",
        "Implemented core functionalities including vehicle booking, availability management, user registration, and rental history tracking.",
        "Designed and optimized a file-based data storage system using OOP and file handling to ensure data integrity and fast retrieval.",
      ],
    },
  },
  {
    id: "mylivecart-shopify-integration",
    companyName: "Mylivecart",
    type: "Professional",
    category: ["Web Dev", "Integration", "E-commerce", "Live Streaming"],
    shortDescription:
      "Contributed to the development and integration of a live shopping platform with Shopify, enabling real-time product demonstrations and direct purchases during live streams.",
    techStack: [
      "JavaScript",
      "React(Remix)",
      "Node.js",
      "REST APIs",
      "WebSocket",
      "Shopify API",
    ],
    startDate: new Date("2023-03-01"),
    endDate: new Date("2024-04-30"),
    companyLogoImg: "/projects/mylivecart/logo.webp",
    pagesInfoArr: [
      {
        title: "Shopify Integration & Live Shopping",
        description:
          "Implemented Shopify store integration to enable live shopping events, allowing customers to interact and purchase products directly during live streams.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Collaborated as part of the development team to build and enhance the live shopping integration for Shopify stores, improving customer engagement and boosting sales through live events.",
        "Worked on real-time interaction features and seamless synchronization of product data between Shopify and the live streaming platform.",
      ],
      bullets: [
        "Integrated Shopify API for product catalog syncing and order processing during live streams.",
        "Developed WebSocket-based real-time communication for interactive live shopping experiences.",
        "Supported multi-platform live streaming with real-time analytics for customer engagement tracking.",
        "Ensured smooth data flow and synchronization between Shopify and Mylivecart systems to maintain accurate product availability.",
      ],
    },
  },
  {
    id: "multi-platform-selling",
    companyName: "Client Projects",
    type: "Professional",
    category: [
      "Web Development",
      "E-commerce",
      "Integration",
      "Inventory Management",
    ],
    shortDescription:
      "Developed multiple applications enabling clients to sell products on platforms like John Lewis, BrandAlley, Next Brand, with seamless inventory synchronization.",
    techStack: [
      "Node.js",
      "Laravel",
      "MySQL",
      "REST APIs",
      "JavaScript",
      "Cron Jobs",
    ],
    startDate: new Date("2022-05-01"),
    endDate: new Date("2023-11-30"),
    companyLogoImg: "/projects/crollsell/logo.png",
    pagesInfoArr: [
      {
        title: "Multi-Platform Selling & Inventory Sync",
        description:
          "Created integrations allowing clients to list and sell products across multiple retail platforms while maintaining accurate inventory and pricing synchronization.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Built and deployed several robust applications to facilitate clients' product listings on major e-commerce platforms like John Lewis, BrandAlley, and Next Brand.",
        "Ensured real-time inventory synchronization and price updates to prevent overselling and maintain consistent availability across all channels.",
      ],
      bullets: [
        "Developed platform-specific integrations using Node.js and Laravel for seamless product listing and order management.",
        "Implemented automated stock and price synchronization using cron jobs and RESTful APIs.",
        "Enabled centralized inventory control to provide clients with a unified dashboard for managing products across multiple platforms.",
        "Enhanced data accuracy and operational efficiency by reducing manual updates and errors.",
      ],
    },
  },
];

export const featuredProjects = Projects.slice(0, 3);
