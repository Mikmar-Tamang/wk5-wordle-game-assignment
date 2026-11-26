function Tile({ letter, status }) {
  return (
    // Show filled and status styles based on the tile's current state.
    <div
      className={`tile ${status ? `tile--${status}` : ""} ${
        letter ? "tile--filled" : ""
      }`}
    >
      {letter}
    </div>
  );
}

export default Tile;