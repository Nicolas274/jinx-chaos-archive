'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function el(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}
function press(controls, index) {
  controls.forEach((node, i) => node.setAttribute('aria-pressed', i === index));
}
function change(node) {
  node.classList.remove('changed');
  void node.offsetWidth;
  node.classList.add('changed');
}
function cycle(n, length) {
  return (n + length) % length;
}
function keyboard(root, perform) {
  root.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const controls = $$('button', root);
    const to = cycle(
      controls.indexOf(event.target) + (event.key === 'ArrowLeft' ? -1 : 1),
      controls.length,
    );
    perform(to);
    $$('button', root)[to].focus({ preventScroll: true });
  });
}

// Navegação e animações de entrada
const header = $('header'),
  links = $$('nav a'),
  sections = $$('main section');
function setMenu(open) {
  header.classList.toggle('open', open);
  $('.hamburger').setAttribute('aria-expanded', open);
}
$('.hamburger').onclick = () => setMenu(!header.classList.contains('open'));
document.addEventListener('click', (e) => {
  if (!e.target.closest('.hamburger')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false);
    $('.hamburger').focus();
  }
});
function positionNav() {
  header.classList.toggle('scrolled', scrollY > 30);
  const distance = document.documentElement.scrollHeight - innerHeight;
  header.style.setProperty('--read', Math.min(1, Math.max(0, scrollY / Math.max(1, distance))));
  if (!reduced.matches && scrollY <= innerHeight)
    $('.side-art').style.translate = '0 ' + -scrollY * 0.13 + 'px';
  let index = sections.findLastIndex((section) => section.getBoundingClientRect().top < innerHeight * 0.4);
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 12) index = links.length - 1;
  links.forEach((link, i) => {
    if (i === Math.max(0, index)) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
let navTick = false;
addEventListener(
  'scroll',
  () => {
    if (navTick) return;
    navTick = true;
    requestAnimationFrame(() => {
      positionNav();
      navTick = false;
    });
  },
  { passive: true },
);
addEventListener('resize', positionNav);
const reveal = new IntersectionObserver(
  (entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
        reveal.unobserve(entry.target);
      }
  },
  { threshold: 0.12 },
);
$$('.reveal').forEach((node) => reveal.observe(node));

// A capa muda somente por ação do visitante.
function scene(i) {
  $('#inicio').dataset.scene = i;
  press($$('.stills button'), i);
  $$('.portrait').forEach((node, n) => node.setAttribute('aria-hidden', n !== i));
}
$$('.stills button').forEach((btn, i) => (btn.onclick = () => scene(i)));
keyboard($('.stills'), scene);
scene(0);
const track = $('#track'),
  sound = $('#sound');
track.volume = 0.48;
function soundDisplay(on) {
  sound.setAttribute('aria-pressed', on);
  sound.setAttribute('aria-label', on ? 'Desligar som' : 'Ativar som');
  $('b', sound).textContent = on ? 'on' : 'off';
}
sound.onclick = async () => {
  if (!track.paused) return track.pause();
  try {
    await track.play();
  } catch {
    $('b', sound).textContent = 'indisponível';
  }
};
track.onplay = () => soundDisplay(true);
track.onpause = () => soundDisplay(false);

// Os pontos de luz são independentes da fotografia e param fora da capa.
function lights() {
  const canvas = $('#dust'),
    ctx = canvas.getContext('2d');
  let w,
    h,
    frame,
    visible = false,
    last = 0;
  const dots = Array.from({ length: 130 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    size: 0.3 + Math.random() ** 3 * 2.6,
    speed: 0.1 + Math.random() * 0.35,
    angle: Math.random() * 6.28,
    color: i % 3 ? '#ff2698' : '#3ceaff',
  }));
  function resize() {
    w = canvas.width = canvas.clientWidth;
    h = canvas.height = canvas.clientHeight;
  }
  function draw(time) {
    if (time - last > 32 || reduced.matches) {
      last = time;
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const x = d.x * w + Math.sin(d.angle + time * 0.0004) * 18;
        const y = (((d.y * h - time * d.speed * 0.028) % h) + h) % h;
        if (x > w * 0.52 && x < w * 0.88 && y < h * 0.57) continue;
        ctx.globalAlpha = 0.54 + 0.32 * Math.sin(d.angle + time * 0.002);
        ctx.fillStyle = ctx.shadowColor = d.color;
        ctx.shadowBlur = d.size * 3;
        ctx.beginPath();
        ctx.ellipse(x, y, d.size * 0.68, d.size * 1.28, 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (visible && !reduced.matches) frame = requestAnimationFrame(draw);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    resize();
    draw(0);
  }
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    refresh();
  }).observe(canvas);
  addEventListener('resize', refresh);
  reduced.addEventListener('change', refresh);
}
lights();

