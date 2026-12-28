import { Metadata } from "next";

import PageContainer from "@/components/common/page-container";
import SkillsCard from "@/components/skills/skills-card";
import { pagesConfig } from "@/config/pages";
import { currentlyLearning, skills } from "@/config/skills";

export const metadata: Metadata = {
  title: pagesConfig.skills.metadata.title,
  description: pagesConfig.skills.metadata.description,
};

export default function SkillsPage() {
  return (
    <PageContainer
      title={pagesConfig.skills.title}
      description={pagesConfig.skills.description}
    >
      <SkillsCard skills={skills} />
      <div className="mt-20 pt-16 border-t border-border space-y-8">
        <div>
          <h2 className="text-4xl font-bold tracking-tighter uppercase">
            Currently Learning
          </h2>
          <p className="mt-4 text-muted font-mono text-sm">
            Technologies I am actively exploring through personal learning and projects.
          </p>
        </div>
        <SkillsCard skills={currentlyLearning} />
      </div>
    </PageContainer>
  );
}
