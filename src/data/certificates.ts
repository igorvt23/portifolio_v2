import type { L10n } from "./projects";

export type CertKind = "degree" | "course";

export type Certificate = {
  id: string;
  title: L10n;
  issuer: string;
  hours: number;
  /** ISO date */
  date: string;
  kind: CertKind;
  area: "engineering" | "theory" | "web" | "data" | "ai" | "business";
};

/** Image of the certificate, served from /public. */
export const certImage = (c: Certificate) => `/img/certificates/${c.id}.png`;

const t = (pt: string, en: string, es: string): L10n => ({ pt, en, es });

export const certificates: Certificate[] = [
  { id: "gqs", title: t("Gestão e qualidade de software", "Software management and quality", "Gestión y calidad de software"), issuer: "UniRitter", hours: 160, date: "2025-12-22", kind: "degree", area: "engineering" },
  { id: "bigdata", title: t("Análise de dados e big data", "Data analysis and big data", "Análisis de datos y big data"), issuer: "UniRitter", hours: 160, date: "2025-12-22", kind: "degree", area: "data" },
  { id: "tcc", title: t("Teoria da computação e compiladores", "Theory of computation and compilers", "Teoría de la computación y compiladores"), issuer: "UniRitter", hours: 160, date: "2025-07-08", kind: "degree", area: "theory" },
  { id: "edaa", title: t("Estruturas de dados e análise de algoritmos", "Data structures and algorithm analysis", "Estructuras de datos y análisis de algoritmos"), issuer: "UniRitter", hours: 160, date: "2025-07-08", kind: "degree", area: "theory" },
  { id: "cg", title: t("Computação gráfica e realidade virtual", "Computer graphics and virtual reality", "Computación gráfica y realidad virtual"), issuer: "UniRitter", hours: 160, date: "2024-12-24", kind: "degree", area: "engineering" },
  { id: "math", title: t("Estruturas matemáticas", "Mathematical structures", "Estructuras matemáticas"), issuer: "UniRitter", hours: 160, date: "2024-12-24", kind: "degree", area: "theory" },
  { id: "eng", title: t("Modelos, métodos e técnicas da engenharia de software", "Software engineering models, methods and techniques", "Modelos, métodos y técnicas de ingeniería de software"), issuer: "UniRitter", hours: 160, date: "2024-07-23", kind: "degree", area: "engineering" },
  { id: "ia", title: t("Inteligência artificial", "Artificial intelligence", "Inteligencia artificial"), issuer: "UniRitter", hours: 160, date: "2024-07-23", kind: "degree", area: "ai" },
  { id: "ux", title: t("Usabilidade, desenvolvimento web, mobile e jogos", "Usability, web, mobile and game development", "Usabilidad, desarrollo web, móvil y juegos"), issuer: "UniRitter", hours: 160, date: "2023-12-29", kind: "degree", area: "web" },
  { id: "dist", title: t("Sistemas distribuídos e mobile", "Distributed and mobile systems", "Sistemas distribuidos y móviles"), issuer: "UniRitter", hours: 160, date: "2023-12-29", kind: "degree", area: "engineering" },
  { id: "inov", title: t("Inovação, sustentabilidade e competitividade empresarial", "Innovation, sustainability and business competitiveness", "Innovación, sostenibilidad y competitividad empresarial"), issuer: "UniRitter", hours: 160, date: "2023-07-08", kind: "degree", area: "business" },
  { id: "php", title: t("PHP básico", "PHP basics", "PHP básico"), issuer: "Curso em Vídeo", hours: 40, date: "2024-08-31", kind: "course", area: "web" },
  { id: "poo", title: t("Lógica, algoritmos e programação orientada a objetos", "Logic, algorithms and object-oriented programming", "Lógica, algoritmos y programación orientada a objetos"), issuer: "UNA", hours: 78, date: "2024-01-13", kind: "course", area: "engineering" },
  { id: "mysql-cev", title: t("MySQL", "MySQL", "MySQL"), issuer: "Curso em Vídeo", hours: 40, date: "2023-08-16", kind: "course", area: "data" },
  { id: "proposta-valor", title: t("Proposta de valor no desenvolvimento de software", "Value proposition in software development", "Propuesta de valor en el desarrollo de software"), issuer: "Universidade Potiguar", hours: 28, date: "2023-07-25", kind: "course", area: "business" },
  { id: "js", title: t("Introdução à programação em JavaScript", "Introduction to JavaScript programming", "Introducción a la programación en JavaScript"), issuer: "UNA", hours: 40, date: "2023-06-03", kind: "course", area: "web" },
  { id: "devlinks", title: t("DevLinks", "DevLinks", "DevLinks"), issuer: "Rocketseat", hours: 5, date: "2023-04-17", kind: "course", area: "web" },
  { id: "git", title: t("Git e GitHub: trabalhe colaborativamente", "Git and GitHub: collaborate like a pro", "Git y GitHub: trabaja en equipo"), issuer: "Anhembi Morumbi", hours: 24, date: "2022-12-13", kind: "course", area: "engineering" },
];

export const totalHours = certificates.reduce((s, c) => s + c.hours, 0);
