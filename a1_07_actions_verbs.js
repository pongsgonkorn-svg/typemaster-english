/**
 * TypeMaster English — Module A1-07: Actions & Verbs
 * Track: CEFR A1 | คำกริยาการแสดงท่าทางและการเคลื่อนไหวพื้นฐาน
 * แบ่งเป็น 5 Lessons ๆ ละ 5 คำ (ไวยากรณ์ถูกต้อง 100%)
 */
var MODULE_A1_07_ACTIONS_VERBS = {
  id: "a1_07_actions_verbs",
  trackId: "cefr_a1",
  name: "Actions & Verbs",
  icon: "🏃",
  color: "#22c55e",
  description: "คำกริยาการแสดงท่าทางและการเคลื่อนไหวพื้นฐาน",

  lessons: [
    // ─────────────────────────────────────────
    // Lesson 1: Daily Movements
    // ─────────────────────────────────────────
    {
      id: "lesson_1",
      title: "Daily Movements",
      icon: "🚶",
      description: "คำกริยาที่อธิบายการเคลื่อนไหวทางร่างกายพื้นฐาน",
      words: [
        {
          id: "walk",
          word: "walk",
          phonetic: "/wɔːk/",
          pronunciation_thai: "วอล์ค",
          meaning_thai: "เดิน",
          emoji: "🚶",
          color: "#22c55e",
          sentences: [
            "We walk to school.",
            "Please walk slowly.",
            "I walk in the park."
          ],
          sentences_thai: [
            "พวกเรา เดิน ไป โรงเรียน",
            "ได้โปรด เดิน ช้าๆ",
            "ฉัน เดิน ใน สวนสาธารณะ"
          ]
        },
        {
          id: "run",
          word: "run",
          phonetic: "/rʌn/",
          pronunciation_thai: "รัน",
          meaning_thai: "วิ่ง",
          emoji: "🏃",
          color: "#22c55e",
          sentences: [
            "He can run fast.",
            "Do not run here.",
            "I see them run."
          ],
          sentences_thai: [
            "เขา สามารถ วิ่ง เร็ว",
            "อย่า วิ่ง ตรงนี้",
            "ฉัน เห็น พวกเขา วิ่ง"
          ]
        },
        {
          id: "jump",
          word: "jump",
          phonetic: "/dʒʌmp/",
          pronunciation_thai: "จัมป์",
          meaning_thai: "กระโดด",
          emoji: "🦘",
          color: "#22c55e",
          sentences: [
            "The dog can jump.",
            "Jump over the line.",
            "We jump with joy."
          ],
          sentences_thai: [
            "สุนัข ตัวนั้น สามารถ กระโดด",
            "กระโดด ข้าม เส้นบรรทัด นั้น",
            "พวกเรา กระโดด ด้วย ความสุข"
          ]
        },
        {
          id: "stand",
          word: "stand",
          phonetic: "/stænd/",
          pronunciation_thai: "สแตนด์",
          meaning_thai: "ยืน",
          emoji: "🧍",
          color: "#22c55e",
          sentences: [
            "Please stand up now.",
            "I stand near the door.",
            "We stand in a line."
          ],
          sentences_thai: [
            "ได้โปรด ยืน ขึ้น ตอนนี้",
            "ฉัน ยืน ใกล้ ประตู",
            "พวกเรา ยืน เป็น แถวแนวตรง"
          ]
        },
        {
          id: "sit",
          word: "sit",
          phonetic: "/sɪt/",
          pronunciation_thai: "สิท",
          meaning_thai: "นั่ง",
          emoji: "🪑",
          color: "#22c55e",
          sentences: [
            "Please sit on the chair.",
            "Sit here with me.",
            "I want to sit."
          ],
          sentences_thai: [
            "ได้โปรด นั่ง บน เก้าอี้ ตัวนั้น",
            "นั่ง ตรงนี้ กับ ฉัน",
            "ฉัน ต้องการ ที่จะ นั่ง"
          ]
        }
      ]
    },
    // ─────────────────────────────────────────
    // Lesson 2: Hands & Focus
    // ─────────────────────────────────────────
    {
      id: "lesson_2",
      title: "Hands & Focus",
      icon: "👀",
      description: "การกระทำที่ใช้มือสัมผัสหยิบจับและใช้สายตาจับจ้อง",
      words: [
        {
          id: "take",
          word: "take",
          phonetic: "/teɪk/",
          pronunciation_thai: "เทค",
          meaning_thai: "หยิบ, เอามา, ใช้เวลา",
          emoji: "🤲",
          color: "#22c55e",
          sentences: [
            "Please take this bag.",
            "I take the bus daily.",
            "Take your time please."
          ],
          sentences_thai: [
            "ได้โปรด หยิบ กระเป๋า ใบนี้",
            "ฉัน ขึ้น รถบัส ทุกวัน",
            "ใช้เวลา ตามสบาย ได้โปรด"
          ]
        },
        {
          id: "give",
          word: "give",
          phonetic: "/ɡɪv/",
          pronunciation_thai: "กิฟ",
          meaning_thai: "ให้",
          emoji: "🎁",
          color: "#22c55e",
          sentences: [
            "Give me that book.",
            "I will give you help.",
            "Give the baby milk."
          ],
          sentences_thai: [
            "ส่ง หนังสือ เล่มนั้น ให้ฉัน",
            "ฉัน จะ ให้ ความช่วยเหลือ แก่คุณ",
            "ให้ นม เด็กทารก"
          ]
        },
        {
          id: "put",
          word: "put",
          phonetic: "/pʊt/",
          pronunciation_thai: "พุท",
          meaning_thai: "วาง, ใส่",
          emoji: "📥",
          color: "#22c55e",
          sentences: [
            "Put it on the table.",
            "Put your bag here.",
            "Do not put here."
          ],
          sentences_thai: [
            "วาง มัน บน โต๊ะ",
            "วาง กระเป๋า ของคุณ ตรงนี้",
            "อย่า วางไว้ ตรงนี้"
          ]
        },
        {
          id: "look",
          word: "look",
          phonetic: "/lʊk/",
          pronunciation_thai: "ลุค",
          meaning_thai: "มอง, ดู",
          emoji: "👀",
          color: "#22c55e",
          sentences: [
            "Look at the map.",
            "Look over there please.",
            "You look very tired."
          ],
          sentences_thai: [
            "มอง ไปที่ แผนที่",
            "มอง ไป ตรงนั้น ได้โปรด",
            "คุณ ดู เหนื่อยมาก"
          ]
        },
        {
          id: "see",
          word: "see",
          phonetic: "/siː/",
          pronunciation_thai: "ซี",
          meaning_thai: "เห็น",
          emoji: "👁️",
          color: "#22c55e",
          sentences: [
            "I see a red car.",
            "Can you see me?",
            "We see a doctor."
          ],
          sentences_thai: [
            "ฉัน เห็น รถยนต์ สีแดง คันหนึ่ง",
            "สามารถ คุณ เห็น ฉันไหม",
            "พวกเรา พบ หมอ"
          ]
        }
      ]
    },
    // ─────────────────────────────────────────
    // Lesson 3: Communication & Mind
    // ─────────────────────────────────────────
    {
      id: "lesson_3",
      title: "Communication & Mind",
      icon: "🧠",
      description: "คำกริยาที่เกี่ยวข้องกับการพูดคุยและกระบวนการคิด",
      words: [
        {
          id: "speak",
          word: "speak",
          phonetic: "/spiːk/",
          pronunciation_thai: "สปีค",
          meaning_thai: "พูด, พูดคุย",
          emoji: "🗣️",
          color: "#22c55e",
          sentences: [
            "Please speak slowly.",
            "I speak English.",
            "She wants to speak."
          ],
          sentences_thai: [
            "ได้โปรด พูด ช้าๆ",
            "ฉัน พูด ภาษาอังกฤษ",
            "เธอ ต้องการ ที่จะ พูด"
          ]
        },
        {
          id: "talk",
          word: "talk",
          phonetic: "/tɔːk/",
          pronunciation_thai: "ทอล์ค",
          meaning_thai: "คุย, สนทนา",
          emoji: "💬",
          color: "#22c55e",
          sentences: [
            "We talk about study.",
            "Please talk with him.",
            "I want to talk."
          ],
          sentences_thai: [
            "พวกเรา คุย เกี่ยวกับ การศึกษา",
            "ได้โปรด คุย กับ เขา",
            "ฉัน ต้องการ ที่จะ คุย"
          ]
        },
        {
          id: "tell",
          word: "tell",
          phonetic: "/tel/",
          pronunciation_thai: "เทล",
          meaning_thai: "บอก, เล่า",
          emoji: "📣",
          color: "#22c55e",
          sentences: [
            "Tell me your name.",
            "Do not tell anyone.",
            "I will tell the truth."
          ],
          sentences_thai: [
            "บอก ชื่อ ของคุณ ให้ฉัน",
            "อย่า บอก ใคร",
            "ฉัน จะ บอก ความจริง"
          ]
        },
        {
          id: "think",
          word: "think",
          phonetic: "/θɪŋk/",
          pronunciation_thai: "ธิงค์",
          meaning_thai: "คิด",
          emoji: "🤔",
          color: "#22c55e",
          sentences: [
            "I think this is good.",
            "Think about the future.",
            "What do you think?"
          ],
          sentences_thai: [
            "ฉัน คิดว่า สิ่งนี้ ดี",
            "คิด เกี่ยวกับ อนาคต",
            "อะไร คือสิ่งที่คุณ คิด"
          ]
        },
        {
          id: "know",
          word: "know",
          phonetic: "/noʊ/",
          pronunciation_thai: "โนว์",
          meaning_thai: "รู้, รู้จัก",
          emoji: "💡",
          color: "#22c55e",
          sentences: [
            "I know your father.",
            "Do you know the way?",
            "We know how to play."
          ],
          sentences_thai: [
            "ฉัน รู้จัก พ่อ ของคุณ",
            "คุณ รู้ เส้นทาง ไหม",
            "พวกเรา รู้ วิธี การเล่น"
          ]
        }
      ]
    },
    // ─────────────────────────────────────────
    // Lesson 4: Learning & Tasks
    // ─────────────────────────────────────────
    {
      id: "lesson_4",
      title: "Learning & Tasks",
      icon: "📚",
      description: "การกระทำเกี่ยวกับการพัฒนาความรู้และการลงมือทำงาน",
      words: [
        {
          id: "read",
          word: "read",
          phonetic: "/riːd/",
          pronunciation_thai: "รีด",
          meaning_thai: "อ่าน",
          emoji: "📖",
          color: "#22c55e",
          sentences: [
            "I read a book daily.",
            "Please read this word.",
            "She likes to read."
          ],
          sentences_thai: [
            "ฉัน อ่าน หนังสือ เล่มหนึ่ง ทุกวัน",
            "ได้โปรด อ่าน คำ นี้",
            "เธอ ชอบ ที่จะ อ่าน"
          ]
        },
        {
          id: "write",
          word: "write",
          phonetic: "/raɪt/",
          pronunciation_thai: "ไรท์",
          meaning_thai: "เขียน",
          emoji: "✍️",
          color: "#22c55e",
          sentences: [
            "Write your name here.",
            "I write with a pen.",
            "Please write slowly."
          ],
          sentences_thai: [
            "เขียน ชื่อ ของคุณ ตรงนี้",
            "ฉัน เขียน ด้วย ปากกา ด้ามหนึ่ง",
            "ได้โปรด เขียน ช้าๆ"
          ]
        },
        {
          id: "learn",
          word: "learn",
          phonetic: "/lɜːrn/",
          pronunciation_thai: "เลิร์น",
          meaning_thai: "เรียนรู้",
          emoji: "🧑‍🎓",
          color: "#22c55e",
          sentences: [
            "We learn new words.",
            "I want to learn English.",
            "Learn from the past."
          ],
          sentences_thai: [
            "พวกเรา เรียนรู้ คำศัพท์ ใหม่",
            "ฉัน ต้องการ ที่จะ เรียน ภาษาอังกฤษ",
            "เรียนรู้ จาก อดีต"
          ]
        },
        {
          id: "work",
          word: "work",
          phonetic: "/wɜːrk/",
          pronunciation_thai: "เวิร์ค",
          meaning_thai: "ทำงาน, งาน",
          emoji: "💼",
          color: "#22c55e",
          sentences: [
            "I work in this office.",
            "They work hard today.",
            "This machine does not work."
          ],
          sentences_thai: [
            "ฉัน ทำงาน ใน สำนักงาน นี้",
            "พวกเขา ทำงานหนัก วันนี้",
            "เครื่องจักร เครื่องนี้ ไม่ ทำงาน"
          ]
        },
        {
          id: "make",
          word: "make",
          phonetic: "/meɪk/",
          pronunciation_thai: "เมค",
          meaning_thai: "ทำ, สร้าง",
          emoji: "🛠️",
          color: "#22c55e",
          sentences: [
            "I make a model car.",
            "We make fresh coffee.",
            "Can you make it?"
          ],
          sentences_thai: [
            "ฉัน สร้าง รถจำลอง คันหนึ่ง",
            "พวกเรา ชง กาแฟ สด",
            "สามารถ คุณ ทำ มันไหม"
          ]
        }
      ]
    },
    // ─────────────────────────────────────────
    // Lesson 5: Physical Needs
    // ─────────────────────────────────────────
    {
      id: "lesson_5",
      title: "Physical Needs",
      icon: "🔋",
      description: "คำกริยากิจกรรมที่ร่างกายจำเป็นต้องทำในแต่ละวัน",
      words: [
        {
          id: "sleep",
          word: "sleep",
          phonetic: "/sliːp/",
          pronunciation_thai: "สลีป",
          meaning_thai: "นอนหลับ",
          emoji: "😴",
          color: "#22c55e",
          sentences: [
            "The baby is asleep.",
            "I need some sleep.",
            "Sleep early tonight."
          ],
          sentences_thai: [
            "เด็กทารก นอนหลับ อยู่",
            "ฉัน ต้องการ การนอนหลับ บ้าง",
            "นอนหลับ แต่หัวค่ำ คืนนี้"
          ]
        },
        {
          id: "eat",
          word: "eat",
          phonetic: "/iːt/",
          pronunciation_thai: "อีท",
          meaning_thai: "กิน",
          emoji: "🍎",
          color: "#22c55e",
          sentences: [
            "We eat fresh food.",
            "Do you eat bread?",
            "Eat more fruit please."
          ],
          sentences_thai: [
            "พวกเรา กิน อาหาร สดใหม่",
            "คุณ กิน ขนมปัง ไหม",
            "กิน ผลไม้ ให้มากขึ้น ได้โปรด"
          ]
        },
        {
          id: "drink",
          word: "drink",
          phonetic: "/drɪŋk/",
          pronunciation_thai: "ดริ้งค์",
          meaning_thai: "ดื่ม, เครื่องดื่ม",
          emoji: "🥤",
          color: "#22c55e",
          sentences: [
            "Drink some water please.",
            "I want to drink milk.",
            "Do not drink hot tea."
          ],
          sentences_thai: [
            "ดื่ม น้ำ หน่อย ได้โปรด",
            "ฉัน ต้องการ ที่จะ ดื่ม นม",
            "อย่า ดื่ม ชาร้อน"
          ]
        },
        {
          id: "come",
          word: "come",
          phonetic: "/kʌm/",
          pronunciation_thai: "คัม",
          meaning_thai: "มา",
          emoji: "👋",
          color: "#22c55e",
          sentences: [
            "Come here please.",
            "He will come tomorrow.",
            "Come with my friend."
          ],
          sentences_thai: [
            "มา ที่นี่ ได้โปรด",
            "เขา จะ มา พรุ่งนี้",
            "มา กับ เพื่อน ของฉัน"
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
            "I want to go.",
            "We go to school.",
            "Can we go home?"
          ],
          sentences_thai: [
            "ฉัน ต้องการ ที่จะ ไป",
            "พวกเรา ไป โรงเรียน",
            "สามารถ พวกเรา ไป บ้านไหม"
          ]
        }
      ]
    }
  ]
};
