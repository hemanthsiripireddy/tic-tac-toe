function angleTo(x1, y1, x2, y2) {
  return Math.atan2(y2 - y1, x2 - x1);
}

function dist(x1, y1, x2, y2) {
  return Math.hypot(x2 - x1, y2 - y1);
}

function circlesOverlap(ax, ay, ar, bx, by, br) {
  return dist(ax, ay, bx, by) < ar + br;
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function randRange(a, b) {
  return a + Math.random() * (b - a);
}

function randInt(a, b) {
  return Math.floor(randRange(a, b + 1));
}

function spawnEdgePos(w, h) {
  const margin = 40;
  const side = randInt(0, 3);
  switch (side) {
    case 0: return { x: randRange(0, w), y: -margin };
    case 1: return { x: w + margin,      y: randRange(0, h) };
    case 2: return { x: randRange(0, w), y: h + margin };
    default: return { x: -margin,        y: randRange(0, h) };
  }
}
