// Displays the end-game result and allows the player to restart.
function GameOverModal({ status, solution, onRestart }) {
  // Keep the modal hidden while the game is still in progress.
  if (status === "IN_PROGRESS") return null;
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{status === "WON" ? "You Won!" : "Game Over"}</h2>
        {/* Reveal the solution only after a lost game. */}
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