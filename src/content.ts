export type Lang = 'en' | 'ca' | 'es'

export const LANGS: Lang[] = ['en', 'ca', 'es']
export const DEFAULT_LANG: Lang = 'ca'
export function resolveLanguage(value: string | null): Lang {
  return LANGS.find((lang) => lang === value) ?? DEFAULT_LANG
}
export const GITHUB = 'https://github.com/joelng25'
export const LINKEDIN = 'https://www.linkedin.com/in/joel-novio'

export type Copy = Record<
  | 'skipToContent'
  | 'language'
  | 'openSource'
  | 'blog'
  | 'blogIntro'
  | 'draft'
  | 'prStatus'
  | 'verifiedOn'
  | 'pageTitle'
  | 'metaDescription'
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
    blog: `Blog`,
    blogIntro: `Short technical notes on how I built my projects.`,
    draft: `Draft`,
    prStatus: `PR status`,
    verifiedOn: `Status verified on`,
    pageTitle: `Joel Novio Garcia — Computer Engineering · FIB–UPC`,
    metaDescription: `Fourth-year FIB–UPC Computer Engineering student, Software Engineering specialisation. Seeking a technical internship: 20–25 hours/week in Barcelona or Badalona.`,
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
    aboutText: `I'm Joel, a fourth-year Computer Engineering student at FIB–UPC, specialising in Software Engineering. I have contributed to Material UI and published a Chrome extension. My projects include web interfaces, APIs, browser extensions and desktop and command-line tools, using React, TypeScript, C++ and Python. I am open to different technical roles where I can contribute and keep learning.`,
    contact: `Contact`,
    basedIn: `Barcelona / Badalona`,
    role: `Computer Engineering · FIB–UPC`,
  },
  ca: {
    skipToContent: `Salta al contingut`,
    language: `Idioma`,
    openSource: `Open source`,
    blog: `Blog`,
    blogIntro: `Notes tècniques curtes sobre com he construït els meus projectes.`,
    draft: `Esborrany`,
    prStatus: `Estat de la PR`,
    verifiedOn: `Estat verificat el`,
    pageTitle: `Joel Novio Garcia — Enginyeria Informàtica · FIB–UPC`,
    metaDescription: `Estudiant de 4t d’Enginyeria Informàtica a la FIB–UPC, menció Enginyeria del Software. Busco pràctiques tècniques: 20–25 h/setmana a Barcelona o Badalona.`,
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
    aboutText: `Sóc en Joel, estudiant de 4t d’Enginyeria Informàtica a la FIB–UPC, menció Enginyeria del Software. He contribuït a Material UI i he publicat una extensió de Chrome. Els meus projectes inclouen interfícies web, API, extensions de navegador i eines d’escriptori i terminal amb React, TypeScript, C++ i Python. Estic obert a diferents rols tècnics on pugui aportar i continuar aprenent.`,
    contact: `Contacte`,
    basedIn: `Barcelona / Badalona`,
    role: `Enginyeria Informàtica · FIB–UPC`,
  },
  es: {
    skipToContent: `Saltar al contenido`,
    language: `Idioma`,
    openSource: `Open source`,
    blog: `Blog`,
    blogIntro: `Notas técnicas cortas sobre cómo he construido mis proyectos.`,
    draft: `Borrador`,
    prStatus: `Estado de la PR`,
    verifiedOn: `Estado verificado el`,
    pageTitle: `Joel Novio Garcia — Ingeniería Informática · FIB–UPC`,
    metaDescription: `Estudiante de 4.º de Ingeniería Informática en la FIB–UPC, mención Ingeniería del Software. Busco prácticas técnicas: 20–25 h/semana en Barcelona o Badalona.`,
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
    aboutText: `Soy Joel, estudiante de 4.º de Ingeniería Informática en la FIB–UPC, mención Ingeniería del Software. He contribuido a Material UI y he publicado una extensión de Chrome. Mis proyectos incluyen interfaces web, API, extensiones de navegador y herramientas de escritorio y terminal con React, TypeScript, C++ y Python. Estoy abierto a distintos roles técnicos donde pueda aportar y seguir aprendiendo.`,
    contact: `Contacto`,
    basedIn: `Barcelona / Badalona`,
    role: `Ingeniería Informática · FIB–UPC`,
  },
}

