# Guía de personalización y correos — Portafolio JLM

Esta guía cubre dos cosas: **qué tienes que editar a mano** para que el portafolio sea tuyo, y **cómo dejar funcionando el formulario de contacto** con Cloudflare Pages Functions + Resend.

Stack real del proyecto: **Vite 8 + React 19 + TypeScript + Tailwind CSS v4**. El build genera la carpeta `dist/`.

---

## 1. Mapa de directorios y archivos que debes modificar

> Las líneas son las del estado actual del repositorio. Si editas algo arriba de un bloque, los números pueden desplazarse unas líneas: guíate también por el texto indicado.

### 1.1 Contenido global

| Ruta exacta | Líneas / componente | Qué hay actualmente (placeholder) | Qué debes poner ahí |
|---|---|---|---|
| `src/data/site.ts` | L33 `name` | `"Juan Luis Martínez Mendoza"` | Tu nombre completo (se usa en datos y footer). |
| `src/data/site.ts` | L34 `short` | `"JLM"` | Tus iniciales o marca corta (aparece en el hero vertical y enlaza con el logo). |
| `src/data/site.ts` | L35 `role` | `"Desarrollador Full Stack"` | Tu titular profesional. |
| `src/data/site.ts` | L37 `email` | `"tu-correo@ejemplo.com"` | **Tu correo real.** Se muestra en Contacto y Footer, y es el que se copia. Debe coincidir con el buzón que configures en `EMAIL_TO`. |
| `src/data/site.ts` | L38 `availability` | `"Disponible para proyectos selectos"` | Tu estado real: disponible, agenda abierta, no disponible, etc. |
| `src/data/site.ts` | L41–42 `socials` | `{ label: "GitHub", href: null }` y `{ label: "LinkedIn", href: null }` | Sustituye `null` por la URL completa (`"https://github.com/tu-usuario"`). Con `null` se muestra una etiqueta `[ GitHub ]` de “pendiente”. |
| `src/data/site.ts` | L109–171 `projects[]` | Tres proyectos de ejemplo (`vulkan-engine-lab`, `agent-workflow-system`, `web-commerce-builds`) | Tus proyectos reales. Ver detalle en 1.2. |
| `src/data/site.ts` | L53–107 `stackLayers[]` | 4 capas (Frontend, Backend, Sistemas, IA) con herramientas y notas | Tu stack real. Cada `item` tiene `name` y `note`. |
| `src/data/site.ts` | L46–51 `navigation[]` | Perfil / Proyectos / Stack / Contacto con índices 01–04 | Solo cámbialo si renombras o quitas secciones (debe coincidir con los `id` de cada `<section>`). |

### 1.2 Proyectos (dentro de `src/data/site.ts`)

| Ruta / campo | Líneas | Placeholder | Qué poner |
|---|---|---|---|
| `projects[0]` | L110–129 | “Vulkan Engine Lab” | `id` (slug único), `index` (`"01"`), `kicker` (etiqueta corta), `title`, `status`, `summary`, `points[]`, `tags[]`. |
| `projects[1]` | L130–150 | “Agent Workflow System” | Igual que arriba. |
| `projects[2]` | L151–170 | “Web & Commerce Builds” | Igual que arriba. |
| `links` de cada proyecto | L124–127, L144–147, L165–168 | `{ label: "Enlace a GitHub", href: null }` | Cambia `href: null` por la URL real. Mientras sea `null` se pinta como etiqueta `[ … ]`. |
| `visual` de cada proyecto | L128, L148, L169 | `"vulkan"`, `"agents"`, `"web"` | Elige qué ilustración esquemática acompaña al proyecto. Solo existen esas tres. |

> Los “visuales” de proyecto son wireframes dibujados en código, **no capturas reales**: `src/components/Projects.tsx` L13–35 (datos de los diagramas) y L37–199 (los tres visuales). Si quieres screenshots de verdad, tendrás que reemplazar `VulkanVisual`, `AgentsVisual` o `WebVisual` por un `<img>`.

