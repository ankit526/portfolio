"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";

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

interface ExperienceCardProps {
  experience: ExperienceInterface;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience }) => {
  return (
    <div className="glass rounded-3xl p-8 border border-white/5 hover:border-white/20 transition-all duration-300 h-full flex flex-col group">
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          {experience.logo && (
            <div className="w-12 h-12 rounded-xl border border-white/10 overflow-hidden bg-white flex-shrink-0">
              <Image
                src={experience.logo}
                alt={experience.company}
                width={48}
                height={48}
                className="w-full h-full object-contain p-2"
              />
            </div>
          )}
          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-muted">
              {experience.company}
            </p>
            <span className="text-xs font-mono text-white uppercase tracking-widest">
              {getDurationText(experience.startDate, experience.endDate)}
            </span>
          </div>
        </div>
        <ArrowUpRight
          size={18}
          className="text-neutral-600 group-hover:text-white transition-colors shrink-0"
        />
      </div>
      <h3 className="text-xl font-bold text-white mb-3">
        {experience.position}
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-6 flex-grow line-clamp-3">
        {experience.description[0]}
      </p>
      <div className="flex flex-wrap gap-2 mb-6">
        {experience.skills.slice(0, 5).map((skill, index) => (
          <span
            key={index}
            className="text-[10px] font-mono text-muted uppercase tracking-widest px-2.5 py-1 bg-white/5 border border-white/5 rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>
      <Link
        href={`/experience/${experience.id}`}
        className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-white hover:text-neutral-300 transition-colors w-fit"
      >
        View Details <ArrowUpRight size={14} />
      </Link>
    </div>
  );
};

export default ExperienceCard;
