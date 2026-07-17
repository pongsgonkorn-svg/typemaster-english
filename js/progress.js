/**
 * TypeMaster English — Progress Manager
 * จัดการ Progress ของผู้ใช้แต่ละคนใน localStorage
 * Key รูปแบบ: "tm_user_<username>"
 */
const Progress = (() => {

  const PREFIX = "tm_user_";
  const USERS_KEY = "tm_users_list";

  /** ดึงรายชื่อผู้ใช้ทั้งหมดที่เคยเล่น */
  function getAllUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch {
      return [];
    }
  }

  /** โหลด Profile ของผู้ใช้คนนี้ (หรือสร้างใหม่ถ้ายังไม่มี) */
  function loadUser(username) {
    const key = PREFIX + username.toLowerCase().trim();
    try {
      const data = localStorage.getItem(key);
      if (data) return JSON.parse(data);
    } catch {}

    // สร้าง Profile ใหม่
    return createNewProfile(username);
  }

  /** สร้าง Profile ว่างสำหรับผู้ใช้ใหม่ */
  function createNewProfile(username) {
    return {
      username: username.trim(),
      createdAt: Date.now(),
      lastLoginAt: Date.now(),
      totalEXP: 0,
      bestWPM: 0,
      totalWordsCompleted: 0,
      // completedLessons: { "general/survival/lesson_1": { accuracy, wpm, exp, completedAt } }
      completedLessons: {},
      // completedWords: { "general/survival/eat": { accuracy, completedAt } }
      completedWords: {}
    };
  }

  /** บันทึก Profile ลง localStorage */
  function saveUser(profile) {
    const key = PREFIX + profile.username.toLowerCase().trim();
    localStorage.setItem(key, JSON.stringify(profile));

    // อัปเดตรายชื่อผู้ใช้
    const users = getAllUsers();
    if (!users.includes(profile.username)) {
      users.push(profile.username);
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
  }

  /** ตรวจว่า Lesson นี้ผ่านแล้วหรือยัง */
  function isLessonCompleted(profile, trackId, moduleId, lessonId) {
    const key = `${trackId}/${moduleId}/${lessonId}`;
    return !!profile.completedLessons[key];
  }

  /** ตรวจว่า Word นี้ผ่านแล้วหรือยัง */
  function isWordCompleted(profile, trackId, moduleId, wordId) {
    const key = `${trackId}/${moduleId}/${wordId}`;
    return !!profile.completedWords[key];
  }

  /** ตรวจว่า Module ทั้งหมดของ Module นี้ผ่านครบหรือยัง */
  function isModuleCompleted(profile, trackId, moduleId, moduleData) {
    for (const lesson of moduleData.lessons) {
      if (!isLessonCompleted(profile, trackId, moduleId, lesson.id)) {
        return false;
      }
    }
    return true;
  }

  /** บันทึกผลการผ่าน Word */
  function completeWord(profile, trackId, moduleId, wordId, stats) {
    const key = `${trackId}/${moduleId}/${wordId}`;
    profile.completedWords[key] = {
      accuracy: stats.accuracy,
      completedAt: Date.now()
    };
    profile.totalWordsCompleted++;
    if (stats.wpm > profile.bestWPM) profile.bestWPM = stats.wpm;
    saveUser(profile);
  }

  /** บันทึกผลการผ่าน Lesson */
  function completeLesson(profile, trackId, moduleId, lessonId, stats) {
    const key = `${trackId}/${moduleId}/${lessonId}`;
    profile.completedLessons[key] = {
      accuracy: stats.accuracy,
      wpm: stats.wpm,
      exp: stats.exp,
      completedAt: Date.now()
    };
    profile.totalEXP += stats.exp;
    saveUser(profile);
  }

  /** ตรวจว่า Module นี้ถูก Unlock หรือยัง */
  function isModuleUnlocked(profile, moduleConfig) {
    if (!moduleConfig.unlockAt) return true;
    const { trackId, moduleId } = moduleConfig.unlockAt;

    // ดูว่า Module ที่ต้องการผ่านมีข้อมูลไหม
    const track = CURRICULUM.tracks.find(t => t.id === trackId);
    if (!track) return false;
    const mod = track.modules.find(m => m.id === moduleId);
    if (!mod) return false;

    // หา data ของ Module นั้น
    const modData = window[mod.dataVar];
    if (!modData) return false;

    return isModuleCompleted(profile, trackId, moduleId, modData);
  }

  /** ตรวจว่า Track นี้ถูก Unlock หรือยัง */
  function isTrackUnlocked(profile, trackConfig) {
    if (!trackConfig.unlockAt) return true;
    return isModuleUnlocked(profile, { unlockAt: trackConfig.unlockAt });
  }

  /** อัปเดต last login */
  function updateLastLogin(profile) {
    profile.lastLoginAt = Date.now();
    saveUser(profile);
  }

  return {
    getAllUsers,
    loadUser,
    saveUser,
    isLessonCompleted,
    isWordCompleted,
    isModuleCompleted,
    isModuleUnlocked,
    isTrackUnlocked,
    completeWord,
    completeLesson,
    updateLastLogin
  };
})();