### 1.3 Textos de secciones

| Ruta exacta | Líneas / componente | Qué hay actualmente | Qué debes poner ahí |
|---|---|---|---|
| `src/components/Hero.tsx` | L5–13 `ticker` | `Full Stack / C++20 / Vulkan / Emulación / WooCommerce / Agentes IA / Automatización` | Tus especialidades para la “índice técnico”. |
| `src/components/Hero.tsx` | L33 | `Portafolio / 2026` | Año o etiqueta que quieras mostrar. |
| `src/components/Hero.tsx` | L36–50 `<h1>` | “Web que resuelve el negocio. Sistemas que entienden la máquina.” | Tu titular principal. |
| `src/components/Hero.tsx` | L52–59 párrafo | “Soy Juan Luis Martínez, desarrollador Full Stack autodidacta…” | Tu bio corta (2–3 líneas). |
| `src/components/Hero.tsx` | L91–107 `<dl>` | Base / Web / Systems con valores fijos | Tus tres datos de cabecera (formación, foco web, foco sistemas). |
| `src/components/Hero.tsx` | L134 | `{site.short} / Engineering / 2026` | Etiqueta vertical lateral (usa `site.short`). |
| `src/components/Profile.tsx` | L34–41 `SectionHeading` | “Pienso en el negocio. Construyo con ingeniería.” + descripción | Título y descripción de la sección Perfil. |
| `src/components/Profile.tsx` | L53 / L96 / L130 / L170 | “Negocio antes que feature.”, “Web freelance, punta a punta.”, “Laboratorio de bajo nivel.”, “Agentes con estructura, no con magia.” | Títulos de las 4 tarjetas. |
| `src/components/Profile.tsx` | L55–58, L97–101, L131–135, L171–175 | Párrafos de cada tarjeta | Tus párrafos reales. |
| `src/components/Profile.tsx` | L15–23 | `businessSteps`, `webStack`, `agentSteps` | Chips y pasos que se muestran en las tarjetas. |
| `src/components/Projects.tsx` | L297–304 `SectionHeading` | “Tres frentes. El mismo estándar.” + descripción | Intro de la sección Proyectos. |
| `src/components/Stack.tsx` | L20 | `03 / Stack técnico` | Índice/etiqueta de la sección. |
| `src/components/Stack.tsx` | L26–27 | “Herramientas por capa. No por moda.” | Título de la sección Stack. |
| `src/components/Stack.tsx` | L29–32, L34–40 | Descripción y bloque “// Criterio” | Tu criterio técnico. |
| `src/components/Contact.tsx` | L207–219 `SectionHeading` | “Hablemos de lo que hay que construir.” + descripción | Intro de Contacto. |
| `src/components/Contact.tsx` | L27–33 `projectOptions` | Web / E-commerce / Sistemas / IA / Otro | Opciones del desplegable “Tipo de proyecto”. Si añades/quitas, el endpoint las acepta igual (valida longitud, no valores). |
| `src/components/Contact.tsx` | L462 | `maxLength={1200}` | Límite del textarea. El endpoint acepta hasta 5000; si lo subes, respeta el máximo del servidor. |
| `src/components/Footer.tsx` | L38–40 | Logo `JLM` + `// DEV` | Tu marca corta. |
| `src/components/Footer.tsx` | L42–44 | “Desarrollo web, sistemas y automatización…” | Tagline del footer. |
| `src/components/Footer.tsx` | L92 | `© {year} Juan Luis Martínez Mendoza` | Tu nombre (el año se calcula solo). |
| `src/components/Header.tsx` | L61–65 | Logo `JLM` + `// DEV` | Tu marca corta. |
| `src/components/Header.tsx` | L93 y L164 | “Disponible” / “Disponible para proyectos selectos” | Estado de disponibilidad en cabecera y menú móvil. |

