import Tile from "./Tile";

function Row({ guess = "", evaluation = null }) {
  const letters = guess.padEnd(5, " ").split("");
  return (
    <div className="row">
      {letters.map((letter, i) => (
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