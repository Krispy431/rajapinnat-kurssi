const book={
    bookArray:[
    {'id_book': 1, 'name': 'The Great Gatsby', 'author': 'F. Scott Fitzgerald', 'isbn': '978-0-7432-7356-5' },
    {'id_book': 2, 'name': 'To Kill a Mockingbird', 'author': 'Harper Lee', 'isbn': '978-0-06-112008-4' },
    {'id_book': 3, 'name': '1984', 'author': 'George Orwell', 'isbn': '978-0-452-28423-4' },
    ],
    getAllBooks: function() {
        console.log(this.bookArray);
    },
    getOneBook: function(x) {
        console.log(this.bookArray[x-1]); // x-1 so that the user can input the id_book as a parameter instead of array index
    },
    addBook: function(id_book, name, author, isbn) {
        this.bookArray.push({id_book:id_book, name:name, author:author, isbn:isbn});
    }
};

//Tests
console.log("Testing getAllBooks():");
book.getAllBooks();
console.log("Testing getOneBook():")
book.getOneBook(1); // Trying to get the book with id_book=1

console.log("Testing addBook():");
// Create a variable for the next id_book to be added for ease of use
let nextIDBook = book.bookArray.length + 1;
book.addBook(nextIDBook, 'Reapers Gale', 'Steven Erikson', '9780553813166');
console.log("Book added with the following information:");
book.getOneBook(nextIDBook);