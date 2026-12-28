import Rating from "@/components/skills/rating";
import { skillsInterface } from "@/config/skills";

interface SkillsCardProps {
  skills: skillsInterface[];
}

export default function SkillsCard({ skills }: SkillsCardProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {skills.map((skill, id) => (
        <div
          key={id}
          className="glass rounded-2xl p-6 flex flex-col justify-between aspect-square group hover:border-white/25 hover:bg-white/[0.04] transition-all duration-300"
        >
          <div className="flex items-start justify-between gap-2">
            <skill.icon
              size={28}
              className="text-neutral-300 group-hover:text-white transition-colors"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs font-medium tracking-tight text-white">
              {skill.name}
            </span>
            <p className="text-[11px] font-mono text-muted leading-snug line-clamp-2">
              {skill.description}
            </p>
            <div className="pt-1 scale-75 origin-left">
              <Rating stars={skill.rating} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
