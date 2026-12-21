export default function FeaturedBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-zinc-200 px-2.5 py-0.5 text-xs text-zinc-800 dark:bg-zinc-700 dark:text-zinc-200">
      {children}
    </span>
  );
}
