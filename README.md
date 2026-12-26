# JINX // CHAOS ARCHIVE

Landing page não oficial dedicada à campeã Jinx, de League of Legends. Projeto de estudo de front-end e design, com foco em animações, narrativa visual, responsividade e interações em JavaScript puro.

## Como executar

1. Extraia a pasta do projeto.
2. Abra `index.html` no navegador.
3. Para uma experiência de desenvolvimento mais fiel, rode um servidor local (por exemplo, a extensão **Live Server** do VS Code).

Não há instalação de dependências, build ou backend.

## Funcionalidades

- Abertura cinematográfica com letreiro neon, míssil e explosão; opção para pular.
- Layout responsivo e navegação por seções.
- História com alternância entre a versão de *Arcane* e a biografia do universo original de League of Legends.
- Abas interativas para a passiva e as habilidades Q, W, E e R.
- Vitrine com 16 skins selecionáveis, troca de splash art e texto temático.
- Ranking demonstrativo com filtro por região/servidor.
- Links para os perfis do criador no OP.GG e GitHub.

## Dados e limitações

O ranking usa nomes e estatísticas **fictícios**, criados somente para demonstrar a tabela e o filtro. Não representa o ranking real do OP.GG. A página não faz scraping nem possui integração com uma API de terceiros. Para dados reais, será necessário verificar uma fonte/API autorizada, seus termos e limites de uso.

As descrições das habilidades são resumos informativos e evitam valores numéricos que podem mudar com patches. A versão de Data Dragon usada nos endereços dos ícones é `16.24.1`; atualize os URLs em `script.js` e `index.html` quando quiser alinhar os ícones a uma versão posterior.

## Tecnologias

- HTML5
- CSS3 (Grid, Flexbox, animações e media queries)
- JavaScript puro (DOM, IntersectionObserver e estado local)

## Publicação no GitHub Pages

1. Crie um repositório público no GitHub.
2. Envie os arquivos desta pasta para a raiz do repositório.
3. Em **Settings → Pages**, escolha a branch principal e a pasta `/ (root)`.
4. Salve e aguarde o GitHub Pages publicar o endereço.

## Créditos e propriedade intelectual

Este é um projeto de fã, sem afiliação ou endosso da Riot Games ou da Netflix. League of Legends, Jinx, Arcane e suas artes/logos pertencem aos respectivos titulares. As splash arts e ícones são carregados da CDN pública Data Dragon da Riot Games; o retrato de Arcane usa uma imagem de wallpaper hospedada pelo UHDpaper. As fontes Cinzel e Rajdhani são servidas pelo Google Fonts.

Referências consultadas:

- [Riot Games — Jinx (campeã, habilidades e skins)](https://www.leagueoflegends.com/pt-br/champions/jinx/)
- [Universo de League of Legends — Jinx](https://universe.leagueoflegends.com/pt_BR/champion/jinx/)
- [Netflix Tudum — personagens de Arcane](https://www.netflix.com/tudum/articles/arcane-every-league-of-legends-character)
- [Data Dragon](https://developer.riotgames.com/docs/lol#data-dragon)
- [Imagem de referência Arcane — UHDpaper](https://www.uhdpaper.com/2024/11/jinx-arcane-s2.html)
