import type { Project } from "../data/site";
import { projects } from "../data/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SmartLink } from "./SmartLink";

const panelClass =
  "blueprint flex h-full min-h-[340px] flex-col overflow-hidden border border-line bg-surface/30";

const panelHeadClass =
  "flex flex-wrap items-center justify-between gap-2 border-b border-line bg-ink/45 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em]";

const ovrdStages = [
  { name: "DISCORD FORUMS & BOT", detail: "lectura · filtro v1.62" },
  { name: "SQLITE + TYPESCRIPT", detail: "persistencia · SSR · catálogo" },
  { name: "WEB OVRD-DECK (/pedidos)", detail: "flujo inverso → canal privado" },
  { name: "GITHUB → GOOGLE CLOUD", detail: "push → deploy automático" },
];

const vexUnlockStages = [
  { name: "LOGONUI · CREDENTIAL PROVIDER", detail: "C++20 COM · CPUS_LOGON / UNLOCK" },
  { name: "VEXUNLOCK DAEMON (SYSTEM)", detail: "Rust · Named Pipe · DPAPI · AES-256-GCM" },
  { name: "PANEL & INSTALADOR NATIVO", detail: "Tauri v2 · React/TS · Rollback LIFO" },
  { name: "ANDROID APP (STRONGBOX/TEE)", detail: "Kotlin · Compose · BiometricPrompt · X25519" },
];

const dx12Stages = [
  { name: "RDNA2 ISA (GFX10)", detail: "decoder / cfg" },
  { name: "IR SSA", detail: "optimizer / validation" },
  { name: "HLSL SM 6.6 / SPIR-V", detail: "VS · PS · CS · MS" },
  { name: "DXIL / DX12 NATIVO", detail: "Agility SDK 618 · ExecuteIndirect" },
];

const hybridLayers = [
  {
    tag: "Capa C++20",
    role: "Frontend gráfico",
    detail: "Vulkan 1.3 · volk · VMA · Dynamic Rendering · YVKC Cache",
    accent: false,
  },
  {
    tag: "Puente",
    role: "Frontera ABI",
    detail: "FFI C (cbindgen · memoria gestionada en Rust)",
    accent: true,
  },
  {
    tag: "Capa Rust",
    role: "yotei_core",
    detail: "Loader ELF/SELF · VFS Solo Lectura · HLE/LLE · Lifter RDNA2 -> SPIR-V",
    accent: false,
  },
];

