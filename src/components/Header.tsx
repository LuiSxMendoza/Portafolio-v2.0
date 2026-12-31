import { useEffect, useRef, useState } from "react";
import { navigation } from "../data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const mobileNavRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const panel = mobileNavRef.current;
    if (!panel) return;

    const getFocusables = () => {
      const inside = Array.from(
        panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])"),
      );
      return toggleRef.current ? [toggleRef.current, ...inside] : inside;
    };

    const firstInside = panel.querySelector<HTMLElement>("a[href], button:not([disabled])");
    (firstInside ?? panel).focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const focusables = getFocusables();
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!current || current === first || !focusables.includes(current)) {
          event.preventDefault();
          last.focus();
        }
      } else if (!current || current === last || !focusables.includes(current)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const sectionIds = ["inicio", ...navigation.map((item) => item.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") return;

    const intersecting = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.add(entry.target.id);
          else intersecting.delete(entry.target.id);
        }

        let next = "";
        for (const item of navigation) {
          if (intersecting.has(item.id)) next = item.id;
        }
        if (next || intersecting.has("inicio")) {
          setActive(next);
        }
      },
      { rootMargin: "-34% 0px -65% 0px", threshold: 0 },
    );

    for (const element of elements) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/80 bg-ink/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#inicio" className="group flex items-baseline gap-2" aria-label="JLM Dev — inicio">
          <span className="text-[15px] font-semibold tracking-[-0.02em] text-bone">JLM</span>
          <span className="font-mono text-[10px] tracking-[0.2em] text-amber transition-opacity group-hover:opacity-70">
            // DEV
          </span>
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={`group relative py-2 text-[13px] transition-colors ${
                active === item.id ? "text-bone" : "text-muted hover:text-bone"
              }`}
            >
              <span className="mr-1.5 font-mono text-[9px] tracking-[0.1em] text-amber/70">{item.index}</span>
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-px origin-left bg-amber transition-transform duration-300 motion-reduce:transition-none ${
                  active === item.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted xl:flex">
            <span className="status-dot motion-reduce:after:hidden" aria-hidden="true" />
            Disponible
          </span>

          <a
            href="#contacto"
            className="hidden items-center gap-2 border border-line px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-bone transition-colors hover:border-amber hover:text-amber sm:inline-flex"
          >
            Hablemos
            <span aria-hidden="true">↗</span>
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => {
              setOpen((value) => {
                const next = !value;
                if (!next) queueMicrotask(() => toggleRef.current?.focus());
                return next;
              });
            }}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-11 w-11 items-center justify-center border border-line text-bone transition-colors hover:border-amber hover:text-amber md:hidden"
          >
            <span aria-hidden="true" className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-px w-4 bg-current transition-transform duration-200 motion-reduce:transition-none ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[5px] h-px w-4 bg-current transition-opacity duration-200 motion-reduce:transition-none ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[10px] h-px w-4 bg-current transition-transform duration-200 motion-reduce:transition-none ${
                  open ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          ref={mobileNavRef}
          id="mobile-nav"
          tabIndex={-1}
          className="border-t border-line bg-ink/95 backdrop-blur-xl focus:outline-none md:hidden"
        >
          <nav
            aria-label="Navegación móvil"
            className="shell max-h-[calc(100svh-4rem)] overflow-y-auto py-6"
          >
            <ul className="divide-y divide-line border-y border-line">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? "true" : undefined}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[9px] tracking-[0.1em] text-amber/70">{item.index}</span>
                      <span className={`text-lg ${active === item.id ? "text-bone" : "text-muted"}`}>
                        {item.label}
                      </span>
                    </span>
                    <span aria-hidden="true" className="font-mono text-xs text-muted">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              <span className="status-dot motion-reduce:after:hidden" aria-hidden="true" />
              Disponible para proyectos selectos
            </div>

            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="mt-6 flex items-center justify-between bg-amber px-4 py-3.5 text-sm font-semibold text-ink"
            >
              Hablemos de tu proyecto
              <span aria-hidden="true" className="font-mono text-xs">
                →
              </span>
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
