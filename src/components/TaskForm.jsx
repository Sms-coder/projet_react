import { useState } from "react";

export default function TaskForm({ addTask }) {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (!input.trim()) return;

    addTask({
      id: Date.now(),
      text: input,
    });

    setInput("");
  };

  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Écris une tâche..."
      />

      <button onClick={handleAdd}>Ajouter</button>
    </div>
  );
}