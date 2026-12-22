# Auditoria del portfolio — 22/12/2026

**Seguiment de contingut:** la secció final «Branca feat/portfolio-content» actualitza
les evidències i els pendents de la revisió inicial. El català és ara el valor per
defecte, Aprueba-DBD ja té fitxa i demo i la PR de Material UI està verificada.

Objectiu vigent: pràctiques en qualsevol rol tècnic, 20–25 h/setmana,
Barcelona/Badalona. Perfil de 4t de FIB–UPC, menció Enginyeria del Software.
L'auditoria inicial es va redactar amb l'objectiu frontend anterior; aquesta
versió incorpora l'ampliació sol·licitada durant la revisió.
Base revisada: `239957c` (`main`), arbre inicial net. Branca: `chore/portfolio-review`.
Primera fase de lectura completada abans de tocar el codi: tots els fitxers font,
configuració, README, CI, recursos públics i manifest/lockfile. Els PDF i captures
s'han inventariat; no s'ha auditat el contingut dels CV. No s'ha escrit en producció.
Aquest repositori és React 19 + TypeScript + Vite 7 + Tailwind 4, sense backend,
OAuth ni framework de tests. CI: Node 22, `npm ci`, lint, format i build.
Local: el sandbox exposa Node 26.13.1/npm 11.20.0; les comprovacions autoritzades
fora del sandbox usen Node 24.22.1. També s'han repetit tests, lint i compilació
amb Node 22.24.0, de la mateixa línia que CI.

## Troballes inicials, per impacte

| Prioritat | Àmbit                    | Evidència i conseqüència                                                                                                                                                               | Acció                                                                                             |
| --------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Alta      | Seguretat                | `npm audit`: 12 vulnerabilitats (2 crítiques, 10 moderades). Vite <7.3.8, cross-spawn, minimatch i semver; afecten eines de desenvolupament. No prova explotabilitat del lloc estàtic. | Actualitzar dins dels rangs existents amb npm, sense `--force`, i repetir comprovacions.          |
| Alta      | Contingut                | `content.ts`: hero genèric de C++/Python, sense 4t curs, menció, FIB ni disponibilitat. Material UI i WinUtil absents.                                                                 | Fer explícites les dades aportades per Joel i l'obertura a diferents rols; propostes més avall.   |
| Alta      | Contacte                 | `Contact.tsx` obre `mailto:` però esborra els camps i diu que s'ha enviat. No hi ha servidor que ho confirmi.                                                                          | Explicar que cal enviar des del client de correu, conservar el missatge i mostrar correu directe. |
| Mitjana   | Accessibilitat           | `App.tsx` i `Contact.tsx`: dos `id="contact"`; falta salt al contingut; focus no uniforme; camps amb placeholder i aria-label però sense etiqueta persistent.                          | ID únic, skip link, focus visible i labels.                                                       |
| Mitjana   | Accessibilitat/rendiment | `AsciiArt.tsx`: dos bucles requestAnimationFrame continus, fins i tot fora de pantalla i amb reduced-motion. Ona decorativa automàtica sense pausa.                                    | Aturar bucles quan no calguin; ona estàtica; respectar canvis de preferència en directe.          |
| Mitjana   | Robustesa                | `App.tsx`: accessos localStorage sense try/catch, a diferència de l'script HTML. Un bloqueig d'emmagatzematge interromp la inicialització.                                             | Emmagatzematge opcional i segur.                                                                  |
| Mitjana   | SEO/compartició          | `index.html`: títol i descripció genèrics, og:image relatiu, sense canonical/og:url/sitemap.                                                                                           | Metadades centrades en frontend, URL absoluta i sitemap d'una sola pàgina.                        |
| Mitjana   | Qualitat                 | Lint inicial passa; format inicial falla en 21 fitxers. README no documenta lint/format; no hi ha tests.                                                                               | Normalització mecànica separada i verificació funcional documentada.                              |
| Mitjana   | Projectes                | Els 7 tenen descripció curta en EN/CA/ES, tecnologies i codi. Només 2 tenen demo web. Els exercicis bàsics necessiten explicar què demostren.                                          | Selecció àmplia: web, API, eines, proves i open source; no eliminar projectes ni inventar demos.  |
| Baixa     | Idiomes                  | `aria-label="Language"` sempre anglès; selectors abreujats; rellotge diu BCN però usa zona del visitant.                                                                               | Localitzar etiqueta, noms complets i zona Europe/Madrid.                                          |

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

