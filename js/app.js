/**
 * TypeMaster English — Main Application
 * Router + State Management + Screen Controllers
 */

// ─────────────────────────────────────────────────────────────
// Global State
// ─────────────────────────────────────────────────────────────
const App = {
  // ผู้ใช้ปัจจุบัน
  user: null,

  // Navigation state
  currentTrack: null,
  currentModule: null,
  currentLesson: null,
  currentWordIndex: 0,
  currentPhase: 'word',  // 'word' | 'sentence'

  // ผลลัพธ์ของ Lesson ปัจจุบัน
  lessonResults: [],

  // EXP ต่อคำ
  EXP_PER_WORD: 10,
  EXP_BONUS_PERFECT: 5
};

// ─────────────────────────────────────────────────────────────
// Utilities
// ─────────────────────────────────────────────────────────────

/** แสดง Screen ที่ต้องการ ซ่อนอันอื่น */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active');
  });
  const target = document.getElementById('screen-' + id);
  if (target) {
    target.classList.add('active');
  }
  window.scrollTo(0, 0);
}

/** Format เวลาเป็น "2m 30s" */
function formatTime(seconds) {
  if (seconds < 60) return `${seconds}s`;
  return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
}

/** หา Module Data จาก window variable */
function getModuleData(trackId, moduleId) {
  const track = CURRICULUM.tracks.find(t => t.id === trackId);
  if (!track) return null;
  const mod = track.modules.find(m => m.id === moduleId);
  if (!mod) return null;
  return window[mod.dataVar] || null;
}

// ─────────────────────────────────────────────────────────────
// Screen: Login
// ─────────────────────────────────────────────────────────────

function initLoginScreen() {
  showScreen('login');
  renderExistingProfiles();

  const input = document.getElementById('login-input');
  const btn = document.getElementById('login-btn');

  // ลบ listener เก่า
  const newBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(newBtn, btn);

  newBtn.addEventListener('click', () => {
    const name = input.value.trim();
    if (!name) {
      input.classList.add('shake');
      setTimeout(() => input.classList.remove('shake'), 300);
      return;
    }
    loginAs(name);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') newBtn.click();
  });
}

function renderExistingProfiles() {
  const container = document.getElementById('profile-list');
  const users = Progress.getAllUsers();

  if (users.length === 0) {
    container.innerHTML = '<p class="no-profiles">ยังไม่มีผู้เล่น — สร้างชื่อแรกได้เลย!</p>';
    return;
  }

  container.innerHTML = '<p class="profiles-label">หรือเลือกผู้เล่น</p>';
  users.forEach(username => {
    const profile = Progress.loadUser(username);
    const card = document.createElement('button');
    card.className = 'profile-card';
    card.innerHTML = `
      <span class="profile-avatar">${username.charAt(0).toUpperCase()}</span>
      <div class="profile-info">
        <span class="profile-name">${username}</span>
        <span class="profile-stats">${profile.totalEXP} EXP · ${profile.totalWordsCompleted} คำ</span>
      </div>
      <span class="profile-arrow">→</span>
    `;
    card.addEventListener('click', () => {
      Audio.playClick();
      loginAs(username);
    });
    container.appendChild(card);
  });
}

function loginAs(username) {
  Audio.playClick();
  App.user = Progress.loadUser(username);
  Progress.updateLastLogin(App.user);
  showHomeScreen();
}

// ─────────────────────────────────────────────────────────────
// Screen: Home (Track Selection)
// ─────────────────────────────────────────────────────────────

function showHomeScreen() {
  showScreen('home');

  // อัปเดต header
  document.getElementById('home-username').textContent = App.user.username;
  document.getElementById('home-exp').textContent = App.user.totalEXP + ' EXP';
  document.getElementById('home-words').textContent = App.user.totalWordsCompleted + ' คำ';
  document.getElementById('home-wpm').textContent = App.user.bestWPM + ' WPM';

  renderTrackCards();
}

