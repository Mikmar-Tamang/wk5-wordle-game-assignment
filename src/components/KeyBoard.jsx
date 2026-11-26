import backspaceIcon from "../assets/backspace.png";

// Arrange the keyboard controls in Wordle-style rows.
const ROWS = [
  ["Q","W","E","R","T","Y","U","I","O","P"],
  ["A","S","D","F","G","H","J","K","L"],
  ["ENTER","Z","X","C","V","B","N","M","BACK"],
];

// Renders the on-screen keyboard and reports which key was pressed.
function Keyboard({ onKeyPress, keyStatuses }) {
  return (
    <div className="keyboard">
      {ROWS.map((row, i) => (
        <div key={i} className="keyboard-row">
          {row.map((key) => {
            // Apply guess evaluation colors when this key has a known status.
            const status = keyStatuses[key] || "";
            const backspace = key === "BACK";
            const isEnter = key === "ENTER";

            return (
              <button
                key={key}
                className={`key ${backspace ? "key--backspace" : ""} ${
                  isEnter ? "key--enter" : ""
                } ${status ? `key--${status}` : ""}`}
                onClick={() => onKeyPress(key)}
                aria-label={key}
              >
                {key === "BACK" ? (
                  <img src={backspaceIcon} alt="backspace" className="key-icon" />
                ) : (
                  key
                )}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default Keyboard;