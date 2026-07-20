/**
 * TypeMaster English — Special Stage Module (Time Attack & Boss Fight)
 * จัดการหน้าจอและการทำงานของโหมดพิเศษอย่างเป็นระบบระเบียบแยกจากไฟล์หลัก
 * (ไวยากรณ์ประโยคตัวอย่างถูกต้อง 100% ผ่านการคัดกรองอย่างละเอียด)
 */
const SpecialStage = (() => {
  // สถานะภายในของด่านพิเศษ
  const state = {
    mode: null,          // 'time_attack' | 'boss_fight'
    timer: null,         // ตัวควบคุมเวลา setInterval
    timeLeft: 0,         // วินาทีที่เหลือ (Time Attack)
    bossHP: 100,         // พลังชีวิตบอส (Boss Fight)
    maxBossHP: 100,
    score: 0,            // คะแนนที่ทำได้ในรอบนี้
    activeWord: null,    // คำศัพท์ปัจจุบันที่ให้พิมพ์
    activeSentence: null,// ประโยคปัจจุบันที่ให้พิมพ์
    wordsPool: [],       // คลังคำศัพท์/ประโยคที่ดึงมารัน
    currentWordIndex: 0
  };

  // คลังประโยคคัดกรองพิเศษยาวท้าทายและถูกต้องตามหลักไวยากรณ์ 100%
  const SPECIAL_SENTENCES = [
    { word: "opportunity", sentence: "We must grab this rare opportunity.", meaning: "พวกเรา ต้อง คว้า โอกาส ที่หาได้ยาก นี้" },
    { word: "experience", sentence: "She has much experience in teaching.", meaning: "เธอ มี ประสบการณ์ อย่างมาก ใน การสอน" },
    { word: "impossible", sentence: "Nothing is impossible if you try.", meaning: "ไม่มีสิ่งใด เป็นไปไม่ได้ ถ้าหาก คุณ พยายาม" },
    { word: "information", sentence: "I need more information about this.", meaning: "ฉัน ต้องการ ข้อมูล เพิ่มเติม เกี่ยวกับ สิ่งนี้" },
    { word: "beautiful", sentence: "The park is beautiful in spring.", meaning: "สวนสาธารณะ นั้น สวยงาม ใน ฤดูใบไม้ผลิ" },
    { word: "everything", sentence: "Everything will be fine very soon.", meaning: "ทุกสิ่งทุกอย่าง จะ เรียบร้อยดี ในไม่ช้า" },
    { word: "difference", sentence: "Your help makes a big difference.", meaning: "ความช่วยเหลือ ของคุณ สร้าง ความแตกต่าง ที่ยิ่งใหญ่" },
    { word: "understand", sentence: "I fully understand your situation.", meaning: "ฉัน เข้าใจ สถานการณ์ ของคุณ อย่างเต็มที่" },
    { word: "successful", sentence: "He is a very successful businessman.", meaning: "เขา คือ นักธุรกิจ ที่ ประสบความสำเร็จ มาก" },
    { word: "environment", sentence: "We must protect our green environment.", meaning: "พวกเรา ต้อง ปกป้อง สิ่งแวดล้อม สีเขียว ของพวกเรา" }
  ];

  /** เริ่มต้นโหมดด่านพิเศษ */
  function start(mode) {
    try {
      state.mode = mode;
      state.score = 0;
      state.currentWordIndex = 0;
      state.wordsPool = [...SPECIAL_SENTENCES].sort(() => Math.random() - 0.5);

      // เปลี่ยนหน้าจอเป็นหน้าจอด่านพิเศษ
      if (window.showScreen) window.showScreen('special-stage');

      // ล้าง UI เก่า
      document.getElementById('special-title').textContent = mode === 'time_attack' ? '⏰ TIME ATTACK MODE' : '👹 BOSS FIGHT MODE';
      document.getElementById('special-score').textContent = 'Score: 0';

      if (mode === 'time_attack') {
        state.timeLeft = 35; // ตั้งต้น 35 วินาที
        document.getElementById('special-time-wrapper').style.display = 'block';
        document.getElementById('special-boss-wrapper').style.display = 'none';
        updateTimerUI();
        startTimer();
      } else {
        state.bossHP = 100;
        state.maxBossHP = 100;
        document.getElementById('special-time-wrapper').style.display = 'none';
        document.getElementById('special-boss-wrapper').style.display = 'block';
        updateBossUI();
      }

      // ผูก event เพื่อให้คลิกตรงไหนในหน้าจอด่านพิเศษก็ดึงเมาส์กลับมาโฟกัสที่ช่องพิมพ์เสมอ
      const container = document.getElementById('screen-special-stage');
      if (container) {
        container.onclick = () => {
          const inputEl = document.getElementById('special-typing-input');
          if (inputEl) inputEl.focus();
        };
      }

      // แก้ปัญหาเมาส์หลุดโฟกัส: ผูก Global Keydown ดักจับไว้
      window.removeEventListener('keydown', handleGlobalKeydown);
      window.addEventListener('keydown', handleGlobalKeydown);

      nextChallenge();
    } catch (err) {
      alert("Error starting SpecialStage: " + err.message + "\nStack: " + err.stack);
    }
  }

  /** ดักจับปุ่มกดทั่วหน้าต่างเกมและส่งโฟกัสไปที่ช่องป้อนข้อมูลด่านพิเศษ */
  function handleGlobalKeydown(e) {
    // ทำงานเฉพาะเมื่อเล่นด่านพิเศษอยู่
    const screen = document.getElementById('screen-special-stage');
    if (screen && screen.style.display !== 'none') {
      const inputEl = document.getElementById('special-typing-input');
      if (inputEl && document.activeElement !== inputEl) {
        // หากผู้ใช้พิมพ์แต่เมาส์ไม่ได้โฟกัส ให้ดึงโฟกัสกลับและส่งค่าคีย์ไปทำงาน
        inputEl.focus();
      }
    }
  }

  /** ดำเนินการขึ้นโจทย์ถัดไป */
  function nextChallenge() {
    try {
      if (state.currentWordIndex >= state.wordsPool.length) {
        // วนคำศัพท์ใหม่ถ้าพิมพ์จนหมดคลัง
        state.wordsPool = [...SPECIAL_SENTENCES].sort(() => Math.random() - 0.5);
        state.currentWordIndex = 0;
      }

      const challenge = state.wordsPool[state.currentWordIndex];
      state.activeWord = challenge.word;
      state.activeSentence = challenge.sentence;

      // แสดงรายละเอียดโจทย์บนหน้าจอ
      document.getElementById('special-target-word').textContent = challenge.word.toUpperCase();
      document.getElementById('special-target-meaning').textContent = challenge.meaning;

      // ผูกคำสั่งสะกดลง TypingEngine
      const displayEl = document.getElementById('special-typing-display');
      const inputEl = document.getElementById('special-typing-input');
      inputEl.value = '';

      if (window.TypingEngine) {
        window.TypingEngine.start({
          target: challenge.sentence,
          containerEl: displayEl,
          inputEl: inputEl,
          allowBackspace: true,
          onProgress: (stats) => {
            // สามารถอัปเดตสถานะความก้าวหน้าย่อยได้ตามต้องการ
          },
          onComplete: (stats) => {
            handleChallengeSuccess();
          }
        });
        // เพิ่มดีเลย์และดึงโฟกัสอย่างหนักแน่น
        setTimeout(() => {
          if (inputEl) {
            inputEl.focus();
            inputEl.click();
          }
        }, 80);
      } else {
        alert("TypingEngine is not defined in window!");
      }
    } catch (err) {
      alert("Error in nextChallenge: " + err.message + "\nStack: " + err.stack);
    }
  }

  /** เมื่อพิมพ์โจทย์สำเร็จตามกติกา */
  function handleChallengeSuccess() {
    if (window.AudioManager) window.AudioManager.playWordComplete();

    state.currentWordIndex++;
    state.score += 10;
    document.getElementById('special-score').textContent = `Score: ${state.score}`;

    if (state.mode === 'time_attack') {
      // บวกเวลาเพิ่มเมื่อสะกดถูกประโยค (+5 วินาที)
      state.timeLeft = Math.min(state.timeLeft + 5, 60);
      updateTimerUI();
      triggerTimeFlash();
      nextChallenge();
    } else {
      // ลดพลังชีวิตบอสลง (-25 HP ต่อหนึ่งประโยคสำเร็จ)
      state.bossHP = Math.max(state.bossHP - 25, 0);
      updateBossUI();
      triggerBossShake();

      if (state.bossHP <= 0) {
        handleVictory();
      } else {
        nextChallenge();
      }
    }
  }

  /** ตั้งเวลาถอยหลังสำหรับโหมดจำกัดเวลา */
  function startTimer() {
    clearInterval(state.timer);
    state.timer = setInterval(() => {
      state.timeLeft--;
      updateTimerUI();

      if (state.timeLeft <= 0) {
        clearInterval(state.timer);
        handleGameOver();
      }
    }, 1000);
  }

  function updateTimerUI() {
    const el = document.getElementById('special-time-value');
    if (el) {
      el.textContent = state.timeLeft + 's';
      if (state.timeLeft <= 10) {
        el.style.color = '#ef4444'; // สีแดงแจ้งเตือนเวลาวิกฤต
      } else {
        el.style.color = 'var(--cyan)';
      }
    }
  }

  function updateBossUI() {
    const hpText = document.getElementById('special-boss-hp-text');
    const hpFill = document.getElementById('special-boss-hp-fill');
    if (hpText && hpFill) {
      hpText.textContent = `${state.bossHP} / ${state.maxBossHP} HP`;
      const pct = (state.bossHP / state.maxBossHP) * 100;
      hpFill.style.width = pct + '%';
    }
  }

  /** เมื่อบอสแพ้ราบคาบ */
  function handleVictory() {
    clearInterval(state.timer);
    if (window.AudioManager) window.AudioManager.playStageClear();
    alert(`🎉 ยอดเยี่ยมมาก! คุณเอาชนะบอสได้สำเร็จ ทำคะแนนรวมได้: ${state.score} คะแนน!`);
    exit();
  }

  /** เมื่อเวลาหมดพ่ายแพ้ */
  function handleGameOver() {
    if (window.AudioManager) window.AudioManager.playWrong();
    alert(`⌛ หมดเวลาแล้ว! ด่านพิเศษจบลง ทำคะแนนรวมได้: ${state.score} คะแนน!`);
    exit();
  }

  /** เอฟเฟกต์ภาพสั่นสะเทือนเมื่อบอสโดนโจมตี */
  function triggerBossShake() {
    const el = document.getElementById('special-boss-card');
    if (el) {
      el.classList.add('shake');
      setTimeout(() => el.classList.remove('shake'), 400);
    }
  }

  /** เอฟเฟกต์สีเขียวเรืองแสงเวลามีการบวกวินาทีเพิ่มขึ้น */
  function triggerTimeFlash() {
    const el = document.getElementById('special-time-value');
    if (el) {
      el.classList.add('flash-green');
      setTimeout(() => el.classList.remove('flash-green'), 500);
    }
  }

  /** ออกจากด่านพิเศษและเคลียร์สเตรดกลับสู่แผนที่ */
  function exit() {
    clearInterval(state.timer);
    window.removeEventListener('keydown', handleGlobalKeydown);
    if (window.TypingEngine) window.TypingEngine.reset();
    
    // โหลดตัวละครกลับสู่โฮมสกรีน
    if (window.showHomeScreen) window.showHomeScreen();
  }

  return {
    start,
    exit
  };
})();