function renderTrackCards() {
  const container = document.getElementById('track-grid');
  container.innerHTML = '';

  CURRICULUM.tracks.forEach(track => {
    const isUnlocked = Progress.isTrackUnlocked(App.user, track);
    const card = document.createElement('div');
    card.className = `track-card ${isUnlocked ? '' : 'locked'}`;
    card.style.setProperty('--track-color', track.color);

    // นับ Module ที่เสร็จแล้ว
    let completedModules = 0;
    let totalModules = track.modules.length;
    track.modules.forEach(mod => {
      const modData = window[mod.dataVar];
      if (modData && Progress.isModuleCompleted(App.user, track.id, mod.id, modData)) {
        completedModules++;
      }
    });

    card.innerHTML = `
      <div class="track-icon">${isUnlocked ? track.icon : '🔒'}</div>
      <div class="track-info">
        <h3 class="track-name">${track.name}</h3>
        <p class="track-desc">${isUnlocked ? track.description : 'ผ่านบทเรียนก่อนหน้าเพื่อปลดล็อก'}</p>
        ${isUnlocked ? `
          <div class="track-progress">
            <div class="progress-bar">
              <div class="progress-fill" style="width:${totalModules ? (completedModules/totalModules*100) : 0}%"></div>
            </div>
            <span class="progress-text">${completedModules}/${totalModules} Modules</span>
          </div>
        ` : ''}
      </div>
    `;

    if (isUnlocked) {
      card.addEventListener('click', () => {
        Audio.playClick();
        App.currentTrack = track;
        showModuleMap(track);
      });
    }

    container.appendChild(card);
  });
}

// ─────────────────────────────────────────────────────────────
// Screen: Module Map
// ─────────────────────────────────────────────────────────────

function showModuleMap(track) {
  showScreen('map');

  document.getElementById('map-track-icon').textContent = track.icon;
  document.getElementById('map-track-name').textContent = track.name;
  document.getElementById('map-back-btn').onclick = () => {
    Audio.playClick();
    showHomeScreen();
  };

  renderModuleMap(track);
}

function renderModuleMap(track) {
  const container = document.getElementById('module-map');
  container.innerHTML = '';

  track.modules.forEach((mod, index) => {
    const isUnlocked = Progress.isModuleUnlocked(App.user, mod);
    const modData = window[mod.dataVar];
    const isCompleted = modData ? Progress.isModuleCompleted(App.user, track.id, mod.id, modData) : false;
    const isComingSoon = mod.comingSoon && !modData;

    // นับ Lesson ที่เสร็จ
    let completedLessons = 0;
    let totalLessons = 0;
    if (modData) {
      totalLessons = modData.lessons.length;
      modData.lessons.forEach(l => {
        if (Progress.isLessonCompleted(App.user, track.id, mod.id, l.id)) completedLessons++;
      });
    }

    const row = document.createElement('div');
    row.className = `map-node-row ${index % 2 === 0 ? 'left' : 'right'}`;

    // Connector line (ยกเว้น node แรก)
    if (index > 0) {
      const connector = document.createElement('div');
      connector.className = 'map-connector';
      container.appendChild(connector);
    }

    let statusClass = 'locked';
    if (isCompleted) statusClass = 'completed';
    else if (isUnlocked && !isComingSoon) statusClass = 'available';
    else if (isUnlocked && isComingSoon) statusClass = 'coming-soon';

    const node = document.createElement('div');
    node.className = `map-node ${statusClass}`;
    node.style.setProperty('--mod-color', mod.color);

    node.innerHTML = `
      <div class="node-circle">
        <span class="node-icon">${isCompleted ? '✅' : isComingSoon ? '🔜' : !isUnlocked ? '🔒' : mod.icon}</span>
      </div>
      <div class="node-info">
        <h3 class="node-name">${mod.name}</h3>
        <p class="node-desc">${mod.description}</p>
        ${modData && isUnlocked && !isComingSoon ? `
          <div class="node-progress-bar">
            <div class="node-progress-fill" style="width:${totalLessons ? (completedLessons/totalLessons*100) : 0}%"></div>
          </div>
          <span class="node-progress-text">${completedLessons}/${totalLessons} Lessons</span>
        ` : isComingSoon ? '<span class="coming-soon-badge">Coming Soon</span>' : ''}
      </div>
    `;

    if (isUnlocked && !isComingSoon && modData) {
      node.addEventListener('click', () => {
        Audio.playClick();
        App.currentModule = mod;
        showLessonMap(track, mod, modData);
      });
    }

    row.appendChild(node);
    container.appendChild(row);
  });
}

