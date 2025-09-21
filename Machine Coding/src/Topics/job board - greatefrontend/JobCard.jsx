const JobCard = ({ data }) => {
  return (
    <div
      role="listitem"
      className="border-1 bg-white border-gray-400 p-4 max-w-xl rounded-md"
    >
      <h4 className="text-wrap mb-2 font-semibold text-xl text-black">
        <a
          className={`${data?.url ? "cursor-pointer" : "cusur-default"}`}
          href={data?.url ? data.url : "inactiveLink"}
          target="_blank"
          rel="noopener noreferrer"
        >
          {" "}
          {data?.title}
        </a>
      </h4>
      <div>
        <span>By {data?.by}</span> .{" "}
        <time>
          {new Date(data?.time).toLocaleDateString()},{" "}
          {new Date(data?.time).toLocaleTimeString("en", {
            hour: "numeric",
            minute: "numeric",
            hour12: true,
          })}
        </time>
      </div>
    </div>
  );
};

export default JobCard;
