import { useState } from "react";

export const BasicForm = () => {
  const [text, setText] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    alert(`Formulario enviado: ${text}`);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Escribe tu mensaje"
        onChange={(e) => setText(e.target.value)}
        value={text}
        style={{ padding: "8px" }}
      />
      <button style={{ marginLeft: "12px" }}>Sent</button>
    </form>
  );
};
