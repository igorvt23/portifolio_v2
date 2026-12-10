export const profile = {
  name: "Igor Viana Tomaz",
  shortName: "Igor Viana",
  location: "Alvorada · Rio Grande do Sul · Brasil",
  github: "https://github.com/igorvt23",
  githubUser: "igorvt23",
  linkedin: "https://www.linkedin.com/in/igor-viana-tomaz-080583238",
  instagram: "https://www.instagram.com/igor_vtomaz/",
  instagramHandle: "@igor_vtomaz",
} as const;

export const skills = {
  frontend: ["React", "React Native", "Expo", "Next.js", "Vue", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind"],
  backend: ["Node.js", "NestJS", "Java", "Spring Boot", "Python", "PHP", "C"],
  data: ["MySQL", "Firebase", "Firestore"],
  tools: ["Git", "GitHub", "Vercel", "Docker", "JUnit", "Figma", "Blender"],
  ai: ["Claude", "ChatGPT", "Codex", "Figma Make", "Nano Banana"],
} as const;

/** When Igor started working professionally as a web developer. */
export const careerStart = "2025-02-01";

/**
 * Extra facts the IgorBot may use (in Portuguese; it translates when answering).
 * Add a line here for anything new it should know: company, role, availability, hobbies...
 */
export const botFacts: string[] = [
  "Trabalha profissionalmente como desenvolvedor web desde fevereiro de 2025.",
  "Começou a estudar programação no fim de 2022, com um curso de Git e GitHub, e seguiu com JavaScript, MySQL, lógica e orientação a objetos e PHP.",
  "Cursa Ciência da Computação na UniRitter desde 2023. Já concluiu unidades de engenharia de software, sistemas distribuídos e mobile, inteligência artificial, computação gráfica, estruturas de dados, teoria da computação e compiladores, big data e gestão e qualidade de software.",
  "Em 2026 passou a criar produtos completos com IA, do design ao deploy: GoRide (desde fevereiro), FitGamify, Dailyfy, SALDO.EXE, o Forge (em construção) e este portfólio.",
  "Costuma publicar os apps na Vercel e versionar tudo no GitHub.",
  "Usa o Claude e o ChatGPT para desenvolver, revisar e documentar código; Codex para programar; Figma Make para telas; Nano Banana para imagens.",
  "Gosta de entender como as coisas funcionam por trás e de resolver problemas de forma lógica e organizada.",
];
