import Row from "./Row";

function GameBoard({
  pastGuesses,
  evaluations,
  currentGuess,
  activeRow,
}) {
  return (
    <div className="board">
      {Array.from({ length: 6 }).map((_, rowIndex) => {
        if (rowIndex < pastGuesses.length) {
          return (
            <Row
              key={rowIndex}
              guess={pastGuesses[rowIndex]}
              evaluation={evaluations[rowIndex]}
            />
          );
        }
        if (rowIndex === activeRow) {
          return <Row key={rowIndex} guess={currentGuess} />;
        }
        return <Row key={rowIndex} />;
      })}
    </div>
  );
}

export default GameBoard;