import Row from "./Row";

// Builds the six-row game board from submitted guesses and the current guess.
function GameBoard({
  pastGuesses,
  evaluations,
  currentGuess,
  activeRow,
}) {
  return (
    <div className="board">
      {Array.from({ length: 6 }).map((_, rowIndex) => {
        // Render submitted guesses with their evaluation colors.
        if (rowIndex < pastGuesses.length) {
          return (
            <Row
              key={rowIndex}
              guess={pastGuesses[rowIndex]}
              evaluation={evaluations[rowIndex]}
            />
          );
        }
        // Show the guess currently being entered in the active row.
        if (rowIndex === activeRow) {
          return <Row key={rowIndex} guess={currentGuess} />;
        }
        // Render remaining rows as empty tiles.
        return <Row key={rowIndex} />;
      })}
    </div>
  );
}

export default GameBoard;