const UI = {
  drawMenu(ctx, w, h, bestScore) {
    ctx.fillStyle = 'rgba(5,5,12,0.93)';
    ctx.fillRect(0, 0, w, h);

    // Title
    ctx.textAlign   = 'center';
    ctx.shadowColor = '#3ae0c8';
    ctx.shadowBlur  = 26;
    ctx.fillStyle   = '#3ae0c8';
    ctx.font        = 'bold 68px monospace';
    ctx.fillText('PIXEL ASSAULT', w / 2, h / 2 - 110);
    ctx.shadowBlur  = 0;

    // Controls hint
    ctx.fillStyle = '#667799';
    ctx.font      = '15px monospace';
    ctx.fillText('WASD / ARROWS  ·  MOUSE TO AIM  ·  HOLD LEFT CLICK TO SHOOT', w / 2, h / 2 - 58);

    // Pulsing prompt
    const pulse = 0.6 + 0.4 * Math.sin(Date.now() / 430);
    ctx.globalAlpha = pulse;
    ctx.fillStyle   = '#ffe066';
    ctx.font        = 'bold 26px monospace';
    ctx.fillText('[ CLICK  OR  PRESS ENTER  TO  START ]', w / 2, h / 2 + 10);
    ctx.globalAlpha = 1;

    // Best score
    if (bestScore > 0) {
      ctx.fillStyle = '#556688';
      ctx.font      = '18px monospace';
      ctx.fillText(`BEST SCORE: ${bestScore}`, w / 2, h / 2 + 62);
    }

    // Enemy legend
    ctx.font = '14px monospace';
    const ly = h / 2 + 122;
    ctx.fillStyle = '#e84040'; ctx.fillText('● GRUNT — 10 pts  slow',   w / 2 - 190, ly);
    ctx.fillStyle = '#ff9020'; ctx.fillText('◆ RUNNER — 20 pts  fast',  w / 2,       ly);
    ctx.fillStyle = '#9b59b6'; ctx.fillText('■ TANK — 50 pts  3 HP',    w / 2 + 190, ly);

    ctx.textAlign = 'left';
  },

  drawHUD(ctx, w, h, player, score, level, kills, killGoal) {
    ctx.shadowBlur = 0;

    // Score (left)
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffe066';
    ctx.font      = 'bold 20px monospace';
    ctx.fillText(`SCORE  ${score}`, 14, 32);

    // Level (center)
    ctx.textAlign = 'center';
    ctx.fillStyle = '#3ae0c8';
    ctx.font      = 'bold 20px monospace';
    ctx.fillText(`LEVEL ${level}`, w / 2, 32);

    // Kill count below level
    ctx.fillStyle = '#556688';
    ctx.font      = '13px monospace';
    ctx.fillText(`${kills} / ${killGoal} kills`, w / 2, 50);

    // Kill progress bar
    const bw = 160, bh = 4;
    const bx = w / 2 - bw / 2;
    ctx.fillStyle = '#1a1a2a';
    ctx.fillRect(bx, 56, bw, bh);
    ctx.fillStyle = '#3ae0c8';
    ctx.fillRect(bx, 56, bw * Math.min(kills / killGoal, 1), bh);

    // Lives — hearts (right)
    ctx.textAlign = 'right';
    for (let i = player.maxLives - 1; i >= 0; i--) {
      ctx.fillStyle = i < player.lives ? '#e84040' : '#2a1010';
      ctx.font      = '24px monospace';
      ctx.fillText('♥', w - 12 - (player.maxLives - 1 - i) * 30, 34);
    }

    ctx.textAlign = 'left';
  },

  drawLevelComplete(ctx, w, h, level, score) {
    ctx.fillStyle = 'rgba(5,5,12,0.8)';
    ctx.fillRect(0, 0, w, h);

    ctx.textAlign   = 'center';
    ctx.shadowColor = '#3ae0c8';
    ctx.shadowBlur  = 22;
    ctx.fillStyle   = '#3ae0c8';
    ctx.font        = 'bold 56px monospace';
    ctx.fillText('LEVEL CLEAR!', w / 2, h / 2 - 36);
    ctx.shadowBlur  = 0;

    ctx.fillStyle = '#ffe066';
    ctx.font      = '24px monospace';
    ctx.fillText(`SCORE: ${score}`, w / 2, h / 2 + 24);

    const pulse = 0.5 + 0.5 * Math.sin(Date.now() / 360);
    ctx.globalAlpha = pulse;
    ctx.fillStyle   = '#aabbcc';
    ctx.font        = '17px monospace';
    ctx.fillText('Next level incoming...', w / 2, h / 2 + 82);
    ctx.globalAlpha = 1;

    ctx.textAlign = 'left';
  },

  drawGameOver(ctx, w, h, score, level, bestScore) {
    ctx.fillStyle = 'rgba(5,5,12,0.93)';
    ctx.fillRect(0, 0, w, h);

    ctx.textAlign   = 'center';
    ctx.shadowColor = '#e84040';
    ctx.shadowBlur  = 26;
    ctx.fillStyle   = '#e84040';
    ctx.font        = 'bold 68px monospace';
    ctx.fillText('GAME OVER', w / 2, h / 2 - 90);
    ctx.shadowBlur  = 0;

    ctx.fillStyle = '#ffe066';
    ctx.font      = '26px monospace';
    ctx.fillText(`SCORE: ${score}`, w / 2, h / 2 - 18);

    ctx.fillStyle = '#aabbcc';
    ctx.font      = '20px monospace';
    ctx.fillText(`REACHED LEVEL ${level}`, w / 2, h / 2 + 22);

    if (score > 0 && score >= bestScore) {
      ctx.fillStyle = '#3ae0c8';
      ctx.font      = 'bold 20px monospace';
      ctx.fillText('✦  NEW BEST SCORE!  ✦', w / 2, h / 2 + 64);
    } else if (bestScore > 0) {
      ctx.fillStyle = '#556688';
      ctx.font      = '18px monospace';
      ctx.fillText(`BEST: ${bestScore}`, w / 2, h / 2 + 64);
    }

    const pulse = 0.6 + 0.4 * Math.sin(Date.now() / 430);
    ctx.globalAlpha = pulse;
    ctx.fillStyle   = '#ffffff';
    ctx.font        = 'bold 22px monospace';
    ctx.fillText('[ CLICK  OR  PRESS ENTER  TO  PLAY AGAIN ]', w / 2, h / 2 + 130);
    ctx.globalAlpha = 1;

    ctx.textAlign = 'left';
  }
};