// ─────────────────────────────────────────────────────────────
// Screen: Lesson Map (within a Module)
// ─────────────────────────────────────────────────────────────

function showLessonMap(track, mod, modData) {
  showScreen('lesson-map');

  document.getElementById('lmap-module-icon').textContent = mod.icon;
  document.getElementById('lmap-module-name').textContent = mod.name;
  document.getElementById('lmap-back-btn').onclick = () => {
    Audio.playClick();
    showModuleMap(track);
  };

  renderLessonNodes(track, mod, modData);
}

function renderLessonNodes(track, mod, modData) {
  const container = document.getElementById('lesson-path');
  container.innerHTML = '';

  modData.lessons.forEach((lesson, index) => {
    const isCompleted = Progress.isLessonCompleted(App.user, track.id, mod.id, lesson.id);
    // ด่านแรกเปิดเสมอ, ด่านถัดไปต้องผ่านด่านก่อนหน้าก่อน
    const isUnlocked = index === 0 || Progress.isLessonCompleted(App.user, track.id, mod.id, modData.lessons[index - 1].id);

    if (index > 0) {
      const line = document.createElement('div');
      line.className = `path-line ${isUnlocked ? 'unlocked' : ''}`;
      container.appendChild(line);
    }

    const node = document.createElement('div');
    const isCurrent = !isCompleted && isUnlocked;
    node.className = `lesson-node ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current pulse' : ''} ${!isUnlocked ? 'locked' : ''}`;
    node.style.setProperty('--mod-color', mod.color);

    node.innerHTML = `
      <div class="lesson-circle">
        ${isCompleted ? '⭐' : lesson.isBoss ? '🏆' : (index + 1)}
      </div>
      <div class="lesson-label">
        <span class="lesson-title">${lesson.title}</span>
        <span class="lesson-count">${lesson.words.length} คำ</span>
      </div>
    `;

    if (isUnlocked) {
      node.addEventListener('click', () => {
        Audio.playClick();
        App.currentLesson = lesson;
        App.currentWordIndex = 0;
        App.lessonResults = [];
        startLesson(track, mod, lesson, modData);
      });
    }

    container.appendChild(node);
  });
}

// ─────────────────────────────────────────────────────────────
// Screen: Word Card
// ─────────────────────────────────────────────────────────────

function startLesson(track, mod, lesson, modData) {
  App.currentPhase = 'word';
  App.currentWordIndex = 0;
  showWordCard(track, mod, lesson, lesson.words[0]);
}

function showWordCard(track, mod, lesson, word) {
  showScreen('word-card');
  App.currentPhase = 'word';

  // Header
  document.getElementById('wc-lesson-name').textContent = lesson.title;
  document.getElementById('wc-progress').textContent =
    `${App.currentWordIndex + 1} / ${lesson.words.length}`;

  // Word info
  document.getElementById('wc-emoji').textContent = word.emoji;
  document.getElementById('wc-emoji').style.color = word.color;
  document.getElementById('wc-word').textContent = word.word;
  document.getElementById('wc-word').style.color = word.color;
  document.getElementById('wc-phonetic').textContent = word.phonetic;
  document.getElementById('wc-pronunciation').textContent = word.pronunciation_thai;
  document.getElementById('wc-meaning').textContent = word.meaning_thai;

  // TTS Button
  const ttsBtn = document.getElementById('wc-tts-btn');
  ttsBtn.onclick = () => {
    Audio.playClick();
    Audio.speakWord(word.word);
  };

  // Auto-speak เมื่อเข้าหน้า
  setTimeout(() => Audio.speakWord(word.word), 500);

  // Setup typing area
  const displayEl = document.getElementById('wc-typing-display');
  const inputEl = document.getElementById('wc-typing-input');
  inputEl.value = '';
  inputEl.placeholder = `พิมพ์ "${word.word}" แล้วกด Enter...`;

  document.getElementById('wc-instruction').textContent = `พิมพ์คำนี้เพื่อดำเนินการต่อ`;

  // เริ่ม Typing Engine
  TypingEngine.start({
    target: word.word,
    containerEl: displayEl,
    inputEl: inputEl,
    allowBackspace: true,
    onProgress: (stats) => {
      // อัปเดต feedback แบบ real-time (optional)
    },
    onComplete: (stats) => {
      Audio.playWordComplete();
      // หน่วง 600ms แล้วไปหน้า Sentence
      setTimeout(() => {
        showSentencePractice(track, mod, lesson, word, stats);
      }, 700);
    }
  });

  // Focus input
  setTimeout(() => inputEl.focus(), 100);
}

