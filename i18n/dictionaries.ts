import type { Locale } from "./config";

// Textos fijos del sitio. Se escriben en "es"; TypeScript obliga a tener los mismos en "en".
const es = {
  meta: {
    title: "Kevin Parra | Desarrollador de Software",
    description:
      "Kevin Parra, desarrollador de software en Medellín: C#, TypeScript y Swift. Herramientas de automatización, aplicaciones web y móviles, y arquitectura mantenible.",
  },
  nav: {
    projects: "Proyectos",
    games: "Videojuegos",
    experience: "Experiencia",
    skills: "Habilidades",
    contact: "Contacto",
    cv: "Descargar CV",
    language: "Idioma",
    home: "Kevin Parra, inicio",
  },
  hero: {
    kicker: "Desarrollador de software · Medellín, Colombia",
    title: "Construyo software mantenible y herramientas que automatizan el trabajo.",
    lead:
      "Ingeniería de Sistemas en la Universidad Nacional y 2 años de experiencia profesional creando productos en C#. Diseño arquitecturas desacopladas, automatizo procesos que antes tomaban horas y desarrollo aplicaciones web y móviles con React, TypeScript y React Native.",
    primary: "Ver proyectos",
    secondary: "Descargar CV",
    available: "Abierto a nuevas oportunidades · remoto o híbrido",
  },
  stats: [
    { value: "2 años", label: "de experiencia profesional en desarrollo" },
    { value: "1 h → 3 min", label: "para publicar una versión, gracias a Despegue" },
    { value: "~11.000", label: "líneas de Swift en herramientas propias" },
    { value: "11", label: "juegos publicados o en desarrollo" },
  ],
  sections: {
    featured: { kicker: "01 · Proyectos destacados", title: "Herramientas que resuelven problemas reales" },
    more: { kicker: "02 · Web y móvil", title: "Aplicaciones web y móviles" },
    games: {
      kicker: "03 · Videojuegos",
      title: "Ingeniería detrás de los juegos",
      lead: "Los videojuegos son software exigente: tiempo real, estado complejo, varias plataformas y equipos multidisciplinarios. Así se ve ese trabajo desde la ingeniería.",
      all: "Ver todos mis juegos en kevinparra.dev",
    },
    experience: { kicker: "04 · Experiencia", title: "Dónde he trabajado" },
    skills: { kicker: "05 · Habilidades", title: "Con qué trabajo" },
    contact: {
      kicker: "06 · Contacto",
      title: "¿Hablamos?",
      lead: "Estoy buscando mi siguiente reto en desarrollo de software: web, móvil o backend. Escríbeme y te respondo pronto.",
      email: "Escríbeme",
    },
  },
  project: {
    problem: "El problema",
    solution: "La solución",
    result: "El resultado",
    highlights: "Detalles técnicos",
    code: "Ver código",
    store: "Ver en Steam",
    role: "Mi rol",
  },
  footer: {
    made: "Hecho con Next.js, React y TypeScript.",
    creative: "¿Quieres ver mi lado creativo? Visita mi portafolio de videojuegos",
  },
};

type Dictionary = typeof es;

const en: Dictionary = {
  meta: {
    title: "Kevin Parra | Software Developer",
    description:
      "Kevin Parra, software developer in Medellín, Colombia: C#, TypeScript and Swift. Automation tools, web and mobile apps, and maintainable architecture.",
  },
  nav: {
    projects: "Projects",
    games: "Games",
    experience: "Experience",
    skills: "Skills",
    contact: "Contact",
    cv: "Download CV",
    language: "Language",
    home: "Kevin Parra, home",
  },
  hero: {
    kicker: "Software developer · Medellín, Colombia",
    title: "I build maintainable software and tools that automate the work.",
    lead:
      "Systems Engineering at Universidad Nacional de Colombia and 2 years of professional experience building products in C#. I design decoupled architectures, automate processes that used to take hours, and build web and mobile apps with React, TypeScript and React Native.",
    primary: "See projects",
    secondary: "Download CV",
    available: "Open to new opportunities · remote or hybrid",
  },
  stats: [
    { value: "2 years", label: "of professional development experience" },
    { value: "1 h → 3 min", label: "to ship a release, thanks to Despegue" },
    { value: "~11,000", label: "lines of Swift in my own tools" },
    { value: "11", label: "games released or in development" },
  ],
  sections: {
    featured: { kicker: "01 · Featured projects", title: "Tools that solve real problems" },
    more: { kicker: "02 · Web & mobile", title: "Web and mobile apps" },
    games: {
      kicker: "03 · Games",
      title: "The engineering behind the games",
      lead: "Games are demanding software: real time, complex state, multiple platforms and multidisciplinary teams. This is what that work looks like from an engineering point of view.",
      all: "See all my games at kevinparra.dev",
    },
    experience: { kicker: "04 · Experience", title: "Where I've worked" },
    skills: { kicker: "05 · Skills", title: "What I work with" },
    contact: {
      kicker: "06 · Contact",
      title: "Let's talk",
      lead: "I'm looking for my next software development challenge: web, mobile or backend. Drop me a line and I'll get back to you soon.",
      email: "Email me",
    },
  },
  project: {
    problem: "The problem",
    solution: "The solution",
    result: "The result",
    highlights: "Technical details",
    code: "View code",
    store: "View on Steam",
    role: "My role",
  },
  footer: {
    made: "Built with Next.js, React and TypeScript.",
    creative: "Want to see my creative side? Visit my game portfolio",
  },
};

const dictionaries: Record<Locale, Dictionary> = { es, en };

export const getDictionary = (lang: Locale) => dictionaries[lang];
export type { Dictionary };
