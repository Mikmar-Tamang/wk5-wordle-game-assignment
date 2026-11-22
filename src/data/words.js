export const WORDS = [
  "REACT", "CRANE", "SLATE", "ADIEU", "AUDIO",
  "STARE", "PLANT", "BRAIN", "GHOST", "TIGER",
  "MONEY", "LIGHT", "HOUSE", "WATER", "SMOKE",
  "PRIZE", "CLOUD", "FRUIT", "GRAPE", "HAPPY"
];

export const getRandomWord = () =>
  WORDS[Math.floor(Math.random() * WORDS.length)];