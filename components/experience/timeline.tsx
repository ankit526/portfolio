"use client";

import Link from "next/link";
import React from "react";

import { AnimatedSection } from "@/components/common/animated-section";
import { ArrowUpRight } from "@/components/minhaz/ui";
import { ExperienceInterface } from "@/config/experience";

const formatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
});

const getDurationText = (
  startDate: Date,
  endDate: Date | "Present"
): string => {
  const start = formatter.format(startDate);
  const end = endDate === "Present" ? "Present" : formatter.format(endDate);
  return `${start} — ${end}`;
};

interface TimelineProps {
  experiences: ExperienceInterface[];
}

const Timeline: React.FC<TimelineProps> = ({ experiences }) => {
  const sortedExperiences = [...experiences].sort((a, b) => {
    const dateA = a.endDate === "Present" ? new Date() : a.endDate;
    const dateB = b.endDate === "Present" ? new Date() : b.endDate;
    return dateB.getTime() - dateA.getTime();
  });

  return (
    <div className="space-y-12">
      {sortedExperiences.map((experience, index) => (
        <AnimatedSection
          key={experience.id}
          delay={0.1 * (index + 1)}
          direction="up"
        >
          <div className="group relative pl-8 border-l border-border">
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
                {getDurationText(experience.startDate, experience.endDate)}
              </span>
            </div>
            <ul className="space-y-3 mb-6">
              {experience.description.map((bullet, bulletIndex) => (
                <li
                  key={bulletIndex}
                  className="text-muted leading-relaxed flex gap-3"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white/50 mt-2 flex-shrink-0" />
                  {bullet}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mb-6">
              {experience.skills.slice(0, 8).map((skill, skillIndex) => (
                <span
                  key={skillIndex}
                  className="text-[10px] font-mono text-muted uppercase tracking-widest px-2.5 py-1 bg-white/5 border border-white/5 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
            <Link
              href={`/experience/${experience.id}`}
              className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-white hover:text-neutral-300 transition-colors"
            >
              View Details <ArrowUpRight size={14} />
            </Link>
          </div>
        </AnimatedSection>
      ))}
    </div>
  );
};

export default Timeline;
