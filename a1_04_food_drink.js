/**
 * TypeMaster English — Module A1-04: Food & Drink
 * Track: CEFR A1 | อาหาร เครื่องดื่ม และการสั่งอาหาร
 * แบ่งเป็น 5 Lessons ๆ ละ 5 คำ (ไวยากรณ์ถูกต้อง 100%)
 */
var MODULE_A1_04_FOOD_DRINK = {
  id: "a1_04_food_drink",
  trackId: "cefr_a1",
  name: "Food & Drink",
  icon: "🍔",
  color: "#22c55e",
  description: "อาหาร เครื่องดื่ม และการสั่งอาหาร",

  lessons: [
    // ─────────────────────────────────────────
    // Lesson 1: Eating Out
    // ─────────────────────────────────────────
    {
      id: "lesson_1",
      title: "Eating Out",
      icon: "🍽️",
      description: "คำศัพท์สำหรับการสั่งอาหารและเครื่องดื่มทั่วไป",
      words: [
        {
          id: "food",
          word: "food",
          phonetic: "/fuːd/",
          pronunciation_thai: "ฟู้ด",
          meaning_thai: "อาหาร",
          emoji: "🍔",
          color: "#22c55e",
          sentences: [
            "This food is delicious.",
            "I need some food.",
            "Where is my food?"
          ],
          sentences_thai: [
            "อาหาร นี้ อร่อย",
            "ฉัน ต้องการ อาหาร บางส่วน",
            "ที่ไหน คือ อาหาร ของฉัน"
          ]
        },
        {
          id: "drink",
          word: "drink",
          phonetic: "/drɪŋk/",
          pronunciation_thai: "ดริ้งค์",
          meaning_thai: "เครื่องดื่ม, ดื่ม",
          emoji: "🥤",
          color: "#22c55e",
          sentences: [
            "I want a cold drink.",
            "What do you drink?",
            "Drink some water please."
          ],
          sentences_thai: [
            "ฉัน ต้องการ เครื่องดื่ม เย็น",
            "อะไร คือสิ่งที่คุณ ดื่ม",
            "ดื่ม น้ำ หน่อย ได้โปรด"
          ]
        },
        {
          id: "water",
          word: "water",
          phonetic: "/ˈwɔːtər/",
          pronunciation_thai: "วอ-เตอร์",
          meaning_thai: "น้ำ",
          emoji: "💧",
          color: "#22c55e",
          sentences: [
            "Give me some water.",
            "I need clean water.",
            "The water is cold."
          ],
          sentences_thai: [
            "ให้ ฉัน น้ำ บางส่วน",
            "ฉัน ต้องการ น้ำ สะอาด",
            "น้ำ นั้น เย็น"
          ]
        },
        {
          id: "menu",
          word: "menu",
          phonetic: "/ˈmenjuː/",
          pronunciation_thai: "เม-นู",
          meaning_thai: "เมนูรายการอาหาร",
          emoji: "📋",
          color: "#22c55e",
          sentences: [
            "Show me the menu.",
            "This menu is new.",
            "Where is the menu?"
          ],
          sentences_thai: [
            "แสดง ให้ฉันดู เมนู หน่อย",
            "เมนู นี้ ใหม่",
            "ที่ไหน คือ เมนู เล่มนั้น"
          ]
        },
        {
          id: "order",
          word: "order",
          phonetic: "/ˈɔːrdər/",
          pronunciation_thai: "ออร์-เดอร์",
          meaning_thai: "สั่งอาหาร, รายการสั่งซื้อ",
          emoji: "📝",
          color: "#22c55e",
          sentences: [
            "I want to order.",
            "What is your order?",
            "Please take my order."
          ],
          sentences_thai: [
            "ฉัน ต้องการ ที่จะ สั่งอาหาร",
            "อะไร คือ รายการสั่งซื้อ ของคุณ",
            "ได้โปรด รับ รายการสั่งอาหาร ของฉัน"
          ]
        }
      ]
    },
    // ─────────────────────────────────────────
    // Lesson 2: Tastes & Flavors
    // ─────────────────────────────────────────
    {
      id: "lesson_2",
      title: "Tastes & Flavors",
      icon: "😋",
      description: "คำคุณศัพท์อธิบายรสชาติและอุณหภูมิของอาหาร",
      words: [
        {
          id: "sweet",
          word: "sweet",
          phonetic: "/swiːt/",
          pronunciation_thai: "สวีท",
          meaning_thai: "หวาน",
          emoji: "🍬",
          color: "#22c55e",
          sentences: [
            "This apple is sweet.",
            "I like sweet food.",
            "Do you want sweet?"
          ],
          sentences_thai: [
            "แอปเปิ้ล ผลนี้ หวาน",
            "ฉัน ชอบ อาหาร หวาน",
            "ต้องการ ของหวาน ไหม"
          ]
        },
        {
          id: "sour",
          word: "sour",
          phonetic: "/ˈsaʊər/",
          pronunciation_thai: "เซา-เออร์",
          meaning_thai: "เปรี้ยว",
          emoji: "🍋",
          color: "#22c55e",
          sentences: [
            "The lemon is sour.",
            "I like sour soup.",
            "This milk is sour."
          ],
          sentences_thai: [
            "มะนาว ผลนั้น เปรี้ยว",
            "ฉัน ชอบ ซุป เปรี้ยว",
            "นม กล่องนี้ เปรี้ยว"
          ]
        },
        {
          id: "spicy",
          word: "spicy",
          phonetic: "/ˈspaɪsi/",
          pronunciation_thai: "สไป-ซี",
          meaning_thai: "เผ็ด",
          emoji: "🌶️",
          color: "#22c55e",
          sentences: [
            "This curry is spicy.",
            "Do you like spicy?",
            "It is too spicy."
          ],
          sentences_thai: [
            "แกง ถ้วยนี้ เผ็ด",
            "ชอบ อาหารเผ็ด ไหม",
            "มัน เผ็ด เกินไป"
          ]
        },
        {
          id: "delicious",
          word: "delicious",
          phonetic: "/dɪˈlɪʃəs/",
          pronunciation_thai: "ดิ-ลิ-เชียส",
          meaning_thai: "อร่อย",
          emoji: "🍳",
          color: "#22c55e",
          sentences: [
            "This cake is delicious.",
            "We had delicious lunch.",
            "Everything is very delicious."
          ],
          sentences_thai: [
            "เค้ก ก้อนนี้ อร่อย",
            "พวกเรา กิน มื้อกลางวัน อร่อย",
            "ทุกอย่าง อร่อย มาก"
          ]
        },
        {
          id: "hot",
          word: "hot",
          phonetic: "/hɑːt/",
          pronunciation_thai: "ฮอท",
          meaning_thai: "ร้อน, เผ็ด",
          emoji: "🔥",
          color: "#22c55e",
          sentences: [
            "The soup is hot.",
            "I want hot tea.",
            "This water is hot."
          ],
          sentences_thai: [
            "ซุป ถ้วยนั้น ร้อน",
            "ฉัน ต้องการ ชาร้อน",
            "น้ำ แก้วนี้ ร้อน"
          ]
        }
      ]
    },
    // ─────────────────────────────────────────
    // Lesson 3: Kitchen & Table
    // ─────────────────────────────────────────
    {
      id: "lesson_3",
      title: "Kitchen & Table",
      icon: "🍴",
      description: "อุปกรณ์บนโต๊ะอาหารและห้องครัวที่ใช้บ่อย",
      words: [
        {
          id: "plate",
          word: "plate",
          phonetic: "/pleɪt/",
          pronunciation_thai: "เพลท",
          meaning_thai: "จาน",
          emoji: "🍽️",
          color: "#22c55e",
          sentences: [
            "Put it on plate.",
            "I need clean plate.",
            "This plate is heavy."
          ],
          sentences_thai: [
            "วาง มัน บน จาน",
            "ฉัน ต้องการ จาน สะอาด",
            "จาน ใบนี้ หนัก"
          ]
        },
        {
          id: "cup",
          word: "cup",
          phonetic: "/kʌp/",
          pronunciation_thai: "คัพ",
          meaning_thai: "ถ้วย, แก้วกาแฟ",
          emoji: "☕",
          color: "#22c55e",
          sentences: [
            "I want a cup.",
            "The cup is full.",
            "Give me one cup."
          ],
          sentences_thai: [
            "ฉัน ต้องการ ถ้วย ใบหนึ่ง",
            "ถ้วย ใบนั้น เต็ม",
            "ส่ง ถ้วย ให้ฉัน ใบหนึ่ง"
          ]
        },
        {
          id: "spoon",
          word: "spoon",
          phonetic: "/spuːn/",
          pronunciation_thai: "สปูน",
          meaning_thai: "ช้อน",
          emoji: "🥄",
          color: "#22c55e",
          sentences: [
            "Give me a spoon.",
            "The spoon is clean.",
            "Where is my spoon?"
          ],
          sentences_thai: [
            "ส่ง ช้อน ให้ฉัน คันหนึ่ง",
            "ช้อน คันนั้น สะอาด",
            "ที่ไหน คือ ช้อน ของฉัน"
          ]
        },
        {
          id: "fork",
          word: "fork",
          phonetic: "/fɔːrk/",
          pronunciation_thai: "ฟอร์ค",
          meaning_thai: "ส้อม",
          emoji: "🍴",
          color: "#22c55e",
          sentences: [
            "I need a fork.",
            "Use a fork please.",
            "The fork is silver."
          ],
          sentences_thai: [
            "ฉัน ต้องการ ส้อม คันหนึ่ง",
            "ใช้ ส้อม ได้โปรด",
            "ส้อม คันนั้น ทำจากเงิน"
          ]
        },
        {
          id: "knife",
          word: "knife",
          phonetic: "/naɪf/",
          pronunciation_thai: "ไนฟ์",
          meaning_thai: "มีด",
          emoji: "🔪",
          color: "#22c55e",
          sentences: [
            "This knife is sharp.",
            "Be careful with knife.",
            "Give me the knife."
          ],
          sentences_thai: [
            "มีด เล่มนี้ คม",
            "ระวัง เกี่ยวกับ มีด เล่มนั้น",
            "ส่ง มีด ให้ฉัน เล่มนั้น"
          ]
        }
      ]
    },
    // ─────────────────────────────────────────
    // Lesson 4: Basic Meals
    // ─────────────────────────────────────────
    {
      id: "lesson_4",
      title: "Basic Meals",
      icon: "🍞",
      description: "คำศัพท์ประเภทอาหารและผลไม้พื้นฐาน",
      words: [
        {
          id: "bread",
          word: "bread",
          phonetic: "/bred/",
          pronunciation_thai: "เบรด",
          meaning_thai: "ขนมปัง",
          emoji: "🍞",
          color: "#22c55e",
          sentences: [
            "I want some bread.",
            "This bread is fresh.",
            "Do you eat bread?"
          ],
          sentences_thai: [
            "ฉัน ต้องการ ขนมปัง บางส่วน",
            "ขนมปัง แผ่นนี้ สดใหม่",
            "คุณ กิน ขนมปัง ไหม"
          ]
        },
        {
          id: "rice",
          word: "rice",
          phonetic: "/raɪs/",
          pronunciation_thai: "ไรส์",
          meaning_thai: "ข้าว",
          emoji: "🍚",
          color: "#22c55e",
          sentences: [
            "We eat rice daily.",
            "I want fried rice.",
            "The rice is hot."
          ],
          sentences_thai: [
            "พวกเรา กิน ข้าว ทุกวัน",
            "ฉัน ต้องการ ข้าวผัด",
            "ข้าว นั้น ร้อน"
          ]
        },
        {
          id: "meat",
          word: "meat",
          phonetic: "/miːt/",
          pronunciation_thai: "มีท",
          meaning_thai: "เนื้อสัตว์",
          emoji: "🥩",
          color: "#22c55e",
          sentences: [
            "I do not eat meat.",
            "Buy some meat please.",
            "This meat is tender."
          ],
          sentences_thai: [
            "ฉัน ไม่ กิน เนื้อสัตว์",
            "ซื้อ เนื้อสัตว์ บ้าง ได้โปรด",
            "เนื้อ ชิ้นนี้ นุ่ม"
          ]
        },
        {
          id: "fruit",
          word: "fruit",
          phonetic: "/fruːt/",
          pronunciation_thai: "ฟรุต",
          meaning_thai: "ผลไม้",
          emoji: "🍎",
          color: "#22c55e",
          sentences: [
            "Eat more fresh fruit.",
            "This fruit is sweet.",
            "I love all fruit."
          ],
          sentences_thai: [
            "กิน ผลไม้ สด ให้มากขึ้น",
            "ผลไม้ นี้ หวาน",
            "ฉัน รัก ผลไม้ ทั้งหมด"
          ]
        },
        {
          id: "milk",
          word: "milk",
          phonetic: "/mɪlk/",
          pronunciation_thai: "มิลค์",
          meaning_thai: "นม",
          emoji: "🥛",
          color: "#22c55e",
          sentences: [
            "Drink milk every day.",
            "I want cold milk.",
            "The milk is fresh."
          ],
          sentences_thai: [
            "ดื่ม นม ทุก วัน",
            "ฉัน ต้องการ นมเย็น",
            "นม กล่องนี้ สดใหม่"
          ]
        }
      ]
    },
    // ─────────────────────────────────────────
    // Lesson 5: Feelings & States
    // ─────────────────────────────────────────
    {
      id: "lesson_5",
      title: "Feelings & States",
      icon: "😋",
      description: "ความต้องการและสภาพร่างกายเกี่ยวกับความหิวและการทำอาหาร",
      words: [
        {
          id: "hungry",
          word: "hungry",
          phonetic: "/ˈhʌŋɡri/",
          pronunciation_thai: "ฮัง-กรี",
          meaning_thai: "หิว",
          emoji: "🤤",
          color: "#22c55e",
          sentences: [
            "I am very hungry.",
            "Are you hungry now?",
            "The boy feels hungry."
          ],
          sentences_thai: [
            "ฉัน หิว มาก",
            "คุณ หิว ไหม ตอนนี้",
            "เด็กผู้ชาย รู้สึก หิว"
          ]
        },
        {
          id: "thirsty",
          word: "thirsty",
          phonetic: "/ˈθɜːrsti/",
          pronunciation_thai: "เธอร์-สติ",
          meaning_thai: "กระหายน้ำ",
          emoji: "🥵",
          color: "#22c55e",
          sentences: [
            "I am thirsty now.",
            "Give drink to thirsty.",
            "She feels very thirsty."
          ],
          sentences_thai: [
            "ฉัน กระหายน้ำ ตอนนี้",
            "ส่ง เครื่องดื่ม ให้ คนหิวน้ำ",
            "เธอ รู้สึก กระหายน้ำ มาก"
          ]
        },
        {
          id: "full",
          word: "full",
          phonetic: "/fʊl/",
          pronunciation_thai: "ฟูล",
          meaning_thai: "อิ่ม",
          emoji: "🈵",
          color: "#22c55e",
          sentences: [
            "No thanks, I am full.",
            "Are you full now?",
            "He is full already."
          ],
          sentences_thai: [
            "ไม่ ขอบคุณ ฉัน อิ่มแล้ว",
            "คุณ อิ่ม หรือยัง ตอนนี้",
            "เขา อิ่ม เรียบร้อยแล้ว"
          ]
        },
        {
          id: "cook",
          word: "cook",
          phonetic: "/kʊk/",
          pronunciation_thai: "คุ้ค",
          meaning_thai: "ทำอาหาร, คนครัว",
          emoji: "👨‍🍳",
          color: "#22c55e",
          sentences: [
            "I like to cook.",
            "My mother can cook.",
            "Who will cook tonight?"
          ],
          sentences_thai: [
            "ฉัน ชอบ ที่จะ ทำอาหาร",
            "แม่ ของฉัน สามารถ ทำอาหาร",
            "ใคร จะ ทำอาหาร คืนนี้"
          ]
        },
        {
          id: "fresh",
          word: "fresh",
          phonetic: "/freʃ/",
          pronunciation_thai: "เฟรช",
          meaning_thai: "สด, สดใหม่",
          emoji: "🌿",
          color: "#22c55e",
          sentences: [
            "I want fresh milk.",
            "This fish is fresh.",
            "The morning air is fresh."
          ],
          sentences_thai: [
            "ฉัน ต้องการ นมสด",
            "ปลา ตัวนี้ สดใหม่",
            "อากาศ ยามเช้า นั้น สดชื่น"
          ]
        }
      ]
    }
  ]
};
