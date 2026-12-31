import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "../data/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SmartLink } from "./SmartLink";

type FormValues = {
  name: string;
  email: string;
  project: string;
  message: string;
  company: string;
};

type ErrorField = "name" | "email" | "message";
type Errors = Partial<Record<ErrorField, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const initialValues: FormValues = {
  name: "",
  email: "",
  project: "",
  message: "",
  company: "",
};

const projectOptions = [
  "Sitio o aplicación web",
  "Diseño UI / Visual",
  "Integración / Bot / Automatización",
  "Consulta técnica",
  "Otro",
];

const REQUEST_TIMEOUT_MS = 15_000;

const fieldClass = (invalid: boolean) =>
  `w-full border-b bg-transparent py-3 text-sm text-bone placeholder:text-muted/75 transition-colors focus:border-amber ${
    invalid ? "border-danger" : "border-line-input"
  }`;

function validate(values: FormValues): Errors {
  const errors: Errors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Escribe tu nombre (mínimo 2 caracteres).";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Necesito un correo para responderte.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "El formato del correo no parece válido.";
  }

  if (values.message.trim().length < 20) {
    errors.message = "Dame contexto: al menos 20 caracteres.";
  }

  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 font-mono text-[11px] leading-snug tracking-[0.04em] text-danger">
      {message}
    </p>
  );
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);
  const statusRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  useEffect(() => {
    if (status === "success" || status === "error") {
      statusRef.current?.focus();
    }
  }, [status]);

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));

    if (field === "name" || field === "email" || field === "message") {
      setErrors((previous) => {
        if (!previous[field]) return previous;
        const next = { ...previous };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = (["name", "email", "message"] as const).find(
      (field) => nextErrors[field],
    );

    if (firstInvalid) {
      document.getElementById(`field-${firstInvalid}`)?.focus();
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          project: values.project,
          message: values.message.trim(),
          company: values.company,
        }),
        signal: controller.signal,
      });

      if (response.ok) {
        setStatus("success");
        setValues(initialValues);
        setErrors({});
        return;
      }

      if (response.status === 400) {
        setErrorMessage(
          "Revisa los datos del formulario: el servidor no aceptó el mensaje. Corrige los campos marcados e inténtalo de nuevo.",
        );
      } else if (response.status === 405) {
        setErrorMessage("El formulario no está disponible en este momento. Escríbeme directamente por correo.");
      } else {
        setErrorMessage("No pude enviar el mensaje ahora mismo. Inténtalo de nuevo o escríbeme directamente por correo.");
      }
      setStatus("error");
    } catch (error) {
      setErrorMessage(
        error instanceof DOMException && error.name === "AbortError"
          ? "El envío tardó demasiado. Comprueba tu conexión e inténtalo de nuevo, o escríbeme directamente por correo."
          : "No hay conexión con el servidor. Revisa tu red e inténtalo de nuevo, o escríbeme directamente por correo.",
      );
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const handleCopy = async () => {
    let succeeded = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(site.email);
        succeeded = true;
      }
    } catch {
      succeeded = false;
    }

    if (!succeeded) {
      const area = document.createElement("textarea");
      area.value = site.email;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        succeeded = document.execCommand("copy");
      } catch {
        succeeded = false;
      }
      area.remove();
    }

    if (!succeeded) return;

    setCopied(true);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="border-t border-line py-20 md:py-28"
    >
      <div className="shell">
        <Reveal>
          <SectionHeading
            id="contacto-title"
            index="04"
            label="Contacto"
            title={
              <>
                Hablemos de lo que
                <span className="block text-muted">hay que construir.</span>
              </>
            }
            description="Si tienes un producto web, una integración o un problema técnico concreto, escribe con contexto. Respondo con una lectura directa del alcance, los riesgos y el siguiente paso."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-2 border-b border-line pb-4 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              <span className="status-dot motion-reduce:after:hidden" aria-hidden="true" />
              {site.availability}
            </div>

            <div className="mt-6 border border-line bg-surface/25">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <span className="mono-label text-muted/80">Correo directo</span>
                <span className="mono-label text-amber">01</span>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="group flex w-full items-center justify-between gap-4 px-4 py-5 text-left transition-colors hover:bg-surface/50"
              >
                <span className="break-all font-mono text-sm text-bone sm:text-base">{site.email}</span>
                <span
                  className={`shrink-0 border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors ${
                    copied
                      ? "border-amber text-amber"
                      : "border-line text-muted group-hover:border-amber group-hover:text-amber"
                  }`}
                >
                  {copied ? "Copiado" : "Copiar"}
                </span>
              </button>

              <a
                href={`mailto:${site.email}`}
                className="group flex items-center justify-between border-t border-line px-4 py-3 text-xs text-muted transition-colors hover:text-amber"
              >
                Abrir cliente de correo
                <span
                  aria-hidden="true"
                  className="font-mono transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                >
                  ↗
                </span>
              </a>
            </div>

            <p className="sr-only" aria-live="polite">
              {copied ? "Correo copiado al portapapeles." : ""}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {site.socials.map((social) => (
                <SmartLink key={social.label} href={social.href} label={social.label} />
              ))}
            </div>

            <div className="mt-8 border-t border-line pt-5">
              <p className="mono-label text-muted/80">Para ir al grano</p>
              <ul className="mt-4 space-y-3">
                {[
                  "Qué quieres construir o corregir.",
                  "En qué estado está hoy: idea, maqueta o producción.",
                  "Qué plazo o restricción tienes en mente.",
                ].map((item, index) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="font-mono text-[9px] text-amber/80">0{index + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={100}>
            <div className="border border-line bg-surface/25">
              <div className="flex items-center justify-between border-b border-line px-5 py-3">
                <span className="mono-label text-muted/80">Formulario / contacto</span>
                <span className="mono-label text-amber">02</span>
              </div>

              <p className="sr-only" aria-live="polite" aria-atomic="true">
                {status === "success" ? "Mensaje enviado. Gracias por escribir." : ""}
              </p>
              <p className="sr-only" aria-live="assertive" aria-atomic="true">
                {status === "error" ? errorMessage : ""}
              </p>

              {status === "success" ? (
                <div ref={statusRef} tabIndex={-1} className="swap-in p-6 focus:outline-none md:p-8">
                  <p className="mono-label text-amber">// Enviado</p>
                  <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em]">
                    Mensaje enviado.
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                    Gracias por escribir. Ya tengo tu mensaje en la bandeja y te responderé a la
                    dirección que indicaste. Si es urgente, puedes escribirme directamente a{" "}
                    <a href={`mailto:${site.email}`} className="text-bone underline decoration-amber/50 underline-offset-4 transition-colors hover:text-amber">
                      {site.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 border border-line px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-bone transition-colors hover:border-amber hover:text-amber"
                  >
                    Escribir otro mensaje
                  </button>
                </div>
              ) : status === "error" ? (
                <div ref={statusRef} tabIndex={-1} className="swap-in p-6 focus:outline-none md:p-8">
                  <p className="mono-label text-danger">// Error de envío</p>
                  <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em]">
                    No se pudo enviar.
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{errorMessage}</p>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 border border-line px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-bone transition-colors hover:border-amber hover:text-amber"
                    >
                      {copied ? "Correo copiado" : `Copiar ${site.email}`}
                    </button>
                    <a
                      href={`mailto:${site.email}`}
                      className="inline-flex items-center gap-2 border border-line px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-bone transition-colors hover:border-amber hover:text-amber"
                    >
                      Abrir cliente de correo
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setErrorMessage("");
                      setStatus("idle");
                    }}
                    className="mt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-muted underline decoration-line underline-offset-4 transition-colors hover:text-amber"
                  >
                    Volver al formulario y reintentar
                  </button>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="relative p-5 sm:p-6">
                  {/* Honeypot anti-spam: invisible para personas, ignorado por lectores de pantalla. */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label htmlFor="field-company">Empresa (no rellenar)</label>
                    <input
                      id="field-company"
                      name="company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.company}
                      onChange={(event) => updateField("company", event.target.value)}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="field-name"
                        className="mono-label flex items-center justify-between text-muted/85"
                      >
                        <span>
                          01 / Nombre <span aria-hidden="true" className="text-amber">*</span>
                        </span>
                      </label>
                      <input
                        id="field-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={(event) => updateField("name", event.target.value)}
                        placeholder="Tu nombre"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "error-name" : undefined}
                        className={`mt-2 ${fieldClass(Boolean(errors.name))}`}
                      />
                      <FieldError id="error-name" message={errors.name} />
                    </div>

                    <div>
                      <label
                        htmlFor="field-email"
                        className="mono-label flex items-center justify-between text-muted/85"
                      >
                        <span>
                          02 / Email <span aria-hidden="true" className="text-amber">*</span>
                        </span>
                      </label>
                      <input
                        id="field-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        required
                        value={values.email}
                        onChange={(event) => updateField("email", event.target.value)}
                        placeholder="nombre@dominio.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "error-email" : undefined}
                        className={`mt-2 ${fieldClass(Boolean(errors.email))}`}
                      />
                      <FieldError id="error-email" message={errors.email} />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label
                      htmlFor="field-project"
                      className="mono-label flex items-center justify-between text-muted/85"
                    >
                      <span>03 / Tipo de proyecto</span>
                      <span className="text-muted/75">Opcional</span>
                    </label>
                    <div className="relative mt-2">
                      <select
                        id="field-project"
                        name="project"
                        value={values.project}
                        onChange={(event) => updateField("project", event.target.value)}
                        className={`${fieldClass(false)} appearance-none pr-8 [&>option]:bg-ink [&>option]:text-bone`}
                      >
                        <option value="">Selecciona una opción</option>
                        {projectOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-1.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rotate-45 border-b border-r border-muted/85"
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label
                      htmlFor="field-message"
                      className="mono-label flex items-center justify-between text-muted/85"
                    >
                      <span>
                        04 / Contexto <span aria-hidden="true" className="text-amber">*</span>
                      </span>
                      <span className="text-muted/75 tabular-nums">
                        {String(values.message.length).padStart(3, "0")} chr
                      </span>
                    </label>
                    <textarea
                      id="field-message"
                      name="message"
                      rows={4}
                      maxLength={1200}
                      required
                      value={values.message}
                      onChange={(event) => updateField("message", event.target.value)}
                      placeholder="Objetivo, estado actual y qué necesitas resolver."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "error-message" : undefined}
                      className={`mt-2 ${fieldClass(Boolean(errors.message))} resize-y`}
                    />
                    <FieldError id="error-message" message={errors.message} />
                  </div>

                  <div className="mt-7">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      aria-busy={status === "submitting"}
                      className="group flex w-full items-center justify-between gap-4 bg-amber px-5 py-4 text-sm font-semibold text-ink transition-colors hover:bg-amber-hover disabled:cursor-wait disabled:opacity-60"
                    >
                      <span className="flex items-center gap-3">
                        {status === "submitting" ? (
                          <span
                            aria-hidden="true"
                            className="h-3 w-3 animate-spin border border-ink/30 border-t-ink motion-reduce:animate-none"
                          />
                        ) : null}
                        {status === "submitting" ? "Enviando..." : "Enviar mensaje"}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                      >
                        →
                      </span>
                    </button>
                    <p className="mt-3 font-mono text-[11px] leading-relaxed tracking-[0.06em] text-muted/80">
                      Envío seguro vía Cloudflare Pages Functions + Resend. Tus datos no se comparten.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
