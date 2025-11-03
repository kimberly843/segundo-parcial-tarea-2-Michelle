import { useState } from "react";

export const CounterCalc = () => {
  const [result, setResult] = useState(0);

  return (
    <div>
      <p>Resultado: {result}</p>
      <button onClick={() => setResult(result + 3)}>Sumar 3</button>
      <button onClick={() => setResult(result - 2)} style={{ marginLeft: "10px" }}>
        Restar 2
      </button>
    </div>
  );
};
