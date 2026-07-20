const LevelMap = {
  container: document.getElementById('screen-map'),
  list: document.getElementById('level-list'),

  show() {
    this.render();
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    this.container.classList.add('active');
  },

  render() {
    this.list.innerHTML = '';
    LEVEL_DATA.forEach(level => {
      const card = document.createElement('div');
      card.className = 'level-card';
      card.dataset.id = level.id;

      const unlocked = Storage.isLevelUnlocked(level.id);
      const completed = Storage.isLevelCompleted(level.id);

      if (!unlocked) card.classList.add('locked');
      else if (completed) card.classList.add('completed');
      else card.classList.add('unlocked');

      card.innerHTML = `
        <span class="num">${level.id}</span>
        <span class="status-icon"></span>
      `;

      if (unlocked) {
        card.addEventListener('click', () => App.startLevel(level.id));
      }

      this.list.appendChild(card);
    });
  }
};