### 1.4 SEO, metadatos y assets

| Ruta exacta | Líneas | Qué hay actualmente | Qué debes poner ahí |
|---|---|---|---|
| `index.html` | L8 `<title>` | “Juan Luis Martínez — Full Stack, Sistemas & IA aplicada” | Tu título SEO (50–60 caracteres). |
| `index.html` | L9–12 `meta description` | Descripción del portafolio | Tu descripción (140–160 caracteres). |
| `index.html` | L13 `og:title` | Mismo título | Título para compartir en redes. |
| `index.html` | L14–17 `og:description` | Descripción actual | Descripción para redes. |
| `index.html` | L18 `og:type` | `website` | Déjalo salvo que cambies el tipo. |
| `index.html` | (no existe) | Sin `og:image`, `og:url`, `canonical` ni `twitter:card` | **Añádelos.** Ejemplo: `<meta property="og:url" content="https://tudominio.com/" />`, `<meta property="og:image" content="https://tudominio.com/og-image.png" />`, `<link rel="canonical" href="https://tudominio.com/" />`, `<meta name="twitter:card" content="summary_large_image" />`. |
| `index.html` | L6 | `<link rel="icon" href="/favicon.svg" />` | Déjalo si mantienes SVG; si usas PNG/ICO, cambia el `href` y el `type`. |
| `index.html` | L7 | `theme-color` `#0A0B0D` | Color de barra del navegador móvil. Debe coincidir con `--color-ink`. |
| `index.html` | L20–25 | Google Fonts: Space Grotesk + JetBrains Mono | Si cambias tipografías, actualiza también `src/index.css` L4–5. |
| `public/favicon.svg` | L1–6 | Monograma “JL” oscuro/ámbar | Tu favicon. Si añades `og-image.png`, guárdalo en `public/` y se publica en la raíz del sitio. |
| `src/index.css` | L3–15 `@theme` | Paleta (`--color-ink`, `--color-amber`…) y fuentes | Tu paleta y tipografías. `--color-ink` y `--color-amber` son los más visibles. |
| `src/index.css` | L101 `.grain`, L229 `prefers-reduced-motion` | Textura de grano y reglas de movimiento reducido | No hace falta tocarlo, pero si cambias la estética, aquí está el acabado. |
| `public/` | — | Solo contiene `favicon.svg` | Aquí van imágenes estáticas nuevas (fotos, `og-image.png`, logos). Se sirven desde `/`. |

> **Importante:** no existe una carpeta `src/assets`. Si añades imágenes, ponlas en `public/` y referéncialas como `/nombre.png`.

---

## 2. Checklist rápido pre-lanzamiento

- [ ] `src/data/site.ts`: nombre, `short`, `role`, `email` real y `availability` actualizados.
- [ ] `src/data/site.ts`: `socials` con URLs reales (sin `null`).
- [ ] `src/data/site.ts`: los tres proyectos con título, resumen, puntos, tags y `links` reales.
- [ ] `src/data/site.ts`: `stackLayers` refleja tu stack verdadero.
- [ ] `src/components/Hero.tsx`: titular, bio, ticker y datos del `<dl>`.
- [ ] `src/components/Profile.tsx`: títulos y párrafos de las 4 tarjetas.
- [ ] `src/components/Stack.tsx` y `Projects.tsx`: intros de sección.
- [ ] `src/components/Contact.tsx`: opciones de `projectOptions` y texto de ayuda.
- [ ] `src/components/Footer.tsx` y `Header.tsx`: logo y estado de disponibilidad.
- [ ] `index.html`: `<title>`, `description`, `og:*`, `canonical` y `og:image`.
- [ ] `public/favicon.svg` (y `og-image.png` si lo añades).
- [ ] `.dev.vars` creado a partir de `.dev.vars.example` (nunca lo subas).
- [ ] API Key de Resend creada y guardada como secreto en Cloudflare Pages.
- [ ] Dominio verificado en Resend (SPF/DKIM) si vas a enviar desde `contacto@tudominio.com`.
- [ ] Variables `RESEND_API_KEY`, `EMAIL_FROM`, `EMAIL_TO` cargadas en **Production y Preview**.
- [ ] `npm run build` compila sin errores.
- [ ] Prueba real de envío desde el sitio desplegado (y revisa spam la primera vez).
- [ ] Revisa que `.dev.vars`, `.env` y `.env.local` no aparecen en el repo (`git status`).

