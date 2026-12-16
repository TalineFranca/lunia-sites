/**
 * Título com uma palavra em destaque (itálico roxo com o traço amarelo embaixo).
 * Ex.: { start: "Quanto", highlight: "custa", end: "?" } vira "Quanto *custa*?".
 * Coloque um espaço no começo de `end` quando ele começar com uma palavra.
 */
export interface RichTitle {
  start?: string;
  highlight: string;
  end?: string;
}

/** Cabeçalho padrão de cada seção: número, etiqueta, título e texto de apoio. */
export interface SectionCopy {
  index: string;
  label: string;
  title: RichTitle;
  intro?: string;
}

/** "landing" = uma página só; "site" = várias páginas */
export type ProjectType = "landing" | "site";

export interface Project {
  name: string;
  type: ProjectType;
  /** Páginas do site (só para type "site"); o card mostra a quantidade */
  pages?: string[];
  description: string;
  /** Tecnologias usadas, exibidas como etiquetas no card */
  technologies: string[];
  /** Caminho a partir da pasta public/, ex.: "/projetos/meu-projeto.webp" */
  image: string;
  imageAlt: string;
  url: string;
}

export interface TitledText {
  title: string;
  description: string;
}

export interface SiteType {
  name: string;
  summary: string;
  idealFor: string[];
}

export type PaymentIcon = "pix" | "card" | "split";

export interface PaymentMethod {
  icon: PaymentIcon;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
