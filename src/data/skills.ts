import { Code2, Layers, ScanEye, Cpu, Wrench } from "lucide-react";
import type { SkillGroup } from "../types";

/** Competências e conhecimentos — sem níveis de proficiência, apenas o que é usado. */
export const skillGroups: SkillGroup[] = [
  {
    title: "Linguagens de programação",
    icon: Code2,
    items: ["Python", "Java", "C/C++", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Desenvolvimento",
    icon: Layers,
    items: ["Desenvolvimento Full Stack", "Git e GitHub", "GitLab", "Scrum", "Kanban", "Linux"],
  },
  {
    title: "Inteligência artificial e visão computacional",
    icon: ScanEye,
    items: ["OpenCV", "YOLO", "Processamento de imagens", "Detecção e classificação de objetos", "Visão computacional"],
  },
  {
    title: "Sistemas embarcados e hardware",
    icon: Cpu,
    items: ["STM32", "STM32CubeIDE", "Microcontroladores", "FPGA", "Verilog", "Sistemas digitais"],
  },
  {
    title: "Outras competências",
    icon: Wrench,
    items: ["Suporte técnico", "Manutenção de computadores", "Análise e resolução de problemas", "Trabalho em equipe"],
  },
];
