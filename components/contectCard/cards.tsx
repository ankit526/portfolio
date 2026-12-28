import Link from "next/link";

import { AnimatedText } from "@/components/common/animated-text";
import { Icons } from "@/components/common/icons";
import { ArrowUpRight } from "@/components/minhaz/ui";

const CONTACT_CARDS = [
  {
    label: "GitHub",
    href: "https://github.com/ankit526",
    icon: Icons.gitHub,
  },
  {
    label: "Email",
    href: "mailto:senankit379@gmail.com",
    icon: Icons.gmail,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ankit-sen-29778320a",
    icon: Icons.linkedin,
  },
];

export default function Cards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {CONTACT_CARDS.map((item, index) => (
        <AnimatedText key={item.label} delay={0.2 * (index + 1)}>
          <Link
            href={item.href}
            target="_blank"
            className="glass rounded-3xl p-8 flex items-center justify-between group border border-white/5 hover:border-white/20 hover:bg-white/[0.04] transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-white/5 text-muted group-hover:text-white transition-colors">
                <item.icon className="w-6 h-6" />
              </div>
              <span className="text-sm font-mono uppercase tracking-widest text-white">
                {item.label}
              </span>
            </div>
            <ArrowUpRight
              size={18}
              className="text-neutral-600 group-hover:text-white transition-colors"
            />
          </Link>
        </AnimatedText>
      ))}
    </div>
  );
}
