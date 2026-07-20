const GameScreen = {
  container: document.getElementById('screen-game'),
  titleEl: document.getElementById('level-title'),
  counterEl: document.getElementById('found-counter'),
  gridEl: document.getElementById('puzzle-grid'),
  foundBar: document.getElementById('found-words-bar'),
  wheelLetters: document.getElementById('wheel-letters'),
  wheelSvg: document.getElementById('wheel-svg'),
  feedback: document.getElementById('word-feedback'),
  backBtn: document.getElementById('btn-back'),
  previewEl: document.getElementById('word-preview-text'),
  hintBtn: document.getElementById('btn-hint'),
  hintCount: document.getElementById('hint-count'),
  hintCost: document.getElementById('hint-cost'),
  shuffleBtn: document.getElementById('btn-shuffle'),
  clueText: document.getElementById('clue-text'),
  diamondCount: document.getElementById('diamond-count'),

  level: null,
  foundWords: [],
  selected: [],
  isSelecting: false,

  /* === GURU STATE === */
  currentWordIndex: 0,
  activeWordOrder: [],
  skippedIndices: [],
  bonusWords: [],

  /* ---------- AUDIO ---------- */
  _audioCtx: null,

  _getAudio() {
    if (!this._audioCtx) {
      const C = window.AudioContext || window.webkitAudioContext;
      this._audioCtx = new C();
    }
    return this._audioCtx;
  },

  _playTone(freq, duration, type, startTime) {
    const ctx = this._getAudio();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    const t = startTime != null ? startTime : ctx.currentTime;
    gain.gain.setValueAtTime(0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + duration);
  },

  _playConnectSound(index) {
    const notes = [262, 294, 330, 349, 392, 440, 494, 523];
    const freq = notes[Math.min(index, notes.length - 1)];
    this._playTone(freq, 0.1);
  },

  _playSuccessSound() {
    const t = this._getAudio().currentTime;
    this._playTone(392, 0.1, 'sine', t);
    this._playTone(523, 0.1, 'sine', t + 0.1);
    this._playTone(659, 0.15, 'sine', t + 0.2);
    this._playTone(784, 0.25, 'sine', t + 0.3);
  },

  _playHintSound() {
    const t = this._getAudio().currentTime;
    this._playTone(659, 0.1, 'sine', t);
    this._playTone(880, 0.15, 'sine', t + 0.08);
  },

  _playShuffleSound() {
    const ctx = this._getAudio();
    const t = ctx.currentTime;
    for (let i = 0; i < 5; i++) {
      this._playTone(300 + i * 80, 0.05, 'sine', t + i * 0.04);
    }
  },



  /* ---------- GRID ---------- */
  _calcCellSize() {
    if (!this.level || !this.gridEl) return 38;
    const { cols, rows } = this.level;
    const container = this.gridEl.parentElement;
    if (!container) return 38;
    const pad = parseFloat(getComputedStyle(container).paddingLeft) || 4;
    const gap = 2;
    const barH = this.foundBar ? (this.foundBar.clientHeight || 22) : 0;

    const availW = container.clientWidth - pad * 2;
    const availH = container.clientHeight - pad * 2 - barH;

    if (availW <= 0 || availH <= 0) return 38;

    const cellW = Math.floor((availW - (cols - 1) * gap) / cols);
    const cellH = Math.floor((availH - (rows - 1) * gap) / rows);

    let size = Math.min(cellW, cellH);
    if (rows > 7) size = Math.floor(size * 0.85);
    if (cols > 7) size = Math.floor(size * 0.9);

    return Math.max(14, Math.min(48, size));
  },

  renderGrid() {
    if (!this.gridEl || !this.level) return;

    const { cols, rows, cells } = this.level;
    if (!cols || !rows || !cells || cells.length === 0) {
      this.wordsData = [];
      return;
    }

    this.gridEl.style.gridTemplateColumns = `repeat(${cols}, 38px)`;
    this.gridEl.innerHTML = '';

    const cellMap = {};
    cells.forEach(c => { cellMap[c.x + ',' + c.y] = c; });

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const div = document.createElement('div');
        div.className = 'cell';
        const key = c + ',' + r;
        if (cellMap[key]) {
          div.classList.add('active');
          div.dataset.x = c;
          div.dataset.y = r;
          div.dataset.letter = cellMap[key].letter;
          div.dataset.wordIdx = '';
        } else {
          div.classList.add('empty');
        }
        this.gridEl.appendChild(div);
      }
    }

    this.cellMap = cellMap;
    this.wordsData = this.level.words.map((w, idx) => ({
      ...w,
      id: idx,
      letters: w.word.split(''),
      cells: w.word.split('').map((_, i) => ({
        x: w.dir === 'across' ? w.x + i : w.x,
        y: w.dir === 'down' ? w.y + i : w.y
      }))
    }));

    this.wordsData.forEach((wd, idx) => {
      wd.cells.forEach(({ x, y }) => {
        const cell = this.gridEl.querySelector(`.cell[data-x="${x}"][data-y="${y}"]`);
        if (cell) cell.dataset.wordIdx = idx;
      });
    });

    requestAnimationFrame(() => {
      const cellSize = this._calcCellSize();
      const fontSize = Math.max(0.5, (cellSize / 38) * 1.05);
      this.gridEl.style.gridTemplateColumns = `repeat(${cols}, ${cellSize}px)`;
      this.gridEl.style.setProperty('--cell-size', cellSize + 'px');
      this.gridEl.style.setProperty('--cell-font', fontSize + 'rem');

      const gridW = cols * cellSize + (cols - 1) * 2 + 6;
      const gridH = rows * cellSize + (rows - 1) * 2 + 6;
      const maxW = container.clientWidth - pad * 2;
      const maxH = container.clientHeight - pad * 2;
      if (gridW > maxW || gridH > maxH) {
        const scale = Math.min(maxW / gridW, maxH / gridH, 1);
        this.gridEl.style.transform = `scale(${scale})`;
        this.gridEl.style.transformOrigin = 'top center';
      } else {
        this.gridEl.style.transform = '';
      }
    });
  },

  getWordWheel(wordText) {
    const letters = wordText.split('');
    return shuffle([...letters]);
  },

  buyHint() {
    if (Storage.getDiamonds() < 20) {
      this.showFeedback('Yeterli elmas yok!', 'duplicate');
      return;
    }
    Storage.spendDiamonds(20);
    const current = Storage.getHints();
    Storage.setHints(current + 1);
    this._updateDiamondUI();
    this.updateHintBtn();
    this._playHintSound();
  },

  /* ---------- WHEEL (per-word) ---------- */
  renderWheel() {
    if (!this.wheelLetters || !this.wheelSvg) return;
    if (this.currentWordIndex < 0 || !this.wordsData || this.currentWordIndex >= this.wordsData.length) return;
    const wd = this.wordsData[this.currentWordIndex];
    if (!wd) return;
    const letters = wd._wheel || this.getWordWheel(wd.word);
    wd._wheel = letters;

    const el = this.wheelLetters;
    el.innerHTML = '';
    this.wheelSvg.innerHTML = '';
    this.wheelLetterEls = [];

    if (letters.length === 0) return;

    requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const radius = Math.min(cx, cy) * 0.7;
      const n = letters.length;
      const startAngle = -Math.PI / 2;

      for (let i = 0; i < n; i++) {
        const angle = startAngle + (2 * Math.PI * i) / n;
        const x = cx + radius * Math.cos(angle);
        const y = cy + radius * Math.sin(angle);

        const span = document.createElement('span');
        span.className = 'wheel-letter';
        span.textContent = letters[i];
        span.dataset.index = i;
        span.style.left = x + 'px';
        span.style.top = y + 'px';

        el.appendChild(span);
        this.wheelLetterEls.push(span);
      }
    });
  },

  shuffleLetters() {
    if (this.wheelLetterEls.length < 2) return;
    this._playShuffleSound();

    const wd = this.wordsData[this.currentWordIndex];
    wd._wheel = this.getWordWheel(wd.word);

    this.wheelLetterEls.forEach(el => el.classList.add('shuffling'));
    this.wheelSvg.innerHTML = '';
    this.wheelLetterEls = [];

    const letters = wd._wheel;
    const el = this.wheelLetters;
    if (letters.length === 0) return;

    requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const radius = Math.min(cx, cy) * 0.7;
      const n = letters.length;
      const startAngle = -Math.PI / 2;

      for (let i = 0; i < n; i++) {
        const angle = startAngle + (2 * Math.PI * i) / n;
        const x = cx + radius * Math.cos(angle);
        const y = cy + radius * Math.sin(angle);

        const span = document.createElement('span');
        span.className = 'wheel-letter';
        span.textContent = letters[i];
        span.dataset.index = i;
        span.style.left = x + 'px';
        span.style.top = y + 'px';

        el.appendChild(span);
        this.wheelLetterEls.push(span);
      }
    });

    setTimeout(() => {
      if (this.wheelLetterEls) this.wheelLetterEls.forEach(el => el.classList.remove('shuffling'));
    }, 400);
  },

  /* ---------- CLUE / SKIP / WORD NAV ---------- */
  _clearWordHighlight() {
    const cells = this.gridEl.querySelectorAll('.cell.current-word');
    cells.forEach(c => c.classList.remove('current-word'));
  },

  _highlightCurrentWord() {
    const idx = this.currentWordIndex;
    if (idx < 0 || idx >= this.wordsData.length) return;
    const wd = this.wordsData[idx];
    wd.cells.forEach(({ x, y }) => {
      const cell = this.gridEl.querySelector(`.cell[data-x="${x}"][data-y="${y}"]`);
      if (cell && !cell.classList.contains('filled')) {
        cell.classList.add('current-word');
      }
    });
  },

  showCurrentWord() {
    const idx = this.currentWordIndex;
    if (idx < 0 || idx >= this.wordsData.length) return;

    const wd = this.wordsData[idx];
    this.clueText.textContent = wd.clue;

    this._clearWordHighlight();
    this._highlightCurrentWord();
    this.renderWheel();
  },

  skipCurrentWord() {
    const idx = this.currentWordIndex;
    if (idx < 0 || idx >= this.wordsData.length) return;
    if (this.skippedIndices.includes(idx)) return;
    if (this.foundWords.includes(this.wordsData[idx].word.toLowerCase())) return;

    this.skippedIndices.push(idx);
    this._advanceToNextWord();
  },

  _advanceToNextWord() {
    if (this.activeWordOrder.length === 0) {
      this._checkLevelComplete();
      return;
    }

    const remaining = this.activeWordOrder.filter(idx =>
      !this.foundWords.includes(this.wordsData[idx].word.toLowerCase()) &&
      !this.skippedIndices.includes(idx)
    );

    if (remaining.length === 0) {
      const skippedRemaining = this.activeWordOrder.filter(idx =>
        !this.foundWords.includes(this.wordsData[idx].word.toLowerCase())
      );
      if (skippedRemaining.length > 0) {
        this._activateSkippedWords();
      } else {
        this._checkLevelComplete();
      }
      return;
    }

    const nextIdx = remaining[0];
    this.currentWordIndex = nextIdx;
    this.showCurrentWord();
  },

  _checkLevelComplete() {
    if (this.foundWords.length === this.wordsData.length) {
      this._playSuccessSound();
      setTimeout(() => App.completeCurrentLevel(), 800);
      return;
    }
    const remaining = this.wordsData.filter((wd, idx) =>
      !this.foundWords.includes(wd.word.toLowerCase()) &&
      !this.skippedIndices.includes(idx)
    );
    if (remaining.length === 0 && this.skippedIndices.length > 0) {
      this._activateSkippedWords();
    }
  },

  _activateSkippedWords() {
    if (this.skippedIndices.length === 0) return;

    const reactivate = this.skippedIndices.filter(idx => !this.foundWords.includes(this.wordsData[idx].word.toLowerCase()));
    if (reactivate.length === 0) return;

    this.skippedIndices = this.skippedIndices.filter(idx => !reactivate.includes(idx));
    this.activeWordOrder = reactivate;

    if (this.activeWordOrder.length > 0) {
      this.currentWordIndex = this.activeWordOrder[0];
      this.showCurrentWord();
    }
  },

  /* ---------- WRONG WORD SYSTEM ---------- */
  addBonusWord(word) {
    const lower = word.toLowerCase();
    if (!VALID_WORDS.has(lower)) return false;
    if (this.foundWords.includes(lower)) return false;
    if (this.level.words.some(w => w.word.toLowerCase() === lower)) return false;
    if (this.bonusWords.includes(lower)) return false;

    this.bonusWords.push(lower);
    Storage.addBonusWord();
    this._updateDiamondUI();
    this._playBonusSound();
    return true;
  },

  _updateDiamondUI() {
    this.diamondCount.textContent = Storage.getDiamonds();
  },

  _playBonusSound() {
    const t = this._getAudio().currentTime;
    this._playTone(523, 0.08, 'sine', t);
    this._playTone(659, 0.08, 'sine', t + 0.06);
    this._playTone(784, 0.1, 'sine', t + 0.12);
  },

  /* ---------- INPUT ---------- */
  setupInput() {
    const self = this;

    function getLetterIndex(target) {
      const el = target.closest('.wheel-letter');
      return el ? parseInt(el.dataset.index) : -1;
    }

    function onStart(e) {
      const idx = getLetterIndex(e.target);
      if (idx === -1 || !self.wheelLetterEls || !self.wheelLetterEls[idx]) return;
      self.isSelecting = true;
      self.selected = [idx];
      self.wheelLetterEls[idx].classList.add('selected');
      self._playConnectSound(0);
      self.drawLines();
      self.updatePreview();
    }

    function onMove(e) {
      if (!self.isSelecting) return;
      e.preventDefault();
      const pt = e.touches ? e.touches[0] : e;
      const target = document.elementFromPoint(pt.clientX, pt.clientY);
      if (!target) return;
      const idx = getLetterIndex(target);
      if (idx === -1) return;

      const last = self.selected[self.selected.length - 1];
      if (idx === last) return;

      if (self.selected.includes(idx)) {
        const pos = self.selected.indexOf(idx);
        if (pos === self.selected.length - 2) {
          const removed = self.selected.pop();
          self.wheelLetterEls[removed].classList.remove('selected');
          self.drawLines();
          self.updatePreview();
        }
        return;
      }

      self.selected.push(idx);
      self.wheelLetterEls[idx].classList.add('selected');
      self._playConnectSound(self.selected.length - 1);
      self.drawLines();
      self.updatePreview();
    }

    function onEnd() {
      if (!self.isSelecting) return;
      self.isSelecting = false;
      self.checkWord();
    }

    function onBack() { App.goToMap(); }

    this.wheelLetters.addEventListener('touchstart', onStart, { passive: true });
    document.addEventListener('touchmove', onMove, { passive: false });
    document.addEventListener('touchend', onEnd);
    this.wheelLetters.addEventListener('mousedown', onStart);
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onEnd);
    this.backBtn.addEventListener('click', onBack);

    function onClueClick(e) {
      if (e && e.type === 'touchstart') e.preventDefault();
      self.skipCurrentWord();
    }

    this.clueText.addEventListener('click', onClueClick);
    this.clueText.addEventListener('touchstart', onClueClick, { passive: false });

    this._cleanup = () => {
      self.wheelLetters.removeEventListener('touchstart', onStart);
      document.removeEventListener('touchmove', onMove);
      document.removeEventListener('touchend', onEnd);
      self.wheelLetters.removeEventListener('mousedown', onStart);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onEnd);
      self.backBtn.removeEventListener('click', onBack);
      self.clueText.removeEventListener('click', onClueClick);
      self.clueText.removeEventListener('touchstart', onClueClick);
    };
  },

  /* ---------- HINT ---------- */
  updateHintBtn() {
    const remaining = Storage.getHints();
    this.hintCount.textContent = remaining;
    this.hintBtn.disabled = remaining <= 0;
    if (this.hintCost) {
      this.hintCost.style.display = remaining <= 0 ? 'block' : 'none';
    }
  },

  useHint() {
    const wd = this.wordsData[this.currentWordIndex];
    const unfilled = wd.cells.filter(({ x, y }) => {
      const cell = this.gridEl.querySelector(`.cell[data-x="${x}"][data-y="${y}"]`);
      return cell && !cell.classList.contains('filled');
    });

    if (unfilled.length === 0) {
      this.showFeedback('Bu kelimenin tüm harfleri açık!', 'duplicate');
      return;
    }

    let remaining = Storage.getHints();
    if (remaining <= 0) {
      if (Storage.getDiamonds() >= 20) {
        Storage.spendDiamonds(20);
        Storage.setHints(1);
        remaining = 1;
        this._updateDiamondUI();
        this.updateHintBtn();
      } else {
        this.showFeedback('İpucu kalmadı!', 'duplicate');
        return;
      }
    }

    const pick = unfilled[Math.floor(Math.random() * unfilled.length)];
    const cell = this.gridEl.querySelector(`.cell[data-x="${pick.x}"][data-y="${pick.y}"]`);
    cell.textContent = cell.dataset.letter;
    cell.classList.remove('active', 'highlight-word');
    cell.classList.add('filled');
    cell.classList.add('glow');
    setTimeout(() => cell.classList.remove('glow'), 500);

    Storage.useHint();
    this.updateHintBtn();
    this._playHintSound();

    this.hintBtn.classList.remove('shake');
    void this.hintBtn.offsetWidth;
    this.hintBtn.classList.add('shake');
  },

  /* ---------- PREVIEW ---------- */
  updatePreview() {
    if (this.selected.length === 0) {
      this.previewEl.textContent = '';
      this.previewEl.classList.remove('active');
      return;
    }
    const wd = this.wordsData[this.currentWordIndex];
    const letters = wd._wheel;
    const word = this.selected.map(i => letters[i]).join('');
    this.previewEl.textContent = word;
    this.previewEl.classList.add('active');
  },

  /* ---------- SVG LINES ---------- */
  drawLines() {
    const svg = this.wheelSvg;
    const rect = this.wheelLetters.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${rect.width} ${rect.height}`);
    svg.innerHTML = '';

    if (this.selected.length < 2) return;

    const wd = this.wordsData[this.currentWordIndex];
    const letters = wd._wheel;
    const points = this.selected.map(idx => {
      const el = this.wheelLetterEls[idx];
      if (!el) return { x: 0, y: 0 };
      const r = el.getBoundingClientRect();
      return {
        x: r.left - rect.left + r.width / 2,
        y: r.top - rect.top + r.height / 2
      };
    });

    const lineColor = getComputedStyle(document.documentElement).getPropertyValue('--line-color').trim() || '#c4b5fd';
    for (let i = 0; i < points.length - 1; i++) {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', points[i].x);
      line.setAttribute('y1', points[i].y);
      line.setAttribute('x2', points[i + 1].x);
      line.setAttribute('y2', points[i + 1].y);
      line.setAttribute('stroke', lineColor);
      line.setAttribute('stroke-width', '3');
      line.setAttribute('stroke-linecap', 'round');
      line.setAttribute('stroke-opacity', '0.65');
      svg.appendChild(line);
    }
  },

  /* ---------- THEME ---------- */
  applyTheme(theme) {
    const root = document.documentElement;
    root.style.setProperty('--primary', theme.primary);
    root.style.setProperty('--wheel-from', theme.wheel[0]);
    root.style.setProperty('--wheel-to', theme.wheel[1]);
    root.style.setProperty('--line-color', theme.line);
  },

  _countHintedCells(wd) {
    return wd.cells.filter(({ x, y }) => {
      const cell = this.gridEl.querySelector(`.cell[data-x="${x}"][data-y="${y}"]`);
      return cell && cell.classList.contains('filled');
    }).length;
  },

  /* ---------- WORD CHECK ---------- */
  checkWord() {
    const wd = this.wordsData[this.currentWordIndex];
    const letters = wd._wheel;
    const word = this.selected.map(i => letters[i]).join('');
    const lower = word.toLowerCase();
    this.clearSelection();

    if (this.foundWords.includes(lower)) {
      this.showFeedback(word, 'duplicate');
      return;
    }

    if (wd.word.toLowerCase() === lower) {
      this.foundWords.push(lower);
      const hintedCount = this._countHintedCells(wd);
      const earned = wd.word.length - hintedCount;
      Storage.addDiamonds(earned);
      this._updateDiamondUI();
      this.fillWord(wd);
      this._playSuccessSound();
      this.showFeedback(word, 'correct');
      this.updateCounter();
      this.addFoundTag(word);

      this.activeWordOrder = this.activeWordOrder.filter(idx => idx !== this.currentWordIndex);
      this.currentWordIndex = -1;

      const nonSkippedRemaining = this.activeWordOrder.filter(idx =>
        !this.foundWords.includes(this.wordsData[idx].word.toLowerCase()) &&
        !this.skippedIndices.includes(idx)
      );

      if (nonSkippedRemaining.length > 0) {
        this.currentWordIndex = nonSkippedRemaining[0];
        this.showCurrentWord();
      } else if (this.skippedIndices.length > 0) {
        const skippedRemaining = this.activeWordOrder.filter(idx =>
          !this.foundWords.includes(this.wordsData[idx].word.toLowerCase())
        );
        if (skippedRemaining.length > 0) {
          this._activateSkippedWords();
        } else {
          setTimeout(() => App.completeCurrentLevel(), 800);
        }
      } else {
        setTimeout(() => App.completeCurrentLevel(), 800);
      }
    } else {
      const isBonus = this.addBonusWord(word);
      this.showFeedback(isBonus ? '✓ Bonus kelime!' : word, isBonus ? 'bonus' : 'wrong');
    }
  },

  fillWord(wordData) {
    wordData.cells.forEach(({ x, y }) => {
      const cell = this.gridEl.querySelector(`.cell[data-x="${x}"][data-y="${y}"]`);
      if (cell && !cell.classList.contains('filled')) {
        cell.textContent = cell.dataset.letter;
        cell.classList.remove('active');
        cell.classList.add('filled');
        cell.classList.add('glow');
        setTimeout(() => cell.classList.remove('glow'), 500);
      }
    });
  },

  addFoundTag(word) {
    const tag = document.createElement('span');
    tag.className = 'found-word-tag';
    tag.textContent = word;
    this.foundBar.appendChild(tag);
  },

  updateCounter() {
    this.counterEl.textContent = `${this.foundWords.length}/${this.wordsData.length}`;
  },

  clearSelection() {
    this.selected = [];
    if (this.wheelLetterEls) {
      this.wheelLetterEls.forEach(el => el.classList.remove('selected'));
    }
    this.wheelSvg.innerHTML = '';
    this.updatePreview();
  },

  /* ---------- FEEDBACK ---------- */
  showFeedback(word, type) {
    this.feedback.textContent = word;
    this.feedback.className = 'show ' + type;
    clearTimeout(this._feedbackTimer);
    this._feedbackTimer = setTimeout(() => this.clearFeedback(), 500);
  },

  clearFeedback() {
    this.feedback.className = '';
    this.feedback.textContent = '';
  },

  /* ---------- LIFECYCLE ---------- */
  start(level) {
    if (this._cleanup) this._cleanup();

    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    this.container.classList.add('active');

    this.level = level;
    this.foundWords = [];
    this.selected = [];
    this.isSelecting = false;
    this.bonusWords = [];
    this.skippedIndices = [];
    this.currentWordIndex = -1;

    this.applyTheme(level.theme);
    if (this.titleEl) this.titleEl.textContent = level.name;
    this.renderGrid();

    if (!this.wordsData || this.wordsData.length === 0) {
      this.clueText.textContent = 'Kelimeler yüklenemedi!';
      return;
    }

    this.activeWordOrder = this.wordsData.map((_, idx) => idx);
    this.currentWordIndex = this.activeWordOrder[0];

    this._clearWordHighlight();
    this._updateDiamondUI();
    this.showCurrentWord();
    this.updateCounter();
    this.foundBar.innerHTML = '';
    this.clearFeedback();
    this.setupInput();
    this.updateHintBtn();

    this.hintBtn.onclick = () => this.useHint();
    if (this.hintCost) this.hintCost.onclick = () => this.buyHint();
    this.shuffleBtn.onclick = () => this.shuffleLetters();
  }
};
