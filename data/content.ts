import type { StaticImageData } from "next/image";
import type { Text } from "@/i18n/config";

import despegueMain from "@/public/img/despegue-main.png";
import despegueHistory from "@/public/img/despegue-history.png";
import farmageddonCover from "@/public/img/farmageddonP.webp";
import logicubesCover from "@/public/img/logicubesP.webp";
import sheetforgeApp from "@/public/img/sheetforge-app.png";
import sheetforgeUnity from "@/public/img/sheetforge-unity.png";

export const EMAIL = "santiagop.dev@gmail.com";
export const GITHUB = "https://github.com/KevinParraDev";
export const LINKEDIN = "https://www.linkedin.com/in/kevin-santiago-parra/";
export const GAME_PORTFOLIO = "https://www.kevinparra.dev";
export const CV_URL = { es: "/cv/Kevin_Parra_CV_ES.pdf", en: "/cv/Kevin_Parra_CV_EN.pdf" };

/** sheet: se muestra pixelada sobre un fondo de cuadros, como un PNG con transparencia. */
export type Shot = { src: StaticImageData; alt: Text; sheet?: boolean };

/** Proyecto destacado, contado como caso: problema → solución → resultado. */
export type CaseStudy = {
  slug: string;
  name: string;
  tagline: Text;
  year: string;
  stack: string[];
  repo?: string;
  problem: Text;
  solution: Text;
  result: Text;
  highlights: Text[];
  shots: Shot[];
  /** Comando de ejemplo para mostrar en la terminal del proyecto. */
  terminal?: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "despegue",
    name: "Despegue",
    tagline: {
      es: "Compilación y despliegue de juegos de Unity con un clic",
      en: "One-click build and deployment for Unity games",
    },
    year: "2026",
    stack: ["Swift", "SwiftUI", "Bash", "Git", "CLI", "Webhooks"],
    repo: "https://github.com/KevinParraDev/Despegue",
    problem: {
      es: "Publicar una versión de un juego era un proceso manual de 1 a 1,5 horas: compilar cada plataforma por separado, revisar carpetas, escribir los scripts de SteamPipe, subir con steamcmd desde la terminal, atender Steam Guard y redactar las notas de la versión. Cada paso era una oportunidad de error.",
      en: "Shipping a game release was a manual process of 1 to 1.5 hours: building each platform separately, checking folders, writing SteamPipe scripts, uploading with steamcmd from the terminal, handling Steam Guard and writing the release notes. Every step was a chance to make a mistake.",
    },
    solution: {
      es: "Una app de escritorio para macOS que orquesta todo el pipeline: compila el proyecto de Unity en modo batch para Windows, macOS, Linux, Android e iOS, detecta las compilaciones, genera los scripts, sube a Steam e instala la app en el teléfono conectado.",
      en: "A macOS desktop app that orchestrates the whole pipeline: it builds the Unity project in batch mode for Windows, macOS, Linux, Android and iOS, detects the builds, generates the scripts, uploads to Steam and installs the app on the connected phone.",
    },
    result: {
      es: "Publicar una versión pasó de 1–1,5 horas a unos 3 minutos, con menos errores y un historial de cada subida.",
      en: "Shipping a release went from 1–1.5 hours to about 3 minutes, with fewer mistakes and a history of every upload.",
    },
    highlights: [
      {
        es: "Orquesta procesos externos (steamcmd en un pseudo-terminal, adb, xcodebuild, devicectl) e interpreta su salida en tiempo real para mostrar fases, progreso y errores.",
        en: "Orchestrates external processes (steamcmd on a pseudo-terminal, adb, xcodebuild, devicectl) and parses their output in real time to show phases, progress and errors.",
      },
      {
        es: "Resuelve la autenticación de Steam Guard desde la interfaz; las contraseñas se guardan en el Llavero de macOS y nunca van en los argumentos ni en los registros.",
        en: "Handles Steam Guard authentication from the UI; passwords live in the macOS Keychain and never appear in arguments or logs.",
      },
      {
        es: "Genera las notas de versión a partir de los commits de Git y de un changelog en Markdown, y las publica en Discord por webhook.",
        en: "Generates release notes from Git commits and a Markdown changelog, and posts them to Discord through a webhook.",
      },
      {
        es: "Arquitectura en capas: un núcleo sin interfaz que usan tanto la app como una CLI de verificación con dobles de prueba (steamcmd y Unity falsos).",
        en: "Layered architecture: a UI-free core shared by the app and a verification CLI with test doubles (fake steamcmd and Unity).",
      },
      {
        es: "Deja el proyecto de Unity exactamente como estaba: respalda y restaura su configuración alrededor de cada compilación.",
        en: "Leaves the Unity project exactly as it was: it backs up and restores its settings around every build.",
      },
    ],
    shots: [
      {
        src: despegueMain,
        alt: {
          es: "Pantalla principal de Despegue con un juego de ejemplo: depots de Windows y macOS y la lista de versiones",
          en: "Despegue main screen with a sample game: Windows and macOS depots and the list of versions",
        },
      },
      {
        src: despegueHistory,
        alt: {
          es: "Historial de subidas a Steam en Despegue, con el BuildID de cada una",
          en: "Despegue's Steam upload history, with the BuildID of each upload",
        },
      },
    ],
  },
  {
    slug: "sheetforge",
    name: "SheetForge",
    tagline: {
      es: "Procesamiento automático de assets para Unity",
      en: "Automatic asset processing for Unity",
    },
    year: "2026",
    stack: ["Swift", "SwiftUI", "C#", "CLI", "Unity Editor"],
    repo: "https://github.com/KevinParraDev/SheetForge",
    problem: {
      es: "Cada animación llegaba como decenas de imágenes sueltas. Había que armar el spritesheet a mano en otro programa y luego cortarlo en Unity sprite por sprite, configurando pivote, resolución y compresión. Y al cambiar el arte, las referencias de las animaciones se rompían.",
      en: "Every animation arrived as dozens of loose images. The spritesheet had to be assembled by hand in another program and then sliced in Unity sprite by sprite, setting pivot, resolution and compression. And whenever the art changed, animation references broke.",
    },
    solution: {
      es: "Una app de macOS (y su CLI) que recibe un zip, una carpeta o imágenes sueltas, deja ajustar distribución, tamaño y pivote mientras se ve la animación, y genera el spritesheet optimizado. Con un clic lo guarda en el proyecto, y un importador para el editor de Unity lo corta y configura solo.",
      en: "A macOS app (and its CLI) that takes a zip, a folder or loose images, lets you adjust layout, size and pivot while watching the animation, and produces an optimized spritesheet. One click saves it into the project, and a Unity Editor importer slices and configures it automatically.",
    },
    result: {
      es: "Pasar de los frames del artista a una animación lista en Unity toma segundos, y reexportar no rompe las referencias existentes.",
      en: "Going from the artist's frames to a ready-to-use animation in Unity takes seconds, and re-exporting doesn't break existing references.",
    },
    highlights: [
      {
        es: "Empaquetado con el algoritmo MaxRects o en cuadrícula, recorte de transparencia por frame o común, lienzo en potencias de 2 y cálculo de pivotes.",
        en: "Packing with the MaxRects algorithm or a grid, per-frame or shared transparency trimming, power-of-two canvas and pivot calculation.",
      },
      {
        es: "Guarda los metadatos en JSON dentro de un bloque propio del PNG (con su CRC32), invisible para los visores de imágenes.",
        en: "Stores the metadata as JSON inside a custom PNG chunk (with its CRC32), invisible to image viewers.",
      },
      {
        es: "Un AssetPostprocessor en C# lee ese bloque y aplica el corte en Unity; los sprites conservan su ID por nombre, así que animaciones y prefabs siguen funcionando.",
        en: "A C# AssetPostprocessor reads that chunk and applies the slicing in Unity; sprites keep their ID by name, so animations and prefabs keep working.",
      },
      {
        es: "Vista previa de la animación con el pivote elegido antes de exportar: fps ajustables, frame por frame, ping-pong y papel cebolla.",
        en: "Animation preview with the chosen pivot before exporting: adjustable fps, frame-by-frame stepping, ping-pong and onion skin.",
      },
      {
        es: "La misma lógica funciona desde la interfaz y desde la terminal, para integrarla en scripts.",
        en: "The same logic works from the UI and from the terminal, so it can be scripted.",
      },
    ],
    shots: [
      {
        src: sheetforgeApp,
        alt: {
          es: "SheetForge con una explosión de 10 frames abierta desde un zip: empaquetado con recorte, pivote personalizado, vista previa de la animación y exportación al proyecto de Unity",
          en: "SheetForge with a 10-frame explosion opened from a zip: packed with trimming, custom pivot, animation preview and export to the Unity project",
        },
      },
      {
        src: sheetforgeUnity,
        alt: {
          es: "El spritesheet generado con los cortes y pivotes guardados en el PNG, y los 10 sprites como quedan en Unity",
          en: "The generated spritesheet with the slices and pivots stored in the PNG, and the 10 sprites as they end up in Unity",
        },
      },
    ],
    terminal: [
      "$ SheetForge pack Explotion.zip --out Assets/Art --layout packed --trim frame --pivot 0.505,0.21",
      "Creado Assets/Art/Explotion.png",
      "1312x1263, 10 frames, 79% ocupado",
      "$ SheetForge inspect Assets/Art/Explotion.png",
      '{"generator":"SheetForge","name":"Explotion","width":1312,"height":1263,"ppu":100,',
      ' "frames":[{"name":"Explotion_0","x":1148,"y":1141,"w":88,"h":122,"px":0.506,"py":0.488}, …]}',
    ],
  },
];

