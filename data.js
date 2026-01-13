const gameData = [
  {
    id: 1,
    pairs: [
      // Pair 1: Red (אדום)
      {
        words: [
          { text: "צבע", solvedText: "צבע אדום" },
          { text: "אור", solvedText: "אור אדום" }
        ],
        answer: "אדום"
      },
      // Pair 2: Oven (תנור)
      {
        words: [
          // User verified: "אש תנור"
          { text: "אש", solvedText: "אש תנור" },
          // User verified: "תנור חימום"
          { text: "חימום", solvedText: "תנור חימום" }
        ],
        answer: "תנור"
      },
      // Pair 3: Eye (עין)
      {
        words: [
          { text: "הרע", solvedText: "עין הרע" },
          { text: "ביצת", solvedText: "ביצת עין" }
        ],
        answer: "עין"
      }
    ],
    triplet: {
      words: [
        { text: "סוף", solvedText: "ים סוף" },
        { text: "חול", solvedText: "חול ים" },
        { text: "מלח", solvedText: "מלח ים" }
      ],
      answer: "ים"
    }
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = gameData;
} else {
  window.gameLevels = gameData;
}
