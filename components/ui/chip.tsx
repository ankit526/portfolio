interface ChipProps {
  content: string;
}

export default function Chip({ content }: ChipProps) {
  return (
    <div className="inline-block select-none whitespace-nowrap rounded-full py-1.5 px-3 align-baseline font-mono text-[10px] uppercase tracking-widest leading-none text-muted border border-white/10 bg-white/[0.03]">
      {content}
    </div>
  );
}
