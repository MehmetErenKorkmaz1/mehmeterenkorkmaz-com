import { cn } from "@/lib/utils";

type SectionProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
};

export function Section({
  eyebrow,
  title,
  description,
  children,
  className
}: SectionProps) {
  return (
    <section className={cn("py-10 sm:py-14", className)}>
      <div className="container-page">
        {(eyebrow || title || description) && (
          <div className="mb-10 max-w-3xl">
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            {title && <h2 className="heading-lg">{title}</h2>}
            {description && <p className="body-lg mt-4">{description}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
