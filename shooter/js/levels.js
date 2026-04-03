const LEVEL_DEFS = [
  { killGoal: 10, spawnInterval: 2.2, maxEnemies: 6,  types: ['grunt'],                  speedMult: 1.0  },
  { killGoal: 15, spawnInterval: 1.8, maxEnemies: 8,  types: ['grunt', 'runner'],         speedMult: 1.1  },
  { killGoal: 20, spawnInterval: 1.5, maxEnemies: 10, types: ['grunt', 'runner', 'tank'], speedMult: 1.2  },
  { killGoal: 25, spawnInterval: 1.2, maxEnemies: 12, types: ['grunt', 'runner', 'tank'], speedMult: 1.35 },
  { killGoal: 30, spawnInterval: 1.0, maxEnemies: 14, types: ['grunt', 'runner', 'tank'], speedMult: 1.5  },
];

function getLevelConfig(lvl) {
  if (lvl <= LEVEL_DEFS.length) {
    return Object.assign({ level: lvl }, LEVEL_DEFS[lvl - 1]);
  }
  const extra = lvl - LEVEL_DEFS.length;
  return {
    level:         lvl,
    killGoal:      30 + extra * 8,
    spawnInterval: Math.max(0.5, 1.0 - extra * 0.08),
    maxEnemies:    Math.min(22, 14 + extra),
    types:         ['grunt', 'runner', 'tank'],
    speedMult:     1.5 + extra * 0.15,
  };
}
