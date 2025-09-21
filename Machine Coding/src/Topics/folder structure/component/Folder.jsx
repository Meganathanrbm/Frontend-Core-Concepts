import React, { useEffect, useRef, useState } from "react";
import { FileIcon, FolderIcon } from "../assets/file";

const Folder = ({ data, hanldeInset, hadleDelete }) => {
  const [expand, setExpand] = useState(false);
  const [showInput, setShowInput] = useState({
    isFolder: null,
    visible: false,
  });
  const inputRef = useRef(null);
  const handleNewFolder = (e, type) => {
    e.stopPropagation();
    setExpand(true);
    setShowInput({ isFolder: type, visible: true });
  };
  const handleDeleteNode = (e) => {
    e.stopPropagation();
    console.log("delete", data.id);
    hadleDelete(data.id);
  };
  const handleCreate = (e) => {
    if (e.key == "Enter" && inputRef.current.value) {
      const newNode = {
        id: new Date().getTime(),
        name: inputRef.current.value,
        isFolder: showInput.isFolder,
        ...(showInput.isFolder ? { items: [] } : {}),
      };
      hanldeInset(data.id, newNode);
      setShowInput({ ...showInput, visible: false });
    }
  };
  useEffect(() => {
    function handleClickOutside(e) {
      if (inputRef.current && !inputRef.current.contains(e.target)) {
        setShowInput({ ...showInput, visible: false });
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showInput.visible]);
  if (!data) return;
  if (data.isFolder) {
    return (
      <div className="p-1">
        <div
          onClick={() => setExpand((prev) => !prev)}
          className="flex px-2 gap-2 justify-start  items-center cursor-pointer w-[400px] bg-amber-100"
        >
          <FolderIcon width={20} height={20} />
          <span>{data.name}</span>

          <div className="ml-auto flex p-1 gap-2">
            <button
              onClick={(e) => handleNewFolder(e, true)}
              className="p-1 px-2 text-sm cursor-pointer border border-gray-400 bg-gray-100"
            >
              +Folder
            </button>
            <button
              onClick={(e) => handleNewFolder(e, false)}
              className="p-1 px-2 text-sm cursor-pointer border border-gray-400 bg-gray-100"
            >
              +File
            </button>
            <button
              onClick={(e) => handleDeleteNode(e)}
              className="p-1 px-2 text-sm cursor-pointer border border-gray-400 bg-gray-100"
            >
              -Delete
            </button>
          </div>
        </div>
        <div className={`${!expand ? "hidden" : "block"} pl-2`}>
          {showInput.visible && (
            <input
              autoFocus
              ref={inputRef}
              onKeyDown={(e) => handleCreate(e)}
              className="p-1 max-w-[400px] border border-black"
              type="text"
            />
          )}
          {data.items.length > 0 &&
            data?.items.map((item) => (
              <Folder
                hadleDelete={hadleDelete}
                hanldeInset={hanldeInset}
                key={item.id}
                data={item}
              />
            ))}
        </div>
      </div>
    );
  } else {
    return (
      <div className="flex p-1 gap-2 justify-start w-[400px] items-center cursor-pointer">
        <FileIcon width={20} height={20} />
        <span>{data?.name}</span>
        <button
          onClick={(e) => handleDeleteNode(e)}
          className="p-1 px-2 text-sm ml-auto cursor-pointer border border-gray-400 bg-gray-100"
        >
          -Delete
        </button>
      </div>
    );
  }
};

export default Folder;
