export default function PageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-12">
      <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted mb-4">
        Portfolio / {title}
      </p>
      <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter uppercase leading-[0.9]">
        {title}
      </h1>
      <p className="mt-5 text-muted font-mono text-sm max-w-2xl">
        {description}
      </p>
    </div>
  );
}
