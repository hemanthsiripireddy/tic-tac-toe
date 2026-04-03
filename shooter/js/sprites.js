// All pixel-art drawing functions. All sprites drawn centered at (0,0).
// Sprites that face "up" (-Y) are rotated by (angle + PI/2) to face the
// correct direction before these functions are called.

function drawPlayerSprite(ctx, aimAngle) {
  ctx.save();
  ctx.rotate(aimAngle + Math.PI / 2);

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath();
  ctx.ellipse(1, 16, 11, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Gun barrel (pointing up = toward aim)
  ctx.fillStyle = '#555';
  ctx.fillRect(-3, -30, 6, 20);
  ctx.fillStyle = '#333';
  ctx.fillRect(-2, -32, 4, 6);
  ctx.fillStyle = '#888';
  ctx.fillRect(-2, -30, 2, 16); // highlight

  // Body
  ctx.fillStyle = '#1a7060';
  ctx.beginPath();
  ctx.arc(0, 2, 12, 0, Math.PI * 2);
  ctx.fill();

  // Chest plate
  ctx.fillStyle = '#2bc5ad';
  ctx.fillRect(-7, -2, 14, 10);

  // Head
  ctx.fillStyle = '#f4c07a';
  ctx.beginPath();
  ctx.arc(0, -4, 8, 0, Math.PI * 2);
  ctx.fill();

  // Helmet
  ctx.fillStyle = '#2a5530';
  ctx.fillRect(-8, -13, 16, 7);
  ctx.beginPath();
  ctx.arc(0, -11, 8, Math.PI, 0);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#111';
  ctx.fillRect(-4, -6, 3, 3);
  ctx.fillRect(1,  -6, 3, 3);

  // Legs
  ctx.fillStyle = '#1a5040';
  ctx.fillRect(-8, 10, 6, 7);
  ctx.fillRect(2,  10, 6, 7);

  ctx.restore();
}

function drawGrunt(ctx, r, flash) {
  ctx.fillStyle = flash ? '#fff' : '#e84040';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  if (flash) return;

  // Horns (pointing up toward player)
  ctx.fillStyle = '#aa1010';
  ctx.fillRect(-r + 1, -r - 4, 5, 10);
  ctx.fillRect(r - 6,  -r - 4, 5, 10);

  // Eyes
  ctx.fillStyle = '#ffee00';
  ctx.beginPath();
  ctx.arc(-4, -2, 3.5, 0, Math.PI * 2);
  ctx.arc( 4, -2, 3.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#500';
  ctx.beginPath();
  ctx.arc(-4, -2, 1.8, 0, Math.PI * 2);
  ctx.arc( 4, -2, 1.8, 0, Math.PI * 2);
  ctx.fill();

  // Angry brows
  ctx.strokeStyle = '#880000';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-7, -6); ctx.lineTo(-1, -4);
  ctx.moveTo( 7, -6); ctx.lineTo( 1, -4);
  ctx.stroke();

  // Mouth
  ctx.fillStyle = '#660000';
  ctx.fillRect(-5, 4, 10, 3);
}

function drawRunner(ctx, r, flash) {
  ctx.fillStyle = flash ? '#fff' : '#ff9020';
  ctx.beginPath();
  ctx.moveTo( 0, -r);
  ctx.lineTo( r * 0.6,  0);
  ctx.lineTo( 0,  r * 0.7);
  ctx.lineTo(-r * 0.6,  0);
  ctx.closePath();
  ctx.fill();

  if (flash) return;

  // Inner streak
  ctx.fillStyle = '#ffcc00';
  ctx.beginPath();
  ctx.moveTo( 0, -r * 0.65);
  ctx.lineTo( r * 0.25,  0);
  ctx.lineTo( 0,  r * 0.35);
  ctx.lineTo(-r * 0.25,  0);
  ctx.closePath();
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#cc2200';
  ctx.fillRect(-4, -r * 0.35, 3, 3);
  ctx.fillRect( 1, -r * 0.35, 3, 3);
}

function drawTank(ctx, r, flash) {
  ctx.fillStyle = flash ? '#fff' : '#9b59b6';
  ctx.fillRect(-r, -r, r * 2, r * 2);

  if (flash) return;

  // Armor plates
  ctx.fillStyle = '#7d3f9e';
  ctx.fillRect(-r, -r,     r * 2, 6);   // top
  ctx.fillRect(-r,  r - 6, r * 2, 6);   // bottom
  ctx.fillRect(-r, -r,     6, r * 2);   // left
  ctx.fillRect( r - 6, -r, 6, r * 2);  // right

  // Eyes
  ctx.fillStyle = '#ff0000';
  ctx.fillRect(-r * 0.65, -r * 0.45, r * 0.45, r * 0.35);
  ctx.fillRect( r * 0.2,  -r * 0.45, r * 0.45, r * 0.35);

  // Mouth
  ctx.fillStyle = '#330000';
  ctx.fillRect(-r * 0.55, r * 0.15, r * 1.1, r * 0.3);

  // Teeth
  ctx.fillStyle = '#dddddd';
  const tw = r * 0.2;
  for (let i = 0; i < 3; i++) {
    ctx.fillRect(-r * 0.45 + i * r * 0.4, r * 0.15, tw, r * 0.25);
  }
}
