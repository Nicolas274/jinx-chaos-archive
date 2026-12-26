const DDragon = 'https://ddragon.leagueoflegends.com/cdn/16.24.1';

// Intro: o letreiro acende, o míssil cruza a parede e a página é revelada.
const intro = document.getElementById('intro');
const skipIntro = document.getElementById('skipIntro');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let introFinished = false;
const introTimers = [];
function finishIntro() {
  if (introFinished) return;
  introFinished = true;
  introTimers.forEach(window.clearTimeout);
  document.body.classList.add('is-ready');
  intro.classList.add('intro--exit');
  window.setTimeout(() => intro.remove(), 950);
}
if (reducedMotion) {
  finishIntro();
} else {
  introTimers.push(window.setTimeout(() => document.getElementById('neonSign')?.classList.add('lit'), 180));
  introTimers.push(window.setTimeout(() => intro.classList.add('intro--launch'), 650));
  introTimers.push(window.setTimeout(() => intro.classList.add('intro--boom'), 1550));
  introTimers.push(window.setTimeout(finishIntro, 2750));
}
skipIntro.addEventListener('click', finishIntro);

// Rolagem com inércia natural (respeita a preferência por movimento reduzido).
if (!reducedMotion && window.Lenis) {
  const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: true, wheelMultiplier: 0.9, touchMultiplier: 1.15, lerp: 0.085 });
  function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
}

// Indicador discreto de progresso da página.
const scrollProgress = document.getElementById('scrollProgress');
function updateScrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? window.scrollY / max : 0;
  if (scrollProgress) scrollProgress.style.transform = `scaleX(${progress})`;
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

// Menu responsivo.
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Animação de entrada das áreas conforme a rolagem.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Abas da lore: Arcane e a biografia original do universo de Runeterra.
const loreTabs = document.querySelectorAll('.lore-tab');
loreTabs.forEach(tab => tab.addEventListener('click', () => {
  loreTabs.forEach(item => {
    const selected = item === tab;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-selected', String(selected));
  });
  document.querySelectorAll('.lore-panel').forEach(panel => {
    const selected = panel.id === `lore-${tab.dataset.lore}`;
    panel.hidden = !selected;
    panel.classList.toggle('active', selected);
  });
}));

// Arquivo de habilidades. Textos explicam o funcionamento sem depender de números de balanceamento.
const abilities = {
  passive: {
    code: 'PASSIVE_00', index: 'PASSIVA // 00', type: 'MOVIMENTO · RESET',
    name: 'ANIME-SE!', overline: 'A ADRENALINA DO CAOS',
    icon: `${DDragon}/img/passive/Jinx_Passive.png`,
    description: 'Quando Jinx participa de um abate de campeão, monstro épico ou destruição de estrutura, ela entra em uma onda de empolgação: recebe um grande aumento de velocidade de movimento e velocidade de ataque por alguns segundos.',
    tipTitle: 'APROVEITE O EMBALO', tip: 'Uma assistência pode mudar completamente uma luta. Conseguiu o primeiro abate? Reposicione-se e continue disparando.'
  },
  q: {
    code: 'SPELL_Q', index: 'HABILIDADE // Q', type: 'ALTERNÂNCIA · ATAQUE BÁSICO',
    name: 'TROCANDO!', overline: 'DUAS ARMAS. DUAS FORMAS DE CAOS.',
    icon: `${DDragon}/img/spell/JinxQ.png`,
    description: 'Jinx alterna entre Pow-Pow, sua metralhadora, e Fishbones, seu lança-mísseis. Pow-Pow acumula velocidade de ataque ao disparar continuamente. Fishbones amplia o alcance e causa dano em área, mas consome mana e reduz a velocidade de ataque.',
    tipTitle: 'ESCOLHA A FERRAMENTA CERTA', tip: 'Use Pow-Pow para derreter alvos próximos e Fishbones para alcançar inimigos distantes ou atingir vários adversários agrupados.'
  },
  w: {
    code: 'SPELL_W', index: 'HABILIDADE // W', type: 'PROJÉTIL · LENTIDÃO',
    name: 'ZAP!', overline: 'SORRIA PARA A CÂMERA.',
    icon: `${DDragon}/img/spell/JinxW.png`,
    description: 'Jinx dispara um raio de choque em linha reta com seu Zapper. O primeiro inimigo atingido sofre dano, tem a velocidade de movimento reduzida e pode ser revelado mesmo fora da visão direta.',
    tipTitle: 'MIRE ANTES DE DISPARAR', tip: 'O tempo de preparação deixa o disparo previsível. Procure usar o controle de grupo de um aliado ou a lentidão para garantir o acerto.'
  },
  e: {
    code: 'SPELL_E', index: 'HABILIDADE // E', type: 'ARMADILHA · ENRAIZAMENTO',
    name: 'MORDIDINHA FLAMEJANTE!', overline: 'NÃO PISE NA GRAMA.',
    icon: `${DDragon}/img/spell/JinxE.png`,
    description: 'Jinx espalha uma fileira de granadas-armadilha que armam após um breve intervalo. Campeões inimigos que passam por elas ficam enraizados, enquanto as granadas causam dano na área.',
    tipTitle: 'PROTEJA SUA RETIRADA', tip: 'Coloque as armadilhas em passagens estreitas, sob um inimigo imobilizado ou atrás de você para dificultar uma perseguição.'
  },
  r: {
    code: 'SPELL_R', index: 'HABILIDADE // R', type: 'GLOBAL · DANO EM ÁREA',
    name: 'SUPER MEGA MÍSSIL DA MORTE!', overline: 'ENTREGA EXPRESSA DE DESTRUIÇÃO.',
    icon: `${DDragon}/img/spell/JinxR.png`,
    description: 'Jinx lança um enorme míssil que atravessa o mapa. Ele explode ao atingir um campeão inimigo, causando dano em área; quanto maior a distância percorrida, maior o impacto. O dano também considera a vida já perdida pelo alvo.',
    tipTitle: 'OLHE O MAPA INTEIRO', tip: 'A ultimate pode finalizar uma luta longe da sua rota. Acompanhe a vida dos adversários e antecipe a movimentação deles.'
  }
};
const abilityButtons = document.querySelectorAll('.ability-button');
function selectAbility(key) {
  const ability = abilities[key];
  if (!ability) return;
  abilityButtons.forEach(button => {
    const selected = button.dataset.ability === key;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-selected', String(selected));
  });
  document.querySelector('.detail-index').textContent = ability.index;
  document.querySelector('.detail-type').textContent = ability.type;
  document.getElementById('abilityLargeIcon').src = ability.icon;
  document.getElementById('abilityTitle').textContent = ability.name;
  document.querySelector('.detail-overline').textContent = ability.overline;
  document.getElementById('abilityDescription').textContent = ability.description;
  document.getElementById('abilityTipTitle').textContent = ability.tipTitle;
  document.getElementById('abilityTip').textContent = ability.tip;
  document.getElementById('abilityCode').textContent = ability.code;
}
abilityButtons.forEach(button => button.addEventListener('click', () => selectAbility(button.dataset.ability)));

