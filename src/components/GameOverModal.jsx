function GameOverModal({ status, solution, onRestart }) {
  if (status === "IN_PROGRESS") return null;
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{status === "WON" ? "You Won!" : "Game Over"}</h2>
        {status === "LOST" && (
          <p>
            The word was: <strong>{solution}</strong>
          </p>
        )}
        <button className="restart-btn" onClick={onRestart}>
          Play Again
        </button>
      </div>
    </div>
  );
}

export default GameOverModal;