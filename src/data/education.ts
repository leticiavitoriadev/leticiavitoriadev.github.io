import type { Education } from "../types";

/** Formação acadêmica. Preencha `period` e a instituição do curso técnico quando quiser. */
export const education: Education[] = [
  {
    institution: "Instituto Federal da Paraíba (IFPB)",
    course: "Engenharia de Computação",
    level: "Bacharelado",
    period: "",
    focusAreas: [
      "Engenharia de Software",
      "Inteligência Artificial",
      "Visão Computacional",
      "Sistemas Embarcados",
      "Arquitetura de Computadores",
      "Desenvolvimento de Sistemas",
    ],
  },
  {
    institution: "",
    course: "Programação de Jogos",
    level: "Formação técnica",
    period: "",
    note: "Base em lógica de programação, desenvolvimento de jogos e pensamento interativo.",
  },
];
