import { useState } from "react";
import { stackLayers, type StackLayer } from "../data/site";
import { Reveal } from "./Reveal";

type StackFilter = "all" | StackLayer["id"];

const totalItems = stackLayers.reduce((total, layer) => total + layer.items.length, 0);

export function Stack() {
  const [active, setActive] = useState<StackFilter>("all");
  const activeLayer = stackLayers.find((layer) => layer.id === active);

  return (
    <section id="stack" aria-labelledby="stack-title" className="border-t border-line py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="mono-label flex items-center gap-3 text-amber">
              <span aria-hidden="true" className="h-px w-8 bg-amber/60" />
              03 / Stack técnico
            </p>
            <h2
              id="stack-title"
              className="mt-5 text-balance text-4xl font-semibold leading-[0.98] tracking-[-0.03em] sm:text-5xl"
            >
              Stack por capa técnica.
              <span className="block text-muted">De la interfaz al hardware.</span>
            </h2>
            <p className="mt-6 max-w-md text-pretty text-sm leading-relaxed text-muted">
              Cada herramienta responde a una necesidad concreta del proyecto: diseño visual y
              desarrollo web completo, modelado 3D, sistemas gráficos de bajo nivel o automatización
              de ingeniería.
            </p>

            <div className="mt-8 border border-line bg-surface/30 p-5">
              <p className="mono-label text-amber">// Criterio</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Selecciono las tecnologías según el problema real que hay que resolver: claridad
                visual y mantenimiento limpio en web y 3D, control directo de memoria y GPU en
                sistemas, y verificación reproducible en flujos con IA.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-muted/85">
              <span>
                <span className="text-bone">{String(totalItems).padStart(2, "0")}</span> herramientas
              </span>
              <span>
                <span className="text-bone">04</span> capas
              </span>
              <span className="text-muted/80">Selecciona una capa para ver detalle</span>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={100}>
            <div role="group" aria-label="Filtrar stack por capa" className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActive("all")}
                aria-pressed={active === "all"}
                className={`inline-flex min-h-11 items-center gap-2 border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors md:min-h-0 ${
                  active === "all"
                    ? "border-amber bg-amber text-ink"
                    : "border-line text-muted hover:border-bone/30 hover:text-bone"
                }`}
              >
                Todas
                <span className={active === "all" ? "text-ink/75" : "text-muted/80"}>{totalItems}</span>
              </button>

              {stackLayers.map((layer) => (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActive(layer.id)}
                  aria-pressed={active === layer.id}
                  className={`inline-flex min-h-11 items-center gap-2 border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors md:min-h-0 ${
                    active === layer.id
                      ? "border-amber bg-amber text-ink"
                      : "border-line text-muted hover:border-bone/30 hover:text-bone"
                  }`}
                >
                  {layer.name}
                  <span className={active === layer.id ? "text-ink/75" : "text-muted/75"}>
                    {String(layer.items.length).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>

            <p className="sr-only" aria-live="polite">
              {active === "all" || !activeLayer
                ? "Mostrando todas las capas del stack."
                : `Mostrando ${activeLayer.name}, ${activeLayer.items.length} herramientas.`}
            </p>

            <div key={active} className="swap-in mt-6">
              {active === "all" ? (
                <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
                  {stackLayers.map((layer) => (
                    <div key={layer.id} className="bg-ink p-5">
                      <div className="flex items-center justify-between gap-4">
                        <span className="mono-label text-amber">{layer.index} / Capa</span>
                        <span className="mono-label text-muted/80">
                          {String(layer.items.length).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em]">{layer.name}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted/85">{layer.tagline}</p>
                      <ul className="mt-4 border-t border-line">
                        {layer.items.map((item) => (
                          <li
                            key={item.name}
                            className="border-b border-line py-2.5 font-mono text-[11px] uppercase tracking-[0.06em] text-bone/80 last:border-b-0"
                          >
                            {item.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : activeLayer ? (
                <div className="border border-line">
                  <div className="flex items-start justify-between gap-6 border-b border-line bg-surface/40 p-5">
                    <div>
                      <h3 className="mono-label text-amber">
                        {activeLayer.index} / {activeLayer.name}
                      </h3>
                      <p className="mt-3 text-sm text-muted">{activeLayer.tagline}</p>
                    </div>
                    <span className="mono-label shrink-0 text-muted/80">
                      {String(activeLayer.items.length).padStart(2, "0")} tools
                    </span>
                  </div>

                  <ul className="divide-y divide-line">
                    {activeLayer.items.map((item, index) => (
                      <li
                        key={item.name}
                        className="grid grid-cols-[1.75rem_1fr] gap-x-3 gap-y-2 px-5 py-4 sm:grid-cols-[2.25rem_1fr_1.1fr] sm:items-baseline sm:gap-4"
                      >
                        <span className="font-mono text-[10px] tracking-[0.1em] text-muted/75">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm font-medium text-bone">{item.name}</span>
                        <span className="col-start-2 text-xs leading-relaxed text-muted/90 sm:col-start-auto">
                          {item.note}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-muted/75">
              // 4 capas técnicas · {totalItems} herramientas elegidas según dominio y caso de uso.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
