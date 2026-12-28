import React from "react";

import { ClientPageWrapper } from "./client-page-wrapper";
import PageHeader from "./page-header";

interface PageContainerProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export default function PageContainer({
  title,
  description,
  children,
}: PageContainerProps) {
  return (
    <ClientPageWrapper>
      <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-border">
        <PageHeader title={title} description={description} />
        <div>{children}</div>
      </div>
    </ClientPageWrapper>
  );
}
