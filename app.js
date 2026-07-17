/**
 * TypeMaster English — Main Application v2
 * รองรับ: Character Select, Thai Translation, Word-by-Word Listening
 */

// ─────────────────────────────────────────────────────────────
// Global State
// ─────────────────────────────────────────────────────────────
const App = {
  user: null,
  currentTrack: null,
  currentModule: null,
  currentLesson: null,
  currentWordIndex: 0,
  currentPhase: 'word',
  lessonResults: [],
  EXP_PER_WORD: 10,
  EXP_BONUS_PERFECT: 5
};

// ─────────────────────────────────────────────────────────────
// Utilities
// ─────────────────────────────────────────────────────────────

function showScreen(id) {
  console.log(`[Screen Trace] Switch to screen: "${id}"`);
  console.trace(); 
  
  // ซ่อนหน้าจอทั้งหมดโดยตรงผ่านอินไลน์สไตล์เพื่อป้องกัน CSS ทับซ้อน
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active');
    s.style.display = 'none';
  });
  
  const target = document.getElementById('screen-' + id);
  if (target) {
    target.classList.add('active');
    // บังคับแสดงผลเป็น flex สำหรับหน้าจอเป้าหมาย
    target.style.display = 'flex';
  }
  window.scrollTo(0, 0);
}

