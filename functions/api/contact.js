/**
 * Cloudflare Pages Function — POST /api/contact
 *
 * Envía el formulario de contacto a través de la API de Resend.
 * Runtime Workers: solo Web Standard APIs (Request, Response, fetch).
 * Las credenciales viven en `context.env` (nunca en el bundle del cliente).
 *
 * Variables requeridas:
 *   RESEND_API_KEY  — secreto de Resend (re_...)
 *   EMAIL_FROM      — remitente verificado, p. ej. "Portafolio <contacto@tudominio.com>"
 *   EMAIL_TO        — bandeja que recibe los mensajes
 */

const LIMITS = {
  name: { min: 2, max: 120 },
  email: { max: 254 },
  project: { max: 120 },
  message: { min: 20, max: 5000 },
};

const MAX_BODY_BYTES = 100 * 1024;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Respuesta JSON sin caché ni detalles internos. */
function json(payload, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extraHeaders,
    },
  });
}

/** Escapa los caracteres peligrosos para construir HTML sin inyección. */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Evita inyección de cabeceras en el asunto. */
function singleLine(value) {
  return String(value).replace(/[\r\n]+/g, " ").trim();
}

function text(value) {
  return typeof value === "string" ? value.trim() : "";
}

function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Devuelve el primer error de validación o null si todo es válido. */
function validate(data) {
  if (data.name.length < LIMITS.name.min || data.name.length > LIMITS.name.max) {
    return "name";
  }
  if (!EMAIL_PATTERN.test(data.email) || data.email.length > LIMITS.email.max) {
    return "email";
  }
  if (data.message.length < LIMITS.message.min || data.message.length > LIMITS.message.max) {
    return "message";
  }
  if (data.project.length > LIMITS.project.max) {
    return "project";
  }
  return null;
}

function buildEmail(data) {
  const project = data.project || "No especificado";
  const subject = singleLine(`Nuevo mensaje de ${data.name} — ${project}`);

  const html = `<!doctype html>
<html lang="es">
  <body style="margin:0;padding:24px;background:#0a0b0d;color:#f3f4f6;font-family:Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;border:1px solid #23262c;">
      <tr>
        <td style="padding:20px 24px;border-bottom:1px solid #23262c;background:#121418;">
          <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#f59e0b;">Formulario de contacto</p>
          <h1 style="margin:8px 0 0;font-size:20px;line-height:1.3;color:#f3f4f6;">Nuevo mensaje desde el portafolio</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px;">
          <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#9ca3af;">Nombre</p>
          <p style="margin:0 0 16px;font-size:15px;">${escapeHtml(data.name)}</p>

          <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#9ca3af;">Email</p>
          <p style="margin:0 0 16px;font-size:15px;">${escapeHtml(data.email)}</p>

          <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#9ca3af;">Tipo de proyecto</p>
          <p style="margin:0 0 16px;font-size:15px;">${escapeHtml(project)}</p>

          <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#9ca3af;">Mensaje</p>
          <p style="margin:0;padding:16px;border:1px solid #23262c;background:#121418;font-size:15px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(data.message)}</p>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 24px;border-top:1px solid #23262c;font-size:11px;color:#9ca3af;">
          Responde directamente a este correo para contactar con ${escapeHtml(data.name)}.
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const plain = [
    "Nuevo mensaje desde el portafolio",
    "",
    `Nombre: ${data.name}`,
    `Email: ${data.email}`,
    `Tipo de proyecto: ${project}`,
    "",
    "Mensaje:",
    data.message,
  ].join("\n");

  return { subject, html, text: plain };
}

export async function onRequest(context) {
  const request = context.request;

  // 1. Solo POST.
  if (request.method !== "POST") {
    return json({ ok: false, error: "method_not_allowed" }, 405, { allow: "POST" });
  }

  // 2. Leer y validar el cuerpo JSON.
  let raw;
  try {
    raw = await request.text();
  } catch {
    return json({ ok: false, error: "invalid_request" }, 400);
  }

  if (!raw || raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: "invalid_request" }, 400);
  }

  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "invalid_json" }, 400);
  }

  if (!isPlainObject(payload)) {
    return json({ ok: false, error: "invalid_request" }, 400);
  }

  // 3. Honeypot: si viene relleno, respondemos 200 y no llamamos a Resend.
  if (text(payload.company)) {
    return json({ ok: true });
  }

  const data = {
    name: text(payload.name),
    email: text(payload.email),
    project: text(payload.project),
    message: text(payload.message),
  };

  const invalidField = validate(data);
  if (invalidField) {
    return json({ ok: false, error: "validation_failed", field: invalidField }, 400);
  }

  // 4. Configuración del servidor: solo desde context.env (runtime de Workers).
  const apiKey = context.env?.RESEND_API_KEY;
  const from = context.env?.EMAIL_FROM;
  const to = context.env?.EMAIL_TO;

  if (!apiKey || !from || !to) {
    console.error("contact: faltan variables de entorno (RESEND_API_KEY / EMAIL_FROM / EMAIL_TO)");
    return json({ ok: false, error: "server_error" }, 500);
  }

  // 5. Envío a Resend.
  const { subject, html, text: plain } = buildEmail(data);

  let response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject,
        html,
        text: plain,
      }),
    });
  } catch (error) {
    console.error("contact: fallo de red hacia Resend", error instanceof Error ? error.message : "unknown");
    return json({ ok: false, error: "upstream_unreachable" }, 502);
  }

  if (!response.ok) {
    // Log interno para diagnóstico; nunca se expone al cliente.
    let detail = "";
    try {
      detail = (await response.text()).slice(0, 500);
    } catch {
      detail = "";
    }
    console.error("contact: Resend respondió", response.status, detail);
    return json({ ok: false, error: "upstream_error" }, 502);
  }

  return json({ ok: true });
}