| Projecte               | Descripció / tecnologies        | Codi HTTP                                                       | Demo / evidència executable                                                                                                                                                | Pendent                                                                                                              |
| ---------------------- | ------------------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Pulso Ciudadano        | Sí, EN/CA/ES; React, TS, Vercel | [200](https://github.com/joelng25/pulso-ciudadano)              | [200](https://pulso-ciudadano-green.vercel.app)                                                                                                                            | TODO provar flux amb autorització; no s'ha votat.                                                                    |
| Task Tracker           | Sí; C++, React, TS, Docker      | [200](https://github.com/joelng25/Task-Tracker)                 | [200](https://task-tracker-web-4uqz.onrender.com)                                                                                                                          | TODO confirmar API i flux de tasques sense dades de producció.                                                       |
| Lingua Check           | Sí; TS, Chrome, LanguageTool    | [200](https://github.com/joelng25/lingua-check)                 | No enllaçada                                                                                                                                                               | TODO vídeo curt o fitxa pública de distribució, permisos i exemple.                                                  |
| YouTube Remaining Time | Sí; JS, Chrome                  | [200](https://github.com/joelng25/youtube-remaining-time-speed) | [Chrome Web Store 200](https://chromewebstore.google.com/detail/youtube-remaining-time-sp/aeiiffihjecajlabfllkkoenldfnamha), trobada al README i afegida com a distribució | TODO vídeo de demo; no s'ha instal·lat ni provat a YouTube. El README confirma temps transcorregut, total i restant. |
| Task Tracker CLI       | Sí; C++, GoogleTest, Make       | [200](https://github.com/joelng25/Task-Tracker-CLI)             | [Release 200](https://github.com/joelng25/Task-Tracker-CLI/releases/tag/v2.2.0)                                                                                            | La release no és una demo; TODO captura o vídeo.                                                                     |
| Basic Calculator       | Sí; Python, Tkinter, pytest     | [200](https://github.com/joelng25/basic-calculator)             | No enllaçada                                                                                                                                                               | TODO vídeo si es conserva; baix valor per frontend.                                                                  |
| Number Guessing Game   | Sí; C++, CLI                    | [200](https://github.com/joelng25/Number-Guessing-Game-CLI)     | No enllaçada                                                                                                                                                               | TODO captura; candidat a apartat secundari.                                                                          |

Portfolio publicat: HTTP 200. LinkedIn retorna **999** (bloqueig automatitzat),
no es pot declarar trencat: TODO verificació manual. CV locals EN/CA/ES presents;
TODO revisar contingut i coherència amb disponibilitat abans d'enviar candidatures.

## Selecció i textos — PROPOSTES, no publicades

Selecció principal proposada: **Task Tracker** (web + API C++, Docker i CI),
**YouTube Remaining Time** (producte publicat i DOM), **Material UI i WinUtil**
(col·laboració open source), **Aprueba-DBD** (validació i persistència al navegador)
i **Task Tracker CLI** (eines i proves). Pulso Ciudadano i Lingua Check complementen
la part web. La calculadora pot demostrar validació d'entrades i tests, sense
presentar-la com un projecte de ciberseguretat. El joc és candidat secundari.
No es canvia l'ordre actual sense una selecció editorial confirmada.

| Àrea                        | Evidència disponible                                                         | Informació pendent                                                                               |
| --------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Frontend/full stack         | React/TS i API C++ de Task Tracker                                           | TODO detall del rol propi i vídeo del flux                                                       |
| Backend/bases de dades      | API REST; Aprueba-DBD tracta una assignatura de BD i persisteix al navegador | TODO projecte SQL/backend verificable; no confondre temàtica de BD amb un servidor SQL           |
| Eines/automatització        | CLI C++, extensió i contribucions a WinUtil                                  | TODO PR i automatitzacions concretes                                                             |
| QA/DevOps                   | GoogleTest, pytest, CI i Docker declarats a les fitxes                       | TODO enllaços a tests/pipelines i decisions pròpies; no inventar cobertura                       |
| Ciberseguretat/dades/suport | Interès en aquests rols indicat per Joel                                     | TODO pràctica, laboratori defensiu o tasca verificable abans d'afegir experiència especialitzada |

### Material UI — PROPOSTA

- CA: «Contribucions a Material UI, una biblioteca de components per a React. Experiència col·laborant en un projecte de codi obert.»
- EN: “Contributions to Material UI, a React component library. Experience collaborating on an open-source project.”
- TODO: PR concretes acceptades, aportació personal, tecnologies de cada canvi i demo oficial. No atribuir autoria de la biblioteca ni impacte no mesurat.

### YouTube Remaining Time — PROPOSTA

- CA: «Extensió de Chrome publicada que ajusta el temps transcorregut, total i restant de YouTube a la velocitat de reproducció.»
- EN: “Published Chrome extension that adjusts YouTube's elapsed, total and remaining time to playback speed.”
- Tecnologies: JavaScript, Chrome Extensions. README de `master` i botiga verificats; text funcional incorporat a la fitxa. TODO vídeo; no inventar usuaris ni valoracions.

### Aprueba-DBD — PROPOSTA

- CA: «Fork d'una aplicació de repàs de Disseny de Bases de Dades amb tests per tema i seguiment del progrés al navegador. El fork documenta millores de validació de preguntes i actualització del contingut sense perdre l'historial.»
- EN: “Fork of a database design revision app with topic quizzes and progress stored in the browser. The fork documents improvements to question validation and content updates that preserve answer history.”
- [Repositori candidat HTTP 200](https://github.com/joelng25/Aprueba-DBD).
- Font: [README públic](https://github.com/joelng25/Aprueba-DBD/blob/main/README.md), llegit el 22/12/2026. Stack documentat: React, Vite, TypeScript, scripts Python/Node. Fork de HugoNienhausen/Aprueba-DBD: cal conservar-ne l'atribució.
- TODO: URL de demo i revisió del diff per atribuir canvis concrets a Joel. No afirmar autoria de l'aplicació base ni un backend SQL; la persistència descrita és al navegador.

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

### Sobre mi — PROPOSTA incorporada, amb les dades aportades

- CA: «Sóc en Joel, estudiant de 4t d'Enginyeria Informàtica a la FIB–UPC, menció Enginyeria del Software. Contribueixo a Material UI i WinUtil i he publicat una extensió de Chrome. Els meus projectes inclouen interfícies web, API, extensions de navegador i eines d'escriptori i terminal amb React, TypeScript, C++ i Python. Estic obert a diferents rols tècnics on pugui aportar i continuar aprenent.»
- EN: “I'm Joel, a fourth-year Computer Engineering student at FIB–UPC, specialising in Software Engineering. I contribute to Material UI and WinUtil and have published a Chrome extension. My projects include web interfaces, APIs, browser extensions and desktop and command-line tools, using React, TypeScript, C++ and Python. I am open to different technical roles where I can contribute and keep learning.”
- TODO: data d'inici, modalitat presencial/híbrida/remota i condicions de conveni. No s'han inventat.

## Verificació inicial

- `npm ci`: passa; 178 paquets, 12 vulnerabilitats.
- `npm run lint`: passa.
- `npm run format:check`: falla, 21 fitxers preexistents.
- Build: primer intent bloquejat per permisos d'esbuild; repetició autoritzada passa (Vite 7.3.7, JS gzip 77,70 kB).
- No existeix `npm test` inicial ni tests de projecte.
- No s'ha fet push, desplegament ni prova amb escriptura de dades externes.

## Correccions i verificació final

### Canvis aplicats

- Perfil i Sobre mi en EN/CA/ES: 4t, FIB–UPC, menció, disponibilitat, ubicació i obertura a diferents rols. Contribucions i extensió segons les dades aportades; sense mètriques inventades.
- Fitxa de YouTube: descripció contrastada amb el README i enllaç de botiga verificat. La botiga és distribució, no s'etiqueta com una demo web.
- Contacte: etiquetes persistents, autocompleció, correu directe, avís accessible i conservació de l'esborrany. No afirma que el correu s'hagi enviat.
- ID de contacte únic, salt al contingut, focus visible, idiomes amb nom accessible que inclou l'abreviació visible i rellotge Europe/Madrid.
- Contrast: axe va trobar 3,88:1 al títol de contacte en tema clar; ara utilitza el color primari que passa la comprovació. No s'ha canviat la paleta general.
- ScrambleText manté les paraules juntes al mòbil i el text accessible estable.
- Canvas del nom només anima mentre s'hi interactua, és visible i no hi ha reduced-motion. Ona decorativa estàtica. Es cancel·la el bucle en canviar preferències o ocultar la pestanya.
- Emmagatzematge opcional amb fallback quan localStorage està bloquejat.
- Metadades per al perfil ampli, canonical/og:url, imatges socials absolutes amb alt i sitemap d'una URL al domini existent. `lang` inicial anglès i actualització segons selector. No s'inventen rutes per idioma ni hreflang.
- `npm audit fix` sense force: 21 paquets canviats, cap salt major directe; Vite 7.3.8, ESLint 10.17 i typescript-eslint 8.77. Versions majors noves de Vite, TypeScript i plugin-react es deixen fora per evitar una migració no necessària.
- Quatre tests amb el runner natiu de Node i execució a CI. Format normalitzat i `.gitattributes` per conservar LF en Windows; README actualitzat.

### Resultats locals reals

| Comprovació                   | Resultat                                                                                                              |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`                | Passa, sense avisos                                                                                                   |
| `npm run format:check`        | Passa; fallava abans de la normalització                                                                              |
| `npm test`                    | 4/4 passen: contracte de contingut/idiomes i lectura/escriptura amb storage bloquejat/disponible                      |
| `npm run build`               | Passa: tsc + Vite 7.3.8; JS 248,97 kB (gzip 78,58 kB), CSS 19,74 kB (gzip 4,93 kB)                                    |
| `npm audit --json`            | 0 vulnerabilitats                                                                                                     |
| `npm audit --omit=dev --json` | 0 vulnerabilitats                                                                                                     |
| Chromium + axe                | 24 combinacions: 320/390/768/1280 px × EN/CA/ES × clar/fosc; cap violació WCAG A/AA detectada ni overflow horitzontal |
| Teclat                        | Tab inicial al salt, Enter enfoca main; selector i nom animat operables. Focus visible revisat al CSS                 |
| Formulari local               | Es manté el missatge després de l'intent mailto i apareix l'avís; cap correu enviat                                   |
| Robustesa                     | Canvi d'idioma/tema amb storage bloquejat; cap error de pàgina als casos de la matriu                                 |
| Animacions                    | Sense bucle idle; anima amb focus; canvi en directe a reduced-motion atura requestAnimationFrame                      |
| Recursos                      | CV EN/CA/ES, SVG, OG i sitemap retornen 200 al servidor local                                                         |

Tests/build/lint finals amb Node 24.22.1 i també Node 22.24.0; 4/4 tests passen en tots dos.
Amb Node 22 s'han invocat directament ESLint, tsc i Vite mitjançant `npm exec --package=node@22 -- node ...`.
No s'ha executat CI
remota ni verificat un desplegament dels canvis. Eines temporals instal·lades a
`outputs/tools`, sense dependències noves de runtime o navegador al manifest.
El script reproduïble del navegador és `outputs/review-smoke.cjs`; captures i
resultats a `outputs/review-*.png` i `outputs/browser-review.json`.

### Lighthouse mòbil local

Lighthouse 13.9.1, Chromium 161, build de producció a `127.0.0.1:4173`, sense
canvis al lloc publicat. Resultat final: **rendiment 100, accessibilitat 100,
bones pràctiques 100, SEO 100**. FCP/LCP 1,4 s, TBT 30 ms, CLS 0.
Informes: `outputs/lighthouse-mobile.report.html` i `.json`.
Primera passada amb altres comprovacions en paral·lel: rendiment 78, TBT 1.040 ms;
la variabilitat de l'entorn impedeix atribuir tota la diferència al codi.
La categoria addicional experimental d'agentic-browsing obté 50 (llms.txt/ARD);
no s'han afegit manifests aliens a l'objectiu del portfolio.

### Pendent de Joel / limitacions

- Decidir la selecció i l'ordre de projectes proposats; afegir PR concretes de Material UI/WinUtil i separar autoria pròpia de contribucions.
- Demos o vídeos que falten (5 projectes no tenen demo web); la release CLI i la botiga no equivalen a provar l'aplicació. No s'han creat dades a les demos existents.
- Confirmar data d'inici, modalitat i conveni; revisar els CV i LinkedIn manualment.
- Si es vol demostrar ciberseguretat, dades, suport o SQL, aportar un projecte/tasca real. No s'ha afirmat experiència que no està documentada.
- Provar lector de pantalla real, zoom 200/400%, dispositius físics i Safari/Firefox; axe i captures de Chromium no certifiquen tota l'accessibilitat.
- Valorar prerenderitzat per indexar tots els textos de la SPA i CSP en una revisió específica; no són necessaris per a aquestes correccions petites.
- Els informes i pedaços de `outputs/` són artefactes locals ignorats per Git, tal com es documenta al README.

## Branca feat/portfolio-content — 22/12/2026

Base: `57a63f3`, els sis commits de `chore/portfolio-review`, sense canvis previs.
S'ha llegit aquesta auditoria abans dels canvis. No s'ha fet push ni desplegament.
Els apartats anteriors descriuen la revisió inicial; aquesta secció és el seguiment vigent.

### Open source: verificació pública i atribució

S'ha consultat l'API REST **pública i sense credencials** de GitHub, no només una
cerca de text o el perfil. Consulta per autor i repositori amb `per_page=100`;
`incomplete_results=false`. Les dades del web són una instantània estàtica i
mostren la data de comprovació, sense peticions GitHub en temps d'execució.

| Repositori             | Autor    | PR / títol exacte                                                                                                     | Estat verificat        | Resum                                                                                          |
| ---------------------- | -------- | --------------------------------------------------------------------------------------------------------------------- | ---------------------- | ---------------------------------------------------------------------------------------------- |
| mui/material-ui        | joelng25 | [#49604 — [examples] Add Next.js App Router + Tailwind CSS v4 example](https://github.com/mui/material-ui/pull/49604) | **merged**, 03/11/2026 | Exemple d'integració amb App Router, Tailwind v4 i capes CSS; enllaços des de la documentació. |
| ChrisTitusTech/winutil | —        | **TODO: PR pendent de verificar, no publicada**                                                                       | —                      | Només s'enllaça el repositori real amb una descripció neutral.                                 |

Fonts reproduïbles:

- `GET https://api.github.com/search/issues?q=is:pr+author:joelng25+repo:mui/material-ui&per_page=100`: un resultat.
- `GET https://api.github.com/repos/mui/material-ui/pulls/49604`: `user.login=joelng25`, `base.repo.full_name=mui/material-ui`, `merged=true`, `merged_at=2026-11-03T10:23:57Z`.
- `GET https://api.github.com/search/issues?q=is:pr+author:joelng25+repo:ChrisTitusTech/winutil&per_page=100`: zero resultats públics.
- `GET https://api.github.com/repos/ChrisTitusTech/winutil`: confirma el repositori canònic, sense redirecció a un altre nom.
- Cerca global `is:pr author:joelng25`, pàgines 1 i 2: recorregudes les 137 PR retornades. Cap PR amb repositori WinUtil. Una cerca global amb `winutil` només troba una PR antiga del portfolio a Task-Tracker; no és una contribució a WinUtil i no es publica com a tal.

**TODO WinUtil:** Joel ha indicat que hi ha contribuït, però no s'ha pogut verificar
una PR pública d'aquest usuari. Cal l'URL exacta o confirmar un altre compte/repositori;
la cerca no prova absència de contribucions per altres vies. No s'ha inventat cap PR
ni cap estat. Estructura pendent només en aquest document:
`{ title: PENDENT, url: PENDENT, status: PENDENT, summary: PENDENT }`.
WinUtil manté una targeta de repositori al web amb llista de PR buida i sense
missatges de mostra. Sobre mi només esmenta la contribució verificada a Material UI.

Les respostes originals són a `outputs/content/mui-search.json`, `mui-49604.json`,
`winutil-search.json`, `winutil-repo.json`, `all-pr-search*.json` i `winutil-global-search.json`.
Per actualitzar-les cal repetir les consultes; mai deduir merged a partir de closed.

### Projectes contrastats amb els repositoris reals

S'han llegit els README dels vuit repositoris amb
`GET /repos/joelng25/{repo}/readme`, seguint la branca per defecte retornada per GitHub.
Textos CA/EN/ES centrats en el problema resolt, sense xifres d'usuaris, impacte o cobertura.
Es conserva la selecció anterior i s'hi incorpora Aprueba-DBD; no es limita a frontend.

| Projecte                       | Evidència aplicada                                                                                                                                                                                                                                                                                                                 | Demo / distribució                                                                                                                                    |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pulso Ciudadano                | Resultats públics agregats, mapa, compte verificat per votar. `package.json` i `src/*.jsx` confirmen **JavaScript**, no TypeScript; Supabase/PostgreSQL segons README. No es presenta com elecció oficial.                                                                                                                         | https://pulso-ciudadano-green.vercel.app                                                                                                              |
| Task Tracker                   | Tauler de tasques amb API C++, persistència JSON, tests, Docker i CI segons README.                                                                                                                                                                                                                                                | https://task-tracker-web-4uqz.onrender.com                                                                                                            |
| Lingua Check                   | Revisió ortogràfica/gramatical mentre s'escriu i controls per web amb LanguageTool. No s'afirma processament local: el README explica que s'envia text a l'API.                                                                                                                                                                    | TODO demo/vídeo o botiga verificada                                                                                                                   |
| YouTube Remaining Time (Speed) | Nom exacte i ajust de temps transcorregut, total i restant a la velocitat. README i botiga amb l'ID indicat per Joel coincideixen.                                                                                                                                                                                                 | [Chrome Web Store](https://chromewebstore.google.com/detail/youtube-remaining-time-sp/aeiiffihjecajlabfllkkoenldfnamha), HTTP 200; no és una demo web |
| Aprueba-DBD                    | Fork explícit de **HugoNienhausen/Aprueba-DBD**, amb enllaç a l'original. Repàs amb tests per tema, progrés al navegador, validació i actualitzacions que preserven historial segons README. Manifest confirma React/TS/Vite, sql.js; scripts Python al README. `bootstrap.ts` confirma ús de sql.js; no s'afirma un servidor SQL. | https://aprueba-dbd-nine.vercel.app, homepage retornat per l'API del fork                                                                             |
| Task Tracker CLI               | Gestió de tasques des del terminal, estat, persistència JSON i GoogleTest.                                                                                                                                                                                                                                                         | Release existent; TODO demo/vídeo                                                                                                                     |
| Basic Calculator               | Interfície Tkinter, precedència, parser AST en lloc d'eval i gestió d'errors. No es presenta com experiència especialitzada en ciberseguretat.                                                                                                                                                                                     | TODO demo/vídeo                                                                                                                                       |
| Number Guessing Game           | Joc de terminal amb dificultat, pistes i rècord per dificultat segons README.                                                                                                                                                                                                                                                      | TODO demo/vídeo                                                                                                                                       |

Tots tenen codi i tecnologies. No s'han creat demos fictícies per als projectes que
no en tenen. S'han retirat els anys de les fitxes perquè la data d'inici del projecte
no estava contrastada; `created_at` d'un repositori no acredita quan es va crear el projecte.
**TODO:** confirmar dates si es volen tornar a publicar.

Aprueba-DBD: [API del fork](https://api.github.com/repos/joelng25/Aprueba-DBD),
[README](https://github.com/joelng25/Aprueba-DBD/blob/main/README.md).
YouTube: [API del repo](https://api.github.com/repos/joelng25/youtube-remaining-time-speed).
Les còpies consultades són a `outputs/content/*-readme.md` i els manifests associats.

Les tres demos web responen **HTTP 200 i renderitzen contingut** en Chromium.
La lectura ha bloquejat tota petició que no fos GET/HEAD; no s'ha votat, iniciat sessió,
ni modificat cap tasca. Això no equival a certificar tots els fluxos funcionals.
Evidència i script: `outputs/content/demo-check.json` i `verify-demos.cjs`.
L'extensió no s'ha instal·lat al navegador de l'usuari.

### Idiomes i perfil

- Català per defecte tant al primer render com a `<html lang="ca">` i metadades estàtiques.
- Selector accessible CA/EN/ES existent preservat: nom que inclou el text visible, `aria-pressed`, `lang` propi i focus visible.
- Preferència inicial validada amb una llista de llengües admeses. Valor absent/invàlid o localStorage bloquejat dona català. Lectura/escriptura sempre amb try/catch.
- La selecció persisteix en recarregar. `html.lang`, títol, description, OG/Twitter i og:locale s'actualitzen en canviar idioma.
- Hero i Sobre mi continuen oberts a diferents rols tècnics: 4t, FIB–UPC, menció Enginyeria del Software, 20–25 h/setmana a Barcelona/Badalona. No s'ha atribuït experiència no contrastada en seguretat, dades, QA, DevOps o suport.
- Cap TODO ni dada de mostra publicada. Les dades personals pendents de la revisió anterior continuen només a AUDIT.md.

### Verificació d'aquesta branca

- `npm run lint`, `npm run format:check`, `npm test` i `npm run build`: passen. **6/6 tests**, incloent llengües invàlides, storage bloquejat i el contracte de les PR publicades.
- Build: JS 255,06 kB (gzip 80,52 kB), CSS 21,25 kB (gzip 5,15 kB). Cap dependència nova ni canvi al lockfile.
- Chromium + axe: **24 casos**, 320/390/768/1280 px × CA/EN/ES × clar/fosc. Cap violació WCAG A/AA detectada ni overflow. La primera passada va detectar l'enllaç llarg a l'original d'Aprueba-DBD en tauleta; corregit amb text curt i nom accessible que identifica el projecte.
- També es comproven català inicial, persistència després de reload, metadades, ID únics, PR i enllaç correctes, absència de TODO al web, teclat, contacte, storage bloquejat i reduced-motion sense bucles idle.
- Script i resultats: `outputs/content/review-smoke.cjs`, `browser-review.json` i `review-*.png`. Es mantenen les limitacions de lector de pantalla real i altres motors de navegador de la revisió anterior.
- Lighthouse 13.9.1, Chromium 161, mòbil amb configuració per defecte sobre el build local: **100 rendiment / 100 accessibilitat / 100 bones pràctiques / 100 SEO**. FCP/LCP 1,4 s, TBT 50 ms, CLS 0. Informes finals: `outputs/content/lighthouse-mobile-isolated.report.html` i `.json`.
- La primera passada amb una altra comprovació Chromium activa va donar 82/100/100/100, TBT 730 ms; es conserva a `lighthouse-mobile.report.*`. La repetició aïllada evita aquella càrrega simultània; els resultats locals no són una garantia de puntuació en qualsevol dispositiu o desplegament.
- Cap canvi de configuració de Lighthouse, contingut amagat ni dependència afegida per obtenir la puntuació. La categoria experimental agentic-browsing continua a 50, com a la base, i no forma part de les quatre categories sol·licitades.

### Pendents actuals

- **WinUtil:** URL d'una PR pròpia verificable o confirmar el compte que es va utilitzar. És l'única secció sense PR publicable.
- Demos/vídeos absents de Lingua Check, Task Tracker CLI, Basic Calculator i Number Guessing Game; vídeo opcional de l'extensió. No es publiquen TODO al web.
- Confirmar data d'inici de pràctiques, modalitat i conveni; revisar CV i LinkedIn. Dates d'inici dels projectes, si es volen mostrar.
- La fitxa d'Aprueba-DBD descriu el fork segons el seu README i atribueix la base a HugoNienhausen; abans d'afegir afirmacions més detallades d'autoria caldria contrastar cada canvi concret amb el seu historial.
- No s'han verificat tots els fluxos d'escriptura de les demos, ni instal·lat l'extensió, ni provat lector de pantalla real o motors diferents de Chromium. No hi ha CI remota ni desplegament d'aquests canvis.
