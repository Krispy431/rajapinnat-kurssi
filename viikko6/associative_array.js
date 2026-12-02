// Associative array
const bookArray=[
    {'id_book': 1, 'name': 'The Great Gatsby', 'author': 'F. Scott Fitzgerald', 'isbn': '978-0-7432-7356-5' },
    {'id_book': 2, 'name': 'To Kill a Mockingbird', 'author': 'Harper Lee', 'isbn': '978-0-06-112008-4' },
    {'id_book': 3, 'name': '1984', 'author': 'George Orwell', 'isbn': '978-0-452-28423-4' }
]

// Tietotyyppi
console.log("The type of bookArray is:");
console.log(typeof bookArray); // Prints: "object"

// Sisältö
console.log("Printing all the books:");
console.log(bookArray); // Prints the entire array of book objects

// Ensimmäinen rivi
console.log("Printing the first book in the array:");
console.log(bookArray[0]); // Prints the first book object

// Ensimmäisen kirjan nimi
console.log("Printing the name of the first book:");
console.log(bookArray[0].name);

// Arrayn rivien määrä
console.log("Printing the number of rows in the array:");
console.log(bookArray.length);

// Kaikkien kirjojen nimet
console.log("Printing the names of all books:");
allNames();

// Use a loop within a function to get the name member for each row
function allNames() {
    let num = bookArray.length;
    for (let i = 0; i < num; i++) {
        console.log(bookArray[i].name);
    }
};