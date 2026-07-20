/**
 * TypeMaster English — Module A1-03: People & Family
 * Track: CEFR A1 | คำเรียกบุคคล ครอบครัว และสรรพนามพื้นฐาน
 * แบ่งเป็น 5 Lessons ๆ ละ 5 คำ
 */
var MODULE_A1_03_PEOPLE_FAMILY = {
  id: "a1_03_people_family",
  trackId: "cefr_a1",
  name: "People & Family",
  icon: "👨‍👩‍👧‍👦",
  color: "#22c55e",
  description: "คำเรียกบุคคล ครอบครัว และสรรพนามพื้นฐาน",

  lessons: [
    // ─────────────────────────────────────────
    // Lesson 1: Family Members
    // ─────────────────────────────────────────
    {
      id: "lesson_1",
      title: "Family Members",
      icon: "👪",
      description: "คำศัพท์เรียกสมาชิกหลักในครอบครัว",
      words: [
        {
          id: "father",
          word: "father",
          phonetic: "/ˈfɑːðər/",
          pronunciation_thai: "ฟา-เธอร์",
          meaning_thai: "พ่อ",
          emoji: "👨",
          color: "#22c55e",
          sentences: [
            "My father is tall.",
            "I love my father.",
            "He is a good father."
          ],
          sentences_thai: [
            "พ่อ ของฉัน สูง",
            "ฉัน รัก พ่อ ของฉัน",
            "เขา คือ พ่อ ที่ดี"
          ]
        },
        {
          id: "mother",
          word: "mother",
          phonetic: "/ˈmʌðər/",
          pronunciation_thai: "มา-เธอร์",
          meaning_thai: "แม่",
          emoji: "👩",
          color: "#22c55e",
          sentences: [
            "My mother can cook.",
            "I help my mother.",
            "She is nice mother."
          ],
          sentences_thai: [
            "แม่ ของฉัน สามารถ ทำอาหาร",
            "ฉัน ช่วย แม่ ของฉัน",
            "เธอ คือ แม่ ที่ดี"
          ]
        },
        {
          id: "brother",
          word: "brother",
          phonetic: "/ˈbrʌðər/",
          pronunciation_thai: "บรา-เธอร์",
          meaning_thai: "พี่ชาย, น้องชาย",
          emoji: "👦",
          color: "#22c55e",
          sentences: [
            "I have one brother.",
            "My brother is young.",
            "Call your brother now."
          ],
          sentences_thai: [
            "ฉัน มี หนึ่ง พี่ชาย",
            "พี่ชาย ของฉัน อายุยังน้อย",
            "เรียก พี่ชาย ของคุณ ตอนนี้"
          ]
        },
        {
          id: "sister",
          word: "sister",
          phonetic: "/ˈsɪstər/",
          pronunciation_thai: "ซิส-เตอร์",
          meaning_thai: "พี่สาว, น้องสาว",
          emoji: "👧",
          color: "#22c55e",
          sentences: [
            "My sister is busy.",
            "I play with sister.",
            "Where is your sister?"
          ],
          sentences_thai: [
            "พี่สาว ของฉัน งานยุ่ง",
            "ฉัน เล่น กับ น้องสาว",
            "ที่ไหน คือ พี่สาว ของคุณ"
          ]
        },
        {
          id: "family",
          word: "family",
          phonetic: "/ˈfæməli/",
          pronunciation_thai: "แฟม-อิ-ลี",
          meaning_thai: "ครอบครัว",
          emoji: "🏠",
          color: "#22c55e",
          sentences: [
            "I love my family.",
            "We are a big family.",
            "How is your family?"
          ],
          sentences_thai: [
            "ฉัน รัก ครอบครัว ของฉัน",
            "พวกเรา คือ ครอบครัว ใหญ่",
            "อย่างไร คือ ครอบครัว ของคุณ"
          ]
        }
      ]
    },
    // ─────────────────────────────────────────
    // Lesson 2: Other Relations
    // ─────────────────────────────────────────
    {
      id: "lesson_2",
      title: "Other Relations",
      icon: "🤝",
      description: "ผู้คนรอบตัว เพื่อน และผู้ประกอบอาชีพต่างๆ",
      words: [
        {
          id: "friend",
          word: "friend",
          phonetic: "/frend/",
          pronunciation_thai: "เฟรนด์",
          meaning_thai: "เพื่อน",
          emoji: "🧑‍🤝‍🧑",
          color: "#22c55e",
          sentences: [
            "He is my best friend.",
            "I walk with friend.",
            "They are good friends."
          ],
          sentences_thai: [
            "เขา คือ เพื่อน ที่ดีที่สุด ของฉัน",
            "ฉัน เดิน กับ เพื่อน",
            "พวกเขา คือ เพื่อน ที่ดี"
          ]
        },
        {
          id: "baby",
          word: "baby",
          phonetic: "/ˈbeɪbi/",
          pronunciation_thai: "เบ-บี",
          meaning_thai: "เด็กทารก",
          emoji: "👶",
          color: "#22c55e",
          sentences: [
            "The baby is sleeping.",
            "I see a cute baby.",
            "Help the little baby."
          ],
          sentences_thai: [
            "เด็กทารก คนนั้น กำลังนอนหลับ",
            "ฉัน เห็น เด็กทารก ที่น่ารัก",
            "ช่วย เด็กทารก ตัวน้อย นั้น"
          ]
        },
        {
          id: "doctor",
          word: "doctor",
          phonetic: "/ˈdɑːktər/",
          pronunciation_thai: "ดอก-เตอร์",
          meaning_thai: "หมอ",
          emoji: "👨‍⚕️",
          color: "#22c55e",
          sentences: [
            "I must see a doctor.",
            "He is a good doctor.",
            "Where is the doctor?"
          ],
          sentences_thai: [
            "ฉัน ต้อง พบ หมอ",
            "เขา คือ หมอ ที่ดี",
            "ที่ไหน คือ หมอ คนนั้น"
          ]
        },
        {
          id: "teacher",
          word: "teacher",
          phonetic: "/ˈtiːtʃər/",
          pronunciation_thai: "ทีช-เชอร์",
          meaning_thai: "ครู",
          emoji: "👩‍🏫",
          color: "#22c55e",
          sentences: [
            "My teacher is nice.",
            "Ask the English teacher.",
            "She is a new teacher."
          ],
          sentences_thai: [
            "ครู ของฉัน ใจดี",
            "ถาม ครู ภาษาอังกฤษ คนนั้น",
            "เธอ คือ ครู คนใหม่"
          ]
        },
        {
          id: "student",
          word: "student",
          phonetic: "/ˈstuːdnt/",
          pronunciation_thai: "สตู-เดนท์",
          meaning_thai: "นักเรียน",
          emoji: "🧑‍🎓",
          color: "#22c55e",
          sentences: [
            "I am a student.",
            "The student is reading.",
            "We have many students."
          ],
          sentences_thai: [
            "ฉัน คือ นักเรียน",
            "นักเรียน คนนั้น กำลังอ่าน",
            "พวกเรา มี นักเรียน หลายคน"
          ]
        }
      ]
    },
    // ─────────────────────────────────────────
    // Lesson 3: Pronouns
    // ─────────────────────────────────────────
    {
      id: "lesson_3",
      title: "Pronouns",
      icon: "👥",
      description: "คำสรรพนามชี้เฉพาะเจาะจงบุคคล",
      words: [
        {
          id: "I",
          word: "I",
          phonetic: "/aɪ/",
          pronunciation_thai: "ไอ",
          meaning_thai: "ฉัน",
          emoji: "🙋",
          color: "#22c55e",
          sentences: [
            "I want to drink.",
            "I need a pen.",
            "I am happy today."
          ],
          sentences_thai: [
            "ฉัน ต้องการ ที่จะ ดื่ม",
            "ฉัน ต้องการ ปากกา ด้ามหนึ่ง",
            "ฉัน มีความสุข วันนี้"
          ]
        },
        {
          id: "you",
          word: "you",
          phonetic: "/juː/",
          pronunciation_thai: "ยู",
          meaning_thai: "คุณ",
          emoji: "🫵",
          color: "#22c55e",
          sentences: [
            "How are you today?",
            "I want to help you.",
            "Can you go there?"
          ],
          sentences_thai: [
            "อย่างไร คุณ สบายดีไหม วันนี้",
            "ฉัน ต้องการ ที่จะ ช่วย คุณ",
            "สามารถ คุณ ไป ที่นั่นไหม"
          ]
        },
        {
          id: "we",
          word: "we",
          phonetic: "/wiː/",
          pronunciation_thai: "วี",
          meaning_thai: "พวกเรา",
          emoji: "👨‍👩‍👦‍👦",
          color: "#22c55e",
          sentences: [
            "We study English here.",
            "We want to drink.",
            "Can we go now?"
          ],
          sentences_thai: [
            "พวกเรา เรียน ภาษาอังกฤษ ที่นี่",
            "พวกเรา ต้องการ ที่จะ ดื่ม",
            "สามารถ พวกเรา ไป ตอนนี้ไหม"
          ]
        },
        {
          id: "they",
          word: "they",
          phonetic: "/ðeɪ/",
          pronunciation_thai: "เธย์",
          meaning_thai: "พวกเขา",
          emoji: "👥",
          color: "#22c55e",
          sentences: [
            "They are very busy.",
            "I see they run.",
            "Where do they study?"
          ],
          sentences_thai: [
            "พวกเขา ทำงาน ยุ่งมาก",
            "ฉัน เห็น พวกเขา วิ่ง",
            "ที่ไหน คือที่ที่ พวกเขา เรียน"
          ]
        },
        {
          id: "he",
          word: "he",
          phonetic: "/hiː/",
          pronunciation_thai: "ฮี",
          meaning_thai: "เขา (ผู้ชาย)",
          emoji: "👨",
          color: "#22c55e",
          sentences: [
            "He is a good student.",
            "Where does he live?",
            "He works in the office."
          ],
          sentences_thai: [
            "เขา คือ นักเรียน ที่ดี",
            "ที่ไหน คือที่ที่ เขา อาศัยอยู่",
            "เขา ทำงาน ใน สำนักงาน"
          ]
        }
      ]
    },
    // ─────────────────────────────────────────
    // Lesson 4: People Descriptions
    // ─────────────────────────────────────────
    {
      id: "lesson_4",
      title: "People Descriptions",
      icon: "👥",
      description: "คำเรียกกลุ่มหรือลักษณะทางเพศและอายุบุคคล",
      words: [
        {
          id: "man",
          word: "man",
          phonetic: "/mæn/",
          pronunciation_thai: "แมน",
          meaning_thai: "ผู้ชาย",
          emoji: "👨",
          color: "#22c55e",
          sentences: [
            "He is a good man.",
            "I see the tall man.",
            "That man is busy."
          ],
          sentences_thai: [
            "เขา คือ ผู้ชาย ที่ดี",
            "ฉัน เห็น ผู้ชาย ที่สูง คนนั้น",
            "ผู้ชาย คนนั้น งานยุ่ง"
          ]
        },
        {
          id: "woman",
          word: "woman",
          phonetic: "/ˈwʊmən/",
          pronunciation_thai: "วู-แมน",
          meaning_thai: "ผู้หญิง",
          emoji: "👩",
          color: "#22c55e",
          sentences: [
            "She is a kind woman.",
            "I see a busy woman.",
            "Ask the young woman."
          ],
          sentences_thai: [
            "เธอ คือ ผู้หญิง ที่ใจดี",
            "ฉัน เห็น ผู้หญิง ที่งานยุ่ง คนหนึ่ง",
            "ถาม ผู้หญิง คนหนุ่มสาว คนนั้น"
          ]
        },
        {
          id: "child",
          word: "child",
          phonetic: "/tʃaɪld/",
          pronunciation_thai: "ไชลด์",
          meaning_thai: "เด็ก",
          emoji: "🧒",
          color: "#22c55e",
          sentences: [
            "The child is playing.",
            "I help the child.",
            "She has one child."
          ],
          sentences_thai: [
            "เด็ก คนนั้น กำลังเล่น",
            "ฉัน ช่วย เด็ก คนนั้น",
            "เธอ มี หนึ่ง เด็ก"
          ]
        },
        {
          id: "boy",
          word: "boy",
          phonetic: "/bɔɪ/",
          pronunciation_thai: "บอย",
          meaning_thai: "เด็กผู้ชาย",
          emoji: "👦",
          color: "#22c55e",
          sentences: [
            "He is a tall boy.",
            "I see the young boy.",
            "The boy has a pen."
          ],
          sentences_thai: [
            "เขา คือ เด็กผู้ชาย ที่สูง",
            "ฉัน เห็น เด็กผู้ชาย คนหนุ่มสาว",
            "เด็กผู้ชาย คนนั้น มี ปากกา"
          ]
        },
        {
          id: "girl",
          word: "girl",
          phonetic: "/ɡɜːrl/",
          pronunciation_thai: "เกิร์ล",
          meaning_thai: "เด็กผู้หญิง",
          emoji: "👧",
          color: "#22c55e",
          sentences: [
            "She is a nice girl.",
            "I know that girl.",
            "The girl wants water."
          ],
          sentences_thai: [
            "เธอ คือ เด็กผู้หญิง ที่นิสัยดี",
            "ฉัน รู้จัก เด็กผู้หญิง คนนั้น",
            "เด็กผู้หญิง คนนั้น ต้องการ น้ำ"
          ]
        }
      ]
    },
    // ─────────────────────────────────────────
    // Lesson 5: Life Events
    // ─────────────────────────────────────────
    {
      id: "lesson_5",
      title: "Life Events",
      icon: "🌟",
      description: "คำศัพท์เกี่ยวกับข้อมูลตนเองและความสัมพันธ์ทั่วไป",
      words: [
        {
          id: "name",
          word: "name",
          phonetic: "/neɪm/",
          pronunciation_thai: "เนม",
          meaning_thai: "ชื่อ",
          emoji: "📛",
          color: "#22c55e",
          sentences: [
            "What is your name?",
            "My name is Kira.",
            "Write your name here."
          ],
          sentences_thai: [
            "อะไร คือ ชื่อ ของคุณ",
            "ชื่อ ของฉัน คือ คิระ",
            "เขียน ชื่อ ของคุณ ที่นี่"
          ]
        },
        {
          id: "age",
          word: "age",
          phonetic: "/eɪdʒ/",
          pronunciation_thai: "เอจ",
          meaning_thai: "อายุ",
          emoji: "🎂",
          color: "#22c55e",
          sentences: [
            "What is your age?",
            "I am young.",
            "He is of age."
          ],
          sentences_thai: [
            "อะไร คือ อายุ ของคุณ",
            "ฉัน ยัง อายุน้อย",
            "เขา บรรลุนิติภาวะ แล้ว"
          ]
        },
        {
          id: "love",
          word: "love",
          phonetic: "/lʌv/",
          pronunciation_thai: "เลิฟ",
          meaning_thai: "รัก",
          emoji: "💖",
          color: "#22c55e",
          sentences: [
            "I love my family.",
            "We love to study.",
            "She loves this food."
          ],
          sentences_thai: [
            "ฉัน รัก ครอบครัว ของฉัน",
            "พวกเรา รัก ที่จะ เรียนรู้",
            "เธอ รัก อาหาร มื้อนี้"
          ]
        },
        {
          id: "live",
          word: "live",
          phonetic: "/lɪv/",
          pronunciation_thai: "ลิฟ",
          meaning_thai: "อาศัยอยู่",
          emoji: "🏠",
          color: "#22c55e",
          sentences: [
            "I live here now.",
            "They live in a hotel.",
            "Where do you live?"
          ],
          sentences_thai: [
            "ฉัน อาศัยอยู่ ที่นี่ ตอนนี้",
            "พวกเขา อาศัยอยู่ ใน โรงแรม",
            "ที่ไหน คือที่ที่คุณ อาศัยอยู่"
          ]
        },
        {
          id: "home",
          word: "home",
          phonetic: "/hoʊm/",
          pronunciation_thai: "โฮม",
          meaning_thai: "บ้าน",
          emoji: "🏠",
          color: "#22c55e",
          sentences: [
            "I want to go home.",
            "Welcome to my home.",
            "He is at home."
          ],
          sentences_thai: [
            "ฉัน ต้องการ ที่จะ ไป บ้าน",
            "ยินดีต้อนรับ สู่ บ้าน ของฉัน",
            "เขา อยู่ ที่ บ้าน"
          ]
        }
      ]
    }
  ]
};
