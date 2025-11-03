import { useState } from "react";

export const LiveInput = () => {
  const [value, setValue] = useState("");

  return (
    <div>
      <input
        placeholder="Escribe y observa"
        onChange={(e) => setValue(e.target.value)}
        style={{ padding: "8px" }}
      />
      <p>Lo que escribes: {value}</p>
    </div>
  );
};
