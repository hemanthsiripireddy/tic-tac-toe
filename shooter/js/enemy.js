class Enemy {
  constructor(x, y, type, speedMult) {
    this.x    = x;
    this.y    = y;
    this.type = type;
    this.dead  = false;
    this.angle = 0;
    this.flashTimer = 0;

    switch (type) {
      case 'grunt':
        this.radius     = 14;
        this.baseSpeed  = randRange(55, 80);
        this.hp         = 1;
        this.maxHp      = 1;
        this.color      = '#e84040';
        this.scoreValue = 10;
        break;
      case 'runner':
        this.radius     = 11;
        this.baseSpeed  = randRange(130, 175);
        this.hp         = 1;
        this.maxHp      = 1;
        this.color      = '#ff9020';
        this.scoreValue = 20;
        break;
      case 'tank':
        this.radius     = 22;
        this.baseSpeed  = randRange(30, 46);
        this.hp         = 3;
        this.maxHp      = 3;
        this.color      = '#9b59b6';
        this.scoreValue = 50;
        break;
    }
    this.speed = this.baseSpeed * (speedMult || 1);
  }

  update(dt, tx, ty) {
    this.angle  = angleTo(this.x, this.y, tx, ty);
    this.x     += Math.cos(this.angle) * this.speed * dt;
    this.y     += Math.sin(this.angle) * this.speed * dt;
    if (this.flashTimer > 0) this.flashTimer -= dt;
  }

  hit(particles) {
    this.hp--;
    this.flashTimer = 0.12;
    if (this.hp <= 0) {
      spawnBlood(particles, this.x, this.y, this.color);
      this.dead = true;
      return true;
    }
    // Small chip particles on partial hit
    for (let i = 0; i < 5; i++) {
      particles.push(new Particle(this.x, this.y, this.color));
    }
    return false;
  }

  draw(ctx) {
    const flash = this.flashTimer > 0;

    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle + Math.PI / 2);

    switch (this.type) {
      case 'grunt':  drawGrunt(ctx,  this.radius, flash); break;
      case 'runner': drawRunner(ctx, this.radius, flash); break;
      case 'tank':   drawTank(ctx,   this.radius, flash); break;
    }

    ctx.restore();

    // Tank HP bar (drawn in world space, no rotation)
    if (this.type === 'tank' && this.hp < this.maxHp) {
      const bw = 44, bh = 5;
      const bx = this.x - bw / 2;
      const by = this.y - this.radius - 12;
      ctx.fillStyle = '#1a0a1a';
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = '#9b59b6';
      ctx.fillRect(bx, by, bw * (this.hp / this.maxHp), bh);
      ctx.strokeStyle = '#555';
      ctx.lineWidth   = 1;
      ctx.strokeRect(bx, by, bw, bh);
    }
  }
}
