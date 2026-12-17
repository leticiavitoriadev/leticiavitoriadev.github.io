import type { Profile } from "../types";
import photo from "../assets/leticia.jpg";

/**
 * Dados pessoais e links.
 * Preencha os campos vazios ("") — enquanto estiverem vazios, os botões
 * correspondentes aparecem desativados, sem levar a lugar nenhum.
 */
export const profile: Profile = {
  name: "Letícia Vitória Souza",
  shortName: "Letícia",
  roles: ["Engenharia de Computação", "Desenvolvedora Full Stack", "Computer Vision Developer"],
  about: [
    "Sou estudante de Engenharia de Computação no Instituto Federal da Paraíba (IFPB), com interesse em desenvolvimento de software, inteligência artificial, visão computacional e sistemas embarcados.",
    "Atualmente, atuo como desenvolvedora Full Stack no Laboratório ASSERT, participando do desenvolvimento de soluções tecnológicas. Também tenho experiência em visão computacional e processamento de imagens, trabalhando com Python, OpenCV e YOLO.",
    "Minha trajetória é marcada pela busca constante por conhecimento, pelo gosto de transformar ideias em soluções práticas e pela participação em projetos de pesquisa e desenvolvimento tecnológico.",
  ],
  interests: [
    "Desenvolvimento de software",
    "Inteligência artificial",
    "Visão computacional",
    "Sistemas embarcados",
  ],

  /** Foto de perfil (troque o arquivo em src/assets/leticia.jpg). */
  photo,
  photoAlt: "Retrato de Letícia Vitória Souza, de óculos e cabelo escuro na altura dos ombros",

  githubUsername: "leticiavitoriadev",

  // Coloque o PDF em /public/curriculo.pdf e escreva "curriculo.pdf"
  resumeUrl: "",

  links: {
    github: "https://github.com/leticiavitoriadev",
    linkedin: "https://www.linkedin.com/in/leticiavitoriadev/",
    email: "leticiavitoria.dev@gmail.com",
    instagram: "https://www.instagram.com/codewithleticia/",
  },
};
