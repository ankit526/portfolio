"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  FileText,
  Mail,
  MapPin,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { useContact } from "@/components/minhaz/contact-context";
import { siteConfig } from "@/config/site";

const EMAIL = "senankit379@gmail.com";
const INQUIRY_TYPES = [
  "Full-time Role",
  "Freelance / Contract",
  "Shopify Project",
  "General",
];

function getLocalTime() {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "GMT+5:30";
  }
}

async function copyText(value: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {}
  try {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

export function ContactDrawer() {
  const { isOpen, defaultType, closeContact } = useContact();
  const [type, setType] = useState(defaultType);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [showFallback, setShowFallback] = useState(false);
  const [localTime, setLocalTime] = useState(getLocalTime);

  useEffect(() => {
    if (isOpen) {
      setType(defaultType);
      setShowFallback(false);
      setLocalTime(getLocalTime());
    }
  }, [isOpen, defaultType]);

  useEffect(() => {
    if (!isOpen) return;
    const interval = window.setInterval(() => setLocalTime(getLocalTime()), 30000);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeContact();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearInterval(interval);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeContact]);

  const brief = [
    `Inquiry Type: ${type}`,
    name.trim() ? `Name: ${name.trim()}` : null,
    email.trim() ? `Email: ${email.trim()}` : null,
    company.trim() ? `Company / Team: ${company.trim()}` : null,
    "",
    message.trim() || "Hi Ankit, I'd love to discuss an opportunity with you.",
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(
    `[${type}] ${company.trim() ? `${company.trim()} — ` : ""}${
      name.trim() || "Opportunity Inquiry"
    }`
  )}&body=${encodeURIComponent(brief)}`;

  const handleEmailCopy = async () => {
    if (await copyText(EMAIL)) {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleBriefCopy = async () => {
    if (await copyText(brief)) {
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2000);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setShowFallback(true);
    const link = document.createElement("a");
    link.href = mailto;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeContact}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-drawer-title"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-lg h-full bg-[#080808] border-l border-white/10 shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4 px-6 py-6 border-b border-white/10">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-muted mb-1.5">
                  Direct Inquiry
                </p>
                <h2
                  id="contact-drawer-title"
                  className="text-2xl font-bold tracking-tight text-white"
                >
                  Let&apos;s Work Together
                </h2>
              </div>
              <button
                type="button"
                onClick={closeContact}
                aria-label="Close contact drawer"
                className="p-2 rounded-xl text-muted hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white font-semibold">
                      Available for Opportunities
                    </span>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-muted">
                    Replies &lt; 24h
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-white/5 text-[11px] font-mono text-neutral-300">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={12} className="text-muted shrink-0" />
                    <span>Bhopal, IN (GMT+5:30) • Remote friendly</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-white tabular-nums">
                    <Clock size={12} className="text-muted shrink-0" />
                    <span>{localTime} local</span>
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-muted mb-1">
                    Email Directly
                  </p>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="inline-flex items-center gap-2 text-sm font-mono text-white hover:text-neutral-300 transition-colors truncate"
                  >
                    <Mail size={14} className="shrink-0 text-muted" />
                    <span className="truncate">{EMAIL}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleEmailCopy}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] font-mono uppercase tracking-widest text-neutral-300 hover:text-white transition-colors cursor-pointer"
                >
                  {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedEmail ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-muted mb-2.5">
                    Inquiry Type
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {INQUIRY_TYPES.map((item) => {
                      const active = type === item;
                      return (
                        <button
                          type="button"
                          key={item}
                          onClick={() => setType(item)}
                          className={`px-3 py-2.5 rounded-xl text-[11px] font-mono tracking-tight border text-left transition-all cursor-pointer ${
                            active
                              ? "bg-white text-black border-white font-bold"
                              : "bg-white/[0.03] text-muted border-white/10 hover:border-white/25 hover:text-white"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[10px] font-mono uppercase tracking-widest text-muted mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Alex Rahman"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-white/35 transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[10px] font-mono uppercase tracking-widest text-muted mb-2"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-white/35 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-[10px] font-mono uppercase tracking-widest text-muted mb-2"
                  >
                    Company / Organization (Optional)
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(event) => setCompany(event.target.value)}
                    placeholder="Acme Corp"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-white/35 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[10px] font-mono uppercase tracking-widest text-muted mb-2"
                  >
                    Role or Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Share a quick note about the role, tech stack, timeline, or project goals..."
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-white/35 transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white text-black text-xs font-mono font-bold uppercase tracking-widest hover:bg-neutral-200 transition-colors cursor-pointer"
                  >
                    <ArrowUpRight size={14} />
                    <span>Open Email Draft</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleBriefCopy}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono uppercase tracking-widest text-white transition-colors cursor-pointer"
                  >
                    {copiedBrief ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedBrief ? "Brief Copied" : "Copy Brief"}</span>
                  </button>
                </div>

                {showFallback && (
                  <p className="text-xs font-mono text-neutral-300 leading-relaxed p-3 rounded-xl bg-white/[0.04] border border-white/10">
                    Your email app should open with the pre-filled inquiry. If it
                    didn&apos;t open automatically, use{" "}
                    <strong>Copy Brief</strong> and email{" "}
                    <strong>{siteConfig.links.email.replace("mailto:", "")}</strong>.
                  </p>
                )}
              </form>

              <div className="pt-4 border-t border-white/10">
                <Link
                  href="/contact"
                  onClick={closeContact}
                  className="group flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/10 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <FileText
                      size={18}
                      className="text-muted group-hover:text-white transition-colors"
                    />
                    <div>
                      <p className="text-sm font-medium text-white">
                        More Ways to Connect
                      </p>
                      <p className="text-[11px] font-mono text-muted">
                        GitHub, LinkedIn, and direct contact links
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-muted group-hover:text-white transition-colors"
                  />
                </Link>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