function getCharacter() {
  if (!App.user) return CHARACTERS[0];
  return CHARACTERS.find(c => c.id === App.user.characterId) || CHARACTERS[0];
}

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
  const btn   = document.getElementById('login-btn');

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

  input.addEventListener('keydown', e => {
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

  container.innerHTML = '';
  users.forEach(username => {
    const profile = Progress.loadUser(username);
    const char    = CHARACTERS.find(c => c.id === profile.characterId);
    const card    = document.createElement('button');
    card.className = 'profile-card';
    card.innerHTML = `
      <span class="profile-avatar">${char ? char.emoji : username.charAt(0).toUpperCase()}</span>
      <div class="profile-info">
        <span class="profile-name">${username}</span>
        <span class="profile-stats">${char ? char.name + ' · ' : ''}${profile.totalEXP} EXP · ${profile.totalWordsCompleted} คำ</span>
      </div>
      <span class="profile-arrow">→</span>
    `;
    card.addEventListener('click', () => { AudioManager.playClick(); loginAs(username); });
    container.appendChild(card);
  });
}

function loginAs(username) {
  AudioManager.playClick();
  
  // ปลุกระบบเพลงเบื้องหลัง Lo-Fi BGM ทันทีหลังล็อกอิน
  AudioManager.startBGM();

  const profile = Progress.loadUser(username);
  Progress.updateLastLogin(profile);
  
  // ตั้งค่าสำเนียงเริ่มต้นถ้าหากยังไม่มีข้อมูล
  if (!profile.accent) {
    profile.accent = 'en-US';
    Progress.saveUser(profile);
  }
  
  App.user = profile;

  if (!profile.characterId) {
    showCharacterSelect();
  } else {
    showHomeScreen();
  }
}

// ─────────────────────────────────────────────────────────────
// Screen: Character Select
// ─────────────────────────────────────────────────────────────

function showCharacterSelect() {
  showScreen('char-select');

  const grid = document.getElementById('char-grid');
  grid.innerHTML = '';
  let selectedId = null;

  CHARACTERS.forEach(char => {
    const card = document.createElement('div');
    card.className = 'char-card';
    card.style.setProperty('--char-color', char.color);
    card.innerHTML = `
      <div class="char-img-wrap">
        <img src="${char.image}" alt="${char.name}"
             onerror="this.parentNode.innerHTML='<div class=\\'char-img-emoji\\'>${char.emoji}</div>'">
      </div>
      <div class="char-name">${char.name}</div>
      <div class="char-role-badge" style="color:${char.color};border-color:${char.color}">${char.role}</div>
      <div class="char-desc">${char.description}</div>
    `;

    card.addEventListener('click', () => {
      AudioManager.playClick();
      selectedId = char.id;
      document.querySelectorAll('.char-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');

      const q = char.quotes[Math.floor(Math.random() * char.quotes.length)];
      const preview = document.getElementById('char-quote-preview');
      preview.innerHTML = `💬 "<em>${q}</em>" &mdash; <strong style="color:${char.color}">${char.name}</strong>`;
      preview.style.borderLeftColor = char.color;

      const confirmBtn = document.getElementById('char-confirm-btn');
      confirmBtn.disabled = false;
      confirmBtn.style.background = `linear-gradient(135deg, ${char.color}, var(--purple))`;
    });

    grid.appendChild(card);
  });

  const confirmBtn = document.getElementById('char-confirm-btn');
  confirmBtn.disabled = true;
  confirmBtn.onclick = () => {
    if (!selectedId) return;
    AudioManager.playClick();
    App.user.characterId = selectedId;
    Progress.saveUser(App.user);
    showHomeScreen();
  };
}

// ─────────────────────────────────────────────────────────────
// Screen: Home
// ─────────────────────────────────────────────────────────────

function showHomeScreen() {
  showScreen('home');
  const char   = getCharacter();
  const profile = App.user;

  // Navbar avatar & name
  const avatarEl = document.getElementById('home-avatar');
  avatarEl.textContent = char ? char.emoji : profile.username.charAt(0);

  document.getElementById('home-username').textContent = profile.username;
  document.getElementById('home-charname').textContent = char ? char.name : '';

  // Stats
  document.getElementById('home-exp').textContent   = profile.totalEXP;
  document.getElementById('home-words').textContent = profile.totalWordsCompleted;
  document.getElementById('home-wpm').textContent   = profile.bestWPM;

  // Greeting
  document.getElementById('home-greeting-name').textContent = profile.username;

  // Character quote card
  const homeAvatarEl = document.getElementById('home-char-avatar');
  homeAvatarEl.textContent = char ? char.emoji : '';
  if (char) {
    const q = char.quotes[Math.floor(Math.random() * char.quotes.length)];
    document.getElementById('home-char-quote-text').innerHTML =
      `💬 <em>"${q}"</em><br><small style="color:var(--text-faint)">— ${char.name}</small>`;
  }

  // ซิงค์สวิตช์เลือกสำเนียงหลักในเซ็ตติ้ง
  const accentSelect = document.getElementById('home-accent-select');
  if (accentSelect) {
    accentSelect.value = profile.accent || 'en-US';
    accentSelect.onchange = () => {
      AudioManager.playClick();
      profile.accent = accentSelect.value;
      Progress.saveUser(profile);
      console.log(`[Accent Settings] User changed accent to: ${profile.accent}`);
    };
  }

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

    let completedModules = 0;
    const totalModules = track.modules.length;
    track.modules.forEach(mod => {
      const modData = window[mod.dataVar];
      if (modData && Progress.isModuleCompleted(App.user, track.id, mod.id, modData)) completedModules++;
    });

    const pct = totalModules ? Math.round(completedModules / totalModules * 100) : 0;

    card.innerHTML = `
      <div class="track-icon">${isUnlocked ? track.icon : '🔒'}</div>
      <div class="track-info">
        <h3 class="track-name">${track.name}</h3>
        <p class="track-desc">${isUnlocked ? track.description : 'ผ่านบทเรียนก่อนหน้าเพื่อปลดล็อก'}</p>
        ${isUnlocked ? `
          <div class="track-progress">
            <div class="progress-bar">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
            <span class="progress-text">${completedModules}/${totalModules} Modules</span>
          </div>
        ` : ''}
      </div>
    `;

    if (isUnlocked) {
      card.addEventListener('click', () => {
        AudioManager.playClick();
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
  document.getElementById('map-back-btn').onclick = () => { AudioManager.playClick(); showHomeScreen(); };
  renderModuleMap(track);
}

function renderModuleMap(track) {
  const container = document.getElementById('module-map');
  container.innerHTML = '';

  track.modules.forEach((mod, index) => {
    const isUnlocked  = Progress.isModuleUnlocked(App.user, mod);
    const modData     = window[mod.dataVar];
    const isCompleted = modData ? Progress.isModuleCompleted(App.user, track.id, mod.id, modData) : false;
    const isComingSoon = mod.comingSoon && !modData;

    let completedLessons = 0, totalLessons = 0;
    if (modData) {
      totalLessons = modData.lessons.length;
      modData.lessons.forEach(l => {
        if (Progress.isLessonCompleted(App.user, track.id, mod.id, l.id)) completedLessons++;
      });
    }

    if (index > 0) {
      const connector = document.createElement('div');
      connector.className = 'map-connector';
      container.appendChild(connector);
    }

    const row  = document.createElement('div');
    row.className = `map-node-row ${index % 2 === 0 ? 'left' : 'right'}`;

    let statusClass = 'locked';
    if (isCompleted) statusClass = 'completed';
    else if (isUnlocked && !isComingSoon) statusClass = 'available';
    else if (isUnlocked && isComingSoon)  statusClass = 'coming-soon';

    const node = document.createElement('div');
    node.className = `map-node ${statusClass}`;
    node.style.setProperty('--mod-color', mod.color);

    node.innerHTML = `
      <div class="node-circle">
        <span>${isCompleted ? '✅' : isComingSoon ? '🔜' : !isUnlocked ? '🔒' : mod.icon}</span>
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
        AudioManager.playClick();
        App.currentModule = mod;
        showLessonMap(track, mod, modData);
      });
    }

    row.appendChild(node);
    container.appendChild(row);
  });
}

// ─────────────────────────────────────────────────────────────
// Screen: Lesson Map
// ─────────────────────────────────────────────────────────────

function showLessonMap(track, mod, modData) {
  console.log("[Screen Trace] showLessonMap called");
  
  // โหลดโปรไฟล์ผู้ใช้ล่าสุดจาก Storage ทุกครั้งก่อนเรนเดอร์แผนที่ด่าน
  if (App.user && App.user.username) {
    App.user = Progress.loadUser(App.user.username);
  }
  
  showScreen('lesson-map');
  const char = getCharacter();

  // ปรับชื่อปุ่มย้อนกลับให้ตรงกับระดับ Track ปัจจุบัน
  document.getElementById('lmap-back-btn').textContent = `← ${track.name}`;
  document.getElementById('lmap-back-btn').onclick = () => { AudioManager.playClick(); showModuleMap(track); };

  document.getElementById('lmap-module-icon').textContent = mod.icon;
  document.getElementById('lmap-module-name').textContent = mod.name;

  renderLessonNodes(track, mod, modData);
}

function renderLessonNodes(track, mod, modData) {
  const container = document.getElementById('lesson-path');
  container.innerHTML = '';

  const char = getCharacter();
  let completedCount = 0;
  const totalLessons = modData.lessons.length;

  // 1. เรนเดอร์ Nodes ด่านทั้งหมดเข้าสู่ DOM ก่อน
  modData.lessons.forEach((lesson, index) => {
    const key = `${track.id}/${mod.id}/${lesson.id}`;
    const lessonProgress = App.user.completedLessons[key];
    const isCompleted = !!lessonProgress;
    
    const isUnlocked  = index === 0 || 
      !!App.user.completedLessons[`${track.id}/${mod.id}/${modData.lessons[index - 1].id}`];

    if (isCompleted) completedCount++;

    const wrap = document.createElement('div');
    const posPattern = index % 5;
    wrap.className = `lesson-node-wrap pos-${posPattern}`;

    const isCurrent = !isCompleted && isUnlocked;
    const node = document.createElement('div');
    node.className = `lesson-node ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''} ${!isUnlocked ? 'locked' : ''}`;
    node.style.setProperty('--mod-color', mod.color);

    let starsHTML = '';
    if (isCompleted) {
      starsHTML = `<div class="lesson-stars"><span>★</span><span>★</span><span>★</span></div>`;
    }

    let avatarHTML = '';
    if (isCurrent && char) {
      avatarHTML = `
        <div class="char-map-avatar-name">${char.name}</div>
        <div class="char-map-avatar">${char.emoji}</div>
      `;
    }

    let badgeHTML = '';
    if (isCurrent) {
      badgeHTML = `<span class="lesson-start-badge">START</span>`;
    } else if (index === totalLessons - 1 && !isCompleted) {
      badgeHTML = `<span class="lesson-boss-badge">BOSS</span>`;
    }

    let statsHTML = '';
    if (isCompleted && lessonProgress) {
      statsHTML = `<div class="lesson-node-stats">${lessonProgress.accuracy}% · ${lessonProgress.wpm} WPM</div>`;
    }

    node.innerHTML = `
      ${starsHTML}
      ${avatarHTML}
      <div class="lesson-circle-btn">
        <span>${isUnlocked ? (lesson.isBoss || index === totalLessons - 1 ? '👑' : index + 1) : '🔒'}</span>
        ${badgeHTML}
      </div>
      <div class="lesson-node-info">
        <span class="lesson-node-title">${lesson.title}</span>
        <span class="lesson-node-subtitle">${lesson.words.length} คำศัพท์ ${statsHTML ? '' : '· ล็อก'}</span>
        ${statsHTML}
      </div>
    `;

    if (isUnlocked) {
      node.addEventListener('click', () => {
        AudioManager.playClick();
        App.currentLesson    = lesson;
        App.currentWordIndex = 0;
        App.lessonResults    = [];
        startLesson(track, mod, lesson, modData);
      });
    }

    wrap.appendChild(node);
    container.appendChild(wrap);
  });

  // 2. ลากเส้นโค้งผ่าน SVG (หน่วงเวลาเล็กน้อยเพื่อให้ DOM โหลดเสร็จและดึง Rect พิกัดได้ถูกต้อง)
  setTimeout(() => {
    drawCurvedPath(track, mod, modData);
  }, 50);

  // อัปเดตข้อมูล Bottom Footer
  document.getElementById('lmap-footer-progress-label').textContent = `Lesson ${completedCount}/${totalLessons}`;
  document.getElementById('lmap-footer-exp-label').textContent = `EXP: ${App.user.totalEXP} XP`;
  
  const pct = totalLessons ? Math.round(completedCount / totalLessons * 100) : 0;
  document.getElementById('lmap-footer-progress-fill').style.width = `${pct}%`;
}

/** ฟังก์ชันสำหรับคำนวณและวาดเส้นโค้งผ่านแผ่น SVG Canvas */
function drawCurvedPath(track, mod, modData) {
  const svg = document.getElementById('path-svg');
  if (!svg) return;
  svg.innerHTML = '';

  const nodes = document.querySelectorAll('.lesson-circle-btn');
  if (nodes.length < 2) return;

  const svgRect = svg.getBoundingClientRect();
  const points = [];

  // หาพิกัดกึ่งกลางปุ่มแต่ละด่านสัมพัทธ์กับกรอบ SVG
  nodes.forEach((btn) => {
    const rect = btn.getBoundingClientRect();
    const x = rect.left + (rect.width / 2) - svgRect.left;
    const y = rect.top + (rect.height / 2) - svgRect.top;
    points.push({ x, y });
  });

  // สร้าง SVG Path สองชุด: 
  // 1. เส้นทางทั้งหมด (สีเทาไข่ปลาชี้ทางล่วงหน้า)
  // 2. เส้นทางที่ปลดล็อกแล้ว (สีฟ้านีออนชี้ทางถึงด่านปัจจุบัน)
  let dPath = '';
  
  // ใช้อัลกอริทึม Bezier Curve เพื่อความโค้งมนพริ้วไหว
  for (let i = 0; i < points.length; i++) {
    if (i === 0) {
      dPath += `M ${points[0].x} ${points[0].y}`;
    } else {
      const prev = points[i - 1];
      const curr = points[i];
      // ใช้จุดควบคุมโค้งมน (Control Point) ระหว่างครึ่งทาง
      const cpY1 = prev.y + (curr.y - prev.y) / 2;
      const cpY2 = prev.y + (curr.y - prev.y) / 2;
      dPath += ` C ${prev.x} ${cpY1}, ${curr.x} ${cpY2}, ${curr.x} ${curr.y}`;
    }
  }

  // วาดเส้นหลัง: เส้นประด่านทั้งหมด (Locked Path)
  const baseLine = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  baseLine.setAttribute('d', dPath);
  baseLine.setAttribute('fill', 'none');
  baseLine.setAttribute('stroke', 'rgba(255, 255, 255, 0.1)');
  baseLine.setAttribute('stroke-width', '4');
  baseLine.setAttribute('stroke-dasharray', '8, 8');
  svg.appendChild(baseLine);

  // วาดเส้นหน้า: เส้นประเรืองแสงเฉพาะส่วนที่ปลดล็อกแล้ว (Unlocked Path)
  // หาด่านปลดล็อกสูงสุด
  let unlockedIndex = 0;
  for (let i = 0; i < points.length; i++) {
    const isUnlocked = i === 0 || 
      !!App.user.completedLessons[`${track.id}/${mod.id}/${modData.lessons[i - 1].id}`];
    if (isUnlocked) unlockedIndex = i;
  }

  if (unlockedIndex > 0) {
    let dUnlockedPath = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i <= unlockedIndex; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const cpY1 = prev.y + (curr.y - prev.y) / 2;
      const cpY2 = prev.y + (curr.y - prev.y) / 2;
      dUnlockedPath += ` C ${prev.x} ${cpY1}, ${curr.x} ${cpY2}, ${curr.x} ${curr.y}`;
    }

    const glowLine = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    glowLine.setAttribute('d', dUnlockedPath);
    glowLine.setAttribute('fill', 'none');
    glowLine.setAttribute('stroke', '#00f5ff');
    glowLine.setAttribute('stroke-width', '4');
    glowLine.setAttribute('stroke-dasharray', '8, 8');
    // เพิ่มเอฟเฟกต์ Glow นีออนผ่าน filter css
    glowLine.style.filter = 'drop-shadow(0 0 5px #00f5ff) drop-shadow(0 0 10px #00f5ff)';
    svg.appendChild(glowLine);
  }
}

// ─────────────────────────────────────────────────────────────
// Screen: Word Card
// ─────────────────────────────────────────────────────────────

function startLesson(track, mod, lesson, modData) {
  App.currentPhase     = 'word';
  App.currentWordIndex = 0;
  showWordCard(track, mod, lesson, lesson.words[0]);
}

function showWordCard(track, mod, lesson, word) {
  showScreen('word-card');
  App.currentPhase = 'word';

  document.getElementById('wc-lesson-name').textContent = lesson.title;
  document.getElementById('wc-progress').textContent    = `${App.currentWordIndex + 1} / ${lesson.words.length}`;

  document.getElementById('wc-emoji').textContent    = word.emoji;
  document.getElementById('wc-emoji').style.color    = word.color;
  document.getElementById('wc-word').textContent     = word.word;
  document.getElementById('wc-word').style.color     = word.color;
  document.getElementById('wc-phonetic').textContent    = word.phonetic;
  document.getElementById('wc-pronunciation').textContent = word.pronunciation_thai;
  document.getElementById('wc-meaning').textContent    = word.meaning_thai;

  const accentBtn = document.getElementById('wc-accent-toggle');
  
  function updateAccentBtnUI() {
    const currentAccent = App.user.accent || 'en-US';
    if (currentAccent === 'en-GB') {
      accentBtn.textContent = '🇬🇧 UK';
    } else if (currentAccent === 'en-AU') {
      accentBtn.textContent = '🇦🇺 AU';
    } else {
      accentBtn.textContent = '🇺🇸 US';
    }
  }

  updateAccentBtnUI();

  accentBtn.onclick = () => {
    AudioManager.playClick();
    const currentAccent = App.user.accent || 'en-US';
    let nextAccent = 'en-US';
    if (currentAccent === 'en-US') nextAccent = 'en-GB';
    else if (currentAccent === 'en-GB') nextAccent = 'en-AU';
    
    App.user.accent = nextAccent;
    Progress.saveUser(App.user);
    updateAccentBtnUI();
    
    // ออกเสียงตามสำเนียงใหม่ทันที
    AudioManager.speakWord(word.word);
  };

  document.getElementById('wc-tts-btn').onclick = () => {
    AudioManager.playClick();
    AudioManager.speakWord(word.word);
  };

  setTimeout(() => AudioManager.speakWord(word.word), 500);

  // ── Exit Button ──
  document.getElementById('wc-exit-btn').onclick = () => {
    if (confirm('ออกจากบทเรียน? ความคืบหน้าในรอบนี้จะหายไป')) {
      window.speechSynthesis && window.speechSynthesis.cancel();
      TypingEngine.reset();
      showLessonMap(track, mod, getModuleData(track.id, mod.id));
    }
  };

  const displayEl = document.getElementById('wc-typing-display');
  const inputEl   = document.getElementById('wc-typing-input');
  inputEl.value   = '';

  TypingEngine.start({
    target: word.word,
    containerEl: displayEl,
    inputEl: inputEl,
    allowBackspace: true,
    onComplete: (stats) => {
      AudioManager.playWordComplete();
      TypingEngine.reset(); // เคลียร์ขยะและ event listener ของด่านคำศัพท์ให้สะอาด
      setTimeout(() => showSentencePractice(track, mod, lesson, word, stats), 700);
    }
  });

  setTimeout(() => inputEl.focus(), 100);
}

// ─────────────────────────────────────────────────────────────
// Screen: Sentence Practice (Thai + Listening Mode)
// ─────────────────────────────────────────────────────────────

function showSentencePractice(track, mod, lesson, word, wordStats) {
  showScreen('sentence');
  App.currentPhase = 'sentence';

  // สุ่มเลือก 1 ประโยคจากรายการที่มีทั้งหมดเพื่อไม่ให้เล่นซ้ำแล้วน่าเบื่อ
  const sentenceCount = word.sentences ? word.sentences.length : 0;
  const sentenceIdx   = sentenceCount > 0 ? Math.floor(Math.random() * sentenceCount) : 0;
  
  const sentence     = sentenceCount > 0 ? word.sentences[sentenceIdx] : '';
  const sentenceThai = (word.sentences_thai && word.sentences_thai[sentenceIdx]) || '';
  const thaiWords    = sentenceThai ? sentenceThai.split(' ') : [];

  // Header
  document.getElementById('sent-word-emoji').textContent = word.emoji || '';
  document.getElementById('sent-word').textContent       = word.word;
  document.getElementById('sent-word').style.color       = word.color;
  document.getElementById('sent-meaning').textContent    = word.meaning_thai;
  document.getElementById('sent-progress').textContent   = `${App.currentWordIndex + 1} / ${lesson.words.length}`;

  const accentBtn = document.getElementById('sent-accent-toggle');
  
  function updateAccentBtnUI() {
    const currentAccent = App.user.accent || 'en-US';
    if (currentAccent === 'en-GB') {
      accentBtn.textContent = '🇬🇧 UK';
    } else if (currentAccent === 'en-AU') {
      accentBtn.textContent = '🇦🇺 AU';
    } else {
      accentBtn.textContent = '🇺🇸 US';
    }
  }

  updateAccentBtnUI();

  accentBtn.onclick = () => {
    AudioManager.playClick();
    const currentAccent = App.user.accent || 'en-US';
    let nextAccent = 'en-US';
    if (currentAccent === 'en-US') nextAccent = 'en-GB';
    else if (currentAccent === 'en-GB') nextAccent = 'en-AU';
    
    App.user.accent = nextAccent;
    Progress.saveUser(App.user);
    updateAccentBtnUI();
    
    // ออกเสียงประโยคตามสำเนียงใหม่ทันที
    AudioManager.speakSentence(sentence);
  };

  document.getElementById('sent-tts-btn').onclick = () => {
    AudioManager.playClick();
    AudioManager.speakSentence(sentence);
  };
  setTimeout(() => AudioManager.speakSentence(sentence), 400);

  // ── Exit Button ──
  document.getElementById('sent-exit-btn').onclick = () => {
    if (confirm('ออกจากบทเรียน? ความคืบหน้าในรอบนี้จะหายไป')) {
      clearInterval(timerInterval);
      window.speechSynthesis && window.speechSynthesis.cancel();
      TypingEngine.reset();
      showLessonMap(track, mod, getModuleData(track.id, mod.id));
    }
  };

  // Stats reset
  const wpmEl  = document.getElementById('sent-wpm');
  const accEl  = document.getElementById('sent-acc');
  const timeEl = document.getElementById('sent-time');
  const fillEl = document.getElementById('sent-progress-bar-fill');
  wpmEl.textContent  = '0';
  accEl.textContent  = '100%';
  timeEl.textContent = '0s';
  fillEl.style.width = '0%';

  // Timer
  const timerInterval = setInterval(() => {
    const s = TypingEngine.getStats().elapsedSeconds;
    if (timeEl) timeEl.textContent = s + 's';
  }, 500);

  // ── Thai Translation Row ──────────────────────────────────
  const thaiRow = document.getElementById('sent-thai-row');
  thaiRow.innerHTML = '';
  const thaiSpans   = [];

  if (thaiWords.length > 0) {
    thaiRow.style.display = 'flex';
    thaiWords.forEach((tw, i) => {
      const sp = document.createElement('span');
      sp.className = 'thai-word';
      sp.textContent = tw;
      thaiRow.appendChild(sp);
      thaiSpans.push(sp);
    });
  } else {
    thaiRow.style.display = 'none';
  }

  // ── Listening Mode Toggle ─────────────────────────────────
  const toggleEl    = document.getElementById('listening-mode-toggle');
  const indicator   = document.getElementById('speaking-indicator');
  const speakLabel  = document.getElementById('speaking-word-label');
  let listeningMode = toggleEl.checked;

  // Reset handler (avoid duplicate)
  const newToggle = toggleEl.cloneNode(true);
  newToggle.checked = listeningMode;
  toggleEl.parentNode.replaceChild(newToggle, toggleEl);

  newToggle.addEventListener('change', () => {
    listeningMode = newToggle.checked;
    TypingEngine.setListeningMode(listeningMode);
    AudioManager.playClick();
  });

  function showSpeakingIndicator(wordText) {
    indicator.classList.add('active');
    speakLabel.textContent = wordText;
    setTimeout(() => indicator.classList.remove('active'), 1500);
  }

  // ── Typing Engine ─────────────────────────────────────────
  const displayEl = document.getElementById('sent-typing-display');
  const inputEl   = document.getElementById('sent-typing-input');
  inputEl.value   = '';

  TypingEngine.start({
    target: sentence,
    containerEl: displayEl,
    inputEl: inputEl,
    allowBackspace: true,
    listeningMode: listeningMode,

    onWordStart: (wordIdx, wordText) => {
      thaiSpans.forEach(sp => sp.classList.remove('active'));
      if (thaiSpans[wordIdx]) thaiSpans[wordIdx].classList.add('active');
      if (listeningMode) showSpeakingIndicator(wordText);
    },

    onProgress: (stats) => {
      wpmEl.textContent = stats.wpm;
      accEl.textContent = stats.accuracy + '%';
      fillEl.style.width = Math.round((stats.position / stats.total) * 100) + '%';
      accEl.style.color = stats.accuracy >= 90 ? 'var(--green)'
                        : stats.accuracy >= 70 ? 'var(--gold)'
                        : 'var(--red)';
    },

    onComplete: (stats) => {
      clearInterval(timerInterval);
      
      // คำนวณโบนัสคอมโบ (ทุกๆ 5 คอมโบ ได้ +2 EXP)
      const comboBonus = Math.floor(stats.maxCombo / 5) * 2;
      const exp = App.EXP_PER_WORD + (stats.accuracy === 100 ? App.EXP_BONUS_PERFECT : 0) + comboBonus;

      Progress.completeWord(App.user, track.id, mod.id, word.id, {
        accuracy: stats.accuracy,
        wpm: stats.wpm
      });

      App.lessonResults.push({
        word: word.word,
        accuracy: stats.accuracy,
        wpm: stats.wpm,
        maxCombo: stats.maxCombo,
        exp: exp
      });

      AudioManager.playWordComplete();
      TypingEngine.reset(); // เคลียร์ขยะและ event listener ของด่านประโยคให้สะอาดก่อนย้ายไปคำถัดไป
      setTimeout(() => goToNextWord(track, mod, lesson, getModuleData(track.id, mod.id)), 600);
    }
  });

  setTimeout(() => inputEl.focus(), 100);
}

// ─────────────────────────────────────────────────────────────
// Next Word / Lesson Complete
// ─────────────────────────────────────────────────────────────

function goToNextWord(track, mod, lesson, modData) {
  App.currentWordIndex++;
  if (App.currentWordIndex < lesson.words.length) {
    showWordCard(track, mod, lesson, lesson.words[App.currentWordIndex]);
  } else {
    completeLessonFlow(track, mod, lesson, modData);
  }
}

function completeLessonFlow(track, mod, lesson, modData) {
  const totalEXP    = App.lessonResults.reduce((s, r) => s + r.exp, 0);
  const avgAccuracy = Math.round(App.lessonResults.reduce((s, r) => s + r.accuracy, 0) / App.lessonResults.length);
  const bestWPM     = Math.max(...App.lessonResults.map(r => r.wpm));
  const bestCombo   = Math.max(...App.lessonResults.map(r => r.maxCombo || 0));

  Progress.completeLesson(App.user, track.id, mod.id, lesson.id, {
    accuracy: avgAccuracy, wpm: bestWPM, exp: totalEXP
  });

  App.user = Progress.loadUser(App.user.username);
  AudioManager.playStageClear();
  showStageClear(track, mod, lesson, modData, { totalEXP, avgAccuracy, bestWPM, bestCombo });
}

// ─────────────────────────────────────────────────────────────
// Screen: Stage Clear
// ─────────────────────────────────────────────────────────────

function showStageClear(track, mod, lesson, modData, summary) {
  showScreen('stage-clear');

  document.getElementById('clear-lesson-name').textContent = lesson.title;
  document.getElementById('clear-exp').textContent      = '+' + summary.totalEXP + ' EXP';
  document.getElementById('clear-accuracy').textContent = summary.avgAccuracy + '%';
  document.getElementById('clear-wpm').textContent      = summary.bestWPM + ' WPM';
  
  // แสดง Combo สูงสุดแทนจำนวนคำ
  const wordsCardEl = document.getElementById('clear-words');
  wordsCardEl.textContent = summary.bestCombo + ' ฮิต';
  const labelEl = wordsCardEl.parentNode.querySelector('.clear-stat-label');
  if (labelEl) labelEl.textContent = 'คอมโบสูงสุด';

  const wordList = document.getElementById('clear-word-list');
  wordList.innerHTML = '';
  App.lessonResults.forEach(r => {
    const grade = r.accuracy === 100 ? '⭐' : r.accuracy >= 80 ? '✅' : '🔄';
    const item  = document.createElement('div');
    item.className = 'clear-word-item';
    item.innerHTML = `
      <span class="cw-grade">${grade}</span>
      <span class="cw-word">${r.word}</span>
      <span class="cw-acc">${r.accuracy}%</span>
      <span class="cw-wpm">${r.wpm} WPM</span>
      <span class="cw-exp">+${r.exp} EXP</span>
    `;
    wordList.appendChild(item);
  });

  document.getElementById('clear-continue-btn').onclick = () => {
    AudioManager.playClick();
    if (Progress.isModuleCompleted(App.user, track.id, mod.id, modData)) {
      showModuleMap(track);
    } else {
      showLessonMap(track, mod, modData);
    }
  };

  document.getElementById('clear-map-btn').onclick = () => {
    AudioManager.playClick();
    showHomeScreen();
  };

  launchConfetti();
}

// ─────────────────────────────────────────────────────────────
// Confetti
// ─────────────────────────────────────────────────────────────

function launchConfetti() {
  const container = document.getElementById('confetti-container');
  container.innerHTML = '';
  const colors = ['#00f5ff', '#8b5cf6', '#22c55e', '#f59e0b', '#ec4899', '#ffffff'];

  for (let i = 0; i < 60; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.cssText = `
      left:${Math.random()*100}vw;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-delay:${Math.random()*2}s;
      animation-duration:${2+Math.random()*2}s;
      width:${6+Math.random()*8}px;
      height:${6+Math.random()*8}px;
      border-radius:${Math.random()>0.5?'50%':'0'};
    `;
    container.appendChild(piece);
  }

  setTimeout(() => { container.innerHTML = ''; }, 4500);
}

// ─────────────────────────────────────────────────────────────
// App Init
// ─────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.logout-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      AudioManager.playClick();
      App.user = null;
      TypingEngine.reset();
      initLoginScreen();
    });
  });

  document.querySelectorAll('.mute-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const muted = AudioManager.toggleMute();
      document.querySelectorAll('.mute-btn').forEach(b => b.textContent = muted ? '🔇' : '🔊');
    });
  });

  initLoginScreen();
});

