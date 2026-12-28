"use client";
import { redirect } from "next/navigation";
import { useEffect } from "react";

export default function ResumePage() {
  useEffect(() => {
    redirect(process.env.NEXT_PUBLIC_RESUME_LINK || "/");
  }, []);
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto font-mono text-xs uppercase tracking-widest text-muted">
      Redirecting to the resume...
    </div>
  );
}
