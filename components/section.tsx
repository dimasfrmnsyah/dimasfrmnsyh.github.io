import { cn } from "@/lib/utils";
export function Section({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} data-section className={cn("pixel-section", className)}>
      {children}
    </section>
  );
}
