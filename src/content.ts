export type Lang = 'en' | 'ca' | 'es'

export const LANGS: Lang[] = ['en', 'ca', 'es']
export const GITHUB = 'https://github.com/joelng25'
export const LINKEDIN = 'https://www.linkedin.com/in/joel-novio'

export type Copy = Record<
  | 'skipToContent'
  | 'language'
  | 'openSource'
  | 'prStatus'
  | 'verifiedOn'
  | 'cv'
  | 'statement'
  | 'findOutMore'
  | 'getInTouch'
  | 'bio'
  | 'selectedWork'
  | 'live'
  | 'code'
  | 'demo'
  | 'theme'
  | 'sound'
  | 'light'
  | 'dark'
  | 'about'
  | 'aboutText'
  | 'contact'
  | 'basedIn'
  | 'role',
  string
>

export type Project = {
  name: string
  repo: string
  year: string
  desc: Record<Lang, string>
  tags: string[]
  demo?: string
  extra?: { label: string; href: string }
}

export const copy: Record<Lang, Copy> = {
  en: {
    skipToContent: `Skip to content`,
    language: `Language`,
    openSource: `Open source`,
    prStatus: `PR status`,
    verifiedOn: `Status verified on`,
    cv: `Download CV`,
    statement: `Fourth-year Computer Engineering student at FIB–UPC, specialising in Software Engineering. Seeking a technical internship: 20–25 hours/week in Barcelona or Badalona.`,
    findOutMore: `Find out more`,
    getInTouch: `Get in touch`,
    bio: `Computer Engineering student at UPC, Barcelona. I design and build tools with C++, Python and the web.`,
    selectedWork: `Selected work`,
    live: `live`,
    code: `code`,
    demo: `demo`,
    theme: `Theme`,
    sound: `Sound`,
    light: `light`,
    dark: `dark`,
    about: `About`,
    aboutText: `I'm Joel, a fourth-year Computer Engineering student at FIB–UPC, specialising in Software Engineering. I contribute to Material UI and WinUtil and have published a Chrome extension. My projects include web interfaces, APIs, browser extensions and desktop and command-line tools, using React, TypeScript, C++ and Python. I am open to different technical roles where I can contribute and keep learning.`,
    contact: `Contact`,
    basedIn: `Barcelona / Badalona`,
    role: `Computer Engineering · FIB–UPC`,
  },
  ca: {
    skipToContent: `Salta al contingut`,
    language: `Idioma`,
    openSource: `Open source`,
    prStatus: `Estat de la PR`,
    verifiedOn: `Estat verificat el`,
    cv: `Descarrega el CV`,
    statement: `Estudiant de 4t d’Enginyeria Informàtica a la FIB–UPC, menció Enginyeria del Software. Busco pràctiques tècniques: 20–25 h/setmana a Barcelona o Badalona.`,
    findOutMore: `Descobreix més`,
    getInTouch: `Contacta'm`,
    bio: `Estudiant d'Enginyeria Informàtica a la UPC, Barcelona. Dissenyo i construeixo eines amb C++, Python i el web.`,
    selectedWork: `Projectes seleccionats`,
    live: `en directe`,
    code: `codi`,
    demo: `demo`,
    theme: `Tema`,
    sound: `So`,
    light: `clar`,
    dark: `fosc`,
    about: `Sobre mi`,
    aboutText: `Sóc en Joel, estudiant de 4t d’Enginyeria Informàtica a la FIB–UPC, menció Enginyeria del Software. Contribueixo a Material UI i WinUtil i he publicat una extensió de Chrome. Els meus projectes inclouen interfícies web, API, extensions de navegador i eines d’escriptori i terminal amb React, TypeScript, C++ i Python. Estic obert a diferents rols tècnics on pugui aportar i continuar aprenent.`,
    contact: `Contacte`,
    basedIn: `Barcelona / Badalona`,
    role: `Enginyeria Informàtica · FIB–UPC`,
  },
  es: {
    skipToContent: `Saltar al contenido`,
    language: `Idioma`,
    openSource: `Open source`,
    prStatus: `Estado de la PR`,
    verifiedOn: `Estado verificado el`,
    cv: `Descargar CV`,
    statement: `Estudiante de 4.º de Ingeniería Informática en la FIB–UPC, mención Ingeniería del Software. Busco prácticas técnicas: 20–25 h/semana en Barcelona o Badalona.`,
    findOutMore: `Descubre más`,
    getInTouch: `Contáctame`,
    bio: `Estudiante de Ingeniería Informática en la UPC, Barcelona. Diseño y construyo herramientas en C++, Python y la web.`,
    selectedWork: `Proyectos seleccionados`,
    live: `en vivo`,
    code: `código`,
    demo: `demo`,
    theme: `Tema`,
    sound: `Sonido`,
    light: `claro`,
    dark: `oscuro`,
    about: `Sobre mí`,
    aboutText: `Soy Joel, estudiante de 4.º de Ingeniería Informática en la FIB–UPC, mención Ingeniería del Software. Contribuyo a Material UI y WinUtil y he publicado una extensión de Chrome. Mis proyectos incluyen interfaces web, API, extensiones de navegador y herramientas de escritorio y terminal con React, TypeScript, C++ y Python. Estoy abierto a distintos roles técnicos donde pueda aportar y seguir aprendiendo.`,
    contact: `Contacto`,
    basedIn: `Barcelona / Badalona`,
    role: `Ingeniería Informática · FIB–UPC`,
  },
}

