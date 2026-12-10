export type Locale = "pt" | "en" | "es";
export type L10n = Record<Locale, string>;

export type Project = {
  id: string;
  /** GitHub repository name under the profile user. Used to compute the build time from commits. */
  repo: string;
  title: string;
  description: L10n;
  techs: string[];
  madeWith: "ai" | "manual";
  /** Live URL. */
  live?: string;
  /**
   * Query that makes the app open straight into its test profile (nothing saved on the server).
   * Defaults to "mode=portfolio".
   */
  demoQuery?: string;
  /**
   * Private repository: the GitHub API is not called, the code button is replaced by "Private code"
   * and these numbers (from `git log`) are shown instead.
   */
  privateStats?: { firstCommit: string; lastCommit: string; commits: number };
  image?: string;
  /** "phone" shows a portrait screenshot inside a phone frame. */
  imageKind?: "phone";
  status?: "live" | "building";
  /** Accent used when there is no screenshot. */
  accent?: string;
};

/** Apps built with AI that are running (or about to). */
export const aiProjects: Project[] = [
  {
    id: "fitgamify",
    repo: "FitGamify",
    title: "FitGamify",
    description: {
      pt: "App de treinos gamificado: check-ins, sequências, conquistas e um mascote que evolui com você. Feito de ponta a ponta com IA — telas no Figma Make, imagens com Nano Banana e código com Codex.",
      en: "Gamified workout app: check-ins, streaks, achievements and a mascot that levels up with you. Built end to end with AI — screens in Figma Make, images with Nano Banana and code with Codex.",
      es: "App de entrenamiento gamificada: check-ins, rachas, logros y una mascota que evoluciona contigo. Hecha de principio a fin con IA — pantallas en Figma Make, imágenes con Nano Banana y código con Codex.",
    },
    techs: ["React Native", "Expo", "TypeScript", "Firebase", "Vercel"],
    madeWith: "ai",
    live: "https://fitgamify.vercel.app",
    image: "/img/projects/fitgamify.png",
    imageKind: "phone",
    status: "live",
  },
  {
    id: "dailyfy",
    repo: "Dailyfy_v2",
    title: "Dailyfy",
    description: {
      pt: "Caderno pessoal e privado para registrar os dias, acompanhar indicadores, avaliar dez áreas da vida e escrever reflexões, com histórico, gráficos e filtros. Login por convite e API protegida.",
      en: "Private personal notebook to log your days, track indicators, rate ten areas of life and write reflections, with history, charts and filters. Invite-only login and a protected API.",
      es: "Cuaderno personal y privado para registrar los días, seguir indicadores, evaluar diez áreas de la vida y escribir reflexiones, con historial, gráficos y filtros. Acceso por invitación y API protegida.",
    },
    techs: ["React", "TypeScript", "Vite", "Fastify", "Supabase"],
    madeWith: "ai",
    live: "https://dailyfy-ten.vercel.app",
    image: "/img/projects/dailyfy.png",
    demoQuery: "demo=1",
    status: "live",
    accent: "#8b5cf6",
    privateStats: { firstCommit: "2026-11-26T17:44:27-03:00", lastCommit: "2026-12-08T19:19:53-03:00", commits: 27 },
  },
  {
    id: "goride",
    repo: "GoRide",
    title: "GoRide",
    description: {
      pt: "App para quem corre: salve seus percursos, registre cada corrida (tempo, voltas e cansaço) e acompanhe distância, sessões e sequência da semana no dashboard. Web e celular com Expo e API Node com Firebase.",
      en: "App for runners: save your routes, log every run (time, laps and fatigue) and follow weekly distance, sessions and streak on the dashboard. Web and mobile with Expo and a Node API with Firebase.",
      es: "App para corredores: guarda tus recorridos, registra cada carrera (tiempo, vueltas y cansancio) y sigue la distancia, las sesiones y la racha semanal en el dashboard. Web y móvil con Expo y API Node con Firebase.",
    },
    techs: ["React Native", "Expo", "Node.js", "Express", "Firebase"],
    madeWith: "ai",
    live: "https://goride-two.vercel.app",
    image: "/img/projects/goride.png",
    imageKind: "phone",
    demoQuery: "demo",
    status: "live",
    accent: "#22c55e",
    privateStats: { firstCommit: "2026-02-22T14:34:19-03:00", lastCommit: "2026-12-08T18:54:13-03:00", commits: 57 },
  },
  {
    id: "saldo-exe",
    repo: "SALDO.exe",
    title: "SALDO.EXE",
    description: {
      pt: "Assistente financeiro pessoal (web e PWA): contas, lançamentos, transferências, relatórios e calendário, com modo offline e sincronização. A EXI, assistente com IA, entende texto, imagem, PDF e áudio.",
      en: "Personal finance assistant (web and PWA): accounts, entries, transfers, reports and calendar, with offline mode and sync. EXI, its AI assistant, understands text, images, PDFs and audio.",
      es: "Asistente financiero personal (web y PWA): cuentas, movimientos, transferencias, informes y calendario, con modo offline y sincronización. EXI, su asistente con IA, entiende texto, imágenes, PDF y audio.",
    },
    techs: ["Next.js", "TypeScript", "Fastify", "PostgreSQL", "PWA"],
    madeWith: "ai",
    live: "https://saldoexe.vercel.app",
    image: "/img/projects/saldo-exe.png",
    imageKind: "phone",
    status: "live",
    accent: "#f59e0b",
    privateStats: { firstCommit: "2026-12-03T20:47:41-03:00", lastCommit: "2026-12-08T19:05:38-03:00", commits: 10 },
  },
  {
    id: "forge",
    repo: "forge",
    title: "Forge",
    description: {
      pt: "Central pessoal para acompanhar projetos do planejamento à conclusão. Front em React, API em NestJS, autenticação Firebase e um modo demo isolado por aba que não salva nada.",
      en: "Personal hub to track projects from planning to done. React front end, NestJS API, Firebase auth and a per-tab demo mode that saves nothing.",
      es: "Centro personal para seguir proyectos desde la planificación hasta el final. Front en React, API en NestJS, auth con Firebase y un modo demo por pestaña que no guarda nada.",
    },
    techs: ["React", "TypeScript", "NestJS", "Firebase", "Docker"],
    madeWith: "ai",
    status: "building",
    accent: "#1f8fff",
  },
  {
    id: "portfolio-v2",
    repo: "portifolio_v2",
    title: "Portfólio v2",
    description: {
      pt: "Este site! Next.js, três idiomas, tema claro/escuro, um assistente com IA que responde sobre mim e uma tempestade de raios para você brincar.",
      en: "This very site! Next.js, three languages, light/dark theme, an AI assistant that answers questions about me and a lightning storm to play with.",
      es: "¡Este sitio! Next.js, tres idiomas, tema claro/oscuro, un asistente con IA que responde sobre mí y una tormenta de rayos para jugar.",
    },
    image: "/img/projects/portfolio-v2.png",
    techs: ["Next.js", "TypeScript", "Tailwind", "Claude API", "Motion"],
    madeWith: "ai",
    status: "live",
    accent: "#0d80bf",
  },
];

