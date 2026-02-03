import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [liked, setLiked] = useState(false);

  let handleCount = () => {
    setCount(count => count + 1);
    setLiked(true);
  };

  return (
    <div>
      <h3>count: {count}</h3>

      <button
        onClick={handleCount}
        style={{
          fontSize: "30px",
          background: "none",
          border: "none",
          cursor: "pointer",
          color: liked ? "red" : "black"
        }}
      >
        ♥
      </button>
    </div>
  );
}
