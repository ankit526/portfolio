"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Code2,
  Layers,
  Mail,
  Rocket,
  Terminal,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { useContact } from "@/components/minhaz/contact-context";
import { getSkillIcon } from "@/components/minhaz/skill-icon";
import { MinhazSection, PillLink, SectionHeader } from "@/components/minhaz/ui";
import { Icons } from "@/components/common/icons";
import { experiences } from "@/config/experience";
import { featuredProjects, Projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { skills } from "@/config/skills";
import profileImg from "@/public/profile-img.png";

const EMAIL = "senankit379@gmail.com";

const HIGHLIGHTS = [
  { icon: <Rocket size={13} />, label: "Custom Shopify Apps & Themes" },
  { icon: <Terminal size={13} />, label: "Golang & Node.js APIs" },
  { icon: <Code2 size={13} />, label: "Next.js & React Interfaces" },
  { icon: <Layers size={13} />, label: "Bhopal, IN (GMT+5:30) • Remote Friendly" },
];

const ACHIEVEMENTS = [
  "10+ custom Shopify applications delivered",
  "3+ custom Shopify themes built and customized",
  "20+ projects delivered across ecommerce and full-stack work",
  "200+ Data Structures & Algorithms problems solved",
  "Certificate of Completion — Odessa Technologies Inc",
  "Currently expanding into GenAI, LLM, and RAG systems",
];

const MONTH_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
});

function formatPeriod(startDate: Date, endDate: Date | "Present") {
  const start = MONTH_FORMATTER.format(startDate);
  const end = endDate === "Present" ? "Present" : MONTH_FORMATTER.format(endDate);
  return `${start} — ${end}`;
}

function countProjects(techName: string) {
  const needle = techName.toLowerCase();
  return Projects.filter((project) =>
    project.techStack.some((tech) => tech.toLowerCase() === needle)
  ).length;
}

