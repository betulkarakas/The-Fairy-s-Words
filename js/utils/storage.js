const Storage = {
  KEY: 'wow_progress',
  HINT_KEY: 'wow_hints',

  getProgress() {
    const raw = localStorage.getItem(this.KEY);
    if (!raw) return {};
    try { return JSON.parse(raw); } catch { return {}; }
  },

  saveProgress(progress) {
    localStorage.setItem(this.KEY, JSON.stringify(progress));
  },

  isLevelUnlocked(levelId) {
    if (levelId === 1) return true;
    const progress = this.getProgress();
    return progress[levelId - 1] === 'completed';
  },

  isLevelCompleted(levelId) {
    const progress = this.getProgress();
    return progress[levelId] === 'completed';
  },

  completeLevel(levelId) {
    const progress = this.getProgress();
    progress[levelId] = 'completed';
    this.saveProgress(progress);
  },

  getHints() {
    const raw = localStorage.getItem(this.HINT_KEY);
    if (raw === null) return 3;
    return parseInt(raw, 10);
  },

  setHints(n) {
    localStorage.setItem(this.HINT_KEY, String(n));
  },

  useHint() {
    const current = this.getHints();
    if (current <= 0) return 0;
    this.setHints(current - 1);
    return current - 1;
  },

  addBonusWord() {
    this.addDiamonds(5);
  },

  DIAMOND_KEY: 'wow_diamonds',

  getDiamonds() {
    const raw = localStorage.getItem(this.DIAMOND_KEY);
    if (raw === null) return 0;
    return parseInt(raw, 10);
  },

  setDiamonds(n) {
    localStorage.setItem(this.DIAMOND_KEY, String(n));
  },

  addDiamonds(n) {
    const current = this.getDiamonds();
    this.setDiamonds(current + n);
    return current + n;
  },

  spendDiamonds(amount) {
    const current = this.getDiamonds();
    if (current < amount) return false;
    this.setDiamonds(current - amount);
    return true;
  }
};
