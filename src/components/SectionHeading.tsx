import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
};

export function SectionHeading({ id, index, label, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-12 grid gap-8 md:mb-16 md:grid-cols-12 md:items-end">
      <div className="md:col-span-8">
        <p className="mono-label flex items-center gap-3 text-amber">
          <span aria-hidden="true" className="h-px w-8 bg-amber/60" />
          {index} / {label}
        </p>
        <h2
          id={id}
          className="mt-5 text-balance text-4xl font-semibold leading-[0.98] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
        >
          {title}
        </h2>
      </div>
      {description ? (
        <div className="md:col-span-4 md:pb-1">
          <p className="max-w-md text-pretty text-sm leading-relaxed text-muted">{description}</p>
        </div>
      ) : null}
    </div>
  );
}
