import type { ColumnType } from "../../types";
import Card from "./Card";

interface Props {
  column: ColumnType;
  columns: ColumnType[];
  setColumns: (c: ColumnType[]) => void;
}

export default function Column({ column, columns, setColumns }: Props) {
  function addCard() {
    const title = prompt("Enter card title");
    if (!title) return;

    const updated = columns.map((c) =>
      c.id === column.id
        ? { ...c, cards: [...c.cards, { id: Date.now().toString(), title }] }
        : c
    );

    setColumns(updated);
  }

  function deleteCard(cardId: string) {
    setColumns(
      columns.map((c) =>
        c.id === column.id
          ? { ...c, cards: c.cards.filter((x) => x.id !== cardId) }
          : c
      )
    );
  }

  return (
    <div className={`column ${column.id}`}>
      <h3>{column.title}</h3>

      <button className="add-card-btn" onClick={addCard}>
        + Add Card
      </button>

      {column.cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          onDelete={() => deleteCard(card.id)}
        />
      ))}
    </div>
  );
}
