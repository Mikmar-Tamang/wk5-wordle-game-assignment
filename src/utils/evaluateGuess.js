export function evaluateGuess(guess, solution) {
  const result = Array(5).fill("absent");
  const solutionLetters = solution.split("");
  const guessLetters = guess.split("");

  // Pass 1: exact matches (green)
  guessLetters.forEach((letter, i) => {
    if (letter === solutionLetters[i]) {
      result[i] = "correct";
      solutionLetters[i] = null;
    }
  });

  // Pass 2: present but wrong position (yellow)
  guessLetters.forEach((letter, i) => {
    if (result[i] === "correct") return;
    const idx = solutionLetters.indexOf(letter);
    if (idx !== -1) {
      result[i] = "present";
      solutionLetters[idx] = null;
    }
  });

  return result;
}