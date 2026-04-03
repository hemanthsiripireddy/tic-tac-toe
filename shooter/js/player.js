class Player {
  constructor(x, y) {
    this.x         = x;
    this.y         = y;
    this.radius    = 14;
    this.speed     = 195;
    this.angle     = 0;        // aim angle toward mouse
    this.lives     = 3;
    this.maxLives  = 3;
    this.shootCooldown = 0.5; // grace period at level start
    this.shootRate     = 0.22;
    this.invincible    = 0;
    this.dead          = false;
  }

  update(dt, input, cw, ch, bullets, particles) {
    // Movement
    let dx = 0, dy = 0;
    if (input.isDown('ArrowLeft') || input.isDown('KeyA')) dx -= 1;
    if (input.isDown('ArrowRight') || input.isDown('KeyD')) dx += 1;
    if (input.isDown('ArrowUp')   || input.isDown('KeyW')) dy -= 1;
    if (input.isDown('ArrowDown') || input.isDown('KeyS')) dy += 1;

    if (dx !== 0 && dy !== 0) { dx *= 0.7071; dy *= 0.7071; }

    this.x = clamp(this.x + dx * this.speed * dt, this.radius, cw - this.radius);
    this.y = clamp(this.y + dy * this.speed * dt, this.radius, ch - this.radius);

    // Aim
    this.angle = angleTo(this.x, this.y, input.mouse.x, input.mouse.y);

    // Shoot (hold mouse button for auto-fire)
    this.shootCooldown -= dt;
    if (input.mouse.down && this.shootCooldown <= 0) {
      this._shoot(bullets, particles);
    }

    if (this.invincible > 0) this.invincible -= dt;
  }

  _shoot(bullets, particles) {
    bullets.push(new Bullet(this.x, this.y, this.angle));
    this.shootCooldown = this.shootRate;

    // Muzzle flash
    const mx = this.x + Math.cos(this.angle) * 30;
    const my = this.y + Math.sin(this.angle) * 30;
    for (let i = 0; i < 5; i++) {
      const spread = (Math.random() - 0.5) * 0.9;
      const spd    = randRange(50, 130);
      particles.push(new Particle(
        mx, my, '#ffe066',
        Math.cos(this.angle + spread) * spd,
        Math.sin(this.angle + spread) * spd,
        0.08 + Math.random() * 0.1
      ));
    }
  }

  hit(particles) {
    if (this.invincible > 0) return false;
    this.lives--;
    this.invincible = 1.5;
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const s = randRange(70, 150);
      particles.push(new Particle(
        this.x, this.y, '#ff4444',
        Math.cos(a) * s, Math.sin(a) * s,
        randRange(0.4, 0.8)
      ));
    }
    if (this.lives <= 0) this.dead = true;
    return true;
  }

  draw(ctx) {
    // Flicker while invincible
    if (this.invincible > 0 && Math.floor(this.invincible * 10) % 2 === 0) return;

    ctx.save();
    ctx.translate(this.x, this.y);
    drawPlayerSprite(ctx, this.angle);
    ctx.restore();
  }
}