/** Proyectos web y móviles, más cortos. */
export type AppProject = {
  name: string;
  kind: Text;
  year: string;
  stack: string[];
  repo?: string;
  team?: Text;
  description: Text;
  role: Text;
};

export const apps: AppProject[] = [
  {
    name: "Bazar N Sanity",
    kind: { es: "Aplicación web full stack", en: "Full-stack web app" },
    year: "2025",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express"],
    repo: "https://github.com/KevinParraDev/bazar-n-sanity",
    team: { es: "Equipo de 4", en: "Team of 4" },
    description: {
      es: "Aplicación web con registro e inicio de sesión, exploración de mundos, minijuegos, sistema de recompensas y personalización del perfil.",
      en: "Web app with sign-up and login, world exploration, mini-games, a rewards system and profile customization.",
    },
    role: {
      es: "Frontend en React y TypeScript (rutas, contexto, hooks), API en Node/Express con autenticación y los minijuegos web.",
      en: "React and TypeScript frontend (routing, context, hooks), Node/Express API with authentication, and the web mini-games.",
    },
  },
  {
    name: "Hablemos",
    kind: { es: "App móvil de accesibilidad", en: "Accessibility mobile app" },
    year: "2025",
    stack: ["React Native", "Expo", "Firebase", "REST API", "MediaPipe"],
    repo: "https://github.com/KevinParraDev/hablemos",
    description: {
      es: "Traduce la Lengua de Señas Colombiana al español y al revés: reconoce señas con la cámara, convierte voz a texto y texto a voz, e incluye un diccionario de señas.",
      en: "Translates Colombian Sign Language to Spanish and back: it recognizes signs with the camera, converts speech to text and text to speech, and includes a sign dictionary.",
    },
    role: {
      es: "Desarrollé la app móvil: cámara en tiempo real con seguimiento de manos conectada a una API REST que clasifica las señas, voz, diccionario y compartir.",
      en: "I built the mobile app: real-time camera with hand tracking connected to a REST API that classifies the signs, speech, dictionary and sharing.",
    },
  },
];

