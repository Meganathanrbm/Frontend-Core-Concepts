import React, { useState } from "react";
import Comment from "./Comment";

const comments = [
  {
    id: 1,
    username: "philosopherKing",
    comment: "What even is reality if our senses can deceive us?",
    timestamp: "2 hours ago",
    upvotes: 54,
    replies: [
      {
        id: 2,
        username: "existential_coder",
        comment: "Reminds me of Descartes. 'I think, therefore I am.'",
        timestamp: "1 hour ago",
        upvotes: 32,
        replies: [
          {
            id: 3,
            username: "data_over_dogma",
            comment: "But even that could be a simulation.",
            timestamp: "50 mins ago",
            upvotes: 15,
            replies: [
              {
                id: 4,
                username: "byte_skeptic",
                comment: "Now you're sounding like Elon Musk. 🧠💥",
                timestamp: "45 mins ago",
                upvotes: 8,
                replies: [],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 5,
    username: "frontend_legend",
    comment: "This post needs more Tailwind 🔥",
    timestamp: "3 hours ago",
    upvotes: 120,
    replies: [
      {
        id: 6,
        username: "css_warrior",
        comment: "Flexbox is life. Grid is chaos.",
        timestamp: "2.5 hours ago",
        upvotes: 40,
        replies: [
          {
            id: 7,
            username: "semantic_sam",
            comment: "Just use both depending on context bro 🤓",
            timestamp: "2 hours ago",
            upvotes: 24,
            replies: [],
          },
        ],
      },
    ],
  },
  {
    id: 8,
    username: "quiet_reader",
    comment: "Following the thread, not contributing yet 😶",
    timestamp: "1 day ago",
    upvotes: 3,
    replies: [],
  },
];

const addVisibility = (comments) => {
  return comments.map((comment) => ({
    ...comment,
    visible: true,
    replies: addVisibility(comment.replies || []),
  }));
};
const NestedComponents = () => {
  const [listData, setListData] = useState(addVisibility(comments));
  return (
    <div className="flex justify-start p-12 flex-col h-full items-start">
      <h2>Nested comment</h2> <br />
      <div className="">
        {listData.map((comment) => (
          <Comment setListData={setListData} key={comment.id} data={comment} />
        ))}
      </div>
    </div>
  );
};

export default NestedComponents;
