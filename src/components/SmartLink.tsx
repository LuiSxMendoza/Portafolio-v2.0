type SmartLinkProps = {
  href: string | null;
  label: string;
  external?: boolean;
  className?: string;
};

export function SmartLink({ href, label, external = true, className = "" }: SmartLinkProps) {
  if (!href) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 border border-dashed border-line px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted ${className}`}
        title="Pendiente de publicar"
      >
        <span aria-hidden="true">[</span>
        <span>{label}</span>
        <span aria-hidden="true">]</span>
      </span>
    );
  }

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center gap-1.5 border border-line px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-bone transition-colors hover:border-amber hover:text-amber ${className}`}
    >
      <span aria-hidden="true">[</span>
      <span>{label}</span>
      <span aria-hidden="true">]</span>
      {external ? (
        <span
          aria-hidden="true"
          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
        >
          ↗
        </span>
      ) : null}
    </a>
  );
}
