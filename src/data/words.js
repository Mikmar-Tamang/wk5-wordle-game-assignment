// Possible five-letter words used as solutions in the game.
export const WORDS = [
  "REACT", "FRUIT", "SOLVE", "GREEN", "AUDIO",
  "GAKUL", "PLANT", "BRAIN", "GHOST", "TIGER",
  "MONEY", "LIGHT", "HOUSE", "WATER", "SMOKE",
  "PRIZE", "CLOUD", "SAMIP", "GRAPE", "HAPPY"
];

// Select a random word from the WORDS list.
export const getRandomWord = () =>
  WORDS[Math.floor(Math.random() * WORDS.length)];