---

## 3. Configurar Resend + Cloudflare Pages paso a paso

### 3.1 Crear la API Key en Resend

1. Crea una cuenta en <https://resend.com> y confirma tu correo.
2. Ve a **API Keys → Create API Key**.
3. Nombre sugerido: `portafolio-cloudflare`. Permiso: **Sending access** (solo envío) es suficiente.
4. Copia la clave (`re_...`). **Solo se muestra una vez.** Guárdala en un gestor de contraseñas.

### 3.2 Pruebas vs producción

**Modo prueba (rápido, sin dominio):**

- Usa como remitente `Portafolio <onboarding@resend.dev>`.
- Con ese remitente, Resend **solo permite enviar al correo dueño de la cuenta**. Si pones otro `EMAIL_TO`, la API devuelve error 403 y el endpoint responderá `502`.
- Ideal para validar que el formulario llega, nada más.

**Modo producción (tu dominio):**

1. En Resend: **Domains → Add Domain** y escribe `tudominio.com`.
2. Resend te da registros DNS: **MX/TXT para SPF**, **TXT/CNAME para DKIM** y, opcionalmente, **DMARC**.
3. En Cloudflare: **DNS → Records → Add record** y créalos **sin proxy** (nube gris, `DNS only`) para los registros de correo.
4. Vuelve a Resend y pulsa **Verify**. Cuando el dominio esté `Verified`, podrás usar `Portafolio <contacto@tudominio.com>` como `EMAIL_FROM`.
5. `EMAIL_TO` puede ser cualquier buzón que controles (puede ser el mismo u otro distinto, incluso de otro proveedor).

### 3.3 Crear el proyecto en Cloudflare Pages

1. Sube el repo a GitHub/GitLab.
2. Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Selecciona el repositorio.
4. Configuración de build:
   - **Framework preset:** `None` (o `Vite` si aparece).
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/` (la raíz del repo).
5. Variables de entorno del build (opcional pero recomendable):
   - `NODE_VERSION` = `22` (Vite 8 necesita Node 20.19+ o 22.12+).
6. **Save and Deploy**.

> Las Functions de `functions/` se detectan automáticamente. No hay que configurar nada extra: `functions/api/contact.js` queda publicado en `https://tudominio.com/api/contact`.

### 3.4 Cargar las variables y el secreto

En el proyecto de Pages: **Settings → Variables and Secrets**.

| Nombre | Tipo | Valor |
|---|---|---|
| `RESEND_API_KEY` | **Secret (Encrypted)** | `re_...` (tu API Key). |
| `EMAIL_FROM` | Texto plano | `Portafolio <contacto@tudominio.com>` (o `Portafolio <onboarding@resend.dev>` en pruebas). |
| `EMAIL_TO` | Texto plano | `tu-correo@ejemplo.com` (donde quieres recibir los mensajes). |

- Añádelas en **Production** y en **Preview** (el botón “Add variable” te deja elegir entorno).
- Tras guardar, **vuelve a desplegar** (Deployments → Retry deployment) para que las Functions las lean.
- `RESEND_API_KEY` **nunca** debe ir con prefijo `VITE_`: todo lo que empieza por `VITE_` se incrusta en el JavaScript del navegador.

### 3.5 Probar en local

1. Crea tu archivo de secretos local:

   ```bash
   cp .dev.vars.example .dev.vars
   ```

   Edita `.dev.vars` con tus valores reales. Este archivo está en `.gitignore`.

