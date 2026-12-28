import { ContactDrawer } from "@/components/minhaz/contact-drawer";
import { ContactProvider } from "@/components/minhaz/contact-context";
import { ScrollEffects } from "@/components/minhaz/scroll-effects";
import { SiteFooter } from "@/components/minhaz/site-footer";
import { SiteHeader } from "@/components/minhaz/site-header";

interface MarketingLayoutProps {
  children: React.ReactNode;
}

export default function MarketingLayout({ children }: MarketingLayoutProps) {
  return (
    <ContactProvider>
      <div className="flex min-h-screen flex-col bg-background text-white">
        <ScrollEffects />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <ContactDrawer />
      </div>
    </ContactProvider>
  );
}
