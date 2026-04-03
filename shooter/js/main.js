const canvas = document.getElementById('gameCanvas');
const ctx    = canvas.getContext('2d');
const W = canvas.width;
const H = canvas.height;

// ── State ────────────────────────────────────────────────────────────────────
let state = 'menu'; // 'menu' | 'playing' | 'levelComplete' | 'gameOver'

let player, bullets, enemies, particles, floatingTexts;
let score, level, kills, levelConfig;
let spawnTimer, levelTransTimer;
let shakeTimer = 0;

let bestScore = +(localStorage.getItem('pixelAssaultBest') || 0);

// ── Init ─────────────────────────────────────────────────────────────────────
function initGame() {
  player       = new Player(W / 2, H / 2);
  bullets      = [];
  enemies      = [];
  particles    = [];
  floatingTexts = [];
  score        = 0;
  level        = 1;
  kills        = 0;
  spawnTimer   = 0;
  levelTransTimer = 0;
  levelConfig  = getLevelConfig(1);
}

function startNextLevel() {
  level++;
  levelConfig  = getLevelConfig(level);
  enemies.length = 0;
  bullets.length = 0;
  kills        = 0;
  spawnTimer   = 0;
  levelTransTimer = 0;
  player.shootCooldown = 0.5;
}

// ── Background ────────────────────────────────────────────────────────────────
function drawBg() {
  ctx.fillStyle = '#0d0d14';
  ctx.fillRect(0, 0, W, H);

  // Subtle dot grid
  ctx.fillStyle = 'rgba(255,255,255,0.055)';
  for (let x = 20; x < W; x += 40) {
    for (let y = 20; y < H; y += 40) {
      ctx.fillRect(x, y, 2, 2);
    }
  }
}

// ── Update ────────────────────────────────────────────────────────────────────
function updateMenu() {
  if (Input.isDown('Enter') || Input.consumeClick()) {
    initGame();
    state = 'playing';
  }
}

function updatePlaying(dt) {
  player.update(dt, Input, W, H, bullets, particles);

  // Spawn enemies
  spawnTimer += dt;
  if (spawnTimer >= levelConfig.spawnInterval) {
    spawnTimer = 0;
    if (enemies.length < levelConfig.maxEnemies) {
      const pos  = spawnEdgePos(W, H);
      const type = levelConfig.types[randInt(0, levelConfig.types.length - 1)];
      enemies.push(new Enemy(pos.x, pos.y, type, levelConfig.speedMult));
    }
  }

  // Update everything
  for (const e  of enemies)       e.update(dt, player.x, player.y);
  for (const b  of bullets)       b.update(dt, W, H);
  for (const p  of particles)     p.update(dt);
  for (const ft of floatingTexts) ft.update(dt);

  if (shakeTimer > 0) shakeTimer -= dt;

  // Bullet ↔ enemy
  for (const b of bullets) {
    if (b.dead) continue;
    for (const e of enemies) {
      if (e.dead) continue;
      if (circlesOverlap(b.x, b.y, b.radius, e.x, e.y, e.radius)) {
        b.dead = true;
        const killed = e.hit(particles);
        if (killed) {
          score += e.scoreValue;
          kills++;
          floatingTexts.push(new FloatingText(e.x, e.y - 10, `+${e.scoreValue}`, e.color));
        }
        break;
      }
    }
  }

  // Enemy ↔ player
  for (const e of enemies) {
    if (e.dead || player.dead) continue;
    if (circlesOverlap(e.x, e.y, e.radius, player.x, player.y, player.radius)) {
      if (player.hit(particles)) {
        shakeTimer = 0.32;
      }
    }
  }

  // Cull dead objects
  bullets       = bullets.filter(b  => !b.dead);
  enemies       = enemies.filter(e  => !e.dead);
  particles     = particles.filter(p  => !p.dead);
  floatingTexts = floatingTexts.filter(ft => !ft.dead);

  // Level complete?
  if (kills >= levelConfig.killGoal) {
    enemies.length = 0;
    bullets.length = 0;
    state = 'levelComplete';
    levelTransTimer = 0;
  }

  // Game over?
  if (player.dead) {
    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem('pixelAssaultBest', bestScore);
    }
    state = 'gameOver';
  }
}

function updateLevelComplete(dt) {
  levelTransTimer += dt;
  for (const p  of particles)     p.update(dt);
  for (const ft of floatingTexts) ft.update(dt);
  particles     = particles.filter(p  => !p.dead);
  floatingTexts = floatingTexts.filter(ft => !ft.dead);

  if (levelTransTimer >= 3) {
    startNextLevel();
    state = 'playing';
  }
}

function updateGameOver() {
  if (Input.isDown('Enter') || Input.consumeClick()) {
    initGame();
    state = 'playing';
  }
}

function update(dt) {
  switch (state) {
    case 'menu':          updateMenu();              break;
    case 'playing':       updatePlaying(dt);         break;
    case 'levelComplete': updateLevelComplete(dt);   break;
    case 'gameOver':      updateGameOver();           break;
  }
}

// ── Draw ──────────────────────────────────────────────────────────────────────
function drawGameWorld() {
  const shake = shakeTimer > 0 ? (shakeTimer / 0.32) * 9 : 0;

  if (shake > 0) {
    ctx.save();
    ctx.translate(
      (Math.random() - 0.5) * shake,
      (Math.random() - 0.5) * shake
    );
  }

  for (const p  of particles)     p.draw(ctx);
  for (const ft of floatingTexts) ft.draw(ctx);
  for (const b  of bullets)       b.draw(ctx);
  for (const e  of enemies)       e.draw(ctx);
  if (!player.dead) player.draw(ctx);

  if (shake > 0) ctx.restore();

  // Red flash on damage
  if (shakeTimer > 0) {
    ctx.fillStyle = `rgba(255,0,0,${(shakeTimer / 0.32) * 0.18})`;
    ctx.fillRect(0, 0, W, H);
  }
}

function draw() {
  drawBg();

  switch (state) {
    case 'menu':
      UI.drawMenu(ctx, W, H, bestScore);
      break;

    case 'playing':
      drawGameWorld();
      UI.drawHUD(ctx, W, H, player, score, level, kills, levelConfig.killGoal);
      break;

    case 'levelComplete':
      drawGameWorld();
      UI.drawHUD(ctx, W, H, player, score, level, kills, levelConfig.killGoal);
      UI.drawLevelComplete(ctx, W, H, level, score);
      break;

    case 'gameOver':
      UI.drawGameOver(ctx, W, H, score, level, bestScore);
      break;
  }
}

// ── Loop ──────────────────────────────────────────────────────────────────────
let lastTime = 0;
function loop(ts) {
  const dt = Math.min((ts - lastTime) / 1000, 0.05); // cap at 50 ms
  lastTime = ts;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

Input.init(canvas);
requestAnimationFrame(ts => { lastTime = ts; requestAnimationFrame(loop); });
