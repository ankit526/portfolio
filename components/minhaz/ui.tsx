import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function MinhazSection({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("py-24 px-6 md:px-12 max-w-7xl mx-auto", className)}
    >
      {children}
    </section>
  );
}

export function SectionHeader({
  line1,
  line2,
  index,
  action,
}: {
  line1: ReactNode;
  line2?: ReactNode;
  index: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
      <div>
        <h2 className="text-4xl font-bold tracking-tighter uppercase">
          {line1}
          {line2 && (
            <>
              <br />
              {line2}
            </>
          )}
        </h2>
        <p className="mt-4 text-muted font-mono text-sm">{index}</p>
      </div>
      {action && (
        <Link
          href={action.href}
          className="group inline-flex items-center gap-2 px-6 py-3 border border-white/10 rounded-full text-[11px] font-mono uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 w-fit"
        >
          {action.label}
          <ArrowUpRight
            size={16}
            className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
          />
        </Link>
      )}
    </div>
  );
}

export function PillLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-[11px] font-mono uppercase tracking-widest transition-all duration-300",
        variant === "primary"
          ? "bg-white text-black font-bold hover:bg-neutral-200"
          : "border border-white/15 bg-white/[0.03] text-white hover:bg-white/10 hover:border-white/30",
        className
      )}
    >
      {children}
    </Link>
  );
}

export { ArrowUpRight };
