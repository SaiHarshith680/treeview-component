import React, { useState } from "react";

type TreeNode = {
  id: string;
  name: string;
  level?: string;
  children?: TreeNode[];
  isRoot?: boolean;
  hasMore?: boolean; // controls +
};

//
// 🎯 PRE-SET EXACT STRUCTURE (Collapsed)
//     A
//      ├─ B
//      │    └─ + (C, D, C)
//      └─ B
//

const initialTree: TreeNode = {
  id: "A",
  name: "A",
  level: "Level A",
  isRoot: true,
  hasMore: false,
  children: [
    {
      id: "B1",
      name: "B",
      level: "Level A",
      hasMore: true, // clicking + loads C, D, C under this B
      children: []
    },
    {
      id: "B2",
      name: "B",
      level: "Level A",
      hasMore: false,
      children: []
    }
  ]
};

//
// 🎯 MOCK API — loads EXACT children like screenshot
//
const loadKids = (parentId: string): Promise<TreeNode[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: "C1",
          name: "C",
          level: "Level A",
          hasMore: true,
          children: [
            {
              id: "D1",
              name: "D",
              level: "Level A",
              hasMore: false
            },
            {
              id: "C2",
              name: "C",
              level: "Level A",
              hasMore: false
            }
          ]
        },
        {
          id: "C3",
          name: "C",
          level: "Level A",
          hasMore: false
        }
      ]);
    }, 800);
  });
};

//
// 🎯 Node Renderer
//
const NodeView = ({
  node,
  depth,
  onLoad
}: {
  node: TreeNode;
  depth: number;
  onLoad: (id: string) => void;
}) => {
  return (
    <div style={{ marginLeft: depth === 0 ? 0 : 40, position: "relative" }}>
      {/* Vertical dotted line */}
      {depth > 0 && (
        <div
          style={{
            position: "absolute",
            left: -20,
            top: -10,
            bottom: 0,
            width: 2,
            borderLeft: "2px dashed #ccc"
          }}
        ></div>
      )}

      {/* Row */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: node.isRoot ? "#4da3ff" : "#8ee26b"
          }}
        ></div>

        <div style={{ fontSize: 18, fontWeight: 500 }}>{node.name}</div>
        <div style={{ color: "#777" }}>{node.level}</div>

        {node.hasMore && (
          <button
            style={{
              background: "#fff",
              border: "1px solid #ccc",
              padding: "4px 10px",
              borderRadius: 8,
              cursor: "pointer"
            }}
            onClick={() => onLoad(node.id)}
          >
            +
          </button>
        )}
      </div>

      {/* Children */}
      <div style={{ marginTop: 10 }}>
        {node.children?.map((child) => (
          <NodeView
            key={child.id}
            node={child}
            depth={depth + 1}
            onLoad={onLoad}
          />
        ))}
      </div>
    </div>
  );
};

//
// 🎯 MAIN TREE VIEW COMPONENT
//
const TreeView = () => {
  const [tree, setTree] = useState<TreeNode>(initialTree);

  // Expand children exactly like screenshot
  const loadChildren = async (id: string) => {
    const kids = await loadKids(id);

    const insert = (n: TreeNode): TreeNode => {
      if (n.id === id) {
        return { ...n, children: kids, hasMore: false };
      }
      return { ...n, children: n.children?.map(insert) };
    };

    setTree(insert(tree));
  };

  return (
    <div style={{ padding: 20 }}>
      <NodeView node={tree} depth={0} onLoad={loadChildren} />
    </div>
  );
};

export default TreeView;