/** Juegos contados desde la ingeniería. */
export type GameCase = {
  name: string;
  kind: Text;
  cover: StaticImageData;
  store: string;
  platforms: string;
  role: Text;
  points: Text[];
};

export const games: GameCase[] = [
  {
    name: "Farmageddon",
    kind: { es: "Roguelike cooperativo · demo en Steam", en: "Co-op roguelike · demo on Steam" },
    cover: farmageddonCover,
    store: "https://store.steampowered.com/app/3922300/Farmageddon/",
    platforms: "PC · Steam",
    role: { es: "Desarrollador principal · equipo de 7", en: "Lead developer · team of 7" },
    points: [
      {
        es: "Arquitectura MVC con comunicación por eventos, configuración basada en datos e inyección de dependencias: el contenido nuevo se agrega como datos, no como código.",
        en: "MVC architecture with event-based communication, data-driven configuration and dependency injection: new content is added as data, not code.",
      },
      {
        es: "Sistemas de habilidades, oleadas, IA con pathfinding, progresión, tienda, inventario y guardado de datos.",
        en: "Ability, wave, pathfinding AI, progression, shop, inventory and save systems.",
      },
      {
        es: "Multijugador local de hasta 4 jugadores con gamepad, máquinas de estado y localización (i18n).",
        en: "Local multiplayer for up to 4 players with gamepads, state machines and localization (i18n).",
      },
      {
        es: "Ganador de financiación en Crea Digital 2025.",
        en: "Won funding in Crea Digital 2025.",
      },
    ],
  },
  {
    name: "Logicubes",
    kind: { es: "Aventura de puzles · publicado en 2023", en: "Puzzle adventure · released in 2023" },
    cover: logicubesCover,
    store: "https://store.steampowered.com/app/1856120/Logicubes/",
    platforms: "Steam · Google Play · App Store",
    role: { es: "Desarrollo y ports", en: "Development and porting" },
    points: [
      {
        es: "Integración de logros y guardado en la nube con los SDK de Steam, Google Play y App Store.",
        en: "Integrated achievements and cloud saves with the Steam, Google Play and App Store SDKs.",
      },
      {
        es: "Corrección de errores y pulido de un producto ya publicado en varias tiendas.",
        en: "Bug fixing and polish on a product already live in several stores.",
      },
    ],
  },
];

export type Job = { role: Text; company: string; period: string; points: Text[] };

export const experience: Job[] = [
  {
    role: "Gameplay Developer",
    company: "Indie Level Studio",
    period: "08/2025 – 12/2026",
    points: [
      {
        es: "Desarrollador principal de Farmageddon: arquitectura, sistemas centrales, multijugador local y localización, en un equipo de 7 personas con Git.",
        en: "Lead developer of Farmageddon: architecture, core systems, local multiplayer and localization, in a 7-person team using Git.",
      },
      {
        es: "Ports de logros y guardado en la nube de Logicubes a Steam, Google Play y App Store.",
        en: "Ported Logicubes' achievements and cloud saves to Steam, Google Play and the App Store.",
      },
      {
        es: "Creé herramientas internas (Despegue y SheetForge) para automatizar la compilación, la publicación y el manejo de assets.",
        en: "Built internal tools (Despegue and SheetForge) to automate building, publishing and asset handling.",
      },
    ],
  },
  {
    role: { es: "Game Developer (Practicante)", en: "Game Developer (Intern)" },
    company: "Indie Level Studio",
    period: "02/2025 – 08/2025",
    points: [
      {
        es: "Mecánicas y sistemas base de Farmageddon, diseño técnico y estructura del proyecto, integración de arte y pruebas.",
        en: "Farmageddon's core mechanics and systems, technical design and project structure, art integration and testing.",
      },
    ],
  },
  {
    role: { es: "Monitor académico", en: "Teaching assistant" },
    company: "Universidad Nacional de Colombia",
    period: "01/2024 – 03/2025",
    points: [
      {
        es: "Asesoría técnica en Unity, Unreal Engine 5 y Blender para los cursos de Creación de Videojuegos y Creación Multimedia.",
        en: "Technical support in Unity, Unreal Engine 5 and Blender for the Game Creation and Multimedia Creation courses.",
      },
    ],
  },
];

export const education = {
  degree: { es: "Ingeniería de Sistemas e Informática", en: "Systems and Computer Engineering" } as Text,
  school: "Universidad Nacional de Colombia, Medellín",
  period: "2020 – 2025",
};

export const skills: { group: Text; items: Text[] }[] = [
  { group: { es: "Lenguajes", en: "Languages" }, items: ["C#", "Java", "TypeScript", "JavaScript", "Swift", "HTML", "CSS"] },
  {
    group: { es: "Frontend y móvil", en: "Frontend & mobile" },
    items: ["React", "Next.js", "React Native", "Expo", "Tailwind CSS", "SwiftUI"],
  },
  {
    group: { es: "Backend y datos", en: "Backend & data" },
    items: ["Node.js", "Express", { es: "APIs REST", en: "REST APIs" }, "MySQL", "Firebase", "Webhooks"],
  },
  {
    group: { es: "Arquitectura", en: "Architecture" },
    items: [
      { es: "POO", en: "OOP" },
      "SOLID",
      "MVC",
      { es: "Arquitectura por eventos", en: "Event-driven" },
      { es: "Inyección de dependencias", en: "Dependency injection" },
      { es: "Máquinas de estado", en: "State machines" },
    ],
  },
  {
    group: { es: "Herramientas", en: "Tools" },
    items: ["Git", "GitHub", "Vercel", "Unity", "Xcode", "Bash / CLI", "Claude Code"],
  },
];

export const languages: Text[] = [
  { es: "Español — nativo", en: "Spanish — native" },
  { es: "Inglés — B1", en: "English — B1" },
];
