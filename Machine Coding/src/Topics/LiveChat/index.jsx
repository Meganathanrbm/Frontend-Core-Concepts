import React from "react";
import ChatMessage from "./ChatMessage";
import { useState } from "react";
import { useEffect } from "react";

const dataa = [
  {
    id: 2,
    username: "jessica23",
    message: "Just finished my project!",
    profilePic: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    id: 3,
    username: "samuel89",
    message: "Anyone up for a game later?",
    profilePic: "https://randomuser.me/api/portraits/men/34.jpg",
  },
  {
    id: 4,
    username: "alice_w",
    message: "Loving this new app.",
    profilePic: "https://randomuser.me/api/portraits/women/12.jpg",
  },
  {
    id: 5,
    username: "john_doe",
    message: "Good morning everyone!",
    profilePic: "https://randomuser.me/api/portraits/men/90.jpg",
  },
  {
    id: 6,
    username: "maria_87",
    message: "Coffee time ☕️",
    profilePic: "https://randomuser.me/api/portraits/women/48.jpg",
  },
  {
    id: 7,
    username: "alex_b",
    message: "Check out this cool article.",
    profilePic: "https://randomuser.me/api/portraits/men/55.jpg",
  },
  {
    id: 8,
    username: "linda_p",
    message: "Happy Friday folks!",
    profilePic: "https://randomuser.me/api/portraits/women/7.jpg",
  },
  {
    id: 9,
    username: "michael_s",
    message: "Working on a new feature.",
    profilePic: "https://randomuser.me/api/portraits/men/22.jpg",
  },
  {
    id: 10,
    username: "emily_r",
    message: "Can't wait for the weekend!",
    profilePic: "https://randomuser.me/api/portraits/women/36.jpg",
  },
];

const LiveChat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const fetchMessages = () => {
    setMessages((prev) => {
      let newMessage = [dataa[Math.floor(Math.random() * 8)], ...prev];
      newMessage = newMessage.splice(0, 5);
      return newMessage;
    });
  };
  useEffect(() => {
    const timer = setInterval(() => {
      fetchMessages(messages);
    }, 1000);

    return () => clearInterval(timer);
  }, []);
  const handleSendMessage = () => {
    const data = {
      id: 1,
      username: "meganatan",
      message: input,
      profilePic: "https://randomuser.me/api/portraits/men/75.jpg",
    };
    // fetchMessages(data);
    setMessages((prev) => [data, ...prev]);
    setInput("");
  };
  return (
    <div className="flex flex-col justify-center items-center p-6">
      Live Chat
      <div className="rounded-md  border border-y-gray-500 bg-blue-50  h-auto w-[400px]">
        <div className="overflow-y-scroll flex flex-col-reverse p-4 h-[550px]">
          {messages.map((item, i) => (
            <ChatMessage key={i} {...item} />
          ))}
        </div>
        <div className="flex p-4 border-t border-gray-950 relative justify-center items-center overflow-hidden">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            className="p-2 border w-full h-full rounded-md border-gray-500"
          />
          <button
            onClick={handleSendMessage}
            className="absolute right-0  cursor-pointer p-2 bg-blue-500 rounded-md"
          >
            send
          </button>
        </div>
      </div>
    </div>
  );
};

export default LiveChat;
