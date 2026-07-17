/**
 * TypeMaster English — Master Curriculum Index (CEFR-based)
 * 
 * แบ่งออกเป็น 6 ระดับตามมาตรฐานสากล: A1, A2, B1, B2, C1, C2
 * แต่ละระดับ (Track) จะมี 10 Modules
 * แต่ละ Module มี 5 Lessons × 5 คำ = 25 คำ
 */
var CURRICULUM = {
  tracks: [
    {
      id: "cefr_a1",
      name: "🟢 A1 - Beginner",
      icon: "🌱",
      color: "#22c55e",
      bgGradient: "linear-gradient(135deg, #0b2010, #143a1c, #1f572a)",
      description: "คำศัพท์และประโยคพื้นฐานสำหรับการสื่อสารที่จำเป็นเร่งด่วนในชีวิตประจำวัน",
      unlockAt: null,
      modules: [
        {
          id: "a1_01_survival",
          name: "A1-01: Survival Phrases",
          icon: "🎒",
          color: "#22c55e",
          description: "25 คำศัพท์และวลีเอาตัวรอดเร่งด่วนที่สุด",
          dataVar: "MODULE_A1_01_SURVIVAL",
          unlockAt: null
        },
        {
          id: "a1_02_numbers_time",
          name: "A1-02: Numbers & Time",
          icon: "⏰",
          color: "#22c55e",
          description: "ตัวเลข การนับ และคำระบุเวลาพื้นฐาน",
          dataVar: "MODULE_A1_02_NUMBERS_TIME",
          unlockAt: { trackId: "cefr_a1", moduleId: "a1_01_survival" }
        },
        {
          id: "a1_03_people_family",
          name: "A1-03: People & Family",
          icon: "👨‍👩‍👧‍👦",
          color: "#22c55e",
          description: "คำเรียกบุคคล ครอบครัว และสรรพนามพื้นฐาน",
          dataVar: "MODULE_A1_03_PEOPLE_FAMILY",
          unlockAt: { trackId: "cefr_a1", moduleId: "a1_02_numbers_time" }
        },
        {
          id: "a1_04_food_drink",
          name: "A1-04: Food & Drink",
          icon: "🍔",
          color: "#22c55e",
          description: "อาหาร เครื่องดื่ม การกินดื่มเบื้องต้น",
          dataVar: "MODULE_A1_04_FOOD_DRINK",
          unlockAt: { trackId: "cefr_a1", moduleId: "a1_03_people_family" },
          comingSoon: true
        },
        {
          id: "a1_05_places_things",
          name: "A1-05: Places & Things",
          icon: "🏠",
          color: "#22c55e",
          description: "สถานที่รอบตัวและสิ่งของที่ใช้บ่อย",
          dataVar: "MODULE_A1_05_PLACES_THINGS",
          unlockAt: { trackId: "cefr_a1", moduleId: "a1_04_food_drink" },
          comingSoon: true
        },
        {
          id: "a1_06_colors_shapes",
          name: "A1-06: Colors & Shapes",
          icon: "🎨",
          color: "#22c55e",
          description: "คำศัพท์เกี่ยวกับสีสัน รูปทรง และลักษณะที่มองเห็น",
          dataVar: "MODULE_A1_06_COLORS_SHAPES",
          unlockAt: { trackId: "cefr_a1", moduleId: "a1_05_places_things" },
          comingSoon: true
        },
        {
          id: "a1_07_actions_verbs",
          name: "A1-07: Actions & Verbs",
          icon: "🏃",
          color: "#22c55e",
          description: "คำกริยาการแสดงท่าทางและการเคลื่อนไหวพื้นฐาน",
          dataVar: "MODULE_A1_07_ACTIONS_VERBS",
          unlockAt: { trackId: "cefr_a1", moduleId: "a1_06_colors_shapes" },
          comingSoon: true
        },
        {
          id: "a1_08_adjectives",
          name: "A1-08: Adjectives",
          icon: "📝",
          color: "#22c55e",
          description: "คำคุณศัพท์อธิบายสภาพ รูปร่าง และลักษณะทั่วไป",
          dataVar: "MODULE_A1_08_ADJECTIVES",
          unlockAt: { trackId: "cefr_a1", moduleId: "a1_07_actions_verbs" },
          comingSoon: true
        },
        {
          id: "a1_09_question_words",
          name: "A1-09: Question Words",
          icon: "❓",
          color: "#22c55e",
          description: "คำแสดงคำถามและการสร้างประโยคคำถามพื้นฐาน",
          dataVar: "MODULE_A1_09_QUESTION_WORDS",
          unlockAt: { trackId: "cefr_a1", moduleId: "a1_08_adjectives" },
          comingSoon: true
        },
        {
          id: "a1_10_everyday_phrases",
          name: "A1-10: Everyday Phrases",
          icon: "💬",
          color: "#22c55e",
          description: "ประโยคสั้นๆ ที่มักพูดและพบเจอบ่อยในแต่ละวัน",
          dataVar: "MODULE_A1_10_EVERYDAY_PHRASES",
          unlockAt: { trackId: "cefr_a1", moduleId: "a1_09_question_words" },
          comingSoon: true
        }
      ]
    },
    {
      id: "cefr_a2",
      name: "🟡 A2 - Elementary",
      icon: "🌿",
      color: "#3b82f6",
      bgGradient: "linear-gradient(135deg, #0d1e36, #162f55, #214478)",
      description: "สามารถสื่อสารในสถานการณ์ทั่วไปที่คุ้นเคย และสนทนาโต้ตอบง่ายๆ ได้",
      unlockAt: { trackId: "cefr_a1", moduleId: "a1_10_everyday_phrases" },
      modules: [
        {
          id: "a2_01_routine",
          name: "A2-01: Daily Routine",
          icon: "🌅",
          color: "#3b82f6",
          description: "ศัพท์เกี่ยวกับการใช้ชีวิตประจำวัน การล้างทำความสะอาด นอนตื่น",
          dataVar: "MODULE_A2_01_ROUTINE",
          unlockAt: null,
          comingSoon: true
        }
      ]
    },
    {
      id: "cefr_b1",
      name: "🟠 B1 - Intermediate",
      icon: "🌳",
      color: "#f59e0b",
      bgGradient: "linear-gradient(135deg, #2e1e07, #4c320c, #6c4711)",
      description: "สามารถพูดและเขียนอธิบายเรื่องใกล้ตัว ความเชื่อ แผนการ และความเห็นได้",
      unlockAt: { trackId: "cefr_a2", moduleId: "a2_01_routine" },
      modules: [
        {
          id: "b1_01_work",
          name: "B1-01: Work & Career",
          icon: "💼",
          color: "#f59e0b",
          description: "คำศัพท์เกี่ยวกับการทำงาน อาชีพ และชีวิตในที่ทำงาน",
          dataVar: "MODULE_B1_01_WORK",
          unlockAt: null,
          comingSoon: true
        }
      ]
    },
    {
      id: "cefr_b2",
      name: "🔴 B2 - Upper-Intermediate",
      icon: "🔥",
      color: "#ef4444",
      bgGradient: "linear-gradient(135deg, #320d0d, #571616, #7a2020)",
      description: "สามารถเข้าใจเนื้อหาที่ซับซ้อน ถกเถียง และคุยกับเจ้าของภาษาได้อย่างเป็นธรรมชาติ",
      unlockAt: { trackId: "cefr_b1", moduleId: "b1_01_work" },
      modules: []
    },
    {
      id: "cefr_c1",
      name: "🟣 C1 - Advanced",
      icon: "⚡",
      color: "#a855f7",
      bgGradient: "linear-gradient(135deg, #250b3e, #41146a, #5f1d9a)",
      description: "สามารถเข้าใจโครงสร้างภาษาที่ยาก ใช้ภาษาทำงานหรือเรียนต่อระดับสูงได้อย่างดีเยี่ยม",
      unlockAt: { trackId: "cefr_b2", moduleId: null },
      modules: []
    },
    {
      id: "cefr_c2",
      name: "⚫ C2 - Proficiency",
      icon: "👑",
      color: "#6b7280",
      bgGradient: "linear-gradient(135deg, #111827, #1f2937, #374151)",
      description: "สามารถใช้ภาษาได้อย่างคล่องแคล่วและใกล้เคียงกับเจ้าของภาษาในทุกมิติ",
      unlockAt: { trackId: "cefr_c1", moduleId: null },
      modules: []
    }
  ]
};
