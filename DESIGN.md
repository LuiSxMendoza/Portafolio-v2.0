# DESIGN.md - Portafolio LM

Documento fuente de verdad para la identidad visual, tokens semánticos, tipografía, accesibilidad y reglas de interfaz de `Portafolio-v2.0` (`https://portafolio-lm.pages.dev/`).

## Identidad y concepto visual

Estética editorial técnica oscura inspirada en planos de ingeniería, consolas de depuración y maquetación suiza de rejilla estricta.

- Adjetivos: técnico, editorial, sobrio.
- Balance 60-30-10: 60% fondo oscuro (`--color-ink`), 30% superficies y retículas estructurales (`--color-surface`, `--color-raised`, `--color-line`), 10% acento funcional ámbar (`--color-amber`).
- Qué evitar:
  - Degradados azul-violeta, estética neón o tarjetas glassmorphism en el contenido.
  - Radios redondeados tipo píldora o sombras elevadas difusas sobre tarjetas.
  - Librerías externas de componentes UI o motores de animación pesados.
  - Colores hex o `rgba()` escritos directo en componentes fuera de tokens semánticos.

## Tokens de color

Todos los colores se definen en `@theme` dentro de `src/index.css`. Las variaciones de opacidad y mezclas en CSS usan `color-mix()` o modificadores de Tailwind sobre estos tokens.

```yaml
colors:
  primary: "#f59e0b"
  primary-hover: "#fbbf24"
  ink: "#0a0b0d"
  console: "#0c0e11"
  surface: "#121418"
  raised: "#171a1f"
  bone: "#f3f4f6"
  muted: "#9ca3af"
  line: "#23262c"
  line-input: "#5e6573"
  danger: "#f87171"
```

Mapeo de tokens en `src/index.css` y contraste WCAG AA verificado:

- `--color-ink` (`#0a0b0d`): fondo base de la aplicación y texto sobre botones ámbar.
- `--color-console` (`#0c0e11`): superficie dedicada del lienzo interactivo en `EngineConsole.tsx`.
- `--color-surface` (`#121418`): superficie secundaria de paneles y contenedores.
- `--color-raised` (`#171a1f`): superficie elevada puntual.
- `--color-bone` (`#f3f4f6`): texto primario y titulares (contraste 17.9:1 sobre `--color-ink`).
- `--color-muted` (`#9ca3af`): texto secundario y metadatos (7.75:1 al 100%, >= 4.7:1 desde 75% sobre `--color-ink`).
- `--color-line` (`#23262c`): bordes estructurales de `1px` y divisores de rejilla.
- `--color-line-input` (`#5e6573`): borde inferior de campos de formulario (contraste >= 3.3:1, WCAG 1.4.11).
- `--color-amber` (`#f59e0b`, token `primary`): acento único funcional, foco y CTA principal (9.17:1 con texto `--color-ink`).
- `--color-amber-hover` (`#fbbf24`, token `primary-hover`): estado hover del botón principal ámbar.
- `--color-danger` (`#f87171`): estados de validación y error en formulario (7.1:1 sobre `--color-ink`).

## Tipografía y escala

Se limitan estrictamente a 2 familias cargadas desde Google Fonts con `display=swap` y únicamente los pesos en uso (`Space Grotesk` 400/500/600 y `JetBrains Mono` 400/500).

```yaml
typography:
  hero-h1:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "5.2rem"
    fontWeight: 600
    lineHeight: 0.93
    letterSpacing: "-0.045em"
  section-h2:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  card-h3:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  mono-label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0.14em"
```

- Escala fluida en producción: `hero-h1` usa `clamp(2.45rem, 5.6vw, 5.2rem)` y `section-h2` escala de `2.25rem` (`text-4xl`) a `3.75rem` (`lg:text-6xl`).
- Uso obligatorio de `tabular-nums` en coordenadas de `EngineConsole`, años de certificaciones, contadores de caracteres y `UtcClock`.
- `text-wrap: balance` en titulares principales y `text-wrap: pretty` en párrafos descriptivos.

## Espaciado, retícula, radios y elevación

```yaml
spacing:
  unit: "4px"
  shell-max: "82rem"
  shell-mobile: "1.25rem"
  shell-tablet: "2.5rem"
  shell-desktop: "3.5rem"
  section-y: "5rem"
  section-y-md: "7rem"
rounded:
  none: "0px"
  dot: "999px"
```

- Contenedor principal `.shell`: ancho máximo `82rem`, centrado con `margin-inline: auto` y relleno horizontal escalonado (`1.25rem` móvil, `2.5rem` desde `768px`, `3.5rem` desde `1280px`).
- Retícula base de 4px/8px con grillas CSS de 12 columnas en escritorio y separadores de `1px` (`gap-px bg-line`).
- Radios: sistema de esquinas rectas (`0px`) en toda la interfaz; único radio circular (`999px`) reservado al indicador de estado `.status-dot`.
- Elevación: jerarquía por contraste de fondo y bordes `1px`, sin sombras difusas.

## Reglas de componentes clave

- Botón primario: fondo `--color-amber`, texto `--color-ink` en peso `600`, hover `--color-amber-hover`.
- Botón secundario y enlaces técnicos (`SmartLink`): borde `1px` en `--color-line`, texto `--color-bone`, hover borde y texto en `--color-amber`.
- Campos de formulario (`Contact.tsx`): borde inferior `--color-line-input` (contraste >= 3:1), transición a `--color-amber` en foco y `--color-danger` en error, distinción explícita entre campos obligatorios (`*`) y opcionales.
- Navegación (`Header.tsx`): fija en la parte superior con scrollspy mediante `IntersectionObserver`, menú móvil con trampa de foco, cierre con `Escape` y retorno de foco al botón disparador.
- Panel interactivo (`EngineConsole.tsx`): canvas 2D nativo leyendo colores desde las variables CSS de `:root`, DPR limitado a 2, pausa automática fuera de viewport o con pestaña oculta y sin animación continua bajo `prefers-reduced-motion`.

## Accesibilidad y movimiento reducido

- Contraste mínimo WCAG AA: >= 4.5:1 en texto normal y etiquetas monospace (mínimo `text-muted/75` sobre fondos oscuros), >= 3:1 en texto grande y bordes de campos.
- Foco visible global obligatorio (`:focus-visible` con `outline: 2px solid var(--color-amber)` y `outline-offset: 3px`) sin supresiones locales.
- Objetivos táctiles mínimos de `44px` en móvil para controles interactivos (menú hamburguesa, filtros de stack y enlaces de certificado).
- Regiones `aria-live` persistentes para feedback de copia, filtrado y envío del formulario, con gestión explícita de foco al cambiar de vista.
- `prefers-reduced-motion: reduce`: desactiva animaciones `.hero-rise`, `.swap-in`, `.status-dot::after`, `.terminal-caret::after`, scroll suave, transiciones de `transform` en hover y el bucle continuo del canvas.

## Módulos opcionales y excepciones

- Textura base `.grain` (`src/index.css`) y halo sutil del hero (`src/components/Hero.tsx`): parte de la identidad aprobada; mantener intactos y sin replicar en otras secciones.
- Excepción acotada de `backdrop-blur`: permitida únicamente en la barra fija y el panel móvil de `src/components/Header.tsx` con fondo `bg-ink/85` y `bg-ink/95`.
- Módulos especialistas de `DESIGN_RESOURCES.md` activos: ninguno.
- Módulos en OFF: `Atmospheric Glass` (en tarjetas/superficies), `Nano Banana Parallax`, `Nano Banana 3`, `Remotion AI Skills`.
