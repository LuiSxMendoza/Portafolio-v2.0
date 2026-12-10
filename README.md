# Portafolio — Juan Luis Martínez Mendoza

Landing page de una sola página para presentar perfil, proyectos y stack técnico.
Estética editorial técnica sobre fondo oscuro, un único acento ámbar y tipografía
Space Grotesk + JetBrains Mono.

## Stack

- **Vite 8** — bundler y servidor de desarrollo.
- **React 19 + TypeScript 7** — componentes y tipado estricto.
- **Tailwind CSS v4** vía `@tailwindcss/vite` — tema centralizado en `src/index.css`.
- **Canvas 2D nativo** — visual interactivo del hero, sin librerías de animación.

Sin dependencias de UI, iconos ni animación: solo React y Tailwind.

## Comandos

```bash
npm install     # instalar dependencias
npm run dev     # servidor local en http://localhost:5173
npm run build   # type-check (tsc -b) + build de producción en dist/
npm run preview # servir el build de producción
```

## Estructura

```
index.html                 metadatos, Google Fonts, favicon
public/favicon.svg         marca JLM
src/
  main.tsx                 punto de entrada
  App.tsx                  composición de la página
  index.css                tema Tailwind v4, tipografía, animaciones, reduced motion
  data/site.ts             CONTENIDO EDITABLE (correo, redes, proyectos, stack)
  components/
    Header.tsx             navegación fija, scrollspy, menú móvil accesible
    ScrollProgress.tsx     barra de progreso de lectura
    Hero.tsx               hero asimétrico + CTAs
    EngineConsole.tsx      canvas con retícula en perspectiva reactiva al cursor
    Profile.tsx            bento de perfil en cuatro bloques
    Projects.tsx           tres case studies con visuales propios
    Stack.tsx              stack por capas con filtros (panorama / detalle)
    Contact.tsx            copiar correo, formulario con validación y envío real
    Footer.tsx             índice, contacto y reloj UTC
    Reveal.tsx             aparición al entrar en viewport
    SectionHeading.tsx     encabezado de sección reutilizable
    SmartLink.tsx          enlaces reales o etiquetas [ … ] cuando no hay URL
functions/
  api/contact.js         POST /api/contact → Resend (Cloudflare Pages Function)
.dev.vars.example        plantilla de variables locales (RESEND_API_KEY, EMAIL_FROM, EMAIL_TO)
GUIA_PERSONALIZACION_Y_CORREOS.md  guía de personalización y despliegue de correos
```

## Dónde editar el contenido

Casi todo el texto vive en `src/data/site.ts`:

1. **Correo real** — campo `site.email` (ahora `tu-correo@ejemplo.com`).
2. **Redes** — `site.socials`: cambia `href: null` por la URL; mientras sea `null`
   se muestra una etiqueta `[ GitHub ]` con borde discontinuo.
3. **Proyectos** — array `projects`: título, resumen, puntos, etiquetas, estado y
   `links`. Un `href: null` se renderiza como `[Enlace a GitHub]` /
   `[Demo / Caso de estudio]`, sin inventar URLs.
4. **Stack** — `stackLayers`: cuatro capas con sus herramientas y notas.
5. **Disponibilidad** — `site.availability`, visible en el header.

## Notas de implementación

- El formulario de contacto envía de verdad: `POST /api/contact` (Cloudflare Pages
  Function en `functions/api/contact.js`) → Resend. Las credenciales viven en
  variables de entorno del servidor (`context.env`), nunca en el bundle del cliente.
  Para desarrollo local, copia `.dev.vars.example` a `.dev.vars` y ejecuta
  `npm run build && npx wrangler pages dev dist`.
- Guía completa de personalización, Resend y despliegue: `GUIA_PERSONALIZACION_Y_CORREOS.md`.
- Todo el movimiento respeta `prefers-reduced-motion: reduce`: el canvas pasa a
  modo estático y las animaciones se desactivan.
- El layout es responsive sin overflow horizontal (verificado a 390, 768, 1000 y
  1440 px) y usa `scroll-padding-top` para que el header fijo no tape los anclajes.
- Foco visible global y `skip-link` al contenido principal.