export const projects: Project[] = [
  {
    name: `Pulso Ciudadano`,
    repo: `pulso-ciudadano`,
    desc: {
      en: `Explore an independent electoral opinion poll through public aggregate results and a map. Voting requires a verified account; this is not an official election.`,
      ca: `Consulta un sondeig electoral independent amb resultats agregats públics i un mapa. Per votar cal un compte verificat; no és una elecció oficial.`,
      es: `Consulta un sondeo electoral independiente con resultados agregados públicos y un mapa. Para votar hace falta una cuenta verificada; no es una elección oficial.`,
    },
    tags: [`React`, `JavaScript`, `Supabase`, `PostgreSQL`, `Vercel`],
    demo: `https://pulso-ciudadano-green.vercel.app`,
  },
  {
    name: `Task Tracker`,
    repo: `Task-Tracker`,
    desc: {
      en: `Organise tasks and filter them by status on a React board backed by a C++ REST API. Includes JSON persistence, tests, Docker and CI.`,
      ca: `Organitza tasques i filtra-les per estat en un tauler React amb API REST en C++. Inclou persistència JSON, tests, Docker i CI.`,
      es: `Organiza tareas y fíltralas por estado en un tablero React con API REST en C++. Incluye persistencia JSON, tests, Docker y CI.`,
    },
    tags: [`C++`, `React`, `TypeScript`, `Docker`],
    demo: `https://task-tracker-web-4uqz.onrender.com`,
  },
  {
    name: `Lingua Check`,
    repo: `lingua-check`,
    desc: {
      en: `Local spelling checks in Catalan, Spanish and US English while typing on websites, with inline suggestions and per-site controls. Checked text stays in the browser.`,
      ca: `Correcció ortogràfica local en català, castellà i anglès mentre escrius als webs, amb suggeriments i controls per lloc web. El text no surt del navegador.`,
      es: `Corrección ortográfica local en catalán, español e inglés mientras escribes en la web, con sugerencias y controles por sitio. El texto no sale del navegador.`,
    },
    tags: [`TypeScript`, `Chrome Extension`, `Typo.js`],
    extra: {
      label: `Chrome Web Store`,
      href: `https://chromewebstore.google.com/detail/ilnfihdofkglcdhehhkffafmamjebjoa`,
    },
  },
  {
    name: `YouTube Remaining Time (Speed)`,
    repo: `youtube-remaining-time-speed`,
    desc: {
      en: `See how long a YouTube video will take at your playback speed. This published Chrome extension adjusts elapsed, total and remaining time locally.`,
      ca: `Consulta quant trigaràs a veure un vídeo de YouTube a la velocitat escollida. Aquesta extensió de Chrome publicada ajusta localment el temps transcorregut, total i restant.`,
      es: `Consulta cuánto tardarás en ver un vídeo de YouTube a la velocidad elegida. Esta extensión de Chrome publicada ajusta localmente el tiempo transcurrido, total y restante.`,
    },
    tags: [`JavaScript`, `Chrome Extension`],
    extra: {
      label: `Chrome Web Store`,
      href: `https://chromewebstore.google.com/detail/youtube-remaining-time-sp/aeiiffihjecajlabfllkkoenldfnamha`,
    },
  },
  {
    name: `Aprueba-DBD`,
    repo: `Aprueba-DBD`,
    desc: {
      ca: `Repassa Disseny de Bases de Dades amb tests per tema i progrés desat al navegador. Fork de HugoNienhausen amb millores de validació i actualització de preguntes sense perdre l'historial.`,
      en: `Revise database design with topic quizzes and progress saved in your browser. A fork of HugoNienhausen's app with improved validation and question updates that preserve answer history.`,
      es: `Repasa Diseño de Bases de Datos con tests por tema y progreso guardado en el navegador. Fork de HugoNienhausen con mejoras de validación y actualización de preguntas sin perder el historial.`,
    },
    tags: [`React`, `TypeScript`, `Vite`, `sql.js`, `Python`],
    demo: `https://aprueba-dbd-nine.vercel.app`,
    extra: {
      label: `Original`,
      href: `https://github.com/HugoNienhausen/Aprueba-DBD`,
    },
  },
  {
    name: `Task Tracker CLI`,
    repo: `Task-Tracker-CLI`,
    desc: {
      en: `Manage tasks from the terminal: add, edit and filter by status, with JSON persistence and GoogleTest tests.`,
      ca: `Gestiona tasques des del terminal: afegeix-les, edita-les i filtra-les per estat, amb persistència JSON i tests amb GoogleTest.`,
      es: `Gestiona tareas desde el terminal: añádelas, edítalas y fíltralas por estado, con persistencia JSON y tests con GoogleTest.`,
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
    desc: {
      en: `Calculate arithmetic expressions with operator precedence in a desktop interface. Uses an AST parser instead of eval and handles invalid input and division by zero.`,
      ca: `Calcula expressions aritmètiques amb precedència d'operadors en una interfície d'escriptori. Utilitza un parser AST en lloc d'eval i gestiona entrades invàlides i divisions per zero.`,
      es: `Calcula expresiones aritméticas con precedencia de operadores en una interfaz de escritorio. Usa un parser AST en lugar de eval y gestiona entradas inválidas y divisiones por cero.`,
    },
    tags: [`Python`, `Tkinter`, `pytest`],
  },
  {
    name: `Number Guessing Game`,
    repo: `Number-Guessing-Game-CLI`,
    desc: {
      en: `Guess a number in the terminal using difficulty levels, hints and higher-or-lower feedback. Saves a high score for each difficulty.`,
      ca: `Endevina un número al terminal amb nivells de dificultat, pistes i indicacions de més gran o més petit. Desa un rècord per dificultat.`,
      es: `Adivina un número en el terminal con niveles de dificultad, pistas e indicaciones de mayor o menor. Guarda un récord por dificultad.`,
    },
    tags: [`C++`, `CLI`],
  },
]

export const stack = [`C++`, `Python`, `TypeScript`, `React`, `Vite`, `Docker`, `GitHub Actions`, `Linux`]
