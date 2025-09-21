const data = {
  authors: [
    {
      id: 1,
      name: "Meganathan",
      bookIds: [1, 2],
    },
    {
      id: 2,
      name: "Vicky",
      bookIds: [3],
    },
  ],
  books: [
    {
      id: 1,
      title: "Frontend System Design",
      publishedYear: 2025,
      authorId: 1,
    },
    {
      id: 2,
      title: " System ",
      publishedYear: 2025,
      authorId: 1,
    },
    {
      id: 3,
      title: " Design ",
      publishedYear: 2025,
      authorId: 2,
    },
  ],
};

export const resolvers = {
  Query: {
    authors: () => data.authors,
    books: () => data.books,
  },
  Author: {
    books: (parent) => {
      return data.books.filter((book) => book.authorId === parent.id);
    },
  },
  Book: {
    author: (parent) => {
      return data.authors.find((author) => author.id === parent.id);
    },
  },
  Mutation: {
    addBook: (parent, args, context, info) => {
      const newBook = { ...args, id: data.books.length + 1 };
      data.books.push(newBook);
      return newBook;
    },
  },
};
