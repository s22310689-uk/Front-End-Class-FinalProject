// Buttons.jsx

export function Yellow_long({onClick, text, className = "" }) {
  return (
    <button
      className={`bg-yellow-400 text-white font-bold px-4 py-2 rounded ${className}`}
      onClick={onClick}>
      {text}
    </button>
  );
}

export function Brown_short({onClick ,text, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`bg-amber-800 w-25 text-white  font-bold  py-2 ${className}`}>
      {text}
    </button>
  );
}


