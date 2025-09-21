import React, { useEffect, useRef, useState } from "react";

const MultiSelectContainer = () => {
  const [search, setSearch] = useState("");
  const [suggestionList, setSuggestionList] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [selectedUserSet, setSelectedUserSet] = useState(new Set([]));
  const inputRef = useRef(null);
  const fetchUser = async () => {
    if (search.trim() === "") {
      setSuggestionList([]);
      return;
    }
    await fetch(`https://dummyjson.com/users/search?q=${search}`)
      .then((res) => res.json())
      .then((data) => setSuggestionList(data.users));
  };
  const handleRemove = (user) => {
    const newSelectedUsers = selectedUsers.filter(
      (oldUser) => oldUser.id != user.id
    );

    setSelectedUsers(newSelectedUsers);
    setSelectedUserSet((prev) => {
      let curr = prev;
      curr.delete(user.id);
      return curr;
    });
  };
  const handleKeyDown = (e) => {
    if (e.key == "Backspace" && search == "") {
      const user = selectedUsers.pop();
      setSelectedUsers((prev) => {
        let curr = [...prev];
        if (curr.length >= 1) {
          curr.pop();
        }
        return curr;
      });
      setSelectedUserSet((prev) => {
        let curr = prev;
        curr.delete(user.id);
        return curr;
      });
    }
  };
  const handleSelectUser = (user) => {
    setSelectedUsers((prev) => {
      if (prev.find((it) => it.id == user.id)) {
        return prev;
      }
      return [...prev, user];
    });
    setSearch("");
    setSuggestionList([]);
    setSelectedUserSet(new Set([...selectedUserSet, user.id]));
    inputRef.current.focus();
  };
  useEffect(() => {
    fetchUser();
  }, [search]);
  return (
    <div className="p-4 flex flex-col mx-auto max-w-2xl items-center justify-center">
      <h2>Multi Select</h2>
      <div className="my-4 border p-4 border-gray-500 items-center rounded-xl gap-2 overflow-hidden w-full flex flex-wrap">
        {selectedUsers?.map((user) => (
          <Pill key={user?.id} user={user} handleRemove={handleRemove} />
        ))}
        <div className="">
          <input
            ref={inputRef}
            type="text"
            value={search}
            onKeyDown={(e) => handleKeyDown(e)}
            placeholder="Search Users"
            onChange={(e) => setSearch(e.target.value)}
            className="inline outline-0 border-0 p-2"
          />
        </div>
      </div>
      {/* suggestions */}
      <ul className="w-full">
        {suggestionList?.map(
          (user) =>
            !selectedUserSet.has(user?.id) && (
              <SuggestionItem
                key={user?.id}
                user={user}
                handleSelectUser={handleSelectUser}
              />
            )
        )}
      </ul>
    </div>
  );
};

export default MultiSelectContainer;

const SuggestionItem = ({ user, handleSelectUser }) => {
  return (
    <li
      onClick={() => handleSelectUser(user)}
      className="flex hover:bg-blue-200 hover:cursor-pointer gap-4 items-center my-2 bg-slate-200 rounded-md"
    >
      <img
        src={user?.image}
        className="h-12 w-12 rounded-full"
        alt={user?.username}
      />
      <p>{user?.username}</p>
    </li>
  );
};

const Pill = ({ user, handleRemove }) => {
  return (
    <p
      className="py-1 px-2 items-center justify-center text-center text-slate-200 rounded-lg inline-block bg-gray-500"
      key={user.id}
    >
      {user?.username}
      <span
        onClick={() => handleRemove(user)}
        className="text-black pl-4 cursor-pointer"
      >
        &times;
      </span>
    </p>
  );
};
