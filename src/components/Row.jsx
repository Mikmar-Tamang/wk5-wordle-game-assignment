import Tile from "./Tile";

// Renders a row of five tiles and applies each tile's evaluation status.
function Row({ guess = "", evaluation = null }) {
  // Pad the guess to five characters so every row always shows five tiles.
  const letters = guess.padEnd(5, " ").split("");
  return (
    <div className="row">
      {letters.map((letter, i) => (
        // Use the evaluation value at this position when it is available.
        <Tile
          key={i}
          letter={letter.trim()}
          status={evaluation ? evaluation[i] : null}
        />
      ))}
    </div>
  );
}

export default Row;