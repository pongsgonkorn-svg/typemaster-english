/**
 * TypeMaster English — Module A1-02: Numbers & Time (Revised: Action & Context-Based)
 * Track: CEFR A1 | คำศัพท์เกี่ยวกับปริมาณ เวลา และการคำนวณในชีวิตประจำวัน
 * แบ่งเป็น 5 Lessons ๆ ละ 5 คำ (แต่งประโยคถูกต้องตามไวยากรณ์และเป็นธรรมชาติ 100%)
 */
var MODULE_A1_02_NUMBERS_TIME = {
  id: "a1_02_numbers_time",
  trackId: "cefr_a1",
  name: "Numbers & Time",
  icon: "⏰",
  color: "#22c55e",
  description: "คำศัพท์เกี่ยวกับปริมาณ เวลา และการคำนวณในชีวิตประจำวัน",

  lessons: [
    // ─────────────────────────────────────────
    // Lesson 1: Shopping & Cost
    // ─────────────────────────────────────────
    {
      id: "lesson_1",
      title: "Shopping & Cost",
      icon: "🛍️",
      description: "คำศัพท์เกี่ยวกับการซื้อขายและมูลค่าสิ่งของ",
      words: [
        {
          id: "price",
          word: "price",
          phonetic: "/praɪs/",
          pronunciation_thai: "ไพรส์",
          meaning_thai: "ราคา",
          emoji: "🏷️",
          color: "#22c55e",
          sentences: [
            "What is the price?",
            "The price is high.",
            "Show me the price."
          ],
          sentences_thai: [
            "อะไร คือ ราคา ของมัน",
            "ราคา นั้น สูง",
            "แสดง ให้ฉันดู ราคา หน่อย"
          ]
        },
        {
          id: "cheap",
          word: "cheap",
          phonetic: "/tʃiːp/",
          pronunciation_thai: "ชีป",
          meaning_thai: "ถูก, ราคาถูก",
          emoji: "🪙",
          color: "#22c55e",
          sentences: [
            "This shirt is cheap.",
            "I want cheap food.",
            "These shoes are cheap."
          ],
          sentences_thai: [
            "เสื้อเชิ้ต ตัวนี้ ราคาถูก",
            "ฉัน ต้องการ อาหาร ราคาถูก",
            "รองเท้า เหล่านี้ ราคาถูก"
          ]
        },
        {
          id: "expensive",
          word: "expensive",
          phonetic: "/ɪkˈspensɪv/",
          pronunciation_thai: "อิก-สเปน-ซิฟ",
          meaning_thai: "แพง",
          emoji: "💎",
          color: "#22c55e",
          sentences: [
            "It is too expensive.",
            "This watch is expensive.",
            "Expensive cars are fast."
          ],
          sentences_thai: [
            "มัน แพง เกินไป",
            "นาฬิกา เรือนนี้ ราคาแพง",
            "รถยนต์ ราคาแพง วิ่ง เร็ว"
          ]
        },
        {
          id: "buy",
          word: "buy",
          phonetic: "/baɪ/",
          pronunciation_thai: "บาย",
          meaning_thai: "ซื้อ",
          emoji: "🛒",
          color: "#22c55e",
          sentences: [
            "I want to buy.",
            "What did you buy?",
            "We buy food here."
          ],
          sentences_thai: [
            "ฉัน ต้องการ ที่จะ ซื้อ",
            "อะไร คือสิ่งที่คุณ ซื้อ",
            "พวกเรา ซื้อ อาหาร ที่นี่"
          ]
        },
        {
          id: "cost",
          word: "cost",
          phonetic: "/kɔːst/",
          pronunciation_thai: "คอสต์",
          meaning_thai: "ราคา, มีมูลค่า",
          emoji: "💰",
          color: "#22c55e",
          sentences: [
            "How much does it cost?",
            "The cost is low.",
            "It will cost money."
          ],
          sentences_thai: [
            "เท่าไหร่ คือราคา ที่มัน มีมูลค่า",
            "ราคาต้นทุน นั้น ต่ำ",
            "มัน จะ ต้องใช้ เงิน"
          ]
        }
      ]
    },
    // ─────────────────────────────────────────
    // Lesson 2: Time & Hurry
    // ─────────────────────────────────────────
    {
      id: "lesson_2",
      title: "Time & Hurry",
      icon: "🏃",
      description: "คำศัพท์สถานการณ์นัดหมายและการเร่งรีบ",
      words: [
        {
          id: "time",
          word: "time",
          phonetic: "/taɪm/",
          pronunciation_thai: "ไทม์",
          meaning_thai: "เวลา",
          emoji: "⏰",
          color: "#22c55e",
          sentences: [
            "What is the time?",
            "I have no time.",
            "Time goes very fast."
          ],
          sentences_thai: [
            "อะไร คือ เวลา ตอนนี้",
            "ฉัน ไม่มี เวลา",
            "เวลา เดิน ไป เร็วมาก"
          ]
        },
        {
          id: "late",
          word: "late",
          phonetic: "/leɪt/",
          pronunciation_thai: "เลท",
          meaning_thai: "สาย, ล่าช้า",
          emoji: "🐢",
          color: "#22c55e",
          sentences: [
            "Do not be late.",
            "I am sorry I am late.",
            "The bus is late."
          ],
          sentences_thai: [
            "อย่า มา สาย",
            "ฉัน ขอโทษ ฉัน มา สาย",
            "รถบัส คันนั้น มา สาย"
          ]
        },
        {
          id: "early",
          word: "early",
          phonetic: "/ˈɜːrli/",
          pronunciation_thai: "เออ-ลี",
          meaning_thai: "เช้า, ก่อนเวลา",
          emoji: "🐓",
          color: "#22c55e",
          sentences: [
            "I wake up early.",
            "We arrived here early.",
            "The early morning is cold."
          ],
          sentences_thai: [
            "ฉัน ตื่นนอน แต่เช้า",
            "พวกเรา มาถึง ที่นี่ ก่อนเวลา",
            "ตอนเช้า ตรู่ นั้น หนาว"
          ]
        },
        {
          id: "wait",
          word: "wait",
          phonetic: "/weɪt/",
          pronunciation_thai: "เวท",
          meaning_thai: "รอ",
          emoji: "⏳",
          color: "#22c55e",
          sentences: [
            "Please wait for me.",
            "I cannot wait long.",
            "Wait here with us."
          ],
          sentences_thai: [
            "ได้โปรด รอ ฉัน",
            "ฉัน ไม่สามารถ รอ นาน",
            "รอ ตรงนี้ กับ พวกเรา"
          ]
        },
        {
          id: "hurry",
          word: "hurry",
          phonetic: "/ˈhɜːri/",
          pronunciation_thai: "เฮอ-รี",
          meaning_thai: "รีบ, เร่งรีบ",
          emoji: "🏃",
          color: "#22c55e",
          sentences: [
            "Please hurry up now.",
            "We must hurry home.",
            "Why do you hurry?"
          ],
          sentences_thai: [
            "ได้โปรด รีบ หน่อย ตอนนี้",
            "พวกเรา ต้อง รีบ กลับบ้าน",
            "ทำไม คุณ ถึง รีบ"
          ]
        }
      ]
    },
    // ─────────────────────────────────────────
    // Lesson 3: Quantity & Limit
    // ─────────────────────────────────────────
    {
      id: "lesson_3",
      title: "Quantity & Limit",
      icon: "📊",
      description: "คำระบุจำนวน ปริมาณ และขีดจำกัดสิ่งของ",
      words: [
        {
          id: "many",
          word: "many",
          phonetic: "/ˈmeni/",
          pronunciation_thai: "เม-นี",
          meaning_thai: "มาก, หลาย",
          emoji: "📈",
          color: "#22c55e",
          sentences: [
            "I have many friends.",
            "How many cats today?",
            "Many people like food."
          ],
          sentences_thai: [
            "ฉัน มี หลาย เพื่อน",
            "เท่าไหร่ จำนวน แมว วันนี้",
            "ผู้คน จำนวนมาก ชอบ อาหาร"
          ]
        },
        {
          id: "some",
          word: "some",
          phonetic: "/sʌm/",
          pronunciation_thai: "ซัม",
          meaning_thai: "บางส่วน, บ้าง",
          emoji: "🧪",
          color: "#22c55e",
          sentences: [
            "Give me some water.",
            "I need some help.",
            "Buy some fruit please."
          ],
          sentences_thai: [
            "ให้ ฉัน น้ำ บางส่วน",
            "ฉัน ต้องการ ความช่วยเหลือ บ้าง",
            "ซื้อ ผลไม้ บ้าง ได้โปรด"
          ]
        },
        {
          id: "all",
          word: "all",
          phonetic: "/ɔːl/",
          pronunciation_thai: "ออล",
          meaning_thai: "ทั้งหมด",
          emoji: "🌐",
          color: "#22c55e",
          sentences: [
            "They ate all the food.",
            "I want all of this.",
            "We clean all the rooms."
          ],
          sentences_thai: [
            "พวกเขา กิน อาหาร ทั้งหมด",
            "ฉัน ต้องการ ทั้งหมด ของ สิ่งนี้",
            "พวกเรา ทำความสะอาด ห้อง ทั้งหมด"
          ]
        },
        {
          id: "empty",
          word: "empty",
          phonetic: "/ˈempti/",
          pronunciation_thai: "เอ็ม-ที",
          meaning_thai: "ว่างเปล่า",
          emoji: "🫙",
          color: "#22c55e",
          sentences: [
            "The box is empty.",
            "I see empty seats.",
            "My cup is empty."
          ],
          sentences_thai: [
            "กล่อง ใบนั้น ว่างเปล่า",
            "ฉัน เห็น ที่นั่ง ว่างเปล่า",
            "แก้ว ของฉัน ว่างเปล่า"
          ]
        },
        {
          id: "half",
          word: "half",
          phonetic: "/hæf/",
          pronunciation_thai: "แฮฟ",
          meaning_thai: "ครึ่งหนึ่ง",
          emoji: "🌗",
          color: "#22c55e",
          sentences: [
            "Give me half please.",
            "The cup is half.",
            "Wait for half hour."
          ],
          sentences_thai: [
            "ให้ ฉัน ครึ่งหนึ่ง ได้โปรด",
            "ถ้วย ใบนั้น มีอยู่ ครึ่งหนึ่ง",
            "รอ เป็นเวลา ครึ่ง ชั่วโมง"
          ]
        }
      ]
    },
    // ─────────────────────────────────────────
    // Lesson 4: Speed & Distance
    // ─────────────────────────────────────────
    {
      id: "lesson_4",
      title: "Speed & Distance",
      icon: "⚡",
      description: "คำบอกความเร็วและระยะห่างในการเคลื่อนที่",
      words: [
        {
          id: "fast",
          word: "fast",
          phonetic: "/fæst/",
          pronunciation_thai: "แฟสต์",
          meaning_thai: "เร็ว",
          emoji: "⚡",
          color: "#22c55e",
          sentences: [
            "He can run fast.",
            "This car is fast.",
            "Do not drive fast."
          ],
          sentences_thai: [
            "เขา สามารถ วิ่ง เร็ว",
            "รถยนต์ คันนี้ เร็ว",
            "อย่า ขับรถ เร็ว"
          ]
        },
        {
          id: "slow",
          word: "slow",
          phonetic: "/sloʊ/",
          pronunciation_thai: "สโลว์",
          meaning_thai: "ช้า",
          emoji: "🐢",
          color: "#22c55e",
          sentences: [
            "The train is slow.",
            "Please speak slow here.",
            "Walk slow on ice."
          ],
          sentences_thai: [
            "รถไฟ ขบวนนี้ วิ่งช้า",
            "ได้โปรด พูด ช้าๆ ที่นี่",
            "เดิน ช้าๆ บน น้ำแข็ง"
          ]
        },
        {
          id: "far",
          word: "far",
          phonetic: "/fɑːr/",
          pronunciation_thai: "ฟาร์",
          meaning_thai: "ไกล",
          emoji: "⛰️",
          color: "#22c55e",
          sentences: [
            "Is the hotel far?",
            "We walked very far.",
            "My school is far."
          ],
          sentences_thai: [
            "โรงแรม นั้น อยู่ไกล ไหม",
            "พวกเรา เดิน ไกลมาก",
            "โรงเรียน ของฉัน อยู่ไกล"
          ]
        },
        {
          id: "near",
          word: "near",
          phonetic: "/nɪr/",
          pronunciation_thai: "เนียร์",
          meaning_thai: "ใกล้",
          emoji: "📍",
          color: "#22c55e",
          sentences: [
            "The shop is near.",
            "I live near here.",
            "Is the toilet near?"
          ],
          sentences_thai: [
            "ร้านค้า นั้น อยู่ใกล้",
            "ฉัน อาศัยอยู่ ใกล้ ที่นี่",
            "ห้องน้ำ อยู่ใกล้ ไหม"
          ]
        },
        {
          id: "meter",
          word: "meter",
          phonetic: "/ˈmiːtər/",
          pronunciation_thai: "มี-เตอร์",
          meaning_thai: "เมตร (หน่วยวัด)",
          emoji: "📏",
          color: "#22c55e",
          sentences: [
            "It is one meter.",
            "Walk ten meters please.",
            "I need a meter."
          ],
          sentences_thai: [
            "มัน ยาว หนึ่ง เมตร",
            "เดิน สิบ เมตร ได้โปรด",
            "ฉัน ต้องการ ตลับเมตร"
          ]
        }
      ]
    },
    // ─────────────────────────────────────────
    // Lesson 5: Period & Future
    // ─────────────────────────────────────────
    {
      id: "lesson_5",
      title: "Period & Future",
      icon: "🌌",
      description: "คำศัพท์เกี่ยวกับช่วงเวลา วันหยุด และเหตุการณ์ข้างหน้า",
      words: [
        {
          id: "date",
          word: "date",
          phonetic: "/deɪt/",
          pronunciation_thai: "เดท",
          meaning_thai: "วันที่",
          emoji: "📅",
          color: "#22c55e",
          sentences: [
            "What is the date?",
            "Write the date here.",
            "I know the date."
          ],
          sentences_thai: [
            "อะไร คือ วันที่ วันนี้",
            "เขียน วันที่ ตรงนี้",
            "ฉัน รู้ วันที่ วันนี้"
          ]
        },
        {
          id: "holiday",
          word: "holiday",
          phonetic: "/ˈhɑːlədeɪ/",
          pronunciation_thai: "ฮอ-ลิ-เดย์",
          meaning_thai: "วันหยุด",
          emoji: "🏖️",
          color: "#22c55e",
          sentences: [
            "Tomorrow is a holiday.",
            "I like the holiday.",
            "We have a holiday."
          ],
          sentences_thai: [
            "พรุ่งนี้ คือ วันหยุด",
            "ฉัน ชอบ วันหยุด",
            "พวกเรา มี วันหยุด"
          ]
        },
        {
          id: "future",
          word: "future",
          phonetic: "/ˈfjuːtʃər/",
          pronunciation_thai: "ฟิว-เจอร์",
          meaning_thai: "อนาคต",
          emoji: "🛸",
          color: "#22c55e",
          sentences: [
            "Think about the future.",
            "I want good future.",
            "Future cars will fly."
          ],
          sentences_thai: [
            "คิด เกี่ยวกับ อนาคต",
            "ฉัน ต้องการ อนาคต ที่ดี",
            "รถยนต์ ในอนาคต จะ บินได้"
          ]
        },
        {
          id: "past",
          word: "past",
          phonetic: "/pæst/",
          pronunciation_thai: "พาสต์",
          meaning_thai: "อดีต",
          emoji: "🕰️",
          color: "#22c55e",
          sentences: [
            "Learn from the past.",
            "Forget the past now.",
            "In the past time."
          ],
          sentences_thai: [
            "เรียนรู้ จาก อดีต",
            "ลืม อดีต ไปเสีย ตอนนี้",
            "ใน อดีต ที่ผ่านมา"
          ]
        },
        {
          id: "season",
          word: "season",
          phonetic: "/ˈsiːzn/",
          pronunciation_thai: "ซี-ซัน",
          meaning_thai: "ฤดูกาล",
          emoji: "🍂",
          color: "#22c55e",
          sentences: [
            "I like summer season.",
            "The rain season starts.",
            "Which season is cold?"
          ],
          sentences_thai: [
            "ฉัน ชอบ ฤดู ร้อน",
            "ฤดู ฝน เริ่มต้นแล้ว",
            "ฤดูกาล ไหน ที่ หนาว"
          ]
        }
      ]
    }
  ]
};
