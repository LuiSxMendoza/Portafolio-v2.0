import { certifications } from "../data/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const accentLine =
  "pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-amber/70 transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none";

const cardClass =
  "group relative flex h-full flex-col justify-between bg-ink p-6 transition-colors duration-300 hover:bg-surface/45 md:p-8";

const eyebrowClass = "mono-label text-amber";
const sideLabelClass = "mono-label text-muted/75";
const titleClass = "mt-7 text-[1.6rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-3xl";
const bodyClass = "mt-4 text-sm leading-relaxed text-muted";

const businessSteps = [
  { label: "Negocio", note: "estructura" },
  { label: "UI & 3D", note: "visual" },
  { label: "Código", note: "producto" },
];

const webStack = ["JavaScript", "React", "PHP", "MySQL", "SASS", "Tailwind"];

const AGENTS_MD_URL = "https://github.com/LuiSxMendoza/GTA-VI-PORT-DX12/blob/main/AGENTS.md";

const agentSteps = ["AGENTS.md", "Alcance acotado", "Build & Tests", "Revisión humana", "Integración"];

export function Profile() {
  return (
    <section id="perfil" aria-labelledby="perfil-title" className="border-t border-line py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            id="perfil-title"
            index="01"
            label="Perfil & enfoque"
            title={
              <>
                Diseño y desarrollo web.
                <span className="block text-muted">Ingeniería en cada capa.</span>
              </>
            }
            description="Cuatro áreas de trabajo que se conectan entre sí: base en negocio y diseño visual, desarrollo web completo, sistemas gráficos de bajo nivel y flujos estructurados con agentes de IA."
          />
        </Reveal>

        <div className="grid gap-px border border-line bg-line md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <article className={cardClass}>
              <span aria-hidden="true" className={accentLine} />
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className={eyebrowClass}>A / Negocio &amp; Diseño Visual</span>
                  <span className={sideLabelClass}>Base visual</span>
                </div>
                <h3 className={titleClass}>Estructura, diseño UI y 3D.</h3>
                <p className={bodyClass}>
                  Formación en Administración de Empresas combinada con diseño gráfico, UI
                  (Illustrator, Photoshop) y modelado 3D en Blender aplicado al modding de
                  videojuegos. Pensar estructura, claridad visual y sostenibilidad antes de escribir
                  código.
                </p>
              </div>

              <div className="mt-8">
                <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2">
                  {businessSteps.map((step, index) => (
                    <div key={step.label} className="contents">
                      <div className="border border-line px-1.5 py-2.5 text-center">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-bone/90">
                          {step.label}
                        </span>
                        <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.08em] text-muted/80">
                          {step.note}
                        </span>
                      </div>
                      {index < businessSteps.length - 1 ? (
                        <span aria-hidden="true" className="font-mono text-xs text-amber/80">
                          →
                        </span>
                      ) : null}
                    </div>
                  ))}
                </div>
                <p className="mono-label mt-5 border-t border-line pt-3 text-muted/80">
                  Base — ADE · Illustrator · Photoshop · Blender 3D
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal className="md:col-span-5" delay={80}>
            <article className={cardClass}>
              <span aria-hidden="true" className={accentLine} />
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className={eyebrowClass}>B / Desarrollo Web</span>
                  <span className={sideLabelClass}>Full Stack</span>
                </div>
                <h3 className={titleClass}>Sitios y aplicaciones web.</h3>
                <p className={bodyClass}>
                  Construcción punta a punta de sitios, interfaces y aplicaciones web dinámicas
                  conectadas a bases de datos. Trabajo con HTML5, CSS3/SASS, Tailwind CSS,
                  JavaScript, React, PHP y MySQL.
                </p>
              </div>

              <div className="mt-8">
                <div className="flex flex-wrap gap-1.5">
                  {webStack.map((item) => (
                    <span
                      key={item}
                      className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-bone/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <p className="mono-label mt-5 border-t border-line pt-3 text-muted/80">
                  Entrega — Diseño → Producción
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal className="md:col-span-5" delay={120}>
            <article className={cardClass}>
              <span aria-hidden="true" className={accentLine} />
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className={eyebrowClass}>C / Sistemas, Nativo &amp; Gráficos</span>
                  <span className={sideLabelClass}>Bajo nivel</span>
                </div>
                <h3 className={titleClass}>Software nativo y APIs gráficas.</h3>
                <p className={bodyClass}>
                  Desarrollo de software nativo multiplataforma (Windows/Android con C++20, Rust,
                  Kotlin y Tauri) junto con investigación gráfica en Vulkan 1.3, DirectX 12 e
                  ingeniería inversa.
                </p>
              </div>

              <div className="mt-8">
                <div className="flex items-baseline justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.1em]">
                  <span className="text-muted/85">Frame budget</span>
                  <span className="text-amber">16.6 ms / 60 fps</span>
                </div>
                <div aria-hidden="true" className="mt-2 flex h-2 gap-px bg-line">
                  <span className="w-[18%] bg-bone/40" />
                  <span className="w-[12%] bg-bone/25" />
                  <span className="w-[52%] bg-amber/70" />
                  <span className="w-[18%] bg-bone/15" />
                </div>
                <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-muted/80">
                  <span>Decode</span>
                  <span>IR / SSA</span>
                  <span>GPU</span>
                  <span>Present</span>
                </div>
                <p className="mono-label mt-5 border-t border-line pt-3 text-muted/80">
                  Sistemas — C++20 · Rust · Kotlin · Tauri · Vulkan / DX12
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal className="md:col-span-7" delay={160}>
            <article className={cardClass}>
              <span aria-hidden="true" className={accentLine} />
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className={eyebrowClass}>D / Flujos con Agentes IA</span>
                  <span className={sideLabelClass}>Gobernanza</span>
                </div>
                <h3 className={titleClass}>Agentes con reglas y verificación.</h3>
                <p className={bodyClass}>
                  Dirección de agentes de programación sobre proyectos complejos mediante reglas
                  explícitas (
                  <a
                    href={AGENTS_MD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-bone/90 underline decoration-bone/35 underline-offset-4 transition-colors hover:text-amber hover:decoration-amber"
                  >
                    AGENTS.md
                  </a>
                  ), alcance acotado, compilación/tests verificables y revisión humana en cada
                  integración.
                </p>
              </div>

              <div className="mt-8">
                <ol className="border border-line">
                  {agentSteps.map((step, index) =>
                    index === 0 ? (
                      <li key={step} className="border-b border-line last:border-b-0">
                        <a
                          href={AGENTS_MD_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Ver AGENTS.md en GitHub"
                          className="group/link flex w-full cursor-pointer items-center gap-3 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors hover:bg-amber/[0.08] focus-visible:bg-amber/[0.08]"
                        >
                          <span className="text-muted/75 transition-colors group-hover/link:text-amber/85">
                            01
                          </span>
                          <span className="flex-1 text-bone transition-colors group-hover/link:text-amber">
                            {step}
                          </span>
                          <span className="inline-flex items-center gap-1 text-muted/80 transition-colors group-hover/link:text-amber">
                            <span>VER</span>
                            <span
                              aria-hidden="true"
                              className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none"
                            >
                              ↗
                            </span>
                          </span>
                        </a>
                      </li>
                    ) : (
                      <li
                        key={step}
                        className="flex items-center gap-3 border-b border-line px-3 py-2 font-mono text-[10px] uppercase tracking-[0.1em] last:border-b-0"
                      >
                        <span className="text-muted/75">0{index + 1}</span>
                        <span className={`flex-1 ${index === 3 ? "text-amber" : "text-bone/85"}`}>
                          {step}
                        </span>
                        <span
                          aria-hidden={index === 3 ? undefined : true}
                          className={index === 3 ? "text-amber" : "text-muted/75"}
                        >
                          {index === 3 ? "GATE" : "→"}
                        </span>
                      </li>
                    ),
                  )}
                </ol>
                <p className="mono-label mt-5 border-t border-line pt-3 text-muted/80">
                  Método — Human in the loop
                </p>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={180}>
          <div className="mt-8 border border-line bg-surface/20">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-ink/60 px-4 py-3 sm:px-6">
              <h3 className="mono-label text-amber">// Formación &amp; Certificaciones</h3>
              <span className="mono-label text-muted/80">
                {String(certifications.length).padStart(2, "0")} registros
              </span>
            </div>

            <div className="hidden border-b border-line bg-ink/35 px-6 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted/75 md:grid md:grid-cols-[6.25rem_minmax(0,1.6fr)_minmax(0,1.05fr)_minmax(0,0.9fr)] md:gap-6">
              <span>Año</span>
              <span>Certificación / Formación</span>
              <span>Institución / Detalle</span>
              <span className="text-right">Enlace / ID</span>
            </div>

            <ul className="divide-y divide-line">
              {certifications.map((item) => (
                <li
                  key={`${item.year}-${item.title}`}
                  className="px-4 py-4 transition-colors hover:bg-surface/40 sm:px-6"
                >
                  <div className="grid gap-2 md:grid-cols-[6.25rem_minmax(0,1.6fr)_minmax(0,1.05fr)_minmax(0,0.9fr)] md:items-baseline md:gap-6">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 md:block">
                      <span className="shrink-0 font-mono text-xs font-medium tracking-[0.06em] text-amber tabular-nums">
                        {item.year}
                      </span>
                      <div className="min-w-0 text-right md:hidden">
                        {item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group -my-2 inline-flex min-h-11 items-center py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-bone/90 transition-colors hover:text-amber"
                          >
                            <span className="inline-flex items-center gap-1 border border-line px-2.5 py-1 transition-colors group-hover:border-amber">
                              Certificado
                              <span aria-hidden="true">↗</span>
                            </span>
                          </a>
                        ) : item.credential ? (
                          <span className="font-mono text-[10px] tracking-[0.04em] text-muted/85">
                            {item.credential}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <p className="text-sm font-medium leading-snug text-bone/95">{item.title}</p>

                    <p className="font-mono text-[11px] leading-relaxed text-muted">
                      {item.institution}
                    </p>

                    <div className="hidden text-right md:block">
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-bone/90 transition-colors hover:border-amber hover:text-amber"
                        >
                          <span>Ver certificado</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      ) : item.credential ? (
                        <span className="break-words font-mono text-[11px] tracking-[0.04em] text-muted/85">
                          {item.credential}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