// ─────────────────────────────────────────────────────────────
// Screen: Sentence Practice
// ─────────────────────────────────────────────────────────────

function showSentencePractice(track, mod, lesson, word, wordStats) {
  showScreen('sentence');
  App.currentPhase = 'sentence';

  // เลือกประโยคตัวอย่าง
  const sentence = word.sentences[0];

  // Header
  document.getElementById('sent-lesson-name').textContent = lesson.title;
  document.getElementById('sent-word').textContent = word.word;
  document.getElementById('sent-word').style.color = word.color;
  document.getElementById('sent-progress').textContent =
    `${App.currentWordIndex + 1} / ${lesson.words.length}`;

  // TTS Button สำหรับประโยค
  const ttsBtn = document.getElementById('sent-tts-btn');
  ttsBtn.onclick = () => {
    Audio.playClick();
    Audio.speakSentence(sentence);
  };

  // Auto-speak ประโยค
  setTimeout(() => Audio.speakSentence(sentence), 400);

  // WPM / Accuracy live display
  const wpmEl = document.getElementById('sent-wpm');
  const accEl = document.getElementById('sent-acc');
  const progressEl = document.getElementById('sent-progress-bar-fill');

  wpmEl.textContent = '0';
  accEl.textContent = '100%';

  // Setup typing
  const displayEl = document.getElementById('sent-typing-display');
  const inputEl = document.getElementById('sent-typing-input');
  inputEl.value = '';

  TypingEngine.start({
    target: sentence,
    containerEl: displayEl,
    inputEl: inputEl,
    allowBackspace: true,
    onProgress: (stats) => {
      wpmEl.textContent = stats.wpm;
      accEl.textContent = stats.accuracy + '%';
      const pct = Math.round((stats.position / stats.total) * 100);
      progressEl.style.width = pct + '%';
    },
    onComplete: (stats) => {
      const exp = App.EXP_PER_WORD + (stats.accuracy === 100 ? App.EXP_BONUS_PERFECT : 0);

      // บันทึกผล Word
      Progress.completeWord(App.user, track.id, mod.id, word.id, {
        accuracy: stats.accuracy,
        wpm: stats.wpm
      });

      // เก็บผล Lesson
      App.lessonResults.push({
        word: word.word,
        accuracy: stats.accuracy,
        wpm: stats.wpm,
        exp: exp
      });

      Audio.playWordComplete();

      setTimeout(() => {
        goToNextWord(track, mod, lesson, getModuleData(track.id, mod.id));
      }, 600);
    }
  });

  setTimeout(() => inputEl.focus(), 100);
}

// ─────────────────────────────────────────────────────────────
// Next Word / Lesson Complete Logic
// ─────────────────────────────────────────────────────────────

function goToNextWord(track, mod, lesson, modData) {
  App.currentWordIndex++;

  if (App.currentWordIndex < lesson.words.length) {
    // ยังมีคำต่อไป
    showWordCard(track, mod, lesson, lesson.words[App.currentWordIndex]);
  } else {
    // ครบทุกคำในบทเรียนนี้แล้ว!
    completeLessonFlow(track, mod, lesson, modData);
  }
}

