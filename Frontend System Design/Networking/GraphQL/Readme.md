#### Requirments 

<!-- //* Structure -->
books{
    id: ID
    title: string
    publisher:
    author:{
        id: Id
        name : sting
        books: [books]
    }
}

- all the books
- all the authors
- all the books including the authors 
- all the authors including the books