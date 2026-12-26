export default function TechBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-mono text-zinc-300 backdrop-blur-sm">
      {label}
    </span>
  );
}
