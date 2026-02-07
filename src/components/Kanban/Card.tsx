import { useState } from "react";
import type { CardType } from "../../types";

export default function Card({
  card,
  onDelete
}: {
  card: CardType;
  onDelete: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(card.title);

  return (
    <div className="card">
      {editing ? (
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => setEditing(false)}
          autoFocus
        />
      ) : (
        <p onDoubleClick={() => setEditing(true)}>{title}</p>
      )}

      <button className="delete-btn" onClick={onDelete}>
        ✖
      </button>
    </div>
  );
}