function OvrdVisual() {
  return (
    <div aria-hidden="true" className={panelClass}>
      <div className={panelHeadClass}>
        <span className="text-muted">Fig. 01 / Arquitectura en Producción</span>
        <span className="text-amber">SSR · BOT · GCP</span>
      </div>
      <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">
        <div className="border border-line bg-ink/60">
          {ovrdStages.map((stage, index) => (
            <div
              key={stage.name}
              className="flex flex-col gap-1 border-b border-line px-3.5 py-3 last:border-b-0 sm:flex-row sm:items-center sm:gap-3"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] tracking-[0.1em] text-amber">
                  0{index + 1}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-bone/90">
                  {stage.name}
                </span>
              </div>
              <span className="pl-6 font-mono text-[10px] text-muted/85 sm:ml-auto sm:pl-0 sm:text-right">
                {stage.detail}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 border border-line bg-ink/50 px-3.5 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em]">
            <span className="text-muted/85">Sincronización bidireccional</span>
            <span className="text-amber">Google Cloud · CI/CD</span>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-bone/80">
            <span>DISCORD</span>
            <span className="text-amber">→</span>
            <span>SQLITE</span>
            <span className="text-amber">→</span>
            <span>WEB /pedidos</span>
            <span className="text-amber">→</span>
            <span className="text-amber">CANAL PRIVADO</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function VexUnlockVisual() {
  return (
    <div aria-hidden="true" className={panelClass}>
      <div className={panelHeadClass}>
        <span className="text-muted">Fig. 02 / Zero-Knowledge Split Vault</span>
        <span className="text-amber">Protocolo v1.1</span>
      </div>
      <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">
        <div className="border border-line bg-ink/60">
          {vexUnlockStages.map((stage, index) => (
            <div
              key={stage.name}
              className="flex flex-col gap-1 border-b border-line px-3.5 py-3 last:border-b-0 sm:flex-row sm:items-center sm:gap-3"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] tracking-[0.1em] text-amber">
                  0{index + 1}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-bone/90">
                  {stage.name}
                </span>
              </div>
              <span className="pl-6 font-mono text-[10px] text-muted/85 sm:ml-auto sm:pl-0 sm:text-right">
                {stage.detail}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 border border-line bg-ink/50 px-3.5 py-3">
          <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-muted/85">
            <span className="text-bone/90">Split Vault Zero-Knowledge</span>
            <span className="mx-1.5 text-amber">·</span>
            <span className="text-amber">18/18 vectores verificados</span>
            <span className="mx-1.5 text-amber">·</span>
            <span className="text-bone/90">0 warnings</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Dx12Visual() {
  return (
    <div aria-hidden="true" className={panelClass}>
      <div className={panelHeadClass}>
        <span className="text-muted">Fig. 03 / Render Graph</span>
        <span className="text-amber">DX12 · VULKAN</span>
      </div>
      <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">
        <div className="border border-line bg-ink/60">
          {dx12Stages.map((stage, index) => (
            <div
              key={stage.name}
              className="flex flex-col gap-1 border-b border-line px-3.5 py-3 last:border-b-0 sm:flex-row sm:items-center sm:gap-3"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] tracking-[0.1em] text-amber">
                  0{index + 1}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-bone/90">
                  {stage.name}
                </span>
              </div>
              <span className="pl-6 font-mono text-[10px] text-muted/85 sm:ml-auto sm:pl-0 sm:text-right">
                {stage.detail}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 border border-line bg-ink/50 px-3.5 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em]">
            <span className="text-muted/85">Recompilación binaria</span>
            <span className="text-amber">0 errores D3D12 Debug</span>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-bone/80">
            <span>RDNA2</span>
            <span className="text-amber">→</span>
            <span>IR SSA</span>
            <span className="text-amber">→</span>
            <span>HLSL</span>
            <span className="text-amber">→</span>
            <span className="text-amber">DXIL</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function HybridVisual() {
  return (
    <div aria-hidden="true" className={panelClass}>
      <div className={panelHeadClass}>
        <span className="text-muted">Fig. 04 / Esquema Híbrido</span>
        <span className="text-amber">RUST + C++20</span>
      </div>
      <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">
        <div className="space-y-2.5">
          {hybridLayers.map((layer, index) => (
            <div key={layer.tag}>
              <div
                className={`border px-3.5 py-3 ${
                  layer.accent
                    ? "border-amber/50 bg-amber/[0.06]"
                    : "border-line bg-ink/65"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em]">
                  <span className={layer.accent ? "text-amber" : "text-bone/90"}>{layer.tag}</span>
                  <span className="text-muted/80">{layer.role}</span>
                </div>
                <p className="mt-2 font-mono text-[11px] leading-relaxed text-bone/80">
                  {layer.detail}
                </p>
              </div>
              {index < hybridLayers.length - 1 ? (
                <div className="flex justify-center py-1 font-mono text-[10px] text-amber/80">
                  ↕
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectVisual({ variant }: { variant: Project["visual"] }) {
  if (variant === "ovrd") return <OvrdVisual />;
  if (variant === "vexunlock") return <VexUnlockVisual />;
  if (variant === "dx12") return <Dx12Visual />;
  return <HybridVisual />;
}

function ProjectRow({ project }: { project: Project }) {
  const contentClass = project.reverse
    ? "lg:order-2 lg:col-span-6"
    : "lg:col-span-6";

  const visualClass = project.reverse
    ? "lg:order-1 lg:col-span-6"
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
              <h3 className="mt-4 text-balance text-2xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-3xl">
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
            <span className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-bone/85">
              {project.status}
            </span>
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted/85"
              >
                <span className="mr-0.5 text-amber/70">#</span>
                {tag}
              </span>
            ))}
          </div>

          <p className="mt-6 max-w-xl text-pretty text-sm leading-relaxed text-muted">
            {project.summary}
          </p>

          <ul className="mt-6 space-y-2.5 border-l border-line pl-4">
            {project.points.map((point) => (
              <li key={point} className="flex gap-2.5 text-[13px] leading-relaxed text-muted/90">
                <span aria-hidden="true" className="mt-[0.45rem] h-1 w-1 shrink-0 bg-amber/80" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-2">
            {project.availabilityNote ? (
              <span className="inline-flex items-center border border-line bg-surface/35 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                {project.availabilityNote}
              </span>
            ) : null}
            {project.links.map((link) => (
              <SmartLink
                key={link.href}
                href={link.href}
                label={link.label}
                external={link.external ?? true}
              />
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
            label="Proyectos"
            title={
              <>
                Productos privados y repositorios.
                <span className="block text-muted">
                  Producción, lanzamiento comercial y código verificable en GitHub.
                </span>
              </>
            }
            description="Aquí conviven dos implementaciones privadas en producción y lanzamiento comercial (web Full Stack y software nativo multiplataforma) junto con dos repositorios públicos verificables en GitHub de ingeniería gráfica de bajo nivel: compiladores de shaders y traducción de APIs (sin activos de terceros)."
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
