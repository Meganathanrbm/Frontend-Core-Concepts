import React, { useMemo } from "react";

const colors = [
  "text-red-500",
  "text-blue-500",
  "text-green-500",
  "text-yellow-500",
  "text-purple-500",
  "text-pink-500",
  "text-orange-500",
  "text-violet-500",
  "text-amber-800",
];

const toggleVisibility = (coments, id) => {
  return coments?.map((comment) => {
    if (comment.id === id) {
      return { ...comment, visible: !comment.visible };
    }
    return {
      ...comment,
      replies: toggleVisibility(comment.replies || [], id),
    };
  });
};

const Comment = ({ data, setListData }) => {
  const handleClick = (value) => {
    setListData((prev) => toggleVisibility(prev, value.id));
  };
  const randomColor = useMemo(() => {
    return colors[Math.floor(Math.random() * colors.length)];
  }, [data.id]);
  return (
    <div className="flex flex-col  ">
      <button
        onClick={() => handleClick(data)}
        className={`block font-bold cursor-pointer ${randomColor} p-2 my-2 rounded-sm border `}
      >
        {data.username}
      </button>
      <div className="border-l-2 border-black">
        <p className="block p-1">{data.comment}</p>
        <div className="pl-6">
          {data?.visible &&
            data?.replies?.map((replyComment, i) => (
              <Comment key={i} setListData={setListData} data={replyComment} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default Comment;