2. Compila y levanta el entorno de Pages:

   ```bash
   npm run build
   npx wrangler pages dev dist
   ```

   Wrangler sirve `dist/` y ejecuta las Functions de `functions/`. Por defecto escucha en `http://localhost:8788`.

3. Prueba el endpoint con `curl`:

   ```bash
   curl -i -X POST http://localhost:8788/api/contact \
     -H "Content-Type: application/json" \
     -d '{"name":"Prueba Local","email":"tu-correo@ejemplo.com","project":"Web / aplicación","message":"Este es un mensaje de prueba con mas de veinte caracteres."}'
   ```

   Respuesta esperada: `HTTP/1.1 200 OK` con `{"ok":true}`. Si ves `500`, revisa que `.dev.vars` existe y tiene las tres variables; si ves `502`, revisa la clave, el remitente verificado y que `EMAIL_TO` sea válido para tu modo (prueba/producción).

4. Comprobaciones rápidas del endpoint:

   ```bash
   # Debe devolver 405
   curl -i http://localhost:8788/api/contact

   # Debe devolver 400
   curl -i -X POST http://localhost:8788/api/contact \
     -H "Content-Type: application/json" -d '{"name":"A"}'
   ```

### 3.6 Cómo funciona el envío (resumen técnico)

- El navegador hace `POST /api/contact` con JSON (`Contact.tsx` L122). **Nunca** ve la API Key.
- `functions/api/contact.js`:
  - Rechaza métodos distintos de `POST` con `405`.
  - Valida `name` (2–120), `email` (formato + máx. 254), `message` (20–5000) y `project` (máx. 120).
  - Si el campo honeypot `company` viene relleno, responde `200` sin llamar a Resend.
  - Escapa `& < > " '` antes de montar el HTML del correo.
  - Llama a `https://api.resend.com/emails` con `Authorization: Bearer <RESEND_API_KEY>`.
  - Devuelve errores genéricos (`400`, `405`, `500`, `502`) sin claves, stack traces ni detalles internos.
- Variables leídas **solo** desde `context.env`. No se usa `process.env`.

### 3.7 Si algo falla

| Síntoma | Causa probable | Solución |
|---|---|---|
| `500 server_error` | Faltan variables en el entorno | Revisa `.dev.vars` en local o Settings → Variables en Pages. |
| `502 upstream_error` | Resend rechazó el envío (403/422) | Dominio sin verificar, `EMAIL_FROM` no autorizado o `EMAIL_TO` no permitido en modo prueba. Mira el log de Functions en Cloudflare. |
| `502 upstream_unreachable` | Fallo de red hacia Resend | Reintenta; revisa estado de Resend. |
| `400 validation_failed` | Campo inválido | Revisa `field` en la respuesta; el front marca el campo. |
| El correo llega a spam | Dominio nuevo sin reputación | Verifica SPF/DKIM/DMARC y marca “No es spam” las primeras veces. |
| `405` al abrir `/api/contact` en el navegador | Es normal | El endpoint solo acepta `POST`. |

### 3.8 Archivos del sistema de correo

| Ruta | Función |
|---|---|
| `functions/api/contact.js` | Endpoint `POST /api/contact` (Cloudflare Pages Function). |
| `.dev.vars.example` | Plantilla de variables locales; se versiona. |
| `.dev.vars` | Tus secretos locales; **ignorado por Git**. |
| `.gitignore` | Excluye `node_modules/`, `dist/`, `.dev.vars`, `.env`, `.env.local`, `.wrangler/`. |
| `src/components/Contact.tsx` | Formulario con estados `idle` / `submitting` / `success` / `error` y honeypot. |

> Si más adelante quieres tipar el proyecto para Pages, puedes añadir `wrangler` como devDependency y un script `"pages:dev": "npm run build && wrangler pages dev dist"`. No es obligatorio: `npx wrangler` funciona sin instalarlo.
