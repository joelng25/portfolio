import type { Lang } from './content'

type ArticleText = {
  title: string
  paragraphs: string[]
}

type BlogPost = {
  slug: string
  repo: string
  text: Record<Lang, ArticleText>
}

// Drafts checked against the local project READMEs and source, not a live deployment.
// LinguaCheck: README.md, package.json, src/engines/local.ts (local engine in 2.0.0),
// src/engines/worker-client.ts and src/offscreen/offscreen.ts.
// Task-Tracker: README.md, task-tracker-web/src/services/taskService.ts,
// task-tracker-web/Dockerfile, task-tracker-web/nginx.conf.template,
// render.yaml and .github/workflows/ci.yml. These sources live in separate repositories.
export const blogPosts: BlogPost[] = [
  {
    slug: 'linguacheck',
    repo: 'lingua-check',
    text: {
      ca: {
        title: `LinguaCheck: revisar l'ortografia al navegador`,
        paragraphs: [
          `He fet LinguaCheck, una extensió de Chrome per revisar l'ortografia en català, espanyol i anglès dels EUA mentre escric al web. El projecte està fet amb TypeScript i Vite.`,
          `A la versió 2.0.0 faig servir Typo.js i diccionaris inclosos a l'extensió. La revisió es fa al navegador i l'extensió no envia el text a un servidor per corregir-lo. Les propostes són suggeriments que cal revisar. No resolen tots els casos de gramàtica.`,
          `He separat el motor de correcció de la pàgina on escric: s'executa en un Web Worker dins d'un document de l'extensió. Així, la feina dels diccionaris queda fora del fil principal de la pàgina.`,
        ],
      },
      en: {
        title: `LinguaCheck: checking spelling in the browser`,
        paragraphs: [
          `I built LinguaCheck, a Chrome extension to check spelling in Catalan, Spanish and US English while I write on the web. The project uses TypeScript and Vite.`,
          `In version 2.0.0 I use Typo.js and dictionaries bundled with the extension. Checking happens in the browser, and the extension does not send the text to a server for correction. The suggestions need review. They do not cover every grammar case.`,
          `I separated the checking engine from the page where I write: it runs in a Web Worker inside an extension document. This keeps dictionary processing off the page's main thread.`,
        ],
      },
      es: {
        title: `LinguaCheck: revisar la ortografía en el navegador`,
        paragraphs: [
          `He creado LinguaCheck, una extensión de Chrome para revisar la ortografía en catalán, español e inglés de EE. UU. mientras escribo en la web. El proyecto está hecho con TypeScript y Vite.`,
          `En la versión 2.0.0 uso Typo.js y diccionarios incluidos en la extensión. La revisión se hace en el navegador y la extensión no envía el texto a un servidor para corregirlo. Las propuestas son sugerencias que hay que revisar. No resuelven todos los casos de gramática.`,
          `He separado el motor de corrección de la página donde escribo: se ejecuta en un Web Worker dentro de un documento de la extensión. Así, el trabajo de los diccionarios queda fuera del hilo principal de la página.`,
        ],
      },
    },
  },
  {
    slug: 'task-tracker',
    repo: 'Task-Tracker',
    text: {
      ca: {
        title: `Task Tracker: connectar React amb una API en C++`,
        paragraphs: [
          `He fet Task Tracker amb un frontend en React i una API REST en C++. Des del tauler puc afegir tasques, filtrar-les per estat, canviar-ne l'estat i eliminar-les. El frontend parla amb l'API mitjançant peticions HTTP i dades JSON.`,
          `He preparat Docker per executar l'aplicació i GitHub Actions per passar els tests i comprovar la construcció dels contenidors. La configuració de Render defineix dos serveis: el frontend i l'API. Les tasques es desen en un fitxer JSON. A la demo es perden quan es reinicia o es torna a desplegar l'API.`,
          `A Render he configurat nginx perquè reenviï les peticions a /api/ cap al servei en C++. El navegador fa les peticions al mateix domini que serveix el frontend, tot i que l'API s'executa en un altre servei.`,
        ],
      },
      en: {
        title: `Task Tracker: connecting React to a C++ API`,
        paragraphs: [
          `I built Task Tracker with a React frontend and a C++ REST API. From the board I can add tasks, filter them by status, change their status and delete them. The frontend talks to the API through HTTP requests and JSON data.`,
          `I set up Docker to run the application and GitHub Actions to run tests and check the container builds. The Render configuration defines two services: the frontend and the API. Tasks are saved in a JSON file. In the demo they are lost when the API restarts or is redeployed.`,
          `For Render, I configured nginx to forward /api/ requests to the C++ service. The browser sends requests to the same domain that serves the frontend, even though the API runs as a separate service.`,
        ],
      },
      es: {
        title: `Task Tracker: conectar React con una API en C++`,
        paragraphs: [
          `He creado Task Tracker con un frontend en React y una API REST en C++. Desde el tablero puedo añadir tareas, filtrarlas por estado, cambiar su estado y eliminarlas. El frontend habla con la API mediante peticiones HTTP y datos JSON.`,
          `He preparado Docker para ejecutar la aplicación y GitHub Actions para pasar los tests y comprobar la construcción de los contenedores. La configuración de Render define dos servicios: el frontend y la API. Las tareas se guardan en un archivo JSON. En la demo se pierden cuando se reinicia o se vuelve a desplegar la API.`,
          `Para Render he configurado nginx para reenviar las peticiones a /api/ al servicio en C++. El navegador hace las peticiones al mismo dominio que sirve el frontend, aunque la API se ejecuta en otro servicio.`,
        ],
      },
    },
  },
]
