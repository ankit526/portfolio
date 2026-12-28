import { Metadata } from "next";

import { HomeContent } from "@/components/minhaz/home-content";
import { pagesConfig } from "@/config/pages";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `${pagesConfig.home.metadata.title} | Shopify | MERN Stack | Backend Engineering`,
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function IndexPage() {
  return <HomeContent />;
}
