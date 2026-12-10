export type NavItem = {
  id: string;
  label: string;
  index: string;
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
  links: Array<{ label: string; href: string | null }>;
  visual: "vulkan" | "agents" | "web";
  reverse?: boolean;
};

export const site = {
  name: "Juan Luis Martínez Mendoza",
  short: "LM",
  role: "Desarrollador Full Stack",
  // TODO: sustituye el correo de ejemplo por tu dirección real.
  email: "juanluis123ar@gmail.com",
  availability: "Disponible para proyectos selectos",
  socials: [
    // TODO: añade las URL reales de tus perfiles.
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

export const stackLayers: StackLayer[] = [
  {
    id: "frontend",
    index: "01",
    name: "Frontend & UI",
    tagline: "Interfaces rápidas, accesibles y mantenibles.",
    items: [
      { name: "JavaScript", note: "Lógica de interfaz y aplicaciones del lado cliente." },
      { name: "React", note: "Componentes y estado para producto web." },
      { name: "HTML5", note: "Estructura semántica y accesible." },
      { name: "CSS3 / SASS", note: "Sistemas visuales, layout y estilos mantenibles." },
      { name: "Tailwind CSS", note: "Implementación de UI por utilidades." },
      { name: "WordPress", note: "Temas y sitios gestionables por el cliente." },
    ],
  },
  {
    id: "backend",
    index: "02",
    name: "Backend & Datos",
    tagline: "Lógica de negocio, persistencia y operación.",
    items: [
      { name: "PHP", note: "Lógica de servidor y aplicaciones a medida." },
      { name: "MySQL", note: "Modelado, consultas y persistencia de datos." },
      { name: "WordPress", note: "CMS, contenidos, temas y extensiones." },
      { name: "WooCommerce", note: "Catálogo, carrito, checkout y operación de tienda." },
      { name: "Integración web", note: "Conexión entre frontend, CMS y servicios externos." },
    ],
  },
  {
    id: "systems",
    index: "03",
    name: "Sistemas & Gráficos",
    tagline: "Rendimiento explícito, de la CPU al frame.",
    items: [
      { name: "C++20", note: "Sistemas, tooling y experimentación de rendimiento." },
      { name: "Vulkan", note: "Pipeline gráfico, recursos GPU y sincronización." },
      { name: "Emulación", note: "Arquitectura y reproducción de comportamiento." },
      { name: "Rendimiento", note: "Frame budget, profiling y optimización." },
      { name: "Tooling", note: "Instrumentación y utilidades para diagnóstico técnico." },
    ],
  },
  {
    id: "ai",
    index: "04",
    name: "IA & Tooling",
    tagline: "Automatizar el ciclo, no el criterio.",
    items: [
      { name: "Orquestación de agentes", note: "Coordinación de agentes de código en tareas complejas." },
      { name: "Prompts estructurados", note: "Contexto, restricciones y criterios de aceptación." },
      { name: "Workflows", note: "Flujos reproducibles para el ciclo de desarrollo." },
      { name: "Automatización", note: "Tareas repetitivas fuera del camino crítico." },
      { name: "Revisión humana", note: "Puertas de control antes de integrar cambios." },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "vulkan-engine-lab",
    index: "01",
    kicker: "Flagship técnico",
    title: "Vulkan Engine Lab",
    status: "En desarrollo",
    summary:
      "Arquitectura experimental de un pipeline gráfico en C++20 y Vulkan: creación de dispositivos, render passes, sincronización CPU/GPU y tooling de diagnóstico. Un banco de pruebas para medir el coste real de cada decisión, no una demo de escaparate.",
    points: [
      "Gestión explícita de recursos y arquitectura de render.",
      "Sincronización y análisis de frame budget.",
      "Base para emulación, instrumentación y experimentos gráficos.",
    ],
    tags: ["C++20", "Vulkan", "Emulación", "Tooling"],
    links: [
      { label: "Enlace a GitHub", href: null },
      { label: "Demo / Caso de estudio", href: null },
    ],
    visual: "vulkan",
  },
  {
    id: "agent-workflow-system",
    index: "02",
    kicker: "IA & Workflow",
    title: "Agent Workflow System",
    status: "Sistema interno",
    summary:
      "Flujos y prompts estructurados para dirigir agentes de programación sobre proyectos complejos. Contratos de tarea, contexto acotado, criterios de aceptación y puntos de revisión humana antes de integrar cambios.",
    points: [
      "Contexto del proyecto delimitado por tarea y por archivo.",
      "Criterios verificables antes de ejecutar un parche.",
      "Revisión humana como puerta obligatoria de integración.",
    ],
    tags: ["Agentes", "Prompting", "Workflows", "Automatización"],
    links: [
      { label: "Enlace a GitHub", href: null },
      { label: "Demo / Caso de estudio", href: null },
    ],
    visual: "agents",
    reverse: true,
  },
  {
    id: "web-commerce-builds",
    index: "03",
    kicker: "Web & E-commerce",
    title: "Web & Commerce Builds",
    status: "Trabajo freelance",
    summary:
      "Sitios, aplicaciones y tiendas a medida para negocios reales. Catálogo, checkout, rendimiento y mantenimiento con PHP, JavaScript, MySQL, SASS y WooCommerce. Foco en claridad operativa y deuda técnica controlada.",
    points: [
      "Implementación full stack desde el brief hasta el despliegue.",
      "Catálogos y checkout orientados a la operación del negocio.",
      "Base mantenible: estilos, datos y contenidos separados.",
    ],
    tags: ["PHP", "JavaScript", "MySQL", "WooCommerce"],
    links: [
      { label: "Demo / Caso de estudio", href: null },
      { label: "Enlace a GitHub", href: null },
    ],
    visual: "web",
  },
];
