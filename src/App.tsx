import TreeView from "./components/TreeView/TreeView";
import KanbanBoard from "./components/Kanban/KanbanBoard";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Tree View Component</h2>
      <TreeView />

      <hr style={{ margin: "40px 0" }} />

      <h2>Kanban Board</h2>
      <KanbanBoard />
    </div>
  );
}
