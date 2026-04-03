class Particle {
  constructor(x, y, color, vx, vy, life) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.vx = (vx !== undefined) ? vx : (Math.random() - 0.5) * 180;
    this.vy = (vy !== undefined) ? vy : (Math.random() - 0.5) * 180;
    this.life    = (life !== undefined) ? life : randRange(0.3, 0.7);
    this.maxLife = this.life;
    this.size    = randRange(3, 7);
    this.dead    = false;
  }

  update(dt) {
    this.x  += this.vx * dt;
    this.y  += this.vy * dt;
    this.vx *= 0.88;
    this.vy *= 0.88;
    this.life -= dt;
    if (this.life <= 0) this.dead = true;
  }

  draw(ctx) {
    const alpha = this.life / this.maxLife;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = this.color;
    const s = this.size * alpha;
    ctx.fillRect(this.x - s / 2, this.y - s / 2, s, s);
    ctx.globalAlpha = 1;
  }
}

class FloatingText {
  constructor(x, y, text, color) {
    this.x = x;
    this.y = y;
    this.text    = text;
    this.color   = color;
    this.life    = 1.0;
    this.maxLife = 1.0;
    this.vy      = -55;
    this.dead    = false;
  }

  update(dt) {
    this.y  += this.vy * dt;
    this.vy *= 0.94;
    this.life -= dt;
    if (this.life <= 0) this.dead = true;
  }

  draw(ctx) {
    ctx.globalAlpha = this.life / this.maxLife;
    ctx.fillStyle   = this.color;
    ctx.font        = 'bold 15px monospace';
    ctx.textAlign   = 'center';
    ctx.fillText(this.text, this.x, this.y);
    ctx.globalAlpha = 1;
    ctx.textAlign   = 'left';
  }
}

function spawnBlood(particles, x, y, color) {
  const count = 16;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + randRange(-0.4, 0.4);
    const speed = randRange(60, 200);
    particles.push(new Particle(
      x, y, color,
      Math.cos(angle) * speed,
      Math.sin(angle) * speed,
      randRange(0.4, 1.0)
    ));
  }
}
