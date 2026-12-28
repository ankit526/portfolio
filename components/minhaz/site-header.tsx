"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { useContact } from "@/components/minhaz/contact-context";

const NAV_ITEMS = [
  { name: "About", href: "/#about", match: "/" },
  { name: "Skills", href: "/skills", match: "/skills" },
  { name: "Experience", href: "/#experience", match: "/experience" },
  { name: "Projects", href: "/projects", match: "/projects" },
  { name: "Contact", href: "/contact", match: "/contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { openContact } = useContact();
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <nav className="fixed top-0 w-full z-40 glass border-x-0 border-t-0">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-mono text-sm tracking-tighter font-bold text-white"
        >
          ANKIT.DEV
        </Link>

        <div className="hidden md:flex gap-8 text-[11px] uppercase tracking-widest font-medium text-muted">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`hover:text-white transition-colors ${
                pathname.startsWith(item.match) ? "text-white" : ""
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => openContact("Full-time Role")}
            className="hidden sm:block px-6 py-2 rounded-full border border-white/80 text-white text-[11px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
          >
            Hire Me
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-muted hover:text-white transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/10 bg-black/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-sm uppercase tracking-widest font-medium text-muted hover:text-white transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openContact("Full-time Role");
                }}
                className="w-full py-3 rounded-full border border-white/80 text-white text-center text-[11px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
              >
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