function completeLessonFlow(track, mod, lesson, modData) {
  // คำนวณสรุป
  const totalEXP = App.lessonResults.reduce((s, r) => s + r.exp, 0);
  const avgAccuracy = Math.round(
    App.lessonResults.reduce((s, r) => s + r.accuracy, 0) / App.lessonResults.length
  );
  const bestWPM = Math.max(...App.lessonResults.map(r => r.wpm));

  // บันทึก Lesson Complete
  Progress.completeLesson(App.user, track.id, mod.id, lesson.id, {
    accuracy: avgAccuracy,
    wpm: bestWPM,
    exp: totalEXP
  });

  // Reload user data
  App.user = Progress.loadUser(App.user.username);

  Audio.playStageClear();
  showStageClear(track, mod, lesson, modData, { totalEXP, avgAccuracy, bestWPM });
}

// ─────────────────────────────────────────────────────────────
// Screen: Stage Clear
// ─────────────────────────────────────────────────────────────

function showStageClear(track, mod, lesson, modData, summary) {
  showScreen('stage-clear');

  document.getElementById('clear-lesson-name').textContent = lesson.title;
  document.getElementById('clear-exp').textContent = '+' + summary.totalEXP + ' EXP';
  document.getElementById('clear-accuracy').textContent = summary.avgAccuracy + '%';
  document.getElementById('clear-wpm').textContent = summary.bestWPM + ' WPM';
  document.getElementById('clear-words').textContent = App.lessonResults.length + ' คำ';

  // รายละเอียดแต่ละคำ
  const wordList = document.getElementById('clear-word-list');
  wordList.innerHTML = '';
  App.lessonResults.forEach(r => {
    const item = document.createElement('div');
    item.className = 'clear-word-item';
    const grade = r.accuracy === 100 ? '⭐' : r.accuracy >= 80 ? '✅' : '🔄';
    item.innerHTML = `
      <span class="cw-grade">${grade}</span>
      <span class="cw-word">${r.word}</span>
      <span class="cw-acc">${r.accuracy}%</span>
      <span class="cw-wpm">${r.wpm} WPM</span>
      <span class="cw-exp">+${r.exp} EXP</span>
    `;
    wordList.appendChild(item);
  });

  // ปุ่ม Continue
  const continueBtn = document.getElementById('clear-continue-btn');
  continueBtn.onclick = () => {
    Audio.playClick();
    // ตรวจว่า Module จบหมดหรือยัง
    if (Progress.isModuleCompleted(App.user, track.id, mod.id, modData)) {
      // Module จบ! ไปหน้า Module Map
      showModuleMap(track);
    } else {
      // ยังมี Lesson ต่อ
      showLessonMap(track, mod, modData);
    }
  };

  const mapBtn = document.getElementById('clear-map-btn');
  mapBtn.onclick = () => {
    Audio.playClick();
    showHomeScreen();
  };

  // Launch confetti
  launchConfetti();
}

// ─────────────────────────────────────────────────────────────
// Confetti Effect
// ─────────────────────────────────────────────────────────────

function launchConfetti() {
  const container = document.getElementById('confetti-container');
  container.innerHTML = '';

  const colors = ['#00f5ff', '#8b5cf6', '#22c55e', '#f59e0b', '#ec4899', '#ffffff'];
  const count = 60;

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = Math.random() * 2 + 's';
    piece.style.animationDuration = (2 + Math.random() * 2) + 's';
    piece.style.width = (6 + Math.random() * 8) + 'px';
    piece.style.height = (6 + Math.random() * 8) + 'px';
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    container.appendChild(piece);
  }

  // ลบ confetti หลังจาก 4 วินาที
  setTimeout(() => { container.innerHTML = ''; }, 4000);
}

// ─────────────────────────────────────────────────────────────
// Init App
// ─────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  // ปุ่ม Logout (ทุก screen)
  document.querySelectorAll('.logout-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      Audio.playClick();
      App.user = null;
      TypingEngine.reset();
      initLoginScreen();
    });
  });

  // Mute button
  document.querySelectorAll('.mute-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const muted = Audio.toggleMute();
      document.querySelectorAll('.mute-btn').forEach(b => {
        b.textContent = muted ? '🔇' : '🔊';
      });
    });
  });

  // เริ่มที่หน้า Login
  initLoginScreen();
});
