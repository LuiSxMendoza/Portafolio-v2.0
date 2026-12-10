import { useEffect, useState } from "react";
import { navigation, site } from "../data/site";
import { SmartLink } from "./SmartLink";

const utcFormatter = new Intl.DateTimeFormat("es-ES", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
  timeZone: "UTC",
});

function UtcClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const time = utcFormatter.format(now);

  return (
    <span className="tabular-nums" aria-label={`Hora UTC: ${time}`}>
      UTC {time}
    </span>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="shell py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#inicio" className="flex items-baseline gap-2" aria-label="JLM Dev — volver al inicio">
              <span className="text-[15px] font-semibold tracking-[-0.02em] text-bone">JLM</span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-amber">// DEV</span>
            </a>
            <p className="mt-4 max-w-xs text-pretty text-sm leading-relaxed text-muted">
              Desarrollo web, sistemas y automatización desde un mismo criterio de ingeniería.
            </p>
            <p className="mt-6 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted/60">
              <span className="status-dot motion-reduce:after:hidden" aria-hidden="true" />
              {site.availability}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="mono-label text-muted/40">Índice</p>
            <ul className="mt-4 space-y-2.5">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group inline-flex items-baseline gap-2 text-sm text-muted transition-colors hover:text-bone"
                  >
                    <span className="font-mono text-[9px] text-amber/60">{item.index}</span>
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="font-mono text-[10px] text-muted/0 transition-colors group-hover:text-amber"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="mono-label text-muted/40">Contacto</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 block break-all font-mono text-sm text-bone transition-colors hover:text-amber"
            >
              {site.email}
            </a>
            <div className="mt-4 flex flex-wrap gap-2">
              {site.socials.map((social) => (
                <SmartLink key={social.label} href={social.href} label={social.label} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
          <p className="mono-label text-muted/35">
            © {year} Juan Luis Martínez Mendoza
          </p>
          <p className="mono-label text-muted/25">React · Vite · Tailwind</p>
          <div className="flex items-center gap-6 font-mono text-[9px] uppercase tracking-[0.14em] text-muted/50">
            <UtcClock />
            <a href="#inicio" className="transition-colors hover:text-amber">
              Volver arriba ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
