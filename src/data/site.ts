export type NavItem = {
  id: string;
  label: string;
  index: string;
};

export type Certification = {
  year: string;
  title: string;
  institution: string;
  href?: string;
  credential?: string;
};

export type StackLayer = {
  id: "frontend" | "backend" | "systems" | "ai";
  index: string;
  name: string;
  tagline: string;
  items: Array<{
    name: string;
    note: string;
  }>;
};

export type Project = {
  id: string;
  index: string;
  kicker: string;
  title: string;
  status: string;
  summary: string;
  points: string[];
  tags: string[];
  availabilityNote?: string;
  links: Array<{ label: string; href: string; external?: boolean }>;
  visual: "ovrd" | "vexunlock" | "dx12" | "hybrid";
  reverse?: boolean;
};

export const site = {
  name: "Juan Luis Martínez Mendoza",
  short: "LM",
  role: "Desarrollador & Diseñador Web Full Stack",
  email: "juanluis123ar@gmail.com",
  availability: "Disponible para proyectos selectos",
  socials: [
    { label: "GitHub", href: "https://github.com/LuiSxMendoza" as string | null },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/luisxmendoza/" as string | null },
  ],
};

export const navigation: NavItem[] = [
  { id: "perfil", label: "Perfil", index: "01" },
  { id: "proyectos", label: "Proyectos", index: "02" },
  { id: "stack", label: "Stack", index: "03" },
  { id: "contacto", label: "Contacto", index: "04" },
];

export const certifications: Certification[] = [
  {
    year: "2026",
    title: "Introducción al Modelado 3D con Blender (34.5 h)",
    institution: "Udemy · Cisco Raya",
    href: "https://ude.my/UC-e58f6e5d-23c2-4653-a5b9-b011f86bebb3",
  },
  {
    year: "2024",
    title: "English for Developers & IT Professionals",
    institution: "Desafío Latam & DigiSpeak",
    credential: "ID: mphgliriyt",
  },
  {
    year: "2022",
    title: "Desarrollo Web Completo: HTML5, CSS3, JS, AJAX, PHP y MySQL (79 h)",
    institution: "Udemy",
    href: "https://ude.my/UC-41b1b18b-60cc-4e1a-8665-0e12a03e9b46",
  },
  {
    year: "2022",
    title: "Introducción al Desarrollo Web I & II (80 h)",
    institution: "Google Actívate · Universidad de Alicante",
    credential: "IDs: XPK YE7 SYQ / 0IA IWW 6NA",
  },
  {
    year: "2021",
    title: "CSS La Guía Completa: Flexbox, CSS Grid y SASS (35 h)",
    institution: "Udemy",
    href: "https://ude.my/UC-5ec583be-5a22-4974-899b-e099f71e99ed",
  },
  {
    year: "2020–2022",
    title: "Licenciatura en Administración de Empresas (Estudios universitarios)",
    institution: "UNITEC",
    credential: "Promedio 9.40",
  },
];

