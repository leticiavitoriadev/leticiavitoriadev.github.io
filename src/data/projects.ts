import type { ManualProject } from "../types";

/**
 * Projetos apresentados manualmente.
 *
 * - `repo`: nome exato do repositório no GitHub. Quando `profile.githubUsername`
 *   estiver preenchido e o repositório existir, o card ganha automaticamente
 *   link, estrelas e linguagens vindas da API.
 * - `url`: link manual, usado quando o repositório não é encontrado.
 * - `featured`: aparece em destaque no topo da seção.
 */
export const manualProjects: ManualProject[] = [
  {
    id: "visao-computacional",
    title: "Sistema de Visão Computacional",
    summary: "Detecção e classificação de objetos utilizando técnicas de visão computacional.",
    context: "Desenvolvido no contexto do Laboratório ASSERT.",
    technologies: ["Python", "OpenCV", "YOLO", "C++"],
    art: "vision",
    repo: "Vision_Computer",
    url: "https://github.com/leticiavitoriadev/Vision_Computer",
    featured: true,
  },
  {
    id: "fechadura-fpga",
    title: "Controle de Acesso com FPGA",
    summary:
      "Fechadura digital com gerenciamento de senhas, máquina de estados finitos, controle de acesso e temporizadores.",
    technologies: ["FPGA", "Verilog", "Lógica digital", "Máquinas de estados finitos"],
    art: "fsm-lock",
    repo: "Electronic_Lock_FPGA_",
    url: "https://github.com/leticiavitoriadev/Electronic_Lock_FPGA_",
    featured: true,
  },
  {
    id: "iluminacao-fpga",
    title: "Controle de Iluminação com FPGA",
    summary: "Controle de iluminação com modos automático e manual, usando sensores, temporizadores e máquina de estados finitos.",
    technologies: ["Verilog", "FPGA", "Sistemas digitais"],
    art: "lighting",
    repo: "",
    url: "",
  },
  {
    id: "stm32",
    title: "Sistemas Embarcados com STM32",
    summary: "Aplicações com microcontroladores STM32 envolvendo temporizadores, interrupções, GPIO, DAC e captura de sinais.",
    technologies: ["C", "STM32", "STM32CubeIDE", "Microcontroladores"],
    art: "mcu",
    repo: "Microcontroladores-e-Microprocessadores",
    url: "https://github.com/leticiavitoriadev/Microcontroladores-e-Microprocessadores",
    featured: true,
  },
  {
    id: "seam-carving",
    title: "Seam Carving",
    summary: "Redimensionamento inteligente de imagens com técnicas de processamento digital de imagens.",
    context: "Projeto acadêmico.",
    technologies: ["Processamento de imagens", "Programação"],
    art: "seam",
    repo: "",
    url: "",
  },
  {
    id: "web",
    title: "Projetos de Desenvolvimento Web",
    summary: "Projetos acadêmicos e práticos de aplicações web, interfaces e funcionalidades Full Stack.",
    technologies: ["HTML", "CSS", "JavaScript"],
    art: "web",
    repo: "",
    url: "",
  },
];

/**
 * Repositórios do GitHub que devem aparecer em destaque (nomes exatos),
 * além dos projetos manuais marcados como `featured`.
 */
export const featuredRepos: string[] = [];

/** Repositórios que não devem aparecer na galeria (nomes exatos). */
export const hiddenRepos: string[] = [
  "leticiavitoriadev", // README do perfil
  "img", // repositório de imagens
  "leticiavitoriadev.github.io", // o próprio site publicado
];
