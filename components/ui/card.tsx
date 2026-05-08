import { cn } from "@/lib/utils";

export function Card({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "panel rounded-lg p-6 transition duration-200 hover:border-ink/20 dark:hover:border-white/20",
        className
      )}
    >
      {children}
    </article>
  );
}
