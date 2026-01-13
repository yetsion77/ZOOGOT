const gameData = [
  // Level 1
  {
    id: 1,
    pairs: [
      { words: [{ text: "צבע", solvedText: "צבע אדום" }, { text: "אור", solvedText: "אור אדום" }], answer: "אדום" },
      { words: [{ text: "אש", solvedText: "אש תנור" }, { text: "חימום", solvedText: "תנור חימום" }], answer: "תנור" },
      { words: [{ text: "הרע", solvedText: "עין הרע" }, { text: "ביצת", solvedText: "ביצת עין" }], answer: "עין" }
    ],
    triplet: {
      words: [{ text: "סוף", solvedText: "ים סוף" }, { text: "חול", solvedText: "חול ים" }, { text: "מלח", solvedText: "מלח ים" }],
      answer: "ים"
    }
  },
  // Level 2
  {
    id: 2,
    pairs: [
      // Typo correction: פנתר -> פסנתר (Piano)
      { words: [{ text: "כנף", solvedText: "פסנתר כנף" }, { text: "חשמלי", solvedText: "פסנתר חשמלי" }], answer: "פסנתר" },
      { words: [{ text: "צד", solvedText: "חליל צד" }, { text: "רועים", solvedText: "חליל רועים" }], answer: "חליל" },
      { words: [{ text: "צמח", solvedText: "צמח בר" }, { text: "משקאות", solvedText: "בר משקאות" }], answer: "בר" }
    ],
    triplet: {
      words: [{ text: "שחור", solvedText: "קפה שחור" }, { text: "בוץ", solvedText: "קפה בוץ" }, { text: "בית", solvedText: "בית קפה" }],
      answer: "קפה"
    }
  },
  // Level 3
  {
    id: 3,
    pairs: [
      { words: [{ text: "תמונת", solvedText: "תמונת מצב" }, { text: "חירום", solvedText: "מצב חירום" }], answer: "מצב" },
      { words: [{ text: "הדעת", solvedText: "עץ הדעת" }, { text: "החיים", solvedText: "עץ החיים" }], answer: "עץ" },
      { words: [{ text: "קולנוע", solvedText: "כוכב קולנוע" }, { text: "לכת", solvedText: "כוכב לכת" }], answer: "כוכב" }
    ],
    triplet: {
      words: [{ text: "ספר", solvedText: "בית ספר" }, { text: "כלא", solvedText: "בית כלא" }, { text: "קפה", solvedText: "בית קפה" }],
      answer: "בית"
    }
  },
  // Level 4
  {
    id: 4,
    pairs: [
      { words: [{ text: "צדק", solvedText: "דין צדק" }, { text: "בית", solvedText: "בית דין" }], answer: "דין" },
      { words: [{ text: "מס", solvedText: "מס שפתיים" }, { text: "מתק", solvedText: "מתק שפתיים" }], answer: "שפתיים" },
      { words: [{ text: "קר", solvedText: "קר רוח" }, { text: "מצב", solvedText: "מצב רוח" }], answer: "רוח" }
    ],
    triplet: {
      words: [{ text: "כרס", solvedText: "כרס בירה" }, { text: "לבנה", solvedText: "בירה לבנה" }, { text: "עיר", solvedText: "עיר בירה" }],
      answer: "בירה"
    }
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = gameData;
} else {
  window.gameLevels = gameData;
}
