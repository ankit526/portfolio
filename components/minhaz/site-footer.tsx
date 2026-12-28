"use client";

import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { useContact } from "@/components/minhaz/contact-context";
import { SocialLinks } from "@/config/socials";
import { siteConfig } from "@/config/site";

const EMAIL = "senankit379@gmail.com";

const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  const { openContact } = useContact();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <footer className="border-t border-border bg-black">
      <div className="py-28 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="w-full pb-20 border-b border-white/10">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-[11px] font-mono text-muted uppercase tracking-[0.2em] mb-6">
              Open for senior roles &amp; select Shopify / full-stack engagements
            </p>
            <h2 className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tighter leading-[0.88] uppercase mb-12">
              Let&apos;s Build
              <br />
              <span className="text-muted italic font-serif lowercase">
                together
              </span>
            </h2>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-10">
              <button
                type="button"
                onClick={() => openContact("Full-time Role")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-black text-xs font-mono font-bold uppercase tracking-widest hover:bg-neutral-200 transition-all duration-300 cursor-pointer"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight size={16} />
              </button>
              <Link
                href="/resume"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/15 bg-white/[0.03] text-white text-xs font-mono uppercase tracking-widest hover:bg-white/10 hover:border-white/30 transition-all duration-300"
              >
                <span>View Resume / CV</span>
              </Link>
            </div>
            <div className="inline-flex items-center gap-2 group">
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-2.5 text-sm sm:text-base font-mono text-neutral-300 hover:text-white transition-colors"
              >
                <Mail size={16} /> {EMAIL}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy email address"
                className="opacity-70 group-hover:opacity-100 text-muted hover:text-white transition-colors cursor-pointer"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="space-y-2.5 max-w-sm">
            <Link
              href="/"
              className="font-mono text-sm tracking-tighter font-bold text-white"
            >
              ANKIT.DEV
            </Link>
            <p className="text-xs text-muted leading-relaxed">
              Full Stack Developer in Bhopal, India (GMT+5:30) building Shopify
              apps, themes, and scalable web applications with Golang, Next.js,
              and Node.js.
            </p>
            <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-600">
              © {new Date().getFullYear()} {siteConfig.authorName}
            </p>
          </div>

          <div className="flex flex-col sm:items-start lg:items-end gap-5">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[11px] font-mono uppercase tracking-widest text-muted"
            >
              {FOOTER_NAV.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex flex-wrap items-center gap-2.5">
              {SocialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] text-[10px] font-mono uppercase tracking-widest text-neutral-300 hover:bg-white hover:text-black hover:border-white transition-all duration-300"
                >
                  <item.icon size={12} />
                  <span>{item.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
