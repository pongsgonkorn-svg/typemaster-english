/**
 * TypeMaster English — Audio Manager
 * จัดการ TTS (Text-to-Speech) และ Sound FX ทั้งหมด
 * ใช้ Web Audio API สร้างเสียงแบบ Procedural (ไม่ต้องโหลดไฟล์เสียง)
 */
const Audio = (() => {

  let audioCtx = null;
  let isMuted = false;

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

  /** เสียงพิมพ์ถูก — Tick เบา สั้น นุ่ม */
  function playCorrect() {
    playTone(700, 'sine', 0.08, 0.06);
  }

  /** เสียงพิมพ์ผิด — Thud ทุ้ม ต่ำ */
  function playWrong() {
    playTone(180, 'square', 0.15, 0.12);
    // เพิ่ม noise layer
    playTone(120, 'sawtooth', 0.08, 0.10);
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

  /** อ่านคำหรือประโยคภาษาอังกฤษด้วยสำเนียง American English */
  function speak(text, options = {}) {
    if (!window.speechSynthesis) return;

    // หยุดเสียงที่กำลังพูดอยู่
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = options.rate || 0.85;     // ช้ากว่าปกติเล็กน้อย (ชัดขึ้น)
    utterance.pitch = options.pitch || 1.0;
    utterance.volume = options.volume || 1.0;

    // พยายามเลือก Voice ที่ดีที่สุด (American English)
    const voices = window.speechSynthesis.getVoices();
    const preferred = [
      'Google US English',
      'Microsoft Aria Online (Natural) - English (United States)',
      'Microsoft Guy Online (Natural) - English (United States)',
      'Samantha',
      'Alex'
    ];
    for (const name of preferred) {
      const v = voices.find(v => v.name === name);
      if (v) { utterance.voice = v; break; }
    }
    // Fallback: เลือก voice en-US ตัวแรกที่มี
    if (!utterance.voice) {
      utterance.voice = voices.find(v => v.lang === 'en-US') || null;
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
    }
    return isMuted;
  }

  function getMuted() { return isMuted; }

  return {
    playCorrect,
    playWrong,
    playWordComplete,
    playStageClear,
    playUnlock,
    playClick,
    speak,
    speakWord,
    speakSentence,
    toggleMute,
    getMuted
  };
})();
