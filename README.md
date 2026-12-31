# Jinx — O Gatilho Desenfreado

Uma página de fã em português feita por Nícolas Carvalho, KhaoZ#0501. Nasceu de uma competição entre amigos para estudar front-end e design com IA.

## Rodar no computador

No pacote para GitHub Pages, extraia tudo para uma pasta e abra `index.html`. Para testar com um servidor local, rode `python -m http.server 8000` na pasta que contém o HTML e acesse [localhost](http://localhost:8000). O projeto usa HTML, CSS e JavaScript puro e funciona sem compilação.

## Publicar com GitHub Pages

[Documentação de publicação do GitHub](https://docs.github.com/pt/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

1. Extraia o ZIP. Envie o **conteúdo** da pasta extraída para a raiz do repositório. Confira se `index.html`, `style.css` e `assets/` aparecem juntos na aba **Code**. O ZIP em si não é a página.
2. Em **Settings → Pages**, selecione **Deploy from a branch**, escolha a branch que contém os arquivos e a pasta **/(root)**. Salve.
3. Acompanhe a publicação em **Actions** e confira a URL em **Settings → Pages**.

Use um repositório de teste ou uma nova branch para preservar trabalhos existentes. Os caminhos são relativos e funcionam em subdiretórios.

## Onde experimentar

| Arquivo | O que mudar |
| --- | --- |
| `index.html` | Estrutura, navegação, créditos e perfis. |
| `style.css` | Cores em `:root`, tipografia, efeitos e adaptação por largura de tela. |
| `intro.js` | Madeira, letreiro, trajetória e explosão desenhados com Canvas 2D. |
| `content.js` | Oito capítulos de Arcane, quatro do universo do jogo, habilidades e skins. |
| `main.js` | Seleção de capas, capítulos, galeria, ranking, som e rolagem. |
| `ranking.js` | Estatísticas locais organizadas por servidor. |
| `assets/` | Arte, ícones, fontes, letreiros em SVG e trilha instrumental original. |

A abertura automática dura cerca de 2,3 segundos e pode ser pulada com Esc. Acesse a página sem um fragmento de URL para vê-la desde o início. Se a preferência do dispositivo for reduzir movimento, a abertura automática é desativada. O som fica desligado até o visitante ativá-lo. Use as setas do teclado com os controles em foco. A arte ampliada também aceita as setas e Esc.

## Como ler o ranking

O [OP.GG](https://op.gg/pt/lol/leaderboards/champions/jinx?region=br) organiza especialistas pelo volume de jogos com a campeã em Diamante II ou acima. Esta versão contém os primeiros 50 perfis de cada um dos 15 servidores disponíveis em 30 de dezembro de 2026, no horário de Brasília. Cada servidor conserva a ordem da fonte. A visão mundial reúne esses 750 registros por jogos, com desempate pelo percentual de vitórias. Trata-se de uma amostra, com limite de 50 perfis por servidor, que não mede habilidade absoluta.

O site não faz novas consultas ao OP.GG. Para atualizar, substitua os dados em `ranking.js` respeitando a ordem dos campos no comentário inicial. Atualize também a data no HTML e neste documento. Cada apelido é um link para o perfil no OP.GG.

## Arte, referências e créditos

- [Jinx no site da Riot Games](https://www.leagueoflegends.com/pt-br/champions/jinx/) e [biografia no Universo de League of Legends](https://universe.leagueoflegends.com/pt_BR/champion/jinx/). Ícones, habilidades e galeria de [Data Dragon 16.24.1](https://ddragon.leagueoflegends.com/cdn/16.24.1/data/pt_BR/champion/Jinx.json). A coleção reúne a aparência clássica e 15 skins de LoL para PC, sem os cromas. A frase da aparência clássica vem da página oficial da campeã no Universo de LoL. As outras são textos de fã.
- Fontes Beaufort for LoL e Spiegel usadas pelo [site de League of Legends](https://www.leagueoflegends.com/pt-br/), obtidas da CDN de fontes da Riot.
- [Arcane](https://www.netflix.com/title/81435684) pertence aos seus respectivos titulares. O texto reconta as duas temporadas, incluindo o final. Referências da [Netflix Tudum](https://www.netflix.com/tudum/articles/arcane-season-1-recap) e da [Fortiche Production](https://forticheprod.com/portfolio/arcane-season-2/).
- Imagens de capa via [Wallpaper Abyss](https://wall.alphacoders.com/big.php?i=1388438), [Meristation](https://en.as.com/meristation/news/good-news-for-arcane-fans-riot-confirms-brutally-exciting-new-release-n/) e [Wallpaper Abyss](https://wall.alphacoders.com/big.php?i=1400236). Imagens da história via [Fortiche](https://forticheprod.com/portfolio/arcane-season-2/), [Zerochan](https://www.zerochan.net/4510921), [WallpaperSafari](https://wallpapersafari.com/powder-arcane-wallpapers/) e [Winter is Coming](https://winteriscoming.net/arcane-season-2-remains-searingly-beautiful-and-devastating-in-act-ii-episode-4-6-review-01jd2ctgjnbq).
- Ilustração da seção do criador aproveitada do [projeto de Nícolas](https://github.com/Nicolas274/jinx-chaos-archive). A abertura, os grafites vetoriais e a trilha instrumental foram criados para esta página com auxílio de IA.
- [GitHub do criador](https://github.com/Nicolas274) • [KhaoZ#0501](https://op.gg/pt/lol/summoners/br/KhaoZ-0501)

Projeto independente de fã, sem endosso ou patrocínio da Riot Games ou da Netflix. O código não concede licença sobre marcas, fontes ou imagens de terceiros. Verifique os termos dos titulares antes de redistribuir os materiais.
