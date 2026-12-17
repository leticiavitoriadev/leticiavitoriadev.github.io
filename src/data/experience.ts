import type { Experience } from "../types";

/**
 * Linha do tempo profissional, da mais recente para a mais antiga.
 * Os campos `period` estão vazios porque as datas não foram informadas:
 * preencha (ex.: "2024 — atual") e elas aparecem automaticamente.
 */
export const experiences: Experience[] = [
  {
    organization: "Laboratório ASSERT",
    role: "Desenvolvedora Full Stack",
    period: "",
    current: true,
    highlights: [
      "Desenvolvimento de soluções de software.",
      "Participação em projetos tecnológicos.",
      "Colaboração com equipes de desenvolvimento.",
      "Organização e acompanhamento de atividades com metodologias ágeis.",
      "Versionamento com Git, GitHub e GitLab.",
    ],
    tags: ["Full Stack", "Scrum", "Kanban", "Git"],
  },
  {
    organization: "Laboratório ASSERT",
    role: "Visão Computacional",
    period: "",
    highlights: [
      "Desenvolvimento de soluções utilizando Python.",
      "Processamento e análise de imagens.",
      "Utilização de OpenCV e YOLO.",
      "Detecção e classificação de objetos.",
      "Desenvolvimento e aprimoramento de soluções de visão computacional.",
    ],
    tags: ["Python", "OpenCV", "YOLO"],
  },
  {
    organization: "Experiências anteriores",
    role: "Suporte técnico em TI e ensino de programação",
    period: "",
    highlights: [
      "Suporte técnico em TI e Helpdesk N2.",
      "Manutenção e suporte de computadores.",
      "Atendimento e resolução de problemas técnicos.",
      "Apoio ao ensino de programação e desenvolvimento de atividades educacionais.",
    ],
    tags: ["Helpdesk N2", "Hardware", "Ensino"],
  },
];