/** Hands-on projects (no AI generating the code). They link to GitHub. */
export const manualProjects: Project[] = [
  {
    id: "a3-gqs",
    repo: "A3_GQS_2.0",
    title: "Servidor de Email · QA",
    description: {
      pt: "API REST que simula um servidor de e-mail para demonstrar um processo completo de garantia de qualidade: testes unitários, de integração, funcionais e de performance.",
      en: "REST API that simulates an email server to showcase a full quality-assurance process: unit, integration, functional and performance tests.",
      es: "API REST que simula un servidor de correo para mostrar un proceso completo de aseguramiento de calidad: pruebas unitarias, de integración, funcionales y de rendimiento.",
    },
    techs: ["Java", "Spring Boot", "JUnit"],
    madeWith: "manual",
    accent: "#6db33f",
  },
  {
    id: "computacao-grafica",
    repo: "Projeto-de-Computa-o-Gr-fica",
    title: "Visualizador 3D com Texturas",
    description: {
      pt: "Sistema gráfico interativo que renderiza objetos 3D com texturas usando OpenGL e Pygame: malhas, mapeamento de texturas e interação com a cena.",
      en: "Interactive graphics system that renders textured 3D objects with OpenGL and Pygame: meshes, texture mapping and scene interaction.",
      es: "Sistema gráfico interactivo que renderiza objetos 3D con texturas usando OpenGL y Pygame: mallas, mapeo de texturas e interacción con la escena.",
    },
    techs: ["Python", "OpenGL", "Pygame", "NumPy", "Blender"],
    madeWith: "manual",
    image: "/img/projects/computacao-grafica.png",
  },
  {
    id: "a3-edaa",
    repo: "A3_EDAA",
    title: "Busca de Documentos Comprimidos",
    description: {
      pt: "Gerencia, indexa, ordena, comprime e busca documentos em disco usando árvores, tabelas hash e estruturas auxiliares de compressão.",
      en: "Manages, indexes, sorts, compresses and searches documents on disk using trees, hash tables and compression structures.",
      es: "Gestiona, indexa, ordena, comprime y busca documentos en disco usando árboles, tablas hash y estructuras de compresión.",
    },
    techs: ["Java", "JUnit", "Estruturas de dados"],
    madeWith: "manual",
    image: "/img/projects/a3-edaa.png",
  },
  {
    id: "ia-ucm",
    repo: "IA_adivinhe_o_filme_do_UCM",
    title: "IA: Adivinhe o filme do UCM",
    description: {
      pt: "Minha primeira IA: um jogo que tenta adivinhar o filme da Marvel em que você está pensando, com mapa de soluções desenhado no Draw.io.",
      en: "My first AI: a game that guesses which Marvel movie you are thinking of, with a solution map drawn in Draw.io.",
      es: "Mi primera IA: un juego que adivina en qué película de Marvel estás pensando, con un mapa de soluciones hecho en Draw.io.",
    },
    techs: ["JavaScript", "HTML", "CSS"],
    madeWith: "manual",
    accent: "#e23636",
  },
  {
    id: "portfolio-v1",
    repo: "PORTIFOLIO",
    title: "Portfólio v1",
    description: {
      pt: "Primeira versão do meu portfólio, feita com React Native + Expo para web, com apoio pontual do ChatGPT.",
      en: "First version of my portfolio, built with React Native + Expo for web, with occasional help from ChatGPT.",
      es: "Primera versión de mi portafolio, hecha con React Native + Expo para web, con ayuda puntual de ChatGPT.",
    },
    techs: ["React Native", "Expo", "TypeScript"],
    madeWith: "manual",
    image: "/img/projects/portfolio-v1.png",
  },
  {
    id: "menu-pokemons",
    repo: "Menu_Pokemons",
    title: "Menu Pokémons",
    description: {
      pt: "Interface interativa de cartas para praticar HTML, JavaScript e, principalmente, CSS.",
      en: "Interactive card interface to practice HTML, JavaScript and, above all, CSS.",
      es: "Interfaz interactiva de cartas para practicar HTML, JavaScript y, sobre todo, CSS.",
    },
    techs: ["HTML", "CSS", "JavaScript"],
    madeWith: "manual",
    image: "/img/projects/menu-pokemons.png",
  },
  {
    id: "devlinks",
    repo: "projeto_pessoal",
    title: "DevLinks",
    description: {
      pt: "Agregador de links para usar como cartão de visitas online, feito no programa gratuito da Rocketseat.",
      en: "Link aggregator that works as an online business card, built in Rocketseat's free program.",
      es: "Agregador de enlaces que funciona como tarjeta de presentación online, hecho en el programa gratuito de Rocketseat.",
    },
    techs: ["HTML", "CSS", "JavaScript"],
    madeWith: "manual",
    image: "/img/projects/devlinks.png",
  },
  {
    id: "game-luta",
    repo: "Game_luta_com_log",
    title: "Game de luta com log",
    description: {
      pt: "Jogo de luta por turnos com log de batalha, criado para aprender a lógica do JavaScript.",
      en: "Turn-based fighting game with a battle log, built to learn JavaScript logic.",
      es: "Juego de pelea por turnos con registro de batalla, creado para aprender la lógica de JavaScript.",
    },
    techs: ["JavaScript", "HTML", "CSS"],
    madeWith: "manual",
    image: "/img/projects/game-luta.png",
  },
  {
    id: "the-last-of-us",
    repo: "projeto-the-last-of-us",
    title: "Landing The Last of Us",
    description: {
      pt: "Landing page temática com layout responsivo e efeitos em CSS.",
      en: "Themed landing page with a responsive layout and CSS effects.",
      es: "Landing page temática con diseño responsivo y efectos en CSS.",
    },
    techs: ["HTML", "CSS", "JavaScript"],
    madeWith: "manual",
    image: "/img/projects/the-last-of-us.png",
  },
];

export const allProjects = [...aiProjects, ...manualProjects];
