# Auditoria del portfolio — 22/12/2026

Objectiu: pràctiques de frontend, 20–25 h/setmana, Barcelona/Badalona.
Base revisada: `239957c` (`main`), arbre inicial net. Branca: `chore/portfolio-review`.
Primera fase de lectura completada abans de tocar el codi: tots els fitxers font,
configuració, README, CI, recursos públics i manifest/lockfile. Els PDF i captures
s'han inventariat; no s'ha auditat el contingut dels CV. No s'ha escrit en producció.
Aquest repositori és React 19 + TypeScript + Vite 7 + Tailwind 4, sense backend,
OAuth ni framework de tests. CI: Node 22, `npm ci`, lint, format i build.
Local: Node 26.13.1, npm 11.20.0; pendent reproduir també amb Node 22.

## Troballes inicials, per impacte

| Prioritat | Àmbit | Evidència i conseqüència | Acció |
| --- | --- | --- | --- |
| Alta | Seguretat | `npm audit`: 12 vulnerabilitats (2 crítiques, 10 moderades). Vite <7.3.8, cross-spawn, minimatch i semver; afecten eines de desenvolupament. No prova explotabilitat del lloc estàtic. | Actualitzar dins dels rangs existents amb npm, sense `--force`, i repetir comprovacions. |
| Alta | Contingut | `content.ts`: hero genèric de C++/Python, sense 4t curs, FIB ni disponibilitat. Material UI i WinUtil absents. | Fer explícites les dades aportades per Joel; propostes de selecció més avall. |
| Alta | Contacte | `Contact.tsx` obre `mailto:` però esborra els camps i diu que s'ha enviat. No hi ha servidor que ho confirmi. | Explicar que cal enviar des del client de correu, conservar el missatge i mostrar correu directe. |
| Mitjana | Accessibilitat | `App.tsx` i `Contact.tsx`: dos `id="contact"`; falta salt al contingut; focus no uniforme; camps amb placeholder i aria-label però sense etiqueta persistent. | ID únic, skip link, focus visible i labels. |
| Mitjana | Accessibilitat/rendiment | `AsciiArt.tsx`: dos bucles requestAnimationFrame continus, fins i tot fora de pantalla i amb reduced-motion. Ona decorativa automàtica sense pausa. | Aturar bucles quan no calguin; ona estàtica; respectar canvis de preferència en directe. |
| Mitjana | Robustesa | `App.tsx`: accessos localStorage sense try/catch, a diferència de l'script HTML. Un bloqueig d'emmagatzematge interromp la inicialització. | Emmagatzematge opcional i segur. |
| Mitjana | SEO/compartició | `index.html`: títol i descripció genèrics, og:image relatiu, sense canonical/og:url/sitemap. | Metadades centrades en frontend, URL absoluta i sitemap d'una sola pàgina. |
| Mitjana | Qualitat | Lint inicial passa; format inicial falla en 21 fitxers. README no documenta lint/format; no hi ha tests. | Normalització mecànica separada i verificació funcional documentada. |
| Mitjana | Projectes | Els 7 tenen descripció curta en EN/CA/ES, tecnologies i codi. Només 2 tenen demo web. 3 exercicis bàsics dilueixen el perfil frontend. | Proposar selecció; no eliminar projectes ni inventar demos. |
| Baixa | Idiomes | `aria-label="Language"` sempre anglès; selectors abreujats; rellotge diu BCN però usa zona del visitant. | Localitzar etiqueta, noms complets i zona Europe/Madrid. |

### Accessibilitat i responsive: evidència i límits

Hi ha un h1 amb nom accessible i h2/h3 jeràrquics; icones SVG i canvas decoratius
estan ocults als lectors. ScrambleText conserva el text accessible i ja consulta
reduced-motion. No hi ha imatges de contingut que necessitin alt; les captures del
README sí que tenen alt. Els enllaços externs usen `rel="noreferrer"`.
La graella es converteix en columnes a `md`; cal validar amplades petites, zoom,
focus, temes clar/fosc i contrast real amb navegador (resultats al final).

### Rendiment

Cap font externa, cap llibreria d'icones ni imatges al render de la pàgina.
OG JPEG: 73.887 bytes; apple icon: 4.027; ICO: 2.618; CV: uns 67 kB cadascun,
descarregats a demanda. No hi ha imatges pesades a optimitzar al camí crític.
Prioritat: bucles canvas i re-render del rellotge cada segon; no es justifica
afegir dependències o canviar l'arquitectura sense mesurar. Lighthouse pendent.

### Seguretat

Cerca al text versionat de patrons de secrets/tokens/claus privades: cap coincidència.
No és una garantia sobre l'historial Git ni sobre els PDF; TODO si cal una auditoria
d'historial amb un escàner específic. No hi ha credencials d'autenticació ni API pròpia.
Vercel ja configura nosniff, Referrer-Policy i Permissions-Policy. CSP requereix
revisar l'script inline de tema i provar desplegament; queda fora del canvi petit.

## Enllaços i fitxes de tots els projectes

Comprovació HTTP GET amb redireccions, 22/12/2026. **200 només confirma resposta**,
no que una app funcioni completament. No s'han enviat vots ni creat dades a les demos.

