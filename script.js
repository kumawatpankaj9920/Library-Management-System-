let books = [
    {name: "Rich Dad Poor Dad", author: "Robert Kiyosaki", status: "Available"},
    {name: "Wings of Fire", author: "A.P.J. Abdul Kalam", status: "Available"},
    {name: "Atomic Habits", author: "James Clear", status: "Available"},
    {name: "Think and Grow Rich", author: "Napoleon Hill", status: "Available"},
    {name: "Harry Potter", author: "J.K. Rowling", status: "Available"},
    {name: "The Power of Habit", author: "Charles Duhigg", status: "Available"},
    {name: "Ikigai", author: "Hector Garcia", status: "Available"},
    {name: "The 5 AM Club", author: "Robin Sharma", status: "Available"},
   
];

function displayBooks(list = books) {
    let output = "";

    list.forEach((book) => {
        let index = books.indexOf(book);

        output += `
        <tr>
            <td>${book.name}</td>
            <td>${book.author}</td>
            <td>${book.status}</td>
            <td>
                ${book.status === "Available"
                ? `<button class="issue" onclick="issueBook(${index})">Issue</button>`
                : `<button class="return" onclick="returnBook(${index})">Return</button>`}

                <button class="delete" onclick="deleteBook(${index})">Delete</button>
            </td>
        </tr>`;
    });

    document.getElementById("bookList").innerHTML = output;
    document.getElementById("totalBooks").innerText =
        "Total Books: " + books.length;
}

function addBook() {
    let name = document.getElementById("bookName").value.trim();
    let author = document.getElementById("authorName").value.trim();

    if (name === "" || author === "") {
        alert("Please enter book name and author name!");
        return;
    }

    books.push({
        name: name,
        author: author,
        status: "Available"
    });

    document.getElementById("bookName").value = "";
    document.getElementById("authorName").value = "";

    displayBooks();
}

function issueBook(index) {
    books[index].status = "Issued";
    displayBooks();
}

function returnBook(index) {
    books[index].status = "Available";
    displayBooks();
}

function deleteBook(index) {
    if (confirm("Are you sure you want to delete this book?")) {
        books.splice(index, 1);
        displayBooks();
    }
}

function searchBooks() {
    let search = document.getElementById("searchBox")
        .value.toLowerCase();

    let filteredBooks = books.filter(book =>
        book.name.toLowerCase().includes(search) ||
        book.author.toLowerCase().includes(search)
    );

    displayBooks(filteredBooks);
}

displayBooks();
