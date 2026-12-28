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
      <div className="mt-10 space-y-4">
        <h2 className="font-heading text-2xl leading-tight sm:text-3xl">Currently Learning</h2>
        <p className="text-muted-foreground">
          Technologies I am actively exploring through personal learning and projects.
        </p>
        <SkillsCard skills={currentlyLearning} />
      </div>
    </PageContainer>
  );
}