export const stackLayers: StackLayer[] = [
  {
    id: "frontend",
    index: "01",
    name: "Frontend & Diseño Visual",
    tagline: "Interfaces web y desktop responsivas, diseño gráfico/UI y modelado 3D.",
    items: [
      { name: "HTML5", note: "Estructura semántica, accesible y preparada para SEO." },
      { name: "CSS3 / SASS", note: "Maquetación con Grid/Flexbox, sistemas visuales y estilos modulares." },
      { name: "Tailwind CSS", note: "Implementación ágil de interfaces y componentes consistentes." },
      { name: "JavaScript / TypeScript", note: "Lógica cliente/servidor, tipado estricto, SSR e interactividad." },
      { name: "React", note: "Arquitectura por componentes y manejo de estado para producto web." },
      { name: "Tauri v2 (Desktop)", note: "Aplicaciones de escritorio nativas con interfaz React/TypeScript y núcleo Rust." },
      { name: "Illustrator & Photoshop", note: "Diseño de interfaz, gráficos vectoriales y preparación de recursos visuales." },
      { name: "Blender (Modelado 3D & Modding)", note: "Modelado 3D, materiales y assets aplicados al modding de videojuegos." },
    ],
  },
  {
    id: "backend",
    index: "02",
    name: "Backend, Datos & Scripting",
    tagline: "Lógica de servidor, persistencia relacional, automatización y despliegue.",
    items: [
      { name: "PHP", note: "Lógica de servidor para sitios y aplicaciones web dinámicas." },
      { name: "MySQL / SQLite", note: "Modelado relacional, consultas y persistencia de datos en servidor o local." },
      { name: "Python", note: "Scripting, pruebas automatizadas, inspección de frames y herramientas de análisis." },
      { name: "Integración Web & APIs", note: "Conexión entre frontend, servidor, bases de datos y servicios externos." },
      { name: "Bots de Discord & Automatización", note: "Sincronización bidireccional de foros, catálogos y enrutamiento de pedidos." },
      { name: "Google Cloud · GitHub CI/CD", note: "Control de versiones, flujo de ramas y despliegue automático en producción." },
    ],
  },
  {
    id: "systems",
    index: "03",
    name: "Sistemas, Nativo & Gráficos",
    tagline: "Software nativo multiplataforma, traducción de APIs gráficas y diagnóstico de bajo nivel.",
    items: [
      { name: "C++20 (Win32 / COM)", note: "Sistemas de bajo nivel, Credential Providers COM, renderers y gestión de memoria." },
      { name: "Rust", note: "Daemons del sistema, criptografía, cargadores binarios, VFS y puentes FFI con C/C++." },
      { name: "Kotlin & Jetpack Compose", note: "Apps Android nativas con BiometricPrompt, Keystore StrongBox/TEE y UI declarativa." },
      { name: "Vulkan 1.3 (volk / VMA)", note: "Dynamic Rendering, gestión de memoria GPU y caché persistente de pipelines." },
      { name: "DirectX 12 (DXIL / HLSL)", note: "Agility SDK, SM 6.6, Mesh Shaders, ExecuteIndirect y validación D3D12." },
      { name: "Ingeniería Inversa & CMake / vcpkg", note: "Análisis de binarios, shaders RDNA2 y compilación reproducible." },
    ],
  },
  {
    id: "ai",
    index: "04",
    name: "IA & Flujo de Ingeniería",
    tagline: "Coordinación estructurada de agentes con trazabilidad y verificación.",
    items: [
      { name: "Orquestación de Agentes", note: "Dirección de agentes de programación sobre bases de código grandes." },
      { name: "Gobernanza & Contexto (AGENTS.md)", note: "Reglas explícitas, alcance acotado y estado vivo entre sesiones." },
      { name: "Workflows de Automatización", note: "Secuencias reproducibles para compilación, pruebas y mantenimiento." },
      { name: "Diagnóstico & Debugging", note: "Análisis de causa raíz, logs técnicos y documentación de bloqueos." },
      { name: "Revisión Humana (Human-in-the-loop)", note: "Verificación técnica y pruebas limpias antes de cada integración." },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "ovrd-deck-platform",
    index: "01",
    kicker: "Web Full Stack & Automatización",
    title: "OVRD-DECK — Plataforma Web Full Stack & Bot de Discord",
    status: "PRODUCCIÓN · REPO PRIVADO",
    summary:
      "Plataforma web en producción para mi marca y comunidad de modding 3D (365+ miembros). Usa foros de Discord como CMS gestionado por un bot propio que sincroniza automáticamente el catálogo de mods y DLCs hacia SQLite filtrando por la versión activa del juego, mientras enruta cotizaciones y pedidos desde la web hacia un canal privado en Discord. Desplegada en Google Cloud con despliegue automático desde GitHub.",
    points: [
      "Sincronización bidireccional con Discord: un bot propio lee los foros de Mods y DLCs, filtra por versión activa (v1.62) y mantiene actualizado el catálogo en SQLite.",
      "Gestión de pedidos integrada: el formulario de cotizaciones (/pedidos) envía solicitudes directamente a un canal privado de atención en Discord.",
      "Construida en TypeScript con renderizado SSR, feed de YouTube, encuestas, microinteracciones propias y CI/CD automático desde GitHub privado hacia Google Cloud.",
    ],
    tags: ["TypeScript", "SQLite", "Discord-Bot", "Google-Cloud", "CI/CD"],
    links: [
      {
        label: "Ver en producción",
        href: "https://ovrd-deck-prod.duckdns.org/",
      },
    ],
    visual: "ovrd",
  },
  {
    id: "vexunlock-biometric-suite",
    index: "02",
    kicker: "Software Comercial Multiplataforma",
    title: "VexUnlock — Desbloqueo Biométrico Windows 11 + Android",
    status: "RELEASE v1.0.0 · PRODUCTO PRIVADO",
    summary:
      "Software comercial multiplataforma en preparación para firma y lanzamiento (modelo de pago único, sin anuncios, sin suscripciones ni cuentas en la nube). Convierte Android en la llave biométrica de Windows 11 tanto en arranque en frío como en sesión bloqueada, además de control remoto y Wake-on-LAN. Implementa una arquitectura Zero-Knowledge Split Vault (AES-256-GCM, DPAPI SYSTEM, X25519 + HKDF-SHA256 y Android Keystore StrongBox/TEE) para que la contraseña de Windows nunca salga de la PC.",
    points: [
      "Arquitectura de 5 módulos bajo un protocolo v1.1 (18/18 vectores verificados): daemon LocalSystem en Rust, Credential Provider COM en C++20 para LogonUI.exe, app Android en Kotlin/Jetpack Compose, panel Tauri v2 + React/TS e instalador nativo atómico con rollback LIFO (sin NSIS ni PowerShell).",
      "Paridad en arranque en frío (CPUS_LOGON), desbloqueo manual (CPUS_UNLOCK_WORKSTATION), soporte multi-PC, Wake-on-LAN y vinculación por QR o enlace vexunlock://pair/v1.",
      "Release v1.0.0 validada en hardware real (Windows 11 + Android One UI) con 5 puertas automatizadas de compilación, pruebas y seguridad con 0 warnings; próxima etapa enfocada en firma Authenticode y publicación en Google Play.",
    ],
    tags: ["C++20", "Rust", "Kotlin", "Tauri", "TypeScript"],
    availabilityNote: "Próximamente en Windows & Google Play · Pago único",
    links: [
      {
        label: "Consultar disponibilidad ↓",
        href: "#contacto",
        external: false,
      },
    ],
    visual: "vexunlock",
    reverse: true,
  },
  {
    id: "rdna2-dx12-vulkan-translation",
    index: "03",
    kicker: "Sistemas & Gráficos (DX12 / Vulkan)",
    title: "Capa de Traducción D3D12.X / RDNA2 → DirectX 12 & Vulkan",
    status: "ACTIVO · v0.10-dx12",
    summary:
      "Investigación en ingeniería inversa para cargar y traducir en tiempo real llamadas gráficas y shaders RDNA2 de arquitectura de consola hacia Windows PC nativo. Evolucionó desde una primera rama en Vulkan 1.3 (congelada con post-mortem documentado en v0.8 tras diagnosticar un cuello de botella en compilación de PSOs) hacia un backend nativo en DirectX 12 con Agility SDK 618, SM 6.6 y recompilación binaria RDNA2 → IR SSA → HLSL → DXIL.",
    points: [
      "Lifter propio RDNA2 → DXIL / SPIR-V con soporte para Mesh Shaders, ExecuteIndirect y bindless SM 6.6.",
      "Reproducción Bink2 4K en tiempo real (~60 FPS), UI con alpha blending y renderizado 3D vivo con 0 errores D3D12 Debug.",
      "Tooling de pruebas automatizadas, inspección de frames y análisis de render graph desarrollado en Python.",
    ],
    tags: ["C++20", "DirectX12", "Vulkan1.3", "DXIL", "Python"],
    links: [
      {
        label: "Repo DirectX 12 (Activa)",
        href: "https://github.com/LuiSxMendoza/GTA-VI-PORT-DX12",
      },
      {
        label: "Repo Vulkan 1.3 (v0.8 Archivo)",
        href: "https://github.com/LuiSxMendoza/GTA-VI-PORT-VULKAN",
      },
    ],
    visual: "dx12",
  },
  {
    id: "yotei-vk-hybrid-runtime",
    index: "04",
    kicker: "Runtime Híbrido Rust + C++20",
    title: "yotei-vk — Runtime Híbrido Rust & C++20 / Vulkan 1.3",
    status: "EN DESARROLLO · pre-v0.07",
    summary:
      "Runtime experimental de portabilidad y compatibilidad para arquitectura PS5 en Windows x64. Combina un frontend gráfico nativo en C++20 (Vulkan 1.3, volk, VMA y Dynamic Rendering) con un núcleo en Rust unido mediante frontera FFI C (cbindgen) para el cargador ELF/SELF, VFS en solo lectura, HLE/LLE y traductor RDNA2 → SPIR-V 1.6.",
    points: [
      "Frontera FFI C plana entre Rust (yotei_core) y C++20 con propiedad estricta de memoria.",
      "Carga multimódulo (eboot.bin + libc.prx LLE), puente ABI Win64 <-> SysV, emulación TLS/FS y 25 módulos HLE sin fallbacks en arranque.",
      "Backend Vulkan 1.3 con volk, VMA y pipeline cache persistente en disco (YVKC) en 3 etapas.",
    ],
    tags: ["Rust", "C++20", "Vulkan1.3", "VMA", "FFI"],
    links: [
      {
        label: "Repositorio GitHub",
        href: "https://github.com/LuiSxMendoza/Ghost-of-Yotei-Rust-C-20-Vulkan-1.3-VMA",
      },
    ],
    visual: "hybrid",
    reverse: true,
  },
];
