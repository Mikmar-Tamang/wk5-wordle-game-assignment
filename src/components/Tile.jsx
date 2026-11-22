function Tile({ letter, status }) {
  return (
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