// Catálogo de skins. Os números de splash seguem os identificadores públicos do Data Dragon.
const skins = [
  { id: 0, name: 'Jinx', edition: 'CLASSIC', rarity: 'ORIGINAL', quote: '“A primeira faísca nunca é a última.”' },
  { id: 1, name: 'Jinx Cidade do Crime', edition: 'CRIME CITY', rarity: 'LEGACY', quote: '“A cidade é minha. Só estou reorganizando as ruas.”' },
  { id: 2, name: 'Jinx Fogos de Artifício', edition: 'FIRECRACKER', rarity: 'LEGACY', quote: '“Uma comemoração sem explosão é só uma reunião.”' },
  { id: 3, name: 'Jinx Caça-Zumbis', edition: 'ZOMBIE SLAYER', rarity: 'LEGACY', quote: '“Cabeças rolando? Finalmente, um hobby saudável.”' },
  { id: 4, name: 'Jinx Guardiã Estelar', edition: 'STAR GUARDIAN', rarity: 'ÉPICA', quote: '“Salvar o universo? Desde que seja barulhento.”' },
  { id: 12, name: 'Jinx Duende Ambiciosa', edition: 'SNOWDOWN', rarity: 'LEGACY', quote: '“Ho-ho-ho... cuidado com o presente.”' },
  { id: 13, name: 'Jinx Odisseia', edition: 'ODYSSEY', rarity: 'ÉPICA', quote: '“O espaço é grande. Minha mira também.”' },
  { id: 20, name: 'PROJETO: Jinx', edition: 'PROJECT', rarity: 'ÉPICA', quote: '“Sistema atualizado. Caos otimizado.”' },
  { id: 29, name: 'Jinx Cupido Mortal', edition: 'HEARTSEEKER', rarity: 'LEGACY', quote: '“Amor à primeira explosão.”' },
  { id: 37, name: 'Jinx Inimiga de Arcane', edition: 'ARCANE', rarity: 'SÉRIE ARCANE', quote: '“Algumas histórias não terminam em paz.”' },
  { id: 38, name: 'Jinx Felina de Batalha', edition: 'BATTLE CAT', rarity: 'ÉPICA', quote: '“Miau? Isso foi um rugido.”' },
  { id: 40, name: 'Jinx Felina de Batalha de Prestígio', edition: 'PRESTIGE BATTLE CAT', rarity: 'PRESTÍGIO', quote: '“O caos também sabe se vestir bem.”' },
  { id: 51, name: 'Jinx Kawaii Café', edition: 'CAFÉ CUTIES', rarity: 'ÉPICA', quote: '“Um docinho, dois tiros e um café para viagem.”' },
  { id: 60, name: 'Jinx Fragmentada de Arcane', edition: 'ARCANE', rarity: 'SÉRIE ARCANE', quote: '“Toda história merece uma reviravolta explosiva.”' },
  { id: 62, name: 'Jinx T1', edition: 'ESPORTS', rarity: 'CAMPEONATO', quote: '“A vitória fica melhor com fogos de artifício.”' },
  { id: 65, name: 'Jinx Canção do Oceano', edition: 'OCEAN SONG', rarity: 'ÉPICA', quote: '“Aumenta o volume. O resto eu resolvo.”' }
];
let selectedSkin = 13;
const skinGallery = document.getElementById('skinGallery');
const skinStage = document.getElementById('skinStage');
const skinStageImage = document.getElementById('skinStageImage');
function skinImage(skin) { return `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Jinx_${skin.id}.jpg`; }
function renderSkinGallery() {
  skinGallery.innerHTML = '';
  skins.forEach((skin, index) => {
    const button = document.createElement('button');
    button.className = `skin-card${index === selectedSkin ? ' active' : ''}`;
    button.type = 'button';
    button.setAttribute('aria-label', `Selecionar ${skin.name}`);
    button.setAttribute('aria-pressed', String(index === selectedSkin));
    const img = document.createElement('img');
    img.src = skinImage(skin);
    img.alt = '';
    img.loading = 'lazy';
    const label = document.createElement('span');
    label.textContent = skin.name;
    button.append(img, label);
    button.addEventListener('click', () => selectSkin(index));
    skinGallery.append(button);
  });
}
function selectSkin(index) {
  selectedSkin = (index + skins.length) % skins.length;
  const skin = skins[selectedSkin];
  skinStage.classList.add('changing');
  window.setTimeout(() => {
    skinStageImage.src = skinImage(skin);
    skinStageImage.alt = skin.name;
    document.getElementById('skinTitle').textContent = skin.name.toUpperCase();
    document.getElementById('skinEdition').textContent = skin.edition;
    document.getElementById('skinRarity').textContent = skin.rarity;
    document.getElementById('skinQuote').textContent = skin.quote;
    document.getElementById('skinCounter').textContent = String(selectedSkin + 1).padStart(2, '0');
    document.getElementById('skinStageNumber').textContent = `${String(selectedSkin + 1).padStart(3, '0')} / 016`;
    renderSkinGallery();
    skinStage.classList.remove('changing');
  }, 160);
}
document.getElementById('skinPrev').addEventListener('click', () => selectSkin(selectedSkin - 1));
document.getElementById('skinNext').addEventListener('click', () => selectSkin(selectedSkin + 1));
renderSkinGallery();

