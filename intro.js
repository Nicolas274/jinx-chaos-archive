// Abertura em Canvas. A parede e o letreiro são desenhados uma única vez por reprodução.
(() => {
  const cover = document.getElementById('intro');
  const stage = document.getElementById('burst');
  const skip = document.getElementById('skip');
  const replay = document.getElementById('replay');
  const ctx = stage.getContext('2d');
  const prefersStill = matchMedia('(prefers-reduced-motion: reduce)');
  const random = (a, b) => a + Math.random() * (b - a);
  const tau = Math.PI * 2;
  let board,
    light,
    w,
    h,
    frame,
    manual = false;
  function surface() {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c.getContext('2d');
  }
  function poly(g, points, color) {
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(...points[0]);
    points.slice(1).forEach((p) => g.lineTo(...p));
    g.closePath();
    g.fill();
  }
  function timber(g) {
    const dy = h / 8;
    g.fillStyle = '#090612';
    g.fillRect(0, 0, w, h);
    for (let j = 0; j < 8; j++) {
      const y = j * dy,
        knot = random(0, w),
        level = random(0.1, 0.9) * dy;
      const grad = g.createLinearGradient(0, y, 0, y + dy);
      grad.addColorStop(0, '#836076');
      grad.addColorStop(0.04, '#432e38');
      grad.addColorStop(0.6, j % 2 ? '#2c1e28' : '#382734');
      grad.addColorStop(1, '#140e1c');
      g.fillStyle = grad;
      g.fillRect(0, y + 2, w, dy - 4);
      for (let k = 0; k < dy * 2; k++) {
        let yy = random(5, dy - 5),
          x0 = random(-w * 0.3, w);
        const a = random(8, 29),
          d = yy - level;
        g.strokeStyle = k % 3 === 1 ? '#f8a78528' : '#09040f52';
        g.lineWidth = random(0.4, 2.5);
        g.beginPath();
        const end = x0 + random(70, w * 0.47);
        for (let x = x0; x < end; x += 9) {
          const bend = Math.sign(d) * 11 * Math.exp(-(((x - knot) / 70) ** 2) - (d / 22) ** 2);
          g.lineTo(x, y + yy + bend + Math.sin(x / 65 + yy / 11) * 1.5 + random(-a / 26, a / 26));
        }
        g.stroke();
      }
      g.fillStyle = '#0c071f88';
      g.beginPath();
      g.ellipse(knot, level + y, 25, 7, 0.06, 0, tau);
      g.fill();
      for (const x of [w * 0.07, w * 0.93]) {
        g.fillStyle = '#0e0916';
        g.beginPath();
        g.arc(x, y + 0.48 * dy, 6, 0, tau);
        g.fill();
        g.fillStyle = '#756471';
        g.fillRect(x - 3, y + 0.48 * dy - 4, 6, 1.3);
      }
    }
    const tint = g.createRadialGradient(w / 2, h * 0.5, 0, w / 2, h * 0.5, w * 0.66);
    tint.addColorStop(0, '#10042244');
    tint.addColorStop(0.68, '#05031399');
    tint.addColorStop(1, '#020412fa');
    g.fillStyle = tint;
    g.fillRect(0, 0, w, h);
    const cold = g.createLinearGradient(0, 0, w, h);
    cold.addColorStop(0, '#00ccff38');
    cold.addColorStop(0.5, '#11032300');
    cold.addColorStop(1, '#e800632f');
    g.fillStyle = cold;
    g.fillRect(0, 0, w, h);
  }
  function neon(g) {
    const scale = Math.min(w / 820, h / 530);
    g.translate(w / 2, h / 2);
    g.scale(scale, scale);
    g.rotate(-0.12);
    g.translate(-300, -128);
    const text = new Path2D(
      'M15 63L185 35 M126 49L85 212Q66 268 12 157 M224 60L171 218 M243 218L315 39 359 208 435 32 M440 58L571 226 M592 37L406 230',
    );
    const paint = new Path2D(
      'M69 32L35 -15 82 4 96 -39 118 0 159 -30 141 19Z M132 264 Q295 229 515 247 L386 266',
    );
    g.lineJoin = 'round';
    g.lineCap = 'round';
    for (const [path, color] of [
      [text, '#ff087c'],
      [paint, '#14ecff'],
    ]) {
      g.shadowColor = color;
      for (const [width, blur, ink] of [
        [38, 94, color + '44'],
        [19, 38, color],
        [11, 14, color],
        [5, 3, '#fff6fa'],
      ]) {
        g.lineWidth = width;
        g.shadowBlur = blur;
        g.strokeStyle = ink;
        g.stroke(path);
      }
    }
  }
  function projectile(t) {
    const length = Math.min(w, h) * (0.76 - 0.51 * t);
    const x = w * (-0.28 + 1.28 * t - 0.5 * t * t),
      y = h * (0.87 - 0.66 * t + 0.29 * t * t);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.43 + 0.25 * t);
    ctx.scale(length / 300, length / 300);
    poly(
      ctx,
      [
        [-40, -24],
        [-290, -43],
        [-195, -9],
        [-360, 16],
        [-220, 17],
        [-246, 42],
        [-38, 18],
      ],
      '#fc127e',
    );
    poly(
      ctx,
      [
        [-40, -15],
        [-202, 7],
        [-36, 20],
      ],
      '#7ffbff',
    );
    poly(
      ctx,
      [
        [-58, -30],
        [-107, -77],
        [-14, -59],
        [33, -22],
        [27, 27],
        [-18, 57],
        [-100, 75],
        [-58, 16],
      ],
      '#26cfea',
    );
    const shell = new Path2D('M-62 -35 L45 -43 Q112 -42 164 0 Q110 42 45 42 L-62 36Z');
    const shine = ctx.createLinearGradient(0, -42, 0, 42);
    shine.addColorStop(0, '#ff75a8');
    shine.addColorStop(0.18, '#f6277d');
    shine.addColorStop(0.5, '#a7195d');
    shine.addColorStop(0.75, '#650c45');
    shine.addColorStop(1, '#251744');
    ctx.strokeStyle = '#120f25';
    ctx.lineWidth = 7;
    ctx.fillStyle = shine;
    ctx.fill(shell);
    ctx.stroke(shell);
    ctx.fillStyle = '#070f24';
    ctx.fillRect(-43, -38, 19, 76);
    ctx.strokeStyle = '#8dffff';
    ctx.lineWidth = 6;
    ctx.strokeRect(-40, -38, 9, 74);
    ctx.stroke(new Path2D('M56 -23l24 19 M55 -2l27 -25'));
    poly(
      ctx,
      [
        [34, 12],
        [139, 1],
        [107, 22],
        [55, 29],
      ],
      '#150e29',
    );
    for (let i = 0; i < 5; i++)
      poly(
        ctx,
        [
          [42 + i * 17, 13 - i * 2],
          [51 + i * 17, 24 - i * 2],
          [59 + i * 17, 11 - i * 2],
        ],
        '#fff9da',
      );
    ctx.restore();
  }
  function end() {
    cancelAnimationFrame(frame);
    cover.hidden = true;
    document.body.classList.remove('opening');
    document.querySelector('main').inert = false;
    document.querySelector('header').inert = false;
    if (manual) replay.focus({ preventScroll: true });
    stage.width = stage.height = 1;
    board = light = null;
  }
  function start(repeat) {
    manual = repeat;
    if (repeat) window.scrollTo({ top: 0, behavior: 'instant' });
    w = stage.width = Math.min(innerWidth, 1800);
    h = stage.height = Math.round((w * innerHeight) / innerWidth);
    board = surface();
    light = surface();
    timber(board);
    neon(light);
    const shards = Array.from({ length: 160 }, (_, n) => ({
      a: random(0, tau),
      length: random(0.12, 0.91),
      r: random(3, 26),
      spin: random(-8, 8),
      color: ['#180d2a', '#ff277b', '#ffd99a', '#50efff', '#704249'][n % 5],
    }));
    cover.hidden = false;
    document.body.classList.add('opening');
    document.querySelector('main').inert = true;
    document.querySelector('header').inert = true;
    skip.focus({ preventScroll: true });
    let then;
    ctx.drawImage(board.canvas, 0, 0);
    function render(now) {
      then ??= now;
      const ms = Math.max(0, now - then);
      if (ms >= 2320) return end();
      const t = Math.min(1, ms / 1450);
      ctx.clearRect(0, 0, w, h);
      if (ms < 1450) {
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.scale(1.08 - 0.08 * t, 1.08 - 0.08 * t);
        ctx.translate(-w / 2, -h / 2);
        ctx.drawImage(board.canvas, 0, 0);
        ctx.globalAlpha =
          ms < 130 ? 0.065 : ms < 245 ? 0.7 : ms < 300 ? 0.18 : Math.min(1, 0.4 + (ms - 300) / 190);
        ctx.drawImage(light.canvas, 0, 0);
        ctx.restore();
        if (ms > 910) projectile((ms - 910) / 540);
      } else {
        const p = (ms - 1450) / 870,
          k = 1 - (1 - p) ** 2,
          rad = Math.hypot(w, h);
        ctx.save();
        ctx.translate(w / 2, h / 2);
        if (p < 0.48) {
          ctx.drawImage(board.canvas, -w / 2, -h / 2);
          ctx.globalCompositeOperation = 'destination-out';
          ctx.beginPath();
          for (let i = 0; i < 100; i++) {
            const a = (i * tau) / 100,
              r = rad * (0.06 + k) * (0.83 + 0.21 * Math.sin(i * 38));
            ctx.lineTo(r * Math.cos(a), r * Math.sin(a));
          }
          ctx.closePath();
          ctx.fill();
          ctx.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = 1 - p / 0.48;
          for (const [n, color, size] of [
            [35, '#ff1286', 0.85],
            [23, '#16e3fc', 0.53],
            [17, '#fffae4', 0.45],
          ]) {
            const pts = [];
            for (let j = 0; j < n * 2; j++) {
              const a = (j * tau) / (n * 2),
                d = rad * size * (0.13 + k) * (j % 2 ? 0.5 : 1.2 + Math.sin(j * 54) * 0.37);
              pts.push([Math.cos(a) * d, Math.sin(a) * d]);
            }
            poly(ctx, pts, color);
          }
        }
        ctx.globalAlpha = 1 - p;
        for (const s of shards) {
          ctx.save();
          const r = s.length * k * rad;
          ctx.translate(Math.cos(s.a) * r, Math.sin(s.a) * r + h * p * p * 0.38);
          ctx.rotate(s.a + p * s.spin);
          poly(
            ctx,
            [
              [0, 0],
              [-s.r * 3, -s.r * 0.35],
              [-s.r, s.r * 0.7],
            ],
            s.color,
          );
          ctx.restore();
        }
        ctx.restore();
      }
      frame = requestAnimationFrame(render);
    }
    frame = requestAnimationFrame(render);
  }
  skip.onclick = end;
  replay.onclick = () => start(true);
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !cover.hidden) end();
  });
  if (!prefersStill.matches && !location.hash && scrollY < 2) start(false);
})();