| Projecte | Descripció / tecnologies | Codi HTTP | Demo / evidència executable | Pendent |
| --- | --- | --- | --- | --- |
| Pulso Ciudadano | Sí, EN/CA/ES; React, TS, Vercel | [200](https://github.com/joelng25/pulso-ciudadano) | [200](https://pulso-ciudadano-green.vercel.app) | TODO provar flux amb autorització; no s'ha votat. |
| Task Tracker | Sí; C++, React, TS, Docker | [200](https://github.com/joelng25/Task-Tracker) | [200](https://task-tracker-web-4uqz.onrender.com) | TODO confirmar API i flux de tasques sense dades de producció. |
| Lingua Check | Sí; TS, Chrome, LanguageTool | [200](https://github.com/joelng25/lingua-check) | No enllaçada | TODO vídeo curt o fitxa pública de distribució, permisos i exemple. |
| YouTube Remaining Time | Sí; JS, Chrome | [200](https://github.com/joelng25/youtube-remaining-time-speed) | No enllaçada; publicació indicada per Joel | TODO URL exacta de Chrome Web Store i vídeo; contrastar durada total/restant al README. |
| Task Tracker CLI | Sí; C++, GoogleTest, Make | [200](https://github.com/joelng25/Task-Tracker-CLI) | [Release 200](https://github.com/joelng25/Task-Tracker-CLI/releases/tag/v2.2.0) | La release no és una demo; TODO captura o vídeo. |
| Basic Calculator | Sí; Python, Tkinter, pytest | [200](https://github.com/joelng25/basic-calculator) | No enllaçada | TODO vídeo si es conserva; baix valor per frontend. |
| Number Guessing Game | Sí; C++, CLI | [200](https://github.com/joelng25/Number-Guessing-Game-CLI) | No enllaçada | TODO captura; candidat a apartat secundari. |

Portfolio publicat: HTTP 200. LinkedIn retorna **999** (bloqueig automatitzat),
no es pot declarar trencat: TODO verificació manual. CV locals EN/CA/ES presents;
TODO revisar contingut i coherència amb disponibilitat abans d'enviar candidatures.

## Selecció i textos — PROPOSTES, no publicades

Ordre proposat: Material UI, YouTube Remaining Time, una app frontend completa
(Aprueba-DBD quan s'hagi documentat o Task Tracker), WinUtil. Pulso Ciudadano i
Lingua Check com a complement. Passar CLI, calculadora i joc a una selecció secundària
requereix una decisió editorial de Joel, per això no es canvia l'ordre actual.

### Material UI — PROPOSTA

- CA: «Contribucions a Material UI, una biblioteca de components per a React. Experiència col·laborant en un projecte de codi obert.»
- EN: “Contributions to Material UI, a React component library. Experience collaborating on an open-source project.”
- TODO: PR concretes acceptades, aportació personal, tecnologies de cada canvi i demo oficial. No atribuir autoria de la biblioteca ni impacte no mesurat.

### YouTube Remaining Time — PROPOSTA

- CA: «Extensió de Chrome publicada per consultar la durada dels vídeos de YouTube ajustada a la velocitat de reproducció.»
- EN: “Published Chrome extension for viewing YouTube video duration adjusted to playback speed.”
- Tecnologies actuals: JavaScript, Chrome Extensions. TODO confirmar si mostra també temps restant i afegir botiga; no inventar usuaris ni valoracions.

### Aprueba-DBD — PROPOSTA CONDICIONAL

- CA: «Aprueba-DBD: projecte personal. Consulta el codi per conèixer-ne el funcionament.»
- EN: “Aprueba-DBD: a personal project. Explore the source code to learn how it works.”
- [Repositori candidat HTTP 200](https://github.com/joelng25/Aprueba-DBD).
- TODO: confirmar propòsit, funcionalitats, autoria, stack i demo abans de substituir aquests textos provisionals. El nom per si sol no permet redactar una descripció específica fiable.

### WinUtil — PROPOSTA

- CA: «Contribucions a WinUtil, una eina de codi obert per a Windows. Experiència col·laborant amb una comunitat de desenvolupadors.»
- EN: “Contributions to WinUtil, an open-source Windows utility. Experience collaborating with a developer community.”
- TODO: PR acceptades, abast personal i stack confirmat; enllaçar canvis concrets i demo oficial, no presentar WinUtil com una app pròpia.

### Altres fitxes actuals — PROPOSTES CA / EN

- Pulso Ciudadano: «Sondeig electoral web: vota una candidatura i consulta els resultats actualitzats.» / “Web electoral poll: choose a candidate and view updated results.”
- Task Tracker: «Gestor de tasques amb frontend React i API REST en C++. Inclou Docker i integració contínua.» / “Task manager with a React frontend and C++ REST API, with Docker and continuous integration.”
- Lingua Check: «Extensió de Chrome per revisar ortografia i gramàtica als webs amb LanguageTool.» / “Chrome extension for checking spelling and grammar on websites with LanguageTool.”
- Task Tracker CLI: «Gestor de tasques de terminal amb persistència JSON i tests GoogleTest.» / “Terminal task manager with JSON persistence and GoogleTest tests.”
- Basic Calculator: «Calculadora d'escriptori amb Tkinter i avaluació d'expressions sense eval.» / “Tkinter desktop calculator with expression evaluation without eval.”
- Number Guessing Game: «Joc de terminal per endevinar números amb nivells, pistes i rècord.» / “Terminal number guessing game with difficulty levels, hints and a high score.”

## Verificació inicial

- `npm ci`: passa; 178 paquets, 12 vulnerabilitats.
- `npm run lint`: passa.
- `npm run format:check`: falla, 21 fitxers preexistents.
- Build: primer intent bloquejat per permisos d'esbuild; repetició autoritzada pendent.
- No existeix `npm test` inicial ni tests de projecte.
- No s'ha fet push, desplegament ni prova amb escriptura de dades externes.

## Correccions i verificació final

S'actualitzarà aquesta secció amb els resultats reals després de les correccions.
