class Bullet {
  constructor(x, y, angle, speed) {
    speed     = speed || 530;
    this.x    = x;
    this.y    = y;
    this.vx   = Math.cos(angle) * speed;
    this.vy   = Math.sin(angle) * speed;
    this.radius = 5;
    this.dead   = false;
    this.trail  = [];
  }

  update(dt, cw, ch) {
    this.trail.push({ x: this.x, y: this.y });
    if (this.trail.length > 8) this.trail.shift();

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    if (this.x < -40 || this.x > cw + 40 ||
        this.y < -40 || this.y > ch + 40) {
      this.dead = true;
    }
  }

  draw(ctx) {
    // Trail
    for (let i = 0; i < this.trail.length; i++) {
      const f = i / this.trail.length;
      ctx.globalAlpha = f * 0.45;
      ctx.fillStyle   = '#ffe066';
      ctx.beginPath();
      ctx.arc(this.trail[i].x, this.trail[i].y, this.radius * f, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Core
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();

    // Bright center
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(this.x - 1, this.y - 1, 2, 0, Math.PI * 2);
    ctx.fill();
  }
}
