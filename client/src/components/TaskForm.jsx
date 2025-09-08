import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const clean = title.trim();
    if (!clean) return;          // évite les titres vides
    onAdd(clean);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8, margin: "16px 0" }}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nouvelle tâche..."
        style={{ flex: 1, padding: 8 }}
      />
      <button type="submit" style={{ padding: "8px 12px" }}>Ajouter</button>
    </form>
  );
}
