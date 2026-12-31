# Portafolio — Juan Luis Martínez Mendoza

Sitio en producción: https://portafolio-lm.pages.dev/

Portafolio personal de una sola página con perfil profesional, certificaciones, plataforma web en producción, proyectos públicos en GitHub, stack técnico y contacto. Estética editorial técnica en fondo oscuro, acento ámbar y tipografía Space Grotesk + JetBrains Mono.

## Stack

- **Vite 8** — bundler y servidor de desarrollo.
- **React 19 + TypeScript 7** — componentes y tipado estricto.
- **Tailwind CSS v4** vía `@tailwindcss/vite` — tema centralizado en `src/index.css`.
- **Canvas 2D nativo** — visual interactivo del hero, sin librerías externas de UI ni animación.
- **Cloudflare Pages Functions + Resend** — procesamiento del formulario de contacto en `functions/api/contact.js`.

## Comandos

```bash
npm install     # instalar dependencias
npm run dev     # servidor local en http://localhost:5173
npm run build   # type-check (tsc -b) + build de producción en dist/
npm run preview # servir el build de producción
```

## Estructura

```text
DESIGN.md                  identidad visual, tokens semánticos y reglas de accesibilidad
index.html                 metadatos SEO, Open Graph, Google Fonts y favicon
LICENSE                    aviso legal y derechos reservados
public/favicon.svg         marca JLM
src/
  main.tsx                 punto de entrada
  App.tsx                  composición de la página
  index.css                tema Tailwind v4, tipografía, animaciones y reduced motion
  data/site.ts             datos del sitio: perfil, certificaciones, proyectos y stack
  components/
    Header.tsx             navegación fija, scrollspy y menú móvil accesible
    ScrollProgress.tsx     barra de progreso de lectura
    Hero.tsx               hero asimétrico y CTAs
    EngineConsole.tsx      canvas con retícula reactiva al cursor y terminal técnica
    Profile.tsx            perfil en cuatro bloques y registro de certificaciones
    Projects.tsx           cuatro proyectos con diagramas técnicos propios
    Stack.tsx              stack por capas con filtros interactivos
    Contact.tsx            copia de correo y formulario con validación
    Footer.tsx             índice, contacto y reloj UTC
    Reveal.tsx             aparición al entrar en viewport
    SectionHeading.tsx     encabezado de sección reutilizable
    SmartLink.tsx          enlaces externos con estilo monospace y apertura segura
functions/
  api/contact.js           endpoint POST /api/contact (Cloudflare Pages Functions + Resend)
```

## Licencia

Todos los derechos reservados — código fuente disponible únicamente para consulta y evaluación profesional. Consulta `LICENSE`.
