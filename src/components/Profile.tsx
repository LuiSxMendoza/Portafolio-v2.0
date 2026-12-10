import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const accentLine =
  "pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-amber/70 transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none";

const cardClass =
  "group relative flex h-full flex-col justify-between bg-ink p-6 transition-colors duration-300 hover:bg-surface/45 md:p-8";

const eyebrowClass = "mono-label text-amber";
const sideLabelClass = "mono-label text-muted/45";
const titleClass = "mt-7 text-[1.6rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-3xl";
const bodyClass = "mt-4 text-sm leading-relaxed text-muted";

const businessSteps = [
  { label: "Negocio", note: "modelo" },
  { label: "Producto", note: "alcance" },
  { label: "Código", note: "sistema" },
];

const webStack = ["JavaScript", "PHP", "MySQL", "SASS", "WooCommerce", "WordPress"];

const agentSteps = ["Contexto", "Prompt", "Agente", "Revisión humana", "Integración"];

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
                Pienso en el negocio.
                <span className="block text-muted">Construyo con ingeniería.</span>
              </>
            }
            description="Cuatro frentes que se cruzan: producto, web, sistemas y automatización. El mismo criterio en todos: entender el problema antes de escribir la primera línea."
          />
        </Reveal>

        <div className="grid gap-px border border-line bg-line md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <article className={cardClass}>
              <span aria-hidden="true" className={accentLine} />
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className={eyebrowClass}>A / Negocio</span>
                  <span className={sideLabelClass}>Estrategia</span>
                </div>
                <h3 className={titleClass}>Negocio antes que feature.</h3>
                <p className={bodyClass}>
                  Vengo de Administración de Empresas. Antes de elegir una tecnología, entiendo el
                  modelo, el margen y el coste de mantenimiento. Eso define qué se construye, qué se
                  descarta y qué se puede sostener en el tiempo.
                </p>
              </div>

              <div className="mt-8">
                <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2">
                  {businessSteps.map((step, index) => (
                    <div key={step.label} className="contents">
                      <div className="border border-line px-1.5 py-2.5 text-center">
                        <span className="block font-mono text-[8px] uppercase tracking-[0.1em] text-bone/80 sm:text-[9px]">
                          {step.label}
                        </span>
                        <span className="mt-1 block font-mono text-[7px] uppercase tracking-[0.08em] text-muted/55 sm:text-[8px]">
                          {step.note}
                        </span>
                      </div>
                      {index < businessSteps.length - 1 ? (
                        <span aria-hidden="true" className="font-mono text-[10px] text-amber/70">
                          →
                        </span>
                      ) : null}
                    </div>
                  ))}
                </div>
                <p className="mono-label mt-5 border-t border-line pt-3 text-muted/55">
                  Formación — ADE → Desarrollo
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal className="md:col-span-5" delay={80}>
            <article className={cardClass}>
              <span aria-hidden="true" className={accentLine} />
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className={eyebrowClass}>B / Web</span>
                  <span className={sideLabelClass}>Freelance</span>
                </div>
                <h3 className={titleClass}>Web freelance, punta a punta.</h3>
                <p className={bodyClass}>
                  Sitios, aplicaciones y tiendas a medida para negocios reales. Del diseño de la
                  información al despliegue: PHP, JavaScript, MySQL, SASS y WooCommerce cuando el
                  catálogo y el checkout son el producto.
                </p>
              </div>

              <div className="mt-8">
                <div className="flex flex-wrap gap-1.5">
                  {webStack.map((item) => (
                    <span
                      key={item}
                      className="border border-line px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <p className="mono-label mt-5 border-t border-line pt-3 text-muted/55">
                  Entrega — Brief → Deploy
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal className="md:col-span-5" delay={120}>
            <article className={cardClass}>
              <span aria-hidden="true" className={accentLine} />
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className={eyebrowClass}>C / Sistemas</span>
                  <span className={sideLabelClass}>Laboratorio</span>
                </div>
                <h3 className={titleClass}>Laboratorio de bajo nivel.</h3>
                <p className={bodyClass}>
                  C++20 y Vulkan para entender qué ocurre en cada frame: emulación, pipeline gráfico,
                  sincronización y tooling. Proyectos experimentales con presupuesto de rendimiento
                  explícito, no demos de escaparate.
                </p>
              </div>

              <div className="mt-8">
                <div className="flex items-baseline justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.1em]">
                  <span className="text-muted/60">Frame budget</span>
                  <span className="text-amber">16.6 ms / 60 fps</span>
                </div>
                <div aria-hidden="true" className="mt-2 flex h-2 gap-px bg-line">
                  <span className="w-[18%] bg-bone/40" />
                  <span className="w-[12%] bg-bone/25" />
                  <span className="w-[52%] bg-amber/70" />
                  <span className="w-[18%] bg-bone/15" />
                </div>
                <div className="mt-2 flex justify-between font-mono text-[8px] uppercase tracking-[0.1em] text-muted/55">
                  <span>Setup</span>
                  <span>Sync</span>
                  <span>GPU</span>
                  <span>Present</span>
                </div>
                <p className="mono-label mt-5 border-t border-line pt-3 text-muted/55">
                  Experimental — C++20 / Vulkan
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal className="md:col-span-7" delay={160}>
            <article className={cardClass}>
              <span aria-hidden="true" className={accentLine} />
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className={eyebrowClass}>D / IA</span>
                  <span className={sideLabelClass}>Workflow</span>
                </div>
                <h3 className={titleClass}>Agentes con estructura, no con magia.</h3>
                <p className={bodyClass}>
                  Diseño contextos, prompts y workflows para que los agentes de código trabajen sobre
                  proyectos complejos con reglas explícitas, criterios de aceptación y puntos de
                  revisión. Automatizo el ciclo, no el juicio.
                </p>
              </div>

              <div className="mt-8">
                <ol className="border border-line">
                  {agentSteps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-center gap-3 border-b border-line px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] last:border-b-0"
                    >
                      <span className="text-muted/45">0{index + 1}</span>
                      <span className={`flex-1 ${index === 3 ? "text-amber" : "text-bone/75"}`}>
                        {step}
                      </span>
                      <span className={index === 3 ? "text-amber" : "text-muted/35"}>
                        {index === 3 ? "GATE" : "→"}
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="mono-label mt-5 border-t border-line pt-3 text-muted/55">
                  Método — Human in the loop
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
