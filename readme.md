# Meu Portfólio

Portfólio pessoal criado para apresentar meus projetos, certificados, formação e canais de contato.

## Tecnologias

- HTML semântico
- CSS responsivo
- JavaScript Vanilla

## Estrutura

- `index.html`: conteúdo e estrutura da página.
- `style.css`: tema, componentes e responsividade.
- `script.js`: menu mobile, abertura do WhatsApp, visualização ampliada dos certificados e entradas dos textos e painéis.
- `img/`: imagens utilizadas no portfólio.
- `img/certificados/`: imagens originais dos certificados exibidos na seção Certificados.
- `img/certificados/previews/`: versões otimizadas usadas nos cards para reduzir o carregamento da página.
- `docs/`: currículo em PDF.

## Manutenção do CSS

O arquivo `style.css` está dividido em seções numeradas. As principais decisões visuais ficam concentradas
nos *design tokens* do seletor `:root`, no início do arquivo.

Para alterar o tema global, prefira editar variáveis como:

- `--color-primary` e `--color-secondary`: cores de destaque.
- `--color-background` e `--color-text`: cores gerais.
- `--space-section`: espaçamento vertical das seções.
- `--space-heading` e `--space-grid`: espaçamento entre títulos e conteúdo e entre cards.
- `--content-width`: largura máxima do conteúdo.
- `--radius-lg`: arredondamento de cards e caixas.

Classes reutilizáveis:

- `.section`: espaçamento padrão das seções.
- `.section__title`: títulos de seção.
- `.glass-surface`: efeito de vidro usado em caixas e cards.
- `.navigation__inner`, `.navigation__brand` e `.navigation__toggle`: navegação horizontal no desktop e menu
  recolhível no mobile.
- `.hero__content`, `.hero__actions` e `.hero__social`: layout e navegação da apresentação inicial.
- `.about__layout` e `.about__content`: composição e painel único da seção Sobre mim.
- `.skills__category`: linhas responsivas das categorias dentro do painel Sobre mim.
- `.skills-card__item` e `.skills-card__icon`: chips informativos com ícones SVG inline.
- `.certificates__grid`: grid responsivo da seção de certificados.
- `.certificate-card`: card de certificado e seus elementos internos.
- `.certificate-dialog`: modal nativo de visualização ampliada dos certificados.

Os componentes seguem uma nomenclatura previsível, como `.project-card`, `.project-card__image` e
`.project-card__title`. Ao criar um novo projeto, copie apenas um elemento `<article class="project-card">`
existente no HTML, com os dados e a imagem do projeto.

## Movimento e acessibilidade

O Hero apresenta a foto, a saudação, o nome, o cargo, a descrição, os botões e os links profissionais em
uma sequência curta. O nome recebe uma máscara por palavra e um escalonamento por grafema. O cargo e os
títulos de seção entram por palavras. A descrição entra como um bloco. O efeito tipográfico mantém o
texto original acessível e restaura seus nós após a animação.

Use `data-reveal` para uma entrada curta na primeira interseção com a viewport e `data-reveal="panel"`
para um painel com entrada um pouco mais longa. Em títulos de texto simples, combine com
`data-split-text="words"`. O conteúdo de rolagem começa visível e só recebe a animação quando o
`IntersectionObserver` a aciona. A foto faz uma oscilação única em telas largas com ponteiro preciso.

Os tokens `--duration-*`, `--distance-*`, `--scale-*` e `--ease-*` concentram os ajustes de movimento
no início de `style.css`. O menu móvel abre a partir do canto do botão e usa `inert` para retirar os
links da ordem de Tab assim que fecha. Sem JavaScript, os links aparecem diretamente na barra móvel.
Com movimento reduzido, as entradas e transições ficam desativadas. O foco por teclado aparece imediatamente.

O portfólio usa a adaptação Vanilla do efeito tipográfico, sem dependências.

[Taste Skill](https://github.com/Leonxlnx/taste-skill) · [Transitions.dev](https://transitions.dev/skill.html)
· [React Bits Split Text](https://reactbits.dev/text-animations/split-text)

## Certificados

A seção Certificados apresenta as imagens disponíveis em `img/certificados`. Ao selecionar a prévia de um
certificado, o diálogo nativo permite visualizar a imagem ampliada e pode ser fechado pelo botão, pela tecla
`Esc` ou por um clique fora do conteúdo. O foco retorna à prévia. A saída animada usa transições da camada
superior do navegador quando disponíveis. Nos demais navegadores, o diálogo fecha imediatamente.

## Contato

Carlos Vinícius

- Email: carlosvinici32@gmail.com
- [LinkedIn](https://www.linkedin.com/in/carlosviniciusaa/)
- [GitHub](https://github.com/carlosviniciusaa)
- [WhatsApp](https://wa.me/5514996981360)
