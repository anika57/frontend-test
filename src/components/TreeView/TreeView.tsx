import { useState } from "react";
import type { TreeNodeType } from "../../types";
import TreeNode from "./TreeNode";

const mockData: TreeNodeType[] = [
  { id: "1", name: "A", hasChildren: true },
  { id: "2", name: "B", hasChildren: true }
];

export default function TreeView() {
  const [tree] = useState<TreeNodeType[]>(mockData);

  return (
    <div className="tree-container">
      {tree.map((node) => (
        <TreeNode key={node.id} node={node} />
      ))}
    </div>
  );
}
