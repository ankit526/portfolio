import { Icons } from "@/components/common/icons";
import { skills, currentlyLearning } from "@/config/skills";

const iconMap: Record<string, any> = {};
for (const item of [...skills, ...currentlyLearning]) {
  iconMap[item.name] = item.icon;
}

const ALIASES: Record<string, any> = {
  "Node.js": Icons.nodejs,
  "Next.js": Icons.nextjs,
  "React.js": Icons.react,
  React: Icons.react,
  "JavaScript (ES6+)": Icons.javascript,
  JavaScript: Icons.javascript,
  "TypeScript": Icons.typescript,
  "Tailwind CSS": Icons.tailwindcss,
  "REST API Development": Icons.server,
  "REST APIs": Icons.server,
  "API Integration": Icons.link2,
  "Shopify API": Icons.shopify,
  "Shopify App": Icons.shopify,
  "Shopify": Icons.shopify,
  "Golang": Icons.golang,
  "PHP": Icons.php,
  "MySQL": Icons.mysql,
  "MongoDB": Icons.mongodb,
  "GraphQL": Icons.graphql,
  "C++": Icons.cpp,
  "HTML5": Icons.html5,
  "CSS3": Icons.css3,
  "jQuery": Icons.jquery,
  "Docker": Icons.docker,
  "Git & GitHub": Icons.git,
  "Python (Basic)": Icons.python,
  "Python": Icons.python,
  "AWS (Fundamentals)": Icons.amazonaws,
  "Amazon SES": Icons.server,
  "AJAX": Icons.code,
  "React(Remix)": Icons.remix,
  "Remix": Icons.remix,
  "WebSocket": Icons.zap,
  "Cron Jobs": Icons.terminal,
  "File System": Icons.database,
  "Console App": Icons.terminal,
  "Object-Oriented Programming": Icons.cpu,
  "Webhooks": Icons.zap,
  "Liquid": Icons.code,
  "TailwindCSS": Icons.tailwindcss,
};

export function getSkillIcon(name: string) {
  return iconMap[name] || ALIASES[name] || Icons.code;
}
