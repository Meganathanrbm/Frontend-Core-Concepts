import React from "react";

const useTraverseHook = () => {
  // tree traversal
  function insertNode(root, targetElementId, newElement) {
    if (root.id === targetElementId && newElement && root.isFolder) {
      root.items.unshift(newElement);
      return root;
    }
    return {
      ...root,
      items: root.items?.map((item) => {
        return insertNode(item, targetElementId, newElement);
      }),
    };
  }
  function deleteNode(root, id) {
    if (root.id === id) {
      return null;
    }
    return {
      ...root,
      items: root.items
        .map((item) => deleteNode(item, id))
        .filter((item) => item != null),
    };
  }
  function updateNode() {}

  return { insertNode, deleteNode, updateNode };
};

export default useTraverseHook;
