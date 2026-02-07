import { useState } from "react";
import type { ColumnType } from "../../types";
import Column from "./Column";

const initialData: ColumnType[] = [
  { id: "todo", title: "Todo", cards: [] },
  { id: "progress", title: "In Progress", cards: [] },
  { id: "done", title: "Done", cards: [] }
];

export default function KanbanBoard() {
  const [columns, setColumns] = useState(initialData);

  return (
    <div className="kanban-board">
      {columns.map((col) => (
        <Column
          key={col.id}
          column={col}
          columns={columns}
          setColumns={setColumns}
        />
      ))}
    </div>
  );
}
