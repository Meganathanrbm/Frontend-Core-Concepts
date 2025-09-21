import React from "react";

const ChatMessage = ({ username, profilePic, message }) => {
  return (
    <div className="flex items-start mb-4 gap-2">
      <img
        src={profilePic}
        alt="profiel pic"
        className="h-8 w-8 shrink-0 rounded-full border border-gray-200"
      />

      <div className="flex-1">
        <span className="font-bold">{username}: </span>
        <span>{message}</span>
      </div>
    </div>
  );
};

export default ChatMessage;
