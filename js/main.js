const BG_COUNT = 13;
const BG_EXT = 'jpg';

const App = {
  currentLevel: null,

  _setBg(url) {
    document.documentElement.style.setProperty('--bg-image', url);
  },

  _setRandomBg() {
    const num = Math.floor(Math.random() * BG_COUNT) + 1;
    this._setBg(`url("../img/bg${num}.${BG_EXT}")`);
  },

  _setMainBg() {
    this._setBg('url("../img/main.png")');
  },

  _updateDiamondCount() {
    const el = document.getElementById('menu-diamond-count');
    if (el) el.textContent = Storage.getDiamonds();
  },

  showMainMenu() {
    this._setMainBg();
    this._updateDiamondCount();
    document.querySelectorAll('.screen').forEach(s => {
      s.classList.remove('active', 'fade-out');
    });
    document.getElementById('main-menu').classList.add('active');
  },

  play() {
    Storage.setDiamonds(0);
    Storage.setHints(3);
    const menu = document.getElementById('main-menu');
    menu.classList.add('fade-out');
    setTimeout(() => {
      this._setMainBg();
      reloadLevels();
      LevelMap.render();
      LevelMap.show();
    }, 300);
  },

  init() {
    this._setMainBg();
    reloadLevels();
    Storage.saveProgress({});
    Storage.setHints(3);
    this.showMainMenu();

    document.getElementById('btn-play').addEventListener('click', () => this.play());
  },

  newGame() {
    this._setMainBg();
    reloadLevels();
    Storage.saveProgress({});
    Storage.setHints(3);
    this.currentLevel = null;
    LevelMap.render();
    LevelMap.show();
  },

  startLevel(levelId) {
    const level = LEVEL_DATA.find(l => l.id === levelId);
    if (!level) return;
    this._setRandomBg();
    this.currentLevel = level;
    GameScreen.start(level);
  },

  completeCurrentLevel() {
    if (!this.currentLevel) return;
    Storage.completeLevel(this.currentLevel.id);
    Storage.addDiamonds(1);
    this._setMainBg();
    LevelMap.render();
    LevelMap.show();
  },

  goToMap() {
    this._setMainBg();
    LevelMap.show();
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
