import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  tag?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  center?: boolean;
  className?: string;
}

export default function SectionHeading({
  tag,
  title,
  highlight,
  subtitle,
  center = true,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      {tag && (
        <span className="inline-block mb-3 px-3 py-1 text-xs font-semibold tracking-widest uppercase rounded-full bg-brand-100 text-brand-700">
          {tag}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-text-base leading-tight">
        {title}{" "}
        {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-4 text-text-muted text-base sm:text-lg leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
