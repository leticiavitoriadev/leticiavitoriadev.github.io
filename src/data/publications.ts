import type { Publication } from "../types";

/**
 * Trabalhos nos Anais do XXIV SBGames (2025), conforme publicados na SBC OpenLib (SOL).
 * Fonte: https://sol.sbc.org.br/index.php/sbgames/issue/view/1578
 * Autores copiados exatamente como aparecem nos anais.
 */
export const publications: Publication[] = [
  {
    title: "Uso de jogos digitais na saúde: um levantamento no SBGames",
    authors: "Andreza C. dos Santos, Letícia Vitória S. Soares, Victor A. P. de Oliveira, Ianna Maria S. F. de Sousa",
    event: "SBGames 2025",
    track: "Trilha de Saúde, artigos completos",
    year: 2025,
    url: "https://sol.sbc.org.br/index.php/sbgames/article/view/37502",
  },
  {
    title: "Avaliação do Uso de Jogos Digitais Aplicados à Educação em Saúde na Prevenção de Doenças",
    authors:
      "Ana Beatriz Belo de A. Menezes, Ana Gabriela A. Gomes, Andreza C. dos Santos, Letícia Vitória S. Soares, Ianna Maria S. F. de Sousa, Victor A. P. de Oliveira",
    event: "SBGames 2025",
    track: "Trilha de Saúde, artigos completos",
    year: 2025,
    url: "https://sol.sbc.org.br/index.php/sbgames/article/view/37510",
  },
  {
    title: "Medicina em Jogo: Estudo Crítico sobre o Uso de Jogos Digitais para Ensino e Tratamento Médicos",
    authors:
      "Isabelle Lavínia dos Anjos Confessor, Sara Aymê M. Gaspar, Andreza C. dos Santos, Letícia Vitória S. Soares, Ianna Maria S. F. de Sousa, Victor A. P. de Oliveira",
    event: "SBGames 2025",
    track: "Trilha de Saúde, artigos completos",
    year: 2025,
    url: "https://sol.sbc.org.br/index.php/sbgames/article/view/37515",
  },
];

/** Grafia do seu nome nas publicações, destacada na lista de autores. */
export const authorName = "Letícia Vitória S. Soares";

/** Página dos anais completos. */
export const proceedingsUrl = "https://sol.sbc.org.br/index.php/sbgames/issue/view/1578";

export const academicActivities: string[] = [
  "Coautora de trabalhos publicados nos Anais do XXIV SBGames (2025), na Trilha de Saúde.",
  "Participação em atividades de pesquisa e desenvolvimento tecnológico.",
  "Interesse em inteligência artificial, visão computacional e engenharia de computação.",
];
