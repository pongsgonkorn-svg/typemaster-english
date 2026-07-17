/**
 * TypeMaster English — Master Curriculum Index
 * 
 * วิธีเพิ่มบทเรียนใหม่:
 * 1. สร้างไฟล์ใหม่ใน data/tracks/<track_id>/module_XX_<name>.js
 * 2. เพิ่มรายการในอาร์เรย์ modules ด้านล่าง
 * 3. เสร็จแล้ว — ระบบจะ render ให้อัตโนมัติ
 */
const CURRICULUM = {
  tracks: [
    {
      id: "general",
      name: "ภาษาอังกฤษทั่วไป",
      icon: "🌍",
      color: "#00f5ff",
      bgGradient: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
      description: "คำศัพท์พื้นฐานสำหรับชีวิตประจำวัน เริ่มต้นที่นี่!",
      unlockAt: null,
      modules: [
        {
          id: "survival",
          name: "Survival Kit",
          icon: "🎒",
          color: "#22c55e",
          description: "25 คำที่ขาดไม่ได้ในชีวิต",
          dataVar: "MODULE_SURVIVAL",
          unlockAt: null
        },
        {
          id: "daily",
          name: "Daily Routine",
          icon: "🌅",
          color: "#3b82f6",
          description: "25 คำในกิจวัตรประจำวัน",
          dataVar: "MODULE_DAILY",
          unlockAt: { trackId: "general", moduleId: "survival" },
          comingSoon: true
        },
        {
          id: "people",
          name: "People & Feelings",
          icon: "💛",
          color: "#f59e0b",
          description: "25 คำเกี่ยวกับคนและความรู้สึก",
          dataVar: "MODULE_PEOPLE",
          unlockAt: { trackId: "general", moduleId: "daily" },
          comingSoon: true
        },
        {
          id: "places",
          name: "Places & Transport",
          icon: "🚌",
          color: "#8b5cf6",
          description: "25 คำเกี่ยวกับสถานที่และการเดินทาง",
          dataVar: "MODULE_PLACES",
          unlockAt: { trackId: "general", moduleId: "people" },
          comingSoon: true
        },
        {
          id: "work",
          name: "Work & Technology",
          icon: "💼",
          color: "#ec4899",
          description: "25 คำในที่ทำงานและเทคโนโลยี",
          dataVar: "MODULE_WORK",
          unlockAt: { trackId: "general", moduleId: "places" },
          comingSoon: true
        }
      ]
    },
    {
      id: "toeic",
      name: "TOEIC Prep",
      icon: "📊",
      color: "#f59e0b",
      bgGradient: "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)",
      description: "เตรียมพร้อมสำหรับการสอบ TOEIC",
      unlockAt: { trackId: "general", moduleId: "work" },
      modules: [
        {
          id: "business",
          name: "Business Basics",
          icon: "🏢",
          color: "#f59e0b",
          description: "ศัพท์ธุรกิจพื้นฐาน",
          dataVar: "MODULE_TOEIC_BUSINESS",
          unlockAt: null,
          comingSoon: true
        }
      ]
    },
    {
      id: "civil_service",
      name: "สอบราชการ",
      icon: "🏛️",
      color: "#6366f1",
      bgGradient: "linear-gradient(135deg, #1e1b4b, #312e81, #4338ca)",
      description: "ศัพท์ภาษาอังกฤษสำหรับสอบราชการ",
      unlockAt: { trackId: "general", moduleId: "work" },
      modules: [
        {
          id: "official",
          name: "Official Language",
          icon: "📜",
          color: "#6366f1",
          description: "ภาษาทางการและวิชาการ",
          dataVar: "MODULE_CIVIL_OFFICIAL",
          unlockAt: null,
          comingSoon: true
        }
      ]
    },
    {
      id: "medical",
      name: "การแพทย์",
      icon: "🏥",
      color: "#ec4899",
      bgGradient: "linear-gradient(135deg, #1f1235, #380040, #50005a)",
      description: "ศัพท์การแพทย์และสาธารณสุข",
      unlockAt: { trackId: "general", moduleId: "work" },
      modules: [
        {
          id: "anatomy",
          name: "Human Body",
          icon: "🫀",
          color: "#ec4899",
          description: "อวัยวะและระบบร่างกาย",
          dataVar: "MODULE_MED_ANATOMY",
          unlockAt: null,
          comingSoon: true
        }
      ]
    },
    {
      id: "engineering",
      name: "วิศวกรรม",
      icon: "⚙️",
      color: "#14b8a6",
      bgGradient: "linear-gradient(135deg, #0f1923, #0d2137, #0a3251)",
      description: "ศัพท์วิศวกรรมและเทคนิค",
      unlockAt: { trackId: "general", moduleId: "work" },
      modules: [
        {
          id: "mechanics",
          name: "Mechanics",
          icon: "🔩",
          color: "#14b8a6",
          description: "ฟิสิกส์และกลศาสตร์",
          dataVar: "MODULE_ENG_MECHANICS",
          unlockAt: null,
          comingSoon: true
        }
      ]
    },
    {
      id: "science",
      name: "วิทยาศาสตร์",
      icon: "🔬",
      color: "#a78bfa",
      bgGradient: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
      description: "ศัพท์วิทยาศาสตร์ — ชีววิทยา เคมี ดาราศาสตร์",
      unlockAt: { trackId: "general", moduleId: "work" },
      modules: [
        {
          id: "biology",
          name: "Biology",
          icon: "🧬",
          color: "#a78bfa",
          description: "ชีววิทยาและสิ่งมีชีวิต",
          dataVar: "MODULE_SCI_BIOLOGY",
          unlockAt: null,
          comingSoon: true
        }
      ]
    }
  ]
};
