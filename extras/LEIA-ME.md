# Artes para redes sociais

- `banner-linkedin/`: banners de 1584 × 396 px (tamanho recomendado pelo LinkedIn)
  - `banner.html` (opção 1), `banner-2-projetos.html`, `banner-3-codigo.html`, `banner-4-gradiente.html`
- `post-instagram/post-instagram.html`: post de 1080 × 1350 px (formato vertical do feed)

Os arquivos usam os mesmos tokens do portfólio (`comum.css`).
Nas opções 2, 3, 4 e no post, a marcação `{{CORNERS}}` é trocada pelos cantos da caixa de detecção (`corners.txt`) na hora de gerar a imagem.

Para gerar os PNGs (precisa de `pip install playwright pillow` e `playwright install chromium`):

    python renderizar.py banner-linkedin banner-2-projetos.html:1584:396
    python renderizar.py post-instagram post-instagram.html:1080:1350
