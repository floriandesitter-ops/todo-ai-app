export default function TaskList({ items, onRemove }) {
  if (items.length === 0) return <p>Aucune tâche pour l’instant.</p>;

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {items.map((t) => (
        <li
          key={t.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "8px 0",
            borderBottom: "1px solid #eee",
          }}
        >
          <span>{t.title}</span>
          <button onClick={() => onRemove(t.id)}>Supprimer</button>
        </li>
      ))}
    </ul>
  );
}