export const projects: Project[] = [
  {
    name: `Pulso Ciudadano`,
    repo: `pulso-ciudadano`,
    year: `2026`,
    desc: {
      en: `Live electoral opinion poll where visitors vote for a candidate and see updated results.`,
      ca: `Sondeig d'opinió electoral en directe on els visitants voten una candidatura i veuen els resultats actualitzats.`,
      es: `Sondeo de opinión electoral en directo donde los visitantes votan una candidatura y ven los resultados actualizados.`,
    },
    tags: [`React`, `TypeScript`, `Vercel`],
    demo: `https://pulso-ciudadano-green.vercel.app`,
  },
  {
    name: `Task Tracker`,
    repo: `Task-Tracker`,
    year: `2026`,
    desc: {
      en: `Full-stack task manager: C++ REST API and React + Vite frontend. Docker, CI and deployed on Render.`,
      ca: `Gestor de tasques full-stack: API REST en C++ i frontend en React + Vite. Docker, CI i desplegat a Render.`,
      es: `Gestor de tareas full-stack: API REST en C++ y frontend en React + Vite. Docker, CI y desplegado en Render.`,
    },
    tags: [`C++`, `React`, `TypeScript`, `Docker`],
    demo: `https://task-tracker-web-4uqz.onrender.com`,
  },
  {
    name: `Lingua Check`,
    repo: `lingua-check`,
    year: `2026`,
    desc: {
      en: `Chrome extension for real-time spelling and grammar checking on websites, powered by the LanguageTool API.`,
      ca: `Extensió de Chrome per revisar l'ortografia i la gramàtica en temps real als webs amb l'API de LanguageTool.`,
      es: `Extensión de Chrome para revisar ortografía y gramática en tiempo real en páginas web con la API de LanguageTool.`,
    },
    tags: [`TypeScript`, `Chrome Extension`, `LanguageTool`],
  },
  {
    name: `YouTube Remaining Time`,
    repo: `youtube-remaining-time-speed`,
    year: `2025`,
    desc: {
      en: `Published Chrome extension that adjusts YouTube's elapsed, total and remaining time to the playback speed.`,
      ca: `Extensió de Chrome publicada que ajusta el temps transcorregut, total i restant de YouTube a la velocitat de reproducció.`,
      es: `Extensión de Chrome publicada que ajusta el tiempo transcurrido, total y restante de YouTube a la velocidad de reproducción.`,
    },
    tags: [`JavaScript`, `Chrome Extension`],
    extra: {
      label: `Chrome Web Store`,
      href: `https://chromewebstore.google.com/detail/youtube-remaining-time-sp/aeiiffihjecajlabfllkkoenldfnamha`,
    },
  },
  {
    name: `Task Tracker CLI`,
    repo: `Task-Tracker-CLI`,
    year: `2025`,
    desc: {
      en: `Terminal task manager with JSON persistence and GoogleTest tests.`,
      ca: `Gestor de tasques per terminal amb persistència en JSON i tests amb GoogleTest.`,
      es: `Gestor de tareas desde la terminal con persistencia en JSON y tests con GoogleTest.`,
    },
    tags: [`C++`, `GoogleTest`, `Make`],
    extra: {
      label: `release v2.2.0`,
      href: `${GITHUB}/Task-Tracker-CLI/releases/tag/v2.2.0`,
    },
  },
  {
    name: `Basic Calculator`,
    repo: `basic-calculator`,
    year: `2025`,
    desc: {
      en: `Desktop calculator built with Tkinter and a safe expression evaluator (no eval).`,
      ca: `Calculadora d'escriptori amb Tkinter i un avaluador d'expressions segur (sense eval).`,
      es: `Calculadora de escritorio con Tkinter y un evaluador seguro de expresiones (sin eval).`,
    },
    tags: [`Python`, `Tkinter`, `pytest`],
  },
  {
    name: `Number Guessing Game`,
    repo: `Number-Guessing-Game-CLI`,
    year: `2025`,
    desc: {
      en: `Terminal number guessing game with difficulty levels, hints and a high score.`,
      ca: `Joc d'endevinar números al terminal amb nivells de dificultat, pistes i rècord.`,
      es: `Juego de adivinar números en la terminal con niveles de dificultad, pistas y récord.`,
    },
    tags: [`C++`, `CLI`],
  },
]

export const stack = [`C++`, `Python`, `TypeScript`, `React`, `Vite`, `Docker`, `GitHub Actions`, `Linux`]
