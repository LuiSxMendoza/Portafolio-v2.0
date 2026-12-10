import type { CSSProperties } from "react";
import { EngineConsole } from "./EngineConsole";
import { site } from "../data/site";

const ticker = [
  "Full Stack",
  "C++20",
  "Vulkan",
  "Emulación",
  "WooCommerce",
  "Agentes IA",
  "Automatización",
];

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pb-16 pt-28 md:pb-20 md:pt-36">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-[-10%] h-[560px] w-[560px] rounded-full bg-amber/[0.05] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bone/15 to-transparent"
      />

      <div className="shell relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col lg:col-span-7">
            <div className="hero-rise flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <span className="mono-label text-amber">Full Stack · Sistemas · IA aplicada</span>
              <span className="mono-label text-muted/60">Portafolio / 2026</span>
            </div>

            <h1
              className="hero-rise mt-8 text-balance text-[clamp(2.45rem,5.6vw,5.2rem)] font-semibold leading-[0.93] tracking-[-0.045em]"
              style={{ "--d": "80ms" } as CSSProperties}
            >
              <span className="block">Web que resuelve</span>
              <span className="block">
                el negocio<span className="text-amber">.</span>
              </span>
              <span className="mt-3 block text-[0.62em] leading-[1.03] text-muted sm:mt-4">
                Sistemas que entienden
                <br />
                <span className="text-bone">la máquina</span>
                <span className="text-amber">.</span>
              </span>
            </h1>

            <p
              className="hero-rise mt-8 max-w-[35rem] text-pretty text-[15px] leading-relaxed text-muted sm:text-base"
              style={{ "--d": "160ms" } as CSSProperties}
            >
              Soy Juan Luis Martínez Mendoza, desarrollador Full Stack autodidacta. Construyo sitios,
              aplicaciones y tiendas a medida; experimento con C++20 y Vulkan; y dirijo agentes de IA
              con workflows estructurados, revisión humana y criterio de ingeniería.
            </p>

            <div
              className="hero-rise mt-9 flex flex-wrap items-center gap-3"
              style={{ "--d": "240ms" } as CSSProperties}
            >
              <a
                href="#proyectos"
                className="group inline-flex items-center gap-3 bg-amber px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-[#fbbf24]"
              >
                Ver proyectos
                <span
                  aria-hidden="true"
                  className="font-mono text-xs transition-transform group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </a>
              <a
                href="#contacto"
                className="group inline-flex items-center gap-3 border border-line px-5 py-3.5 text-sm text-bone transition-colors hover:border-amber hover:text-amber"
              >
                Hablemos
                <span
                  aria-hidden="true"
                  className="font-mono text-xs transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
            </div>

            <dl
              className="hero-rise mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-5 sm:grid-cols-3 lg:mt-auto lg:pt-6"
              style={{ "--d": "320ms" } as CSSProperties}
            >
              <div>
                <dt className="mono-label text-muted/60">Base</dt>
                <dd className="mt-2 text-xs text-bone/85 sm:text-[13px]">ADE → Desarrollo</dd>
              </div>
              <div>
                <dt className="mono-label text-muted/60">Web</dt>
                <dd className="mt-2 text-xs text-bone/85 sm:text-[13px]">Full Stack / Commerce</dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="mono-label text-muted/60">Systems</dt>
                <dd className="mt-2 text-xs text-bone/85 sm:text-[13px]">C++20 / Vulkan</dd>
              </div>
            </dl>
          </div>

          <div
            className="hero-rise lg:col-span-5"
            style={{ "--d": "280ms" } as CSSProperties}
          >
            <EngineConsole />
          </div>
        </div>

        <div className="mt-14 grid gap-3 border-y border-line py-3 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8">
          <span className="mono-label flex items-center gap-2 text-amber">
            <span aria-hidden="true" className="h-px w-6 bg-amber/60" />
            Índice técnico
          </span>
          <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-muted">
            {ticker.join("  /  ")}
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute right-7 top-1/2 hidden -translate-y-1/2 2xl:block"
      >
        <span className="mono-label [writing-mode:vertical-rl] tracking-[0.3em] text-muted/35">
          {site.short} / Engineering / 2026
        </span>
      </div>
    </section>
  );
}