// História
let storyMode = 0,
  storyIndex = 0;
const tabs = $$('.story-switch button');
function readChapter(index) {
  const bringIntoView = $('.story-switch').getBoundingClientRect().top < 76;
  const list = stories[storyMode];
  storyIndex = cycle(index, list.length);
  const [period, title, img, caption, ...paragraphs] = list[storyIndex];
  const page = $('.story-pages');
  page.replaceChildren(
    el('small', period + ' · ' + (storyIndex + 1) + ' / ' + list.length),
    el('h3', title),
    ...paragraphs.map((p) => el('p', p)),
  );
  change(page);
  $('#story-image').src = 'assets/' + img;
  $('#story-image').alt = caption;
  $('figcaption').textContent = caption;
  press($$('#chapters button'), storyIndex);
  $('#story-prev').disabled = storyIndex === 0;
  $('#story-next').disabled = storyIndex === list.length - 1;
  if (bringIntoView && !document.hidden && document.activeElement.closest('#historia'))
    $('.story-copy').scrollIntoView({ block: 'start' });
}
function readMode(index) {
  storyMode = index;
  press(tabs, index);
  $('#chapters').replaceChildren(
    ...stories[index].map((chapter, n) => {
      const dot = el('button');
      dot.setAttribute('aria-label', 'Capítulo ' + (n + 1) + ', ' + chapter[1]);
      dot.title = chapter[1];
      dot.onclick = () => readChapter(n);
      return dot;
    }),
  );
  $('#spoilers').textContent = index
    ? 'Baseado na biografia clássica do Universo de League of Legends.'
    : 'Contém spoilers das duas temporadas de Arcane.';
  readChapter(0);
}
tabs.forEach((button, i) => (button.onclick = () => readMode(i)));
keyboard($('.story-switch'), readMode);
keyboard($('#chapters'), readChapter);
$('#story-prev').onclick = () => readChapter(storyIndex - 1);
$('#story-next').onclick = () => readChapter(storyIndex + 1);
readMode(0);

// Habilidades
function selectSpell(index) {
  const [key, name, type, description, tip] = abilities[index];
  const info = $('#spell-info'),
    hint = el('p');
  hint.className = 'tip';
  hint.append(el('strong', 'Na partida'), document.createTextNode(tip));
  info.replaceChildren(
    el('small', (key === 'P' ? '' : key + ' · ') + type),
    el('h3', name),
    el('p', description),
    hint,
  );
  press($$('#spells button'), index);
  change(info);
}
abilities.forEach(([key, name], i) => {
  const btn = el('button'),
    img = el('img');
  img.alt = '';
  img.src = 'assets/' + key + '.png';
  btn.setAttribute('aria-label', (key === 'P' ? 'Passiva' : key) + ' · ' + name);
  btn.append(img, el('span', key));
  btn.onclick = () => selectSpell(i);
  $('#spells').append(btn);
});
keyboard($('#spells'), selectSpell);
selectSpell(1);

// Vitrine
const strip = $('#thumbnails'),
  full = $('#lightbox');
