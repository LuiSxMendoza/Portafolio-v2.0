import type { Project } from "../data/site";
import { projects } from "../data/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SmartLink } from "./SmartLink";

const panelClass =
  "blueprint flex h-full min-h-[340px] flex-col overflow-hidden border border-line bg-surface/30";

const panelHeadClass =
  "flex items-center justify-between gap-3 border-b border-line bg-ink/40 px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.12em]";

const vulkanStages = [
  { name: "Instance / device", detail: "vkCreate*" },
  { name: "Swapchain", detail: "surface · present" },
  { name: "Render pass / pipeline", detail: "attachments" },
  { name: "Command / submit", detail: "fence · semaphore" },
];

const frameShape = [38, 62, 48, 90, 72, 55, 84, 44, 66, 58, 76, 40];

const contractLines = [
  "{",
  '  "task": "feature::checkout",',
  '  "scope": ["src/**", "tests/**"],',
  '  "constraints": [',
  '    "tests green",',
  '    "no breaking changes"',
  "  ],",
  '  "workflow": ["plan", "patch", "review"],',
  '  "gate": "human"',
  "}",
];

const workflowSteps = ["Plan", "Patch", "Review", "Merge"];

function VulkanVisual() {
  return (
    <div aria-hidden="true" className={panelClass}>
      <div className={panelHeadClass}>
        <span className="text-muted/70">Fig. 01 / Render graph</span>
        <span className="text-amber">C++20</span>
      </div>
      <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">
        <div className="border border-line bg-ink/55">
          {vulkanStages.map((stage, index) => (
            <div
              key={stage.name}
              className="flex items-center gap-3 border-b border-line px-3 py-3 last:border-b-0"
            >
              <span className="font-mono text-[8px] tracking-[0.1em] text-amber/70">0{index + 1}</span>
              <span className="flex-1 font-mono text-[9px] uppercase tracking-[0.08em] text-bone/80 sm:text-[10px]">
                {stage.name}
              </span>
              <span className="hidden font-mono text-[8px] text-muted/45 sm:inline">{stage.detail}</span>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <div className="flex items-baseline justify-between font-mono text-[8px] uppercase tracking-[0.12em]">
            <span className="text-muted/55">Frame shape / esquema</span>
            <span className="text-muted/40">No benchmark</span>
          </div>
          <div className="mt-2 flex h-12 items-end gap-px border-b border-line pb-px">
            {frameShape.map((height, index) => (
              <span
                key={`${height}-${index}`}
                style={{ height: `${height}%` }}
                className={`flex-1 ${index === 7 ? "bg-amber/65" : "bg-bone/15"}`}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between font-mono text-[8px] uppercase tracking-[0.1em] text-muted/40">
            <span>Frame 000</span>
            <span>16.6 ms</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AgentsVisual() {
  return (
    <div aria-hidden="true" className={panelClass}>
      <div className={panelHeadClass}>
        <span className="text-muted/70">Ejemplo / Task contract</span>
        <span className="text-amber">Human gate</span>
      </div>
      <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">
        <div className="border border-line bg-ink/65">
          <div className="flex items-center justify-between border-b border-line px-3 py-2 font-mono text-[8px] uppercase tracking-[0.1em] text-muted/50">
            <span>task.contract.json</span>
            <span>read-only</span>
          </div>
          <div className="grid grid-cols-[1.6rem_minmax(0,1fr)] px-2 py-3 font-mono text-[9px] leading-[1.8] sm:text-[10px]">
            <div className="select-none text-right pr-3 text-muted/25">
              {contractLines.map((_, index) => (
                <div key={index}>{String(index + 1).padStart(2, "0")}</div>
              ))}
            </div>
            <div className="overflow-x-auto">
              {contractLines.map((line, index) => (
                <div
                  key={index}
                  className={`whitespace-pre ${
                    line.includes('"gate"') ? "text-amber" : "text-bone/65"
                  }`}
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-[8px] uppercase tracking-[0.1em]">
          {workflowSteps.map((step, index) => (
            <span key={step} className="flex items-center gap-2">
              <span
                className={`border px-2 py-1 ${
                  step === "Review" ? "border-amber/50 text-amber" : "border-line text-muted/65"
                }`}
              >
                {step}
              </span>
              {index < workflowSteps.length - 1 ? <span className="text-muted/30">→</span> : null}
            </span>
          ))}
        </div>
        <p className="mt-4 border-t border-line pt-3 font-mono text-[8px] uppercase tracking-[0.12em] text-muted/45">
          La revisión no se automatiza.
        </p>
      </div>
    </div>
  );
}

function WebVisual() {
  return (
    <div aria-hidden="true" className={panelClass}>
      <div className={panelHeadClass}>
        <span className="text-muted/70">Wireframe / Storefront</span>
        <span className="text-amber">No screenshot</span>
      </div>
      <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">
        <div className="border border-line bg-ink/65">
          <div className="flex items-center gap-2 border-b border-line px-3 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-line" />
            <span className="h-1.5 w-1.5 rounded-full bg-line" />
            <span className="ml-2 flex-1 border border-line bg-surface/60 px-2 py-1 font-mono text-[8px] text-muted/55">
              tienda.local/catalogo
            </span>
          </div>

          <div className="p-3 sm:p-4">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div className="h-2 w-14 bg-bone/25" />
              <div className="flex gap-2">
                {[0, 1, 2].map((item) => (
                  <span key={item} className="h-1.5 w-6 bg-bone/10" />
                ))}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {[0, 1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="border border-line">
                  <div className={`aspect-[4/3] ${item === 1 ? "bg-amber/10" : "bg-surface/80"}`} />
                  <div className="space-y-1 p-2">
                    <div className="h-1 w-3/4 bg-bone/20" />
                    <div className="h-1 w-1/3 bg-bone/10" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-line pt-3 font-mono text-[8px] uppercase tracking-[0.1em]">
              <span className="text-muted/45">Catalog</span>
              <span className="text-amber">Cart → Checkout</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {["Catálogo", "Checkout", "Rendimiento", "Mantenimiento"].map((item) => (
            <span
              key={item}
              className="border border-line px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-muted/60"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectVisual({ variant }: { variant: Project["visual"] }) {
  if (variant === "vulkan") return <VulkanVisual />;
  if (variant === "agents") return <AgentsVisual />;
  return <WebVisual />;
}

function ProjectRow({ project }: { project: Project }) {
  const contentClass = project.reverse
    ? "lg:order-2 lg:col-span-5"
    : project.visual === "web"
      ? "lg:col-span-5"
      : "lg:col-span-6";

  const visualClass = project.reverse
    ? "lg:order-1 lg:col-span-7"
    : project.visual === "web"
      ? "lg:col-span-7"
      : "lg:col-span-6";

  return (
    <article className="group border-b border-line py-10 md:py-14">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className={`flex flex-col ${contentClass}`}>
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="mono-label text-amber">
                Proyecto {project.index} / {project.kicker}
              </p>
              <h3 className="mt-4 text-balance text-3xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-4xl">
                {project.title}
              </h3>
            </div>
            <span
              aria-hidden="true"
              className="text-outline shrink-0 font-mono text-5xl leading-none tracking-[-0.06em] sm:text-6xl"
            >
              {project.index}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="border border-line px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
              {project.status}
            </span>
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted/60"
              >
                <span className="mr-1 text-amber/50">#</span>
                {tag}
              </span>
            ))}
          </div>

          <p className="mt-6 max-w-xl text-pretty text-sm leading-relaxed text-muted">
            {project.summary}
          </p>

          <ul className="mt-6 space-y-2.5 border-l border-line pl-4">
            {project.points.map((point) => (
              <li key={point} className="flex gap-2.5 text-[13px] leading-relaxed text-muted/85">
                <span aria-hidden="true" className="mt-[0.45rem] h-1 w-1 shrink-0 bg-amber/70" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-2">
            {project.links.map((link) => (
              <SmartLink key={link.label} href={link.href} label={link.label} />
            ))}
          </div>
        </div>

        <div className={visualClass}>
          <ProjectVisual variant={project.visual} />
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section
      id="proyectos"
      aria-labelledby="proyectos-title"
      className="border-t border-line py-20 md:py-28"
    >
      <div className="shell">
        <Reveal>
          <SectionHeading
            id="proyectos-title"
            index="02"
            label="Trabajo seleccionado"
            title={
              <>
                Tres frentes.
                <span className="block text-muted">El mismo estándar.</span>
              </>
            }
            description="Trabajo técnico en distintos grados de madurez. Donde no hay URL pública, lo indico: sin demos inventadas ni métricas de cliente."
          />
        </Reveal>

        <div className="border-t border-line">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 60}>
              <ProjectRow project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
