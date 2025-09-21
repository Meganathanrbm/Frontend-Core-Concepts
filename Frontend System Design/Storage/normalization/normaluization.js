const state = {
  users: [
    {
      id: 1,
      name: "Alice",
      posts: [
        {
          id: 101,
          title: "Post 1",
          comments: [{ id: 201, text: "Comment 1" }],
        },
      ],
    },
    {
      id: 2,
      name: "Bob",
      posts: [
        {
          id: 102,
          title: "Post 2",
          comments: [{ id: 202, text: "Comment 2" }],
        },
      ],
    },
  ],
  tags: [
    { id: 301, name: "Tech", posts: [{ id: 101 }, { id: 102 }] },
    { id: 302, name: "Travel", posts: [{ id: 102 }] },
  ],
};

const state2 = {
  users: {
    byIds: {
      1: {
        id: 1,
        name: "Alice",
      },
      2: {
        id: 2,
        name: "Bob",
      },
    },
  },
  posts: {
    byIds: {
      1: {
        id: 101,
        title: "Post 1",
      },
      2: {
        id: 102,
        title: "Post 2",
      },
    },
  },
  comments: {
    byIds: {
      1: { id: 201, text: "Comment 1" },
      2: { id: 202, text: "Comment 2" },
    },
  },
};
