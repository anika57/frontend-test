import { useState } from "react";
import type { TreeNodeType } from "../../types";

interface Props {
  node: TreeNodeType;
}

export default function TreeNode({ node }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [children, setChildren] = useState<TreeNodeType[]>([]);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(node.name);

  function loadChildren() {
    setTimeout(() => {
      setChildren([
        { id: Math.random().toString(), name: "Child A" },
        { id: Math.random().toString(), name: "Child B" }
      ]);
    }, 500);
  }

  function toggle() {
    if (!expanded && node.hasChildren && children.length === 0) {
      loadChildren();
    }
    setExpanded(!expanded);
  }

  function addChild() {
    setChildren([
      ...children,
      { id: Math.random().toString(), name: "New Node" }
    ]);
    setExpanded(true);
  }

  return (
    <div className="tree-node">
      <div className="tree-row">
        <span
          className={`expand-btn ${node.id === "1" ? "root-btn" : ""}`}
          onClick={toggle}
        >
          {node.hasChildren ? (expanded ? "−" : "+") : "•"}
        </span>

        {editing ? (
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => setEditing(false)}
            autoFocus
          />
        ) : (
          <span
            className="node-label"
            onDoubleClick={() => setEditing(true)}
          >
            {name}
          </span>
        )}

        <button className="add-btn" onClick={addChild}>
          +
        </button>
      </div>

      {expanded &&
        children.map((child) => (
          <TreeNode key={child.id} node={child} />
        ))}
    </div>
  );
}
