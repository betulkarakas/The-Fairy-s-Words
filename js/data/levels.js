let LEVEL_DATA = [];

function buildLevelData(level) {
  const grid = {};
  let maxX = 0, maxY = 0, minX = Infinity, minY = Infinity;

  level.words.forEach(({ word, x, y, dir }) => {
    for (let i = 0; i < word.length; i++) {
      const cx = dir === 'across' ? x + i : x;
      const cy = dir === 'down' ? y + i : y;
      const key = cx + ',' + cy;
      if (!grid[key]) {
        grid[key] = { x: cx, y: cy, letter: word[i] };
      }
      if (cx > maxX) maxX = cx;
      if (cy > maxY) maxY = cy;
      if (cx < minX) minX = cx;
      if (cy < minY) minY = cy;
    }
  });

  const cells = Object.values(grid)
    .map(c => ({ x: c.x - minX, y: c.y - minY, letter: c.letter }))
    .sort((a, b) => a.y - b.y || a.x - b.x);
  const cols = maxX - minX + 1;
  const rows = maxY - minY + 1;

  const wordsWithClues = level.words.map(w => ({
    ...w,
    x: w.x - minX,
    y: w.y - minY,
    clue: w.clue || getClue(w.word)
  }));

  return { ...level, words: wordsWithClues, cells, cols, rows };
}

function reloadLevels() {
  LEVEL_DATA = getLevelDefinitions().map(buildLevelData);
}