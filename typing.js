/**
 * TypeMaster English — Typing Exercise Engine v2
 * เพิ่ม: Word-by-Word TTS + Word position tracking
 */
const TypingEngine = (() => {

  let state = {
    target: '',
    typed: '',
    position: 0,
    errors: 0,
    totalKeystrokes: 0,
    startTime: null,
    isComplete: false,
    containerEl: null,
    inputEl: null,
    onComplete: null,
    onProgress: null,
    onWordStart: null,       // ← callback เมื่อเริ่มพิมพ์คำใหม่
    allowBackspace: true,
    // Word tracking
    wordBoundaries: [],      // [{start, end, word}] สำหรับแต่ละคำ
    currentWordIdx: -1,      // คำที่กำลังพิมพ์อยู่
    listeningMode: false,    // Word-by-Word TTS เปิดอยู่ไหม
    lastSpokenWordIdx: -1,   // คำล่าสุดที่อ่านไปแล้ว
    // Combo & Gamification
    combo: 0,
    maxCombo: 0
  };

  /** เริ่ม Exercise ใหม่ */
  function start(options) {
    state.target          = options.target || '';
    state.typed           = '';
    state.position        = 0;
    state.errors          = 0;
    state.totalKeystrokes = 0;
    state.startTime       = null;
    state.isComplete      = false;
    state.containerEl     = options.containerEl;
    state.inputEl         = options.inputEl;
    state.onComplete      = options.onComplete  || null;
    state.onProgress      = options.onProgress  || null;
    state.onWordStart     = options.onWordStart || null;
    state.allowBackspace  = options.allowBackspace !== false;
    state.listeningMode   = options.listeningMode || false;
    state.currentWordIdx  = -1;
    state.lastSpokenWordIdx = -1;
    state.combo           = 0;
    state.maxCombo        = 0;
    updateComboUI();

    // คำนวณ Word Boundaries
    state.wordBoundaries = computeWordBoundaries(state.target);

    renderChars();
    bindInput();

    if (state.inputEl) {
      state.inputEl.value = '';
      state.inputEl.focus();
    }
  }

  /**
   * คำนวณตำแหน่งเริ่ม-จบของแต่ละคำในประโยค
   * เช่น "I eat rice" → [{start:0,end:0,word:"I"}, {start:2,end:4,word:"eat"}, ...]
   */
  function computeWordBoundaries(text) {
    const boundaries = [];
    const regex = /\S+/g;
    let match;
    while ((match = regex.exec(text)) !== null) {
      boundaries.push({
        start: match.index,
        end:   match.index + match[0].length - 1,
        word:  match[0]
      });
    }
    return boundaries;
  }

  /** หา index ของคำที่ position นี้อยู่ */
  function getWordIdxAtPosition(pos) {
    for (let i = 0; i < state.wordBoundaries.length; i++) {
      const wb = state.wordBoundaries[i];
      if (pos >= wb.start && pos <= wb.end) return i;
    }
    return -1;
  }

  /** Render ตัวอักษรทั้งหมดเป็น <span> */
  function renderChars() {
    if (!state.containerEl) return;
    state.containerEl.innerHTML = '';

    for (let i = 0; i < state.target.length; i++) {
      const span = document.createElement('span');
      span.className = 'char pending';
      span.dataset.index = i;

      // เพิ่ม data-word เพื่อ highlight Thai translation
      const wordIdx = getWordIdxAtPosition(i);
      if (wordIdx >= 0) span.dataset.wordIdx = wordIdx;

      if (state.target[i] === ' ') {
        span.innerHTML = '&nbsp;';
        span.classList.add('space');
      } else {
        span.textContent = state.target[i];
      }

      if (i === 0) span.classList.add('cursor');
      state.containerEl.appendChild(span);
    }
  }

  /** ผูก Event กับ Input Field */
  function bindInput() {
    if (!state.inputEl) return;
    state.inputEl.removeEventListener('keydown', handleKeydown);
    state.inputEl.addEventListener('keydown', handleKeydown);
    state.inputEl.addEventListener('paste', e => e.preventDefault());
    if (state.containerEl) {
      state.containerEl.onclick = () => state.inputEl.focus();
    }
  }

  /** จัดการ Keydown event */
  function handleKeydown(e) {
    if (state.isComplete) return;

    // Tab = ฟังประโยคใหม่อีกครั้ง
    if (e.key === 'Tab') {
      e.preventDefault();
      AudioManager.speakSentence(state.target);
      return;
    }

    if (e.key === ' ') e.preventDefault();

    if (e.key === 'Backspace') {
      if (state.allowBackspace && state.position > 0) handleBackspace();
      return;
    }

    if (e.key.length !== 1) return;
    handleCharacter(e.key);
  }

  /** จัดการการพิมพ์ตัวอักษร */
  function handleCharacter(char) {
    if (state.position >= state.target.length) return;

    if (!state.startTime) state.startTime = Date.now();

    state.totalKeystrokes++;
    const expected = state.target[state.position];
    const spans = state.containerEl.querySelectorAll('.char');

    // ── ตรวจ Word Boundary: ถ้าเริ่มคำใหม่ ──
    const newWordIdx = getWordIdxAtPosition(state.position);
    if (newWordIdx !== state.currentWordIdx && newWordIdx >= 0) {
      state.currentWordIdx = newWordIdx;

      // Listening Mode: อ่านคำนี้ถ้ายังไม่เคยอ่าน
      if (state.listeningMode && newWordIdx !== state.lastSpokenWordIdx) {
        state.lastSpokenWordIdx = newWordIdx;
        const wordToSpeak = state.wordBoundaries[newWordIdx].word
          .replace(/[.,!?;:'"]/g, ''); // ตัด punctuation ก่อนอ่าน
        AudioManager.speakWord(wordToSpeak);
      }

      // Highlight Thai translation word
      if (state.onWordStart) {
        state.onWordStart(newWordIdx, state.wordBoundaries[newWordIdx].word);
      }
    }

    // ลบ cursor จากตำแหน่งเดิม
    spans[state.position].classList.remove('cursor');

    if (char === expected) {
      spans[state.position].classList.remove('pending', 'incorrect');
      spans[state.position].classList.add('correct');
      AudioManager.playCorrect();
      
      // อัปเดตคอมโบ
      state.combo++;
      if (state.combo > state.maxCombo) {
        state.maxCombo = state.combo;
      }
      
      // ส่งเสียงพิเศษตามรอบคอมโบ
      if (state.combo > 0 && state.combo % 5 === 0) {
        AudioManager.playComboMilestone(state.combo);
      }
      
      // ปล่อยแสงนีออนสะเก็ดไฟ
      spawnParticles(spans[state.position]);
    } else {
      spans[state.position].classList.remove('pending');
      spans[state.position].classList.add('incorrect');
      state.errors++;
      
      // คอมโบหลุด
      if (state.combo >= 5) {
        AudioManager.playComboBreak();
      }
      state.combo = 0;
      
      AudioManager.playWrong();
      shakeChar(spans[state.position]);
    }
    
    updateComboUI();

    state.typed += char;
    state.position++;

    if (state.position < state.target.length) {
      spans[state.position].classList.add('cursor');
    }

    if (state.onProgress) state.onProgress(getStats());
    if (state.position >= state.target.length) {
      // ตรวจสอบว่ามีตัวอักษรใดพิมพ์ผิดเหลืออยู่หรือไม่ (คลาส incorrect)
      const hasIncorrect = state.containerEl.querySelector('.char.incorrect');
      if (!hasIncorrect) {
        finish();
      }
    }
  }

  /** จัดการ Backspace */
  function handleBackspace() {
    if (state.position === 0) return;
    const spans = state.containerEl.querySelectorAll('.char');

    if (state.position < state.target.length) {
      spans[state.position].classList.remove('cursor');
    }

    state.position--;
    state.typed = state.typed.slice(0, -1);
    spans[state.position].classList.remove('correct', 'incorrect');
    spans[state.position].classList.add('pending', 'cursor');

    // อัปเดต word tracking เมื่อ backspace
    state.currentWordIdx = getWordIdxAtPosition(state.position);
    if (state.onWordStart) {
      state.onWordStart(state.currentWordIdx,
        state.currentWordIdx >= 0 ? state.wordBoundaries[state.currentWordIdx].word : '');
    }
  }

  function shakeChar(el) {
    el.classList.add('shake');
    setTimeout(() => el.classList.remove('shake'), 300);
  }

  function finish() {
    state.isComplete = true;
    const stats = getStats();
    setTimeout(() => {
      if (state.containerEl) {
        state.containerEl.classList.add('complete-flash');
        setTimeout(() => {
          if (state.containerEl) state.containerEl.classList.remove('complete-flash');
        }, 600);
      }
    }, 100);
    if (state.onComplete) setTimeout(() => state.onComplete(stats), 400);
  }

  function getStats() {
    const elapsed = state.startTime ? (Date.now() - state.startTime) / 1000 / 60 : 0;
    const correctChars = state.typed.split('').filter((c, i) => c === state.target[i]).length;
    const wpm = elapsed > 0 ? Math.round((correctChars / 5) / elapsed) : 0;
    const accuracy = state.totalKeystrokes > 0
      ? Math.round(((state.totalKeystrokes - state.errors) / state.totalKeystrokes) * 100)
      : 100;

    return {
      wpm: Math.min(wpm, 999),
      accuracy,
      errors: state.errors,
      totalKeystrokes: state.totalKeystrokes,
      position: state.position,
      total: state.target.length,
      elapsedSeconds: state.startTime ? Math.round((Date.now() - state.startTime) / 1000) : 0,
      currentWordIdx: state.currentWordIdx,
      combo: state.combo,
      maxCombo: state.maxCombo
    };
  }

  /** สร้างละอองแสงนีออนพุ่งกระจาย */
  function spawnParticles(el) {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    // ดึงสีธีมปัจจุบันจากหน้าจอ (เช่น จาก css variable --cyan)
    const color = window.getComputedStyle(document.documentElement).getPropertyValue('--cyan').trim() || '#00f5ff';
    const numParticles = 8;

    for (let i = 0; i < numParticles; i++) {
      const p = document.createElement('span');
      p.className = 'neon-particle';
      p.style.backgroundColor = color;
      p.style.boxShadow = `0 0 8px ${color}, 0 0 15px ${color}`;

      // พิกัดปล่อยจุด (ตรงกลางของตัวอักษร)
      const x = rect.left + window.scrollX + (rect.width / 2);
      const y = rect.top + window.scrollY + (rect.height / 2);

      p.style.left = `${x}px`;
      p.style.top = `${y}px`;

      // คำนวณทิศทางการปลิว (สุ่มทิศทางแนวเฉียงขึ้นและข้าง)
      const angle = (Math.random() * 360) * (Math.PI / 180);
      const speed = 40 + (Math.random() * 60);
      const dx = Math.cos(angle) * speed;
      const dy = (Math.sin(angle) * speed) - 20; // ให้ปลิวลอยสูงขึ้นหน่อย

      p.style.setProperty('--dx', `${dx}px`);
      p.style.setProperty('--dy', `${dy}px`);

      document.body.appendChild(p);

      // ลบออกเมื่ออนิเมชันสิ้นสุด
      setTimeout(() => {
        p.remove();
      }, 600);
    }
  }

  /** อัปเดตการแสดงผล Combo Badge บนหน้าจอ */
  function updateComboUI() {
    const wcBadge = document.getElementById('wc-combo-badge');
    const sentBadge = document.getElementById('sent-combo-badge');
    
    [wcBadge, sentBadge].forEach(badge => {
      if (!badge) return;
      if (state.combo >= 3) {
        badge.innerHTML = `
          <div class="combo-number">${state.combo}</div>
          <div class="combo-text">COMBO!</div>
        `;
        badge.classList.add('active');
      } else {
        badge.classList.remove('active');
      }
    });
  }

  /** เปิด/ปิด Listening Mode แบบ real-time */
  function setListeningMode(enabled) {
    state.listeningMode = enabled;
    if (!enabled) window.speechSynthesis && window.speechSynthesis.cancel();
  }

  /** ดึงข้อมูล Word Boundaries (สำหรับ render Thai) */
  function getWordBoundaries() {
    return state.wordBoundaries;
  }

  function reset() {
    state.isComplete = true;
    if (state.inputEl) state.inputEl.removeEventListener('keydown', handleKeydown);
    const wcBadge = document.getElementById('wc-combo-badge');
    const sentBadge = document.getElementById('sent-combo-badge');
    if (wcBadge) wcBadge.classList.remove('active');
    if (sentBadge) sentBadge.classList.remove('active');
  }

  window.TypingEngine = { start, reset, getStats, setListeningMode, getWordBoundaries };
  return window.TypingEngine;
})();

