import { useState, useEffect, useCallback } from "react";
import GameBoard from "./components/GameBoard";
import Keyboard from "./components/KeyBoard";
import GameOverModal from "./components/GameOverModal";
import { evaluateGuess } from "./utils/evaluateGuess";
import { getRandomWord } from "./data/words";
import "./App.css";

const MAX_GUESSES = 6;
const WORD_LENGTH = 5;

// so a key never goes green -> yellow -> gray once it's been better
const RANK = { absent: 1, present: 2, correct: 3 };

// a single A–Z character
const isLetter = (key) => key.length === 1 && key >= "A" && key <= "Z";

function mergeKey(prev, letter, status) {
  const old = prev[letter];
  if (!old || RANK[status] > RANK[old]) {
    return { ...prev, [letter]: status };
  }
  return prev;
}

export default function App() {
  const [solution, setSolution] = useState(() => getRandomWord());
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [evaluations, setEvaluations] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [keyStatuses, setKeyStatuses] = useState({});

  const startNewGame = useCallback(() => {
    setSolution(getRandomWord());
    setCurrentGuess("");
    setPastGuesses([]);
    setEvaluations([]);
    setGameStatus("IN_PROGRESS");
    setKeyStatuses({});
  }, []);

  // called on ENTER
  const submitGuess = useCallback(() => {
    if (currentGuess.length !== WORD_LENGTH) return;

    const ev = evaluateGuess(currentGuess, solution);

    // update keyboard, keeping the best status per letter
    setKeyStatuses((prev) => {
      let merged = prev;
      currentGuess.split("").forEach((letter, i) => {
        merged = mergeKey(merged, letter, ev[i]);
      });
      return merged;
    });

    setEvaluations((prev) => [...prev, ev]);
    setPastGuesses((prev) => [...prev, currentGuess]);

    if (currentGuess === solution) {
      setGameStatus("WON");
    } else if (pastGuesses.length + 1 === MAX_GUESSES) {
      setGameStatus("LOST");
    }

    setCurrentGuess("");
  }, [currentGuess, solution, pastGuesses]);

  // both physical keys and the on-screen keyboard go through this
  const handleKeyPress = useCallback(
    (key) => {
      if (gameStatus !== "IN_PROGRESS") return;

      if (key === "ENTER") {
        submitGuess();
      } else if (key === "BACK") {
        setCurrentGuess((prev) => prev.slice(0, -1));
      } else if (isLetter(key) && currentGuess.length < WORD_LENGTH) {
        setCurrentGuess((prev) => prev + key);
      }
    },
    [currentGuess, gameStatus, submitGuess]
  );

  useEffect(() => {
    const handler = (e) => {
      // ignore ctrl/cmd/alt combos so browser shortcuts still work
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key.toUpperCase();
      if (key === "ENTER" || key === "BACKSPACE") {
        e.preventDefault();
        handleKeyPress(key === "BACKSPACE" ? "BACK" : "ENTER");
      } else if (isLetter(key)) {
        handleKeyPress(key);
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleKeyPress]);

  return (
    <div className="app">
      <header>
        <h1>WORDLE</h1>
      </header>

      <GameBoard
        pastGuesses={pastGuesses}
        evaluations={evaluations}
        currentGuess={currentGuess}
        activeRow={pastGuesses.length}
      />

      <Keyboard onKeyPress={handleKeyPress} keyStatuses={keyStatuses} />

      <GameOverModal
        status={gameStatus}
        solution={solution}
        onRestart={startNewGame}
      />
    </div>
  );
}