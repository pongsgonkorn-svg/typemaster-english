/**
 * TypeMaster English — Module 01: Survival Kit
 * Track: General | 25 คำพื้นฐานที่ขาดไม่ได้
 * แบ่งเป็น 5 Lesson ๆ ละ 5 คำ
 * v2: เพิ่ม sentences_thai (คำแปลประโยคตัวอย่าง)
 */
const MODULE_SURVIVAL = {
  id: "survival",
  trackId: "general",
  name: "Survival Kit",
  icon: "🎒",
  color: "#22c55e",
  description: "25 คำที่ขาดไม่ได้ในชีวิตประจำวัน",

  lessons: [
    // ─────────────────────────────────────────
    // Lesson 1: Basic Actions
    // ─────────────────────────────────────────
    {
      id: "lesson_1",
      title: "Basic Actions",
      icon: "⚡",
      description: "5 คำกริยาพื้นฐานที่ใช้บ่อยที่สุด",
      words: [
        {
          id: "eat",
          word: "eat",
          phonetic: "/iːt/",
          pronunciation_thai: "อีท",
          meaning_thai: "กิน, รับประทาน",
          emoji: "🍚",
          color: "#f97316",
          sentences: [
            "I eat rice every day.",
            "She eats lunch at noon."
          ],
          sentences_thai: [
            "ฉัน กิน ข้าว ทุก วัน",
            "เธอ กิน อาหารกลางวัน ตอน เที่ยง"
          ]
        },
        {
          id: "drink",
          word: "drink",
          phonetic: "/drɪŋk/",
          pronunciation_thai: "ดริ้งค์",
          meaning_thai: "ดื่ม",
          emoji: "💧",
          color: "#3b82f6",
          sentences: [
            "I drink water every morning.",
            "He drinks coffee at work."
          ],
          sentences_thai: [
            "ฉัน ดื่ม น้ำ ทุก เช้า",
            "เขา ดื่ม กาแฟ ที่ ทำงาน"
          ]
        },
        {
          id: "sleep",
          word: "sleep",
          phonetic: "/sliːp/",
          pronunciation_thai: "สลีป",
          meaning_thai: "นอนหลับ",
          emoji: "😴",
          color: "#6366f1",
          sentences: [
            "I sleep at ten every night.",
            "She sleeps eight hours a day."
          ],
          sentences_thai: [
            "ฉัน นอน ตอน สี่ทุ่ม ทุก คืน",
            "เธอ นอน แปด ชั่วโมง ต่อ วัน"
          ]
        },
        {
          id: "go",
          word: "go",
          phonetic: "/ɡoʊ/",
          pronunciation_thai: "โก",
          meaning_thai: "ไป",
          emoji: "🚶",
          color: "#22c55e",
          sentences: [
            "I go to work by bus.",
            "Let us go to the park."
          ],
          sentences_thai: [
            "ฉัน ไป ทำงาน โดย รถบัส",
            "ให้ เรา ไป ที่ สวนสาธารณะ"
          ]
        },
        {
          id: "come",
          word: "come",
          phonetic: "/kʌm/",
          pronunciation_thai: "คัม",
          meaning_thai: "มา",
          emoji: "👋",
          color: "#ec4899",
          sentences: [
            "Please come here now.",
            "She comes home at six."
          ],
          sentences_thai: [
            "กรุณา มา ที่นี่ เดี๋ยวนี้",
            "เธอ กลับ บ้าน ตอน หกโมง"
          ]
        }
      ]
    },

    // ─────────────────────────────────────────
    // Lesson 2: Shopping & Using
    // ─────────────────────────────────────────
    {
      id: "lesson_2",
      title: "Shopping & Using",
      icon: "🛒",
      description: "คำที่ใช้เมื่อออกไปซื้อของ",
      words: [
        {
          id: "buy",
          word: "buy",
          phonetic: "/baɪ/",
          pronunciation_thai: "บาย",
          meaning_thai: "ซื้อ",
          emoji: "🛒",
          color: "#f97316",
          sentences: [
            "I buy food at the market.",
            "She buys new shoes today."
          ],
          sentences_thai: [
            "ฉัน ซื้อ อาหาร ที่ ตลาด",
            "เธอ ซื้อ รองเท้า ใหม่ วันนี้"
          ]
        },
        {
          id: "pay",
          word: "pay",
          phonetic: "/peɪ/",
          pronunciation_thai: "เพย์",
          meaning_thai: "จ่าย, ชำระเงิน",
          emoji: "💳",
          color: "#22c55e",
          sentences: [
            "I pay by card at the shop.",
            "He pays for lunch every day."
          ],
          sentences_thai: [
            "ฉัน จ่าย ด้วย บัตร ที่ ร้าน",
            "เขา จ่าย ค่า อาหารกลางวัน ทุก วัน"
          ]
        },
        {
          id: "use",
          word: "use",
          phonetic: "/juːz/",
          pronunciation_thai: "ยูส",
          meaning_thai: "ใช้",
          emoji: "🔧",
          color: "#6366f1",
          sentences: [
            "I use my phone every day.",
            "She uses a map to find the road."
          ],
          sentences_thai: [
            "ฉัน ใช้ โทรศัพท์ ทุก วัน",
            "เธอ ใช้ แผนที่ เพื่อ หา ถนน"
          ]
        },
        {
          id: "find",
          word: "find",
          phonetic: "/faɪnd/",
          pronunciation_thai: "ไฟนด์",
          meaning_thai: "หา, พบ",
          emoji: "🔍",
          color: "#00f5ff",
          sentences: [
            "I can find it on the map.",
            "He finds a good place to eat."
          ],
          sentences_thai: [
            "ฉัน สามารถ หา มัน บน แผนที่",
            "เขา หา สถานที่ ดี ๆ เพื่อ กิน"
          ]
        },
        {
          id: "ask",
          word: "ask",
          phonetic: "/æsk/",
          pronunciation_thai: "แอสค์",
          meaning_thai: "ถาม, ขอ",
          emoji: "❓",
          color: "#f59e0b",
          sentences: [
            "You can ask me any time.",
            "She asks for help at the shop."
          ],
          sentences_thai: [
            "คุณ สามารถ ถาม ฉัน ได้ ตลอดเวลา",
            "เธอ ขอ ความช่วยเหลือ ที่ ร้าน"
          ]
        }
      ]
    },

    // ─────────────────────────────────────────
    // Lesson 3: Give & Take
    // ─────────────────────────────────────────
    {
      id: "lesson_3",
      title: "Give & Take",
      icon: "🤝",
      description: "คำที่ใช้ในการรับและให้สิ่งต่างๆ",
      words: [
        {
          id: "give",
          word: "give",
          phonetic: "/ɡɪv/",
          pronunciation_thai: "กิ๊ฟ",
          meaning_thai: "ให้",
          emoji: "🎁",
          color: "#ec4899",
          sentences: [
            "I give her a small gift.",
            "He gives food to his dog."
          ],
          sentences_thai: [
            "ฉัน ให้ ของขวัญ เล็ก ๆ แก่ เธอ",
            "เขา ให้ อาหาร แก่ สุนัข ของ เขา"
          ]
        },
        {
          id: "take",
          word: "take",
          phonetic: "/teɪk/",
          pronunciation_thai: "เทค",
          meaning_thai: "เอา, พา",
          emoji: "🤲",
          color: "#8b5cf6",
          sentences: [
            "Take your bag and go now.",
            "She takes the bus to work."
          ],
          sentences_thai: [
            "เอา กระเป๋า ของ คุณ แล้ว ไป เดี๋ยวนี้",
            "เธอ นั่ง รถบัส ไป ทำงาน"
          ]
        },
        {
          id: "make",
          word: "make",
          phonetic: "/meɪk/",
          pronunciation_thai: "เมค",
          meaning_thai: "ทำ, สร้าง",
          emoji: "🔨",
          color: "#f97316",
          sentences: [
            "I make my own food at home.",
            "She makes a list of things to buy."
          ],
          sentences_thai: [
            "ฉัน ทำ อาหาร เอง ที่ บ้าน",
            "เธอ ทำ รายการ ของ ที่ ต้อง ซื้อ"
          ]
        },
        {
          id: "want",
          word: "want",
          phonetic: "/wɒnt/",
          pronunciation_thai: "วอนท์",
          meaning_thai: "ต้องการ, อยาก",
          emoji: "⭐",
          color: "#f59e0b",
          sentences: [
            "I want a cold drink now.",
            "She wants to go to the park."
          ],
          sentences_thai: [
            "ฉัน อยาก ได้ เครื่องดื่ม เย็น ๆ ตอนนี้",
            "เธอ อยาก ไป ที่ สวนสาธารณะ"
          ]
        },
        {
          id: "need",
          word: "need",
          phonetic: "/niːd/",
          pronunciation_thai: "นีด",
          meaning_thai: "ต้องการ, จำเป็น",
          emoji: "🆘",
          color: "#ef4444",
          sentences: [
            "I need your help right now.",
            "He needs more time to finish."
          ],
          sentences_thai: [
            "ฉัน ต้องการ ความช่วยเหลือ ของ คุณ ตอนนี้เลย",
            "เขา ต้องการ เวลา มากกว่านี้ เพื่อ ทำ ให้เสร็จ"
          ]
        }
      ]
    },

    // ─────────────────────────────────────────
    // Lesson 4: See & Know
    // ─────────────────────────────────────────
    {
      id: "lesson_4",
      title: "See & Know",
      icon: "👁️",
      description: "คำที่ใช้บอกสิ่งที่รู้และเห็น",
      words: [
        {
          id: "see",
          word: "see",
          phonetic: "/siː/",
          pronunciation_thai: "ซี",
          meaning_thai: "มองเห็น",
          emoji: "👁️",
          color: "#00f5ff",
          sentences: [
            "I see a big dog in the park.",
            "She sees her friend at school."
          ],
          sentences_thai: [
            "ฉัน เห็น สุนัข ตัวใหญ่ ใน สวน",
            "เธอ เห็น เพื่อน ของ เธอ ที่ โรงเรียน"
          ]
        },
        {
          id: "know",
          word: "know",
          phonetic: "/noʊ/",
          pronunciation_thai: "โน",
          meaning_thai: "รู้, รู้จัก",
          emoji: "🧠",
          color: "#8b5cf6",
          sentences: [
            "I know this word very well.",
            "Do you know the way to the shop?"
          ],
          sentences_thai: [
            "ฉัน รู้จัก คำ นี้ ดี มาก",
            "คุณ รู้จัก ทาง ไป ร้าน ไหม"
          ]
        },
        {
          id: "say",
          word: "say",
          phonetic: "/seɪ/",
          pronunciation_thai: "เซย์",
          meaning_thai: "พูด, บอก",
          emoji: "💬",
          color: "#22c55e",
          sentences: [
            "Say the word out loud.",
            "She says good morning to her friends."
          ],
          sentences_thai: [
            "พูด คำ นั้น ออก มา ดัง ๆ",
            "เธอ พูด อรุณสวัสดิ์ กับ เพื่อน ๆ ของ เธอ"
          ]
        },
        {
          id: "tell",
          word: "tell",
          phonetic: "/tɛl/",
          pronunciation_thai: "เทล",
          meaning_thai: "บอก, เล่า",
          emoji: "📢",
          color: "#f97316",
          sentences: [
            "Tell me your name please.",
            "He tells us a fun story."
          ],
          sentences_thai: [
            "บอก ชื่อ ของ คุณ ให้ ฉัน หน่อย นะ",
            "เขา เล่า เรื่อง สนุก ให้ เรา ฟัง"
          ]
        },
        {
          id: "help",
          word: "help",
          phonetic: "/hɛlp/",
          pronunciation_thai: "เฮลป์",
          meaning_thai: "ช่วย, ช่วยเหลือ",
          emoji: "🤝",
          color: "#ec4899",
          sentences: [
            "Can you help me find my bag?",
            "She helps her mom in the kitchen."
          ],
          sentences_thai: [
            "คุณ ช่วย ฉัน หา กระเป๋า ได้ไหม",
            "เธอ ช่วย แม่ ใน ครัว"
          ]
        }
      ]
    },

    // ─────────────────────────────────────────
    // Lesson 5: Open & Stop (Boss Lesson)
    // ─────────────────────────────────────────
    {
      id: "lesson_5",
      title: "Open & Stop",
      icon: "🏆",
      description: "บทสุดท้าย — คำที่ควบคุมการเริ่มและสิ้นสุด",
      isBoss: true,
      words: [
        {
          id: "open",
          word: "open",
          phonetic: "/ˈoʊpən/",
          pronunciation_thai: "โอเพ่น",
          meaning_thai: "เปิด",
          emoji: "🚪",
          color: "#22c55e",
          sentences: [
            "Please open the door for me.",
            "The shop opens at nine every day."
          ],
          sentences_thai: [
            "กรุณา เปิด ประตู ให้ ฉัน ด้วย",
            "ร้าน เปิด ตอน เก้าโมง ทุก วัน"
          ]
        },
        {
          id: "close",
          word: "close",
          phonetic: "/kloʊz/",
          pronunciation_thai: "โคลส",
          meaning_thai: "ปิด",
          emoji: "🔒",
          color: "#ef4444",
          sentences: [
            "Close the window at night.",
            "The bank closes at four."
          ],
          sentences_thai: [
            "ปิด หน้าต่าง ตอน กลางคืน",
            "ธนาคาร ปิด ตอน บ่าย สี่ โมง"
          ]
        },
        {
          id: "wait",
          word: "wait",
          phonetic: "/weɪt/",
          pronunciation_thai: "เวท",
          meaning_thai: "รอ, รอคอย",
          emoji: "⏳",
          color: "#f59e0b",
          sentences: [
            "Wait for me here please.",
            "She waits for the bus every day."
          ],
          sentences_thai: [
            "รอ ฉัน อยู่ ที่นี่ ด้วย นะ",
            "เธอ รอ รถบัส ทุก วัน"
          ]
        },
        {
          id: "stop",
          word: "stop",
          phonetic: "/stɒp/",
          pronunciation_thai: "สต็อป",
          meaning_thai: "หยุด",
          emoji: "🛑",
          color: "#ef4444",
          sentences: [
            "Stop the car at the red light.",
            "He stops work at five."
          ],
          sentences_thai: [
            "หยุด รถ ที่ ไฟ แดง",
            "เขา หยุด ทำงาน ตอน ห้า โมง"
          ]
        },
        {
          id: "start",
          word: "start",
          phonetic: "/stɑːrt/",
          pronunciation_thai: "สตาร์ท",
          meaning_thai: "เริ่ม, เริ่มต้น",
          emoji: "🚀",
          color: "#00f5ff",
          sentences: [
            "Start from the top of the page.",
            "The class starts at eight."
          ],
          sentences_thai: [
            "เริ่ม จาก ด้านบน ของ หน้า",
            "ชั้นเรียน เริ่ม ตอน แปด โมง"
          ]
        }
      ]
    }
  ]
};