export function HomeContent() {
  const { openContact } = useContact();
  const featuredSkillList = skills.slice(0, 12);

  const metrics = [
    {
      value: "3+",
      label: "Production Engineering",
      detail: "Sep 2023 — Present • 3 Roles",
      icon: <Briefcase size={15} />,
      to: "/experience",
    },
    {
      value: String(skills.length),
      label: "Technologies & Tools",
      detail: `${skills.length} Skills • Continuously Learning`,
      icon: <Code2 size={15} />,
      to: "/skills",
    },
    {
      value: "20+",
      label: "Projects Delivered",
      detail: "10+ Shopify Apps • 3+ Themes",
      icon: <Layers size={15} />,
      to: "/projects",
    },
    {
      value: "200+",
      label: "DSA Problems Solved",
      detail: "Problem Solving • System Design",
      icon: <Award size={15} />,
      to: "/skills",
    },
  ];

  return (
    <div className="bg-black text-white">
      <section
        id="about"
        className="min-h-screen flex flex-col justify-center pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto relative overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/[0.03] text-[11px] font-mono uppercase tracking-widest text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Available for opportunities
            </p>

            <h1 className="mt-8 text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.85] uppercase">
              Full Stack
              <br />
              <span className="text-muted italic font-serif lowercase">
                developer
              </span>
            </h1>

            <div className="mt-12 grid lg:grid-cols-[1fr_auto] gap-8 items-end">
              <p className="text-lg md:text-xl mx-auto lg:mx-0 text-muted leading-relaxed max-w-2xl">
                Building scalable web applications, custom Shopify apps and
                themes with Golang, Next.js, React, and Node.js. 3+ years
                experience, 20+ projects, 10+ Shopify apps, 3+ Shopify themes.
                Currently looking for a job change.
              </p>
              <div className="flex gap-4 justify-center lg:justify-start">
                <motion.a
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-4 glass rounded-full hover:!bg-white hover:!text-black transition-all duration-300"
                >
                  <Icons.gitHub className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-4 glass rounded-full hover:!bg-white hover:!text-black transition-all duration-300"
                >
                  <Icons.linkedin className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  href={`mailto:${EMAIL}`}
                  aria-label="Email Ankit Sen"
                  className="p-4 glass rounded-full hover:!bg-white hover:!text-black transition-all duration-300"
                >
                  <Mail size={20} />
                </motion.a>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={() => openContact("Full-time Role")}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-black text-[11px] font-mono font-bold uppercase tracking-widest hover:bg-neutral-200 transition-all duration-300 cursor-pointer"
              >
                <span>Get in Touch</span>
                <ArrowUpRight size={15} />
              </button>
              <PillLink href="/resume" variant="outline">
                 <Icons.post className="w-3.5 h-3.5" />
                <span>Resume / CV</span>
              </PillLink>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 shrink-0"
          >
            <div className="absolute inset-0 bg-white/5 rounded-3xl rotate-6 border border-white/10" />
            <div className="absolute inset-0 bg-white/5 rounded-3xl -rotate-3 border border-white/10" />
            <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/20 glass shadow-2xl group">
              <Image
                src={profileImg}
                alt="Ankit Sen"
                fill
                priority
                sizes="(max-width: 768px) 16rem, 24rem"
                className="object-cover transition-all duration-700 scale-100 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-500 flex items-end p-6">
                <p className="text-[10px] font-mono text-white/80 uppercase tracking-widest">
                  Ankit Sen
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        aria-label="Featured engineering impact metrics"
        className="max-w-7xl mx-auto px-6 md:px-12 py-12 border-t border-border"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass rounded-3xl border border-white/10 bg-white/[0.02] overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-4 border-b border-white/10 bg-white/[0.02]">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-300">
                Engineering Impact &amp; Snapshot
              </span>
            </div>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-muted hover:text-white transition-colors"
            >
              <span>Explore Case Studies</span>
              <ArrowUpRight
                size={12}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
            {metrics.map((metric, index) => {
              const card = (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="group p-6 sm:p-8 flex flex-col justify-between gap-5 h-full bg-[#090909] hover:bg-[#111111] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="p-2 rounded-xl bg-white/[0.05] border border-white/10 text-neutral-300 group-hover:text-white group-hover:border-white/25 transition-colors">
                      {metric.icon}
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="text-neutral-600 opacity-0 group-hover:opacity-100 group-hover:text-white transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="block text-3xl sm:text-4xl font-bold tracking-tighter text-white font-mono tabular-nums leading-none">
                      {metric.value}
                    </span>
                    <span className="block text-[11px] font-mono uppercase tracking-widest text-neutral-200 group-hover:text-white transition-colors">
                      {metric.label}
                    </span>
                    <span className="block text-[11px] font-mono text-muted leading-snug">
                      {metric.detail}
                    </span>
                  </div>
                </motion.div>
              );
              return (
                <Link
                  key={metric.label}
                  href={metric.to}
                  className="block h-full focus:outline-none"
                >
                  {card}
                </Link>
              );
            })}
          </div>

          <div className="px-6 sm:px-8 py-4 border-t border-white/10 bg-black/30 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-neutral-400"
              >
                <span className="text-neutral-300 shrink-0">{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <MinhazSection id="skills" className="border-t border-border">
        <SectionHeader
          line1="Technical"
          line2="Stack"
          index="01 / Expertise"
          action={{ label: "View All Skills", href: "/skills" }}
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {featuredSkillList.map((skill, index) => {
            const Icon = getSkillIcon(skill.name);
            const projectCount = countProjects(skill.name);
            const card = (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{
                  y: -5,
                  borderColor: "rgba(255,255,255,0.3)",
                  boxShadow: "0 0 25px rgba(255,255,255,0.05)",
                }}
                className="glass rounded-2xl p-6 flex flex-col justify-between aspect-square group transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-2">
                  <Icon size={28} className="text-white" />
                  {projectCount > 0 && (
                    <ArrowUpRight
                      size={13}
                      className="text-neutral-600 group-hover:text-white transition-colors shrink-0"
                    />
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs font-medium tracking-tight text-white">
                    {skill.name}
                  </span>
                  {projectCount > 0 && (
                    <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-500 group-hover:text-neutral-300 transition-colors">
                      {projectCount} {projectCount === 1 ? "project" : "projects"}
                    </span>
                  )}
                </div>
              </motion.div>
            );
            return <div key={skill.name}>{card}</div>;
          })}
        </div>
      </MinhazSection>

      <MinhazSection id="experience" className="border-t border-border">
        <div className="flex flex-col md:flex-row gap-12">
          <div className="md:w-1/3">
            <h2 className="text-4xl font-bold tracking-tighter uppercase">
              Work
              <br />
              History
            </h2>
            <p className="mt-4 text-muted font-mono text-sm">02 / Experience</p>
            <Link
              href="/experience"
              className="mt-8 group inline-flex items-center gap-2 px-6 py-3 border border-white/10 rounded-full text-[11px] font-mono uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 w-fit"
            >
              View All Experience
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </Link>
          </div>
          <div className="md:w-2/3 space-y-12">
            {experiences.map((experience) => (
              <motion.div
                key={experience.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="group relative pl-8 border-l border-border"
              >
                <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-white scale-0 group-hover:scale-100 transition-transform" />
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 gap-2">
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {experience.position}
                    </h3>
                    <p className="text-muted font-mono text-sm">
                      {experience.company}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-muted uppercase tracking-widest shrink-0">
                    {formatPeriod(experience.startDate, experience.endDate)}
                  </span>
                </div>
                <ul className="space-y-3">
                  {[...experience.achievements, ...experience.description].map(
                    (bullet, index) => (
                      <li
                        key={index}
                        className="text-muted leading-relaxed flex gap-3"
                      >
                        <Check
                          size={16}
                          className="shrink-0 mt-1 opacity-50"
                        />
                        {bullet}
                      </li>
                    )
                  )}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </MinhazSection>

      <MinhazSection id="projects" className="border-t border-border">
        <SectionHeader
          line1="Selected"
          line2="Projects"
          index="03 / Portfolio"
          action={{ label: "View All Projects", href: "/projects" }}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link href={`/projects/${project.id}`} className="block h-full">
                <motion.div
                  whileHover={{ y: -8, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="glass rounded-3xl p-8 flex flex-col h-full group cursor-pointer border border-white/5 hover:border-white/20 transition-all duration-500"
                >
                  <div className="flex justify-between items-start mb-8">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white/5 rounded-2xl text-muted group-hover:text-white transition-colors">
                        <Rocket size={24} />
                      </div>
                      <span className="text-[10px] font-mono text-muted uppercase tracking-widest bg-white/5 px-2 py-1 rounded-md border border-white/5">
                        {project.type}
                      </span>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">
                    {project.companyName}
                  </h3>
                  <p className="text-muted text-sm mb-6 flex-grow leading-relaxed">
                    {project.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.techStack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono text-muted uppercase tracking-widest px-2.5 py-1 bg-white/5 border border-white/5 rounded-full group-hover:border-white/20 group-hover:text-white transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </MinhazSection>

      <MinhazSection id="achievements" className="border-t border-border">
        <SectionHeader line1="Achievements" index="04 / Recognition" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((achievement, index) => (
            <div
              key={achievement}
              className="glass p-6 rounded-3xl flex items-center gap-6 border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-muted group-hover:text-white group-hover:bg-white/10 transition-all shrink-0">
                {index === 0 ? <Award size={24} /> : <Check size={20} />}
              </div>
              <span className="text-sm md:text-base font-medium leading-snug text-white">
                {achievement}
              </span>
            </div>
          ))}
        </div>
      </MinhazSection>
    </div>
  );
}
