import React, { useState } from "react";
import explorer from "./data/data";
import Folder from "./component/Folder";
import useTraverseHook from "./hook/use-traverse-hook";

// create a single of folder structure and make it recurve - check the recursive calls
// use the deapth-first-search for create a folder/file
// keep the state top level to mutate and changes apply to childrens
// 1. first create a single level folder structure
// 2. then nested into deep recureve call
// 3. then onlclick show and hide the items - use e.stopPropagation to stop event propagations 
// 4. then create file/folder
// 5. then delete file/folder


const FolderStructure = () => {
  const [explorerData, setExplorerData] = useState(explorer);
  const { insertNode, deleteNode } = useTraverseHook();
  function hanldeInset(id, newNode) {
    const newTree = insertNode(explorerData, id, newNode);
    setExplorerData(newTree);
  }
  function hadleDelete(id) {
    const newTree = deleteNode(explorerData, id);
    if (explorerData.id === id) setExplorerData({});
    setExplorerData(newTree);
  }
  return (
    <div className="p-20">
      <h2>Folder Structure</h2>
      <div className="">
        <Folder
          hanldeInset={hanldeInset}
          hadleDelete={hadleDelete}
          data={explorerData}
        />
      </div>
    </div>
  );
};

export default FolderStructure;
