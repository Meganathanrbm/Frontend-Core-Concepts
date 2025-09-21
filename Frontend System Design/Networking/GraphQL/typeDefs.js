export const typeDefs = `#graphql
    type Author{
        id: ID!
        name: String!
        books:[Book]
    }
    type Book{
        id: ID!
        title: String!
        publishedYear: Int
        author:Author
    }

    # to fetch or get the data
    type Query{
        authors: [Author] 
        books: [Book]
    }

    # to update the data
    type Mutation{
        addBook(title: String!, publishedYear: Int, author: AuthorInput!): Book!
    }
    input AuthorInput {
        id: ID!
        name: String!
    }
`;
