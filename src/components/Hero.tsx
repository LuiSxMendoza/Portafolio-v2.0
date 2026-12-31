import type { CSSProperties } from "react";
import { EngineConsole } from "./EngineConsole";
import { site } from "../data/site";

const ticker = [
  "Desarrollo Web",
  "Diseño UI",
  "Blender 3D",
  "C++20",
  "Rust",
  "Vulkan",
  "DX12",
  "Agentes IA",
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
              <span className="mono-label text-amber">
                Desarrollo &amp; Diseño Web · Sistemas · IA aplicada
              </span>
              <span className="mono-label text-muted/80">Portafolio / 2026</span>
            </div>

            <h1
              className="hero-rise mt-8 text-balance text-[clamp(2.45rem,5.6vw,5.2rem)] font-semibold leading-[0.93] tracking-[-0.045em]"
              style={{ "--d": "80ms" } as CSSProperties}
            >
              <span className="block">Desarrollo y diseño</span>
              <span className="block">
                web a medida<span className="text-amber">.</span>
              </span>
              <span className="mt-3 block text-[0.62em] leading-[1.03] text-muted sm:mt-4">
                Del diseño visual y 3D
                <br />
                <span className="text-bone">al código de bajo nivel</span>
                <span className="text-amber">.</span>
              </span>
            </h1>

            <p
              className="hero-rise mt-8 max-w-[36rem] text-pretty text-[15px] leading-relaxed text-muted sm:text-base"
              style={{ "--d": "160ms" } as CSSProperties}
            >
              Soy Juan Luis Martínez Mendoza, desarrollador y diseñador web Full Stack. Diseño y
              construyo sitios, interfaces y aplicaciones dinámicas conectadas a bases de datos;
              combino el trabajo web con diseño visual y modelado 3D (Illustrator, Photoshop y
              Blender), investigación de bajo nivel en C++20, Rust, Vulkan y DirectX 12, y flujos
              estructurados con agentes de IA.
            </p>

            <div
              className="hero-rise mt-9 flex flex-wrap items-center gap-3"
              style={{ "--d": "240ms" } as CSSProperties}
            >
              <a
                href="#proyectos"
                className="group inline-flex items-center gap-3 bg-amber px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-amber-hover"
              >
                Ver proyectos
                <span
                  aria-hidden="true"
                  className="font-mono text-xs transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none"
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
                  className="font-mono text-xs transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                >
                  ↗
                </span>
              </a>
            </div>

            <dl
              className="hero-rise mt-10 grid grid-cols-1 gap-x-6 gap-y-5 border-t border-line pt-5 sm:grid-cols-3 lg:mt-auto lg:pt-6"
              style={{ "--d": "320ms" } as CSSProperties}
            >
              <div>
                <dt className="mono-label text-muted/80">Base</dt>
                <dd className="mt-2 text-[13px] text-bone/90">ADE · Diseño &amp; Desarrollo Web</dd>
              </div>
              <div>
                <dt className="mono-label text-muted/80">Web &amp; Visual</dt>
                <dd className="mt-2 text-[13px] text-bone/90">Full Stack · UI / 3D / Blender</dd>
              </div>
              <div>
                <dt className="mono-label text-muted/80">Systems</dt>
                <dd className="mt-2 text-[13px] text-bone/90">C++20 · Rust · Kotlin · Vulkan / DX12</dd>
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

        <div className="mt-14 grid gap-3 border-y border-line py-3.5 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8">
          <span className="mono-label flex items-center gap-2 text-amber">
            <span aria-hidden="true" className="h-px w-6 bg-amber/60" />
            Índice técnico
          </span>
          <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-muted sm:text-[11px]">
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
