// const data = {
//   author: "briandagamenerd",
//   nsfw: false,
//   postLink: "https://redd.it/1mf5il7",
//   preview: (3)[
//     ("https://preview.redd.it/rhooaf4pjggf1.png?width=10…o=webp&s=d06a96465878ae9e90a1efe15eb25dabec46132b",
//     "https://preview.redd.it/rhooaf4pjggf1.png?width=21…o=webp&s=2fbe538b2385f5aca298867cdb1e4f972ed70f7d",
//     "https://preview.redd.it/rhooaf4pjggf1.png?width=32…o=webp&s=8f5a76b3012b36aa85bd5751fb4be46c59cae7d8")
//   ],
//   spoiler: false,
//   subreddit: "memes",
//   title: "Gotta be one of the worst superpowers",
//   ups: 11250,
//   url: "https://i.redd.it/rhooaf4pjggf1.png",
// };

// import React from "react";

function CardWraper({ data }) {
  return (
    <div className="w-[300px] flex flex-col border-2 rounded-xl border-gray-500 items-center my-4 h-[280px] ">
      <img
        className="h-[200px] mx-auto  w-[250px] object-cover"
        src={data.url}
        alt={data.title}
      />
      <p>{data.title}</p>
    </div>
  );
}

export default CardWraper;