// Ranking ilustrativo — perfis e estatísticas fictícios, para demonstrar os filtros.
const demoPlayers = [
  { name: 'PowPowEnjoyer', tag: '0420', server: 'BR', tier: 'DESAFIANTE', games: 1842, winrate: 68.4, mastery: '2.8M' },
  { name: 'RocketQueen', tag: 'JINX', server: 'KR', tier: 'DESAFIANTE', games: 2110, winrate: 67.9, mastery: '3.1M' },
  { name: 'FishbonesMain', tag: 'ADC', server: 'EUW', tier: 'GRÃO-MESTRE', games: 1560, winrate: 66.8, mastery: '2.2M' },
  { name: 'GetExcited', tag: '222', server: 'NA', tier: 'GRÃO-MESTRE', games: 1328, winrate: 65.7, mastery: '1.9M' },
  { name: 'ZauniteDream', tag: 'POW', server: 'BR', tier: 'MESTRE', games: 987, winrate: 64.9, mastery: '1.5M' },
  { name: 'ChompersEnjoyer', tag: 'EUNE', server: 'EUNE', tier: 'MESTRE', games: 1105, winrate: 64.2, mastery: '1.7M' },
  { name: 'BlueFlameJinx', tag: '777', server: 'KR', tier: 'MESTRE', games: 945, winrate: 63.8, mastery: '1.4M' },
  { name: 'LooseCannon', tag: 'ADC', server: 'EUW', tier: 'MESTRE', games: 1220, winrate: 62.9, mastery: '1.8M' },
  { name: 'MissileDiff', tag: 'LOL', server: 'LAN', tier: 'GRÃO-MESTRE', games: 870, winrate: 62.4, mastery: '1.2M' },
  { name: 'BoomAndZoom', tag: 'NA1', server: 'NA', tier: 'MESTRE', games: 1012, winrate: 61.8, mastery: '1.3M' },
  { name: 'ArcanePowder', tag: 'BR1', server: 'BR', tier: 'DIAMANTE I', games: 760, winrate: 60.6, mastery: '980K' }
];
const rankingBody = document.getElementById('rankingBody');
const regionFilter = document.getElementById('regionFilter');
const rankingEmpty = document.getElementById('rankingEmpty');
function renderRanking() {
  const region = regionFilter.value;
  const rows = demoPlayers.filter(player => region === 'ALL' || player.server === region).sort((a,b) => b.winrate - a.winrate);
  rankingBody.innerHTML = '';
  rankingEmpty.hidden = rows.length > 0;
  rows.forEach((player, index) => {
    const tr = document.createElement('tr');
    const tdRank = document.createElement('td');
    tdRank.innerHTML = `<span class="rank-position ${index < 3 ? 'top' : ''}">${String(index + 1).padStart(2, '0')}</span>`;
    const tdPlayer = document.createElement('td');
    const playerCell = document.createElement('div'); playerCell.className = 'player-cell';
    const avatar = document.createElement('img'); avatar.className = 'player-avatar'; avatar.src = `${DDragon}/img/champion/Jinx.png`; avatar.alt = 'Jinx';
    const nameWrap = document.createElement('div');
    const name = document.createElement('span'); name.className = 'player-name'; name.textContent = player.name;
    const tag = document.createElement('small'); tag.className = 'player-tag'; tag.textContent = `#${player.tag}`;
    nameWrap.append(name, tag); playerCell.append(avatar, nameWrap); tdPlayer.append(playerCell);
    const tdServer = document.createElement('td'); tdServer.innerHTML = `<span class="server-code">${player.server}</span>`;
    const tdTier = document.createElement('td'); tdTier.className = 'rank-tier'; tdTier.textContent = player.tier;
    const tdGames = document.createElement('td'); tdGames.textContent = player.games.toLocaleString('pt-BR');
    const tdWin = document.createElement('td'); tdWin.className = 'winrate'; tdWin.textContent = `${player.winrate.toFixed(1).replace('.', ',')}%`;
    const tdMastery = document.createElement('td'); tdMastery.className = 'mastery'; tdMastery.textContent = player.mastery;
    tr.append(tdRank, tdPlayer, tdServer, tdTier, tdGames, tdWin, tdMastery);
    rankingBody.append(tr);
  });
}
regionFilter.addEventListener('change', renderRanking);
renderRanking();
