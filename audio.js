/**
 * TypeMaster English — Audio Manager
 * จัดการ TTS (Text-to-Speech) และ Sound FX ทั้งหมด
 * ใช้ Web Audio API สร้างเสียงแบบ Procedural (ไม่ต้องโหลดไฟล์เสียง)
 */
const AudioManager = (() => {

  let audioCtx = null;
  let isMuted = false;
  let bgmInterval = null;
  let currentChordIndex = 0;
  let isBGMStarted = false;

  // คอร์ด Lo-Fi ชิลๆ (ความถี่ Hz): Cmaj7, Am7, Dm7, G7 (คีย์อุ่น สบายหู)
  const CHORDS = [
    [130.81, 164.81, 196.00, 246.94], // Cmaj7
    [110.00, 130.81, 164.81, 196.00], // Am7
    [146.83, 174.61, 220.00, 261.63], // Dm7
    [98.00, 146.83, 196.00, 246.94]   // G7
  ];

  /** สร้าง AudioContext แบบ Lazy (ต้องรอ user gesture ก่อน) */
  function getCtx() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    // Resume ถ้า suspended (Chrome policy)
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  /** เริ่มเล่นดนตรี Lo-Fi คลอเบาๆ วนลูป */
  function startBGM() {
    if (isBGMStarted) return;
    isBGMStarted = true;
    
    // ตั้งค่าลูปเล่นคอร์ดช้าๆ ทุกๆ 4 วินาที
    playNextBGMChord();
    bgmInterval = setInterval(() => {
      if (!isMuted) {
        playNextBGMChord();
      }
    }, 4000);
  }

  /** เล่นคอร์ดนุ่มๆ ถัดไป */
  function playNextBGMChord() {
    try {
      const ctx = getCtx();
      const chord = CHORDS[currentChordIndex];
      const now = ctx.currentTime;
      
      chord.forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter(); // เพิ่มฟิลเตอร์ให้เสียงทุ้มนุ่ม ลอยๆ

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.type = 'triangle'; // คลื่นรูปสามเหลี่ยมจะเสียงนุ่มสบายหู
        osc.frequency.value = freq;
        
        filter.type = 'lowpass';
        filter.frequency.value = 600; // ตัดเสียงแหลมออก เพื่อความเป็น Lo-Fi Ambient

        // ตั้งระดับเสียงคอร์ดแบ็คกราวด์ให้เบาเป็นพิเศษ (0.015 - 0.02) ป้องกันการรบกวนเสียงอ่าน
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.018, now + 1.0); // ค่อยๆ ดังขึ้น (fade in)
        gain.gain.setValueAtTime(0.018, now + 2.5);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.0); // ค่อยๆ หายไป (fade out)

        osc.start(now);
        osc.stop(now + 4.0);
      });

      // สุ่มเล่นกลอง Kick เบาๆ ควบคู่ไปด้วยเพื่อให้จังหวะกระชับ (Rimshot/Beat นุ่มๆ)
      playLoFiBeat();

      currentChordIndex = (currentChordIndex + 1) % CHORDS.length;
    } catch (e) {
      //
    }
  }

  /** เล่นจังหวะ Beat ประกอบเบาๆ */
  function playLoFiBeat() {
    if (isMuted) return;
    try {
      const ctx = getCtx();
      const now = ctx.currentTime;
      
      // จังหวะกลอง Kick ทุ้มๆ (วินาทีที่ 0.0 และ 2.0)
      [0, 2.0].forEach(delay => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(60, now + delay);
        osc.frequency.exponentialRampToValueAtTime(0.01, now + delay + 0.15);
        
        gain.gain.setValueAtTime(0.025, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.15);
        
        osc.start(now + delay);
        osc.stop(now + delay + 0.15);
      });

      // จังหวะ Rimshot/Snare สั้นทุ้ม (วินาทีที่ 1.0 และ 3.0)
      [1.0, 3.0].forEach(delay => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, now + delay);
        
        gain.gain.setValueAtTime(0.012, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.10);
        
        osc.start(now + delay);
        osc.stop(now + delay + 0.10);
      });
    } catch(e){}
  }

  /**
   * สร้างเสียง Tone เดียว
   * @param {number} freq - ความถี่ (Hz)
   * @param {string} type - 'sine' | 'square' | 'triangle' | 'sawtooth'
   * @param {number} volume - ระดับเสียง 0-1
   * @param {number} duration - ระยะเวลา (วินาที)
   * @param {number} delay - หน่วงเวลา (วินาที)
   */
  function playTone(freq, type, volume, duration, delay = 0) {
    if (isMuted) return;
    try {
      const ctx = getCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = type;
      osc.frequency.value = freq;

      const startTime = ctx.currentTime + delay;
      gain.gain.setValueAtTime(volume, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc.start(startTime);
      osc.stop(startTime + duration);
    } catch (e) {
      // Silently fail if audio not available
    }
  }

  // ─────────────────────────────────────────
  // Sound FX
  // ─────────────────────────────────────────

  /** เสียงพิมพ์ถูก — Mechanical Keyboard Click สะใจ */
  function playCorrect() {
    // โทนกระแทกปุ่มทุ้มเล็กน้อย (Triangle)
    playTone(150, 'triangle', 0.08, 0.03);
    // เสียงสปริงสว่างคลิก (Sine เสียงสูงสั้นมาก)
    playTone(1800, 'sine', 0.05, 0.015);
  }

  /** เสียงพิมพ์ผิด — Thud ทุ้ม ต่ำ */
  function playWrong() {
    playTone(180, 'square', 0.15, 0.12);
    playTone(120, 'sawtooth', 0.08, 0.10);
  }

  /** เสียงคอมโบทะลุเป้า — เสียงกริ๊งแก้วคริสตัล */
  function playComboMilestone(combo) {
    // ปรับโน้ตให้สูงขึ้นตามระดับคอมโบ
    const factor = Math.min(combo / 10, 3);
    const baseFreq = 880 + (factor * 220); 
    playTone(baseFreq, 'sine', 0.15, 0.25);
    playTone(baseFreq * 1.5, 'sine', 0.08, 0.15, 0.05);
  }

  /** เสียงคอมโบหลุด */
  function playComboBreak() {
    playTone(300, 'sawtooth', 0.06, 0.15);
    playTone(150, 'sine', 0.08, 0.20);
  }

  /** เสียงจบคำสำเร็จ — Ascending Chime 3 โน้ต */
  function playWordComplete() {
    const notes = [
      { freq: 523, delay: 0.00 },    // C5
      { freq: 659, delay: 0.12 },    // E5
      { freq: 784, delay: 0.24 }     // G5
    ];
    notes.forEach(({ freq, delay }) => {
      playTone(freq, 'sine', 0.18, 0.3, delay);
    });
  }

  /** เสียงจบ Lesson / Stage Clear — Fanfare สั้น */
  function playStageClear() {
    const fanfare = [
      { freq: 523, delay: 0.00, dur: 0.15 },   // C5
      { freq: 523, delay: 0.18, dur: 0.15 },   // C5
      { freq: 523, delay: 0.36, dur: 0.15 },   // C5
      { freq: 415, delay: 0.54, dur: 0.10 },   // Ab4
      { freq: 466, delay: 0.64, dur: 0.10 },   // Bb4
      { freq: 523, delay: 0.78, dur: 0.15 },   // C5
      { freq: 415, delay: 0.96, dur: 0.10 },   // Ab4
      { freq: 466, delay: 1.06, dur: 0.10 },   // Bb4
      { freq: 523, delay: 1.20, dur: 0.50 }    // C5 (hold)
    ];
    fanfare.forEach(({ freq, delay, dur }) => {
      playTone(freq, 'sine', 0.20, dur, delay);
    });
  }

  /** เสียง Unlock — Rising arpeggio */
  function playUnlock() {
    const notes = [
      { freq: 392, delay: 0.00 },  // G4
      { freq: 494, delay: 0.10 },  // B4
      { freq: 587, delay: 0.20 },  // D5
      { freq: 784, delay: 0.30 }   // G5
    ];
    notes.forEach(({ freq, delay }) => {
      playTone(freq, 'sine', 0.15, 0.3, delay);
    });
  }

  /** เสียง Click UI ทั่วไป */
  function playClick() {
    playTone(440, 'sine', 0.05, 0.04);
  }

  // ─────────────────────────────────────────
  // Text-to-Speech (TTS)
  // ─────────────────────────────────────────

  let ttsQueue = [];
  let isSpeaking = false;

  /** อ่านคำหรือประโยคภาษาอังกฤษด้วยสำเนียงตามการตั้งค่าของผู้ใช้ */
  function speak(text, options = {}) {
    if (!window.speechSynthesis) return;

    // หยุดเสียงที่กำลังพูดอยู่
    window.speechSynthesis.cancel();

    // ดึงสำเนียงที่ตั้งค่าไว้ ( en-US, en-GB, en-AU )
    let accent = 'en-US';
    if (window.App && window.App.user && window.App.user.accent) {
      accent = window.App.user.accent;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = accent;
    utterance.rate = options.rate || 0.85;     // ช้ากว่าปกติเล็กน้อย (ชัดขึ้น)
    utterance.pitch = options.pitch || 1.0;
    utterance.volume = options.volume || 1.0;

    // พยายามเลือก Voice ที่เหมาะสมตามระดับประเทศสำเนียง
    const voices = window.speechSynthesis.getVoices();
    let preferred = [];
    if (accent === 'en-GB') {
      preferred = [
        'Google UK English Female',
        'Google UK English Male',
        'Microsoft Hazel Desktop - English (Great Britain)',
        'Microsoft Susan Online (Natural) - English (United Kingdom)',
        'Daniel'
      ];
    } else if (accent === 'en-AU') {
      preferred = [
        'Google Au English',
        'Microsoft Catherine Online (Natural) - English (Australia)',
        'Karen'
      ];
    } else { // en-US
      preferred = [
        'Google US English',
        'Microsoft Aria Online (Natural) - English (United States)',
        'Microsoft Guy Online (Natural) - English (United States)',
        'Samantha',
        'Alex'
      ];
    }
    
    for (const name of preferred) {
      const v = voices.find(v => v.name === name);
      if (v) { utterance.voice = v; break; }
    }
    
    // Fallback: เลือก voice ตัวแรกที่ตรงกับรหัสภาษานั้นๆ
    if (!utterance.voice) {
      utterance.voice = voices.find(v => v.lang.startsWith(accent)) || null;
    }

    window.speechSynthesis.speak(utterance);
    return utterance;
  }

  /** อ่านคำศัพท์ (ช้ากว่าปกติ) */
  function speakWord(word) {
    return speak(word, { rate: 0.80 });
  }

  /** อ่านประโยคตัวอย่าง (ความเร็วปกติ) */
  function speakSentence(sentence) {
    return speak(sentence, { rate: 0.90 });
  }

  // โหลด voices เมื่อพร้อม (Chrome จำเป็น)
  if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices(); // trigger load
    };
  }

  /** Toggle Mute */
  function toggleMute() {
    isMuted = !isMuted;
    if (isMuted && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    } else if (!isMuted) {
      // ปลุก AudioContext (ถ้ามีอยู่)
      const ctx = getCtx();
      if (ctx && ctx.state === 'suspended') ctx.resume();
    }
    return isMuted;
  }

  function getMuted() { return isMuted; }

  return {
    playCorrect,
    playWrong,
    playComboMilestone,
    playComboBreak,
    playWordComplete,
    playStageClear,
    playUnlock,
    playClick,
    speak,
    speakWord,
    speakSentence,
    toggleMute,
    getMuted,
    startBGM
  };
})();