let skinIndex = 0;
function selectSkin(index) {
  skinIndex = cycle(index, skins.length);
  const [id, title, tone, x, line] = skins[skinIndex];
  const artwork = 'assets/skins/' + id + '.jpg';
  $('#splash').src = artwork;
  $('#splash').alt = title;
  $('#skins').style.setProperty('--tone', tone);
  $('#skins').style.setProperty('--art-x', x + '%');
  $('.skin-info h3').textContent = title;
  $('.skin-info p').textContent = '“' + line + '”';
  change($('.skin-info'));
  if (full.open) updateFull();
  const btns = $$('button', strip);
  press(btns, skinIndex);
  $('.count').replaceChildren(el('b', String(skinIndex + 1).padStart(2, '0')), ' / ' + skins.length);
  const active = btns[skinIndex];
  const shift = active.getBoundingClientRect().left - strip.getBoundingClientRect().left;
  strip.scrollTo({
    left: strip.scrollLeft + shift - (strip.clientWidth - active.offsetWidth) / 2,
    behavior: reduced.matches ? 'instant' : 'smooth',
  });
}
skins.forEach(([id, title], i) => {
  const button = el('button'),
    art = el('img');
  art.src = 'assets/skins/' + id + '.jpg';
  art.alt = '';
  art.loading = 'lazy';
  button.setAttribute('aria-label', title);
  button.title = title;
  button.append(art);
  button.onclick = () => selectSkin(i);
  strip.append(button);
});
keyboard(strip, selectSkin);
$('#skin-prev').onclick = () => selectSkin(skinIndex - 1);
$('#skin-next').onclick = () => selectSkin(skinIndex + 1);
selectSkin(0);
function updateFull() {
  $('img', full).src = $('#splash').src;
  $('img', full).alt = $('#splash').alt;
  $('p', full).textContent = $('#splash').alt;
}
$('#expand-art').onclick = () => {
  updateFull();
  full.showModal();
};
full.onkeydown = (event) => {
  if (event.key === 'ArrowLeft') selectSkin(skinIndex - 1);
  if (event.key === 'ArrowRight') selectSkin(skinIndex + 1);
};
$('#credits').onclick = () => $('#about').showModal();
$$('dialog').forEach((dialog) => {
  $('.close', dialog).onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)
      dialog.close();
  };
});

// Ranking do OP.GG. Perfis e nomes são inseridos como texto, inclusive em outros alfabetos.
const filter = $('#region'),
  pageSize = 10;
let ranked = [],
  pageNo = 0;
for (const [id, label] of Object.entries(regions))
  filter.add(new Option(label + ' (' + id.toUpperCase() + ')', id));
function showRank(page) {
  const maxPage = Math.ceil(ranked.length / pageSize) - 1;
  pageNo = Math.min(maxPage, Math.max(0, page));
  const start = pageNo * pageSize;
  const rows = ranked
    .slice(start, start + pageSize)
    .map(([name, tag, tier, games, wr, kda, profile, region], i) => {
      const tr = el('tr'),
        a = el('a'),
        img = el('img'),
        label = el('span', name);
      if (start + i < 3) tr.dataset.top = '';
      img.alt = 'Jinx';
      img.src = 'assets/icon.png';
      a.href = 'https://op.gg/pt/lol/summoners/' + region + '/' + profile;
      a.target = '_blank';
      a.rel = 'noopener';
      label.append(el('small', '#' + tag));
      label.dataset.rank = region.toUpperCase() + ' · ' + tier + ' · ' + kda + ' KDA';
      a.append(img, label);
      const who = el('td'),
        win = el('td'),
        bar = el('i');
      who.append(a);
      bar.style.setProperty('--wr', wr + '%');
      win.append(bar, el('em', wr + '%'));
      tr.append(
        el('td', start + i + 1),
        who,
        el('td', region.toUpperCase()),
        el('td', tier),
        el('td', games.toLocaleString('pt-BR')),
        el('td', kda),
        win,
      );
      return tr;
    });
  $('#ranks').replaceChildren(...rows);
  $('#page').textContent = pageNo + 1 + ' / ' + (maxPage + 1);
  $('#rank-prev').disabled = pageNo === 0;
  $('#rank-next').disabled = pageNo === maxPage;
}
function loadRanking() {
  const id = filter.value,
    global = id === 'all';
  ranked = (global ? Object.keys(regions) : [id]).flatMap((r) => players[r].map((row) => [...row, r]));
  if (global) ranked.sort((a, b) => b[3] - a[3] || b[4] - a[4]);
  $('#rank-source').href =
    'https://op.gg/pt/lol/leaderboards/champions/jinx?region=' + (global ? 'br' : id);
  $('#scope').textContent = global
    ? 'Recorte mundial com os 50 primeiros de cada um dos 15 servidores.'
    : '50 primeiros do servidor ' + id.toUpperCase() + '.';
  showRank(0);
}
function turnPage(delta) {
  showRank(pageNo + delta);
  if ($('.table-wrap').getBoundingClientRect().top < 76) $('#ranking').scrollIntoView();
}
filter.onchange = loadRanking;
$('#rank-prev').onclick = () => turnPage(-1);
$('#rank-next').onclick = () => turnPage(1);
loadRanking();
positionNav();
