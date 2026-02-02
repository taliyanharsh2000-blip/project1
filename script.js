let books = JSON.parse(localStorage.getItem("books")) || [];

function saveData() {
    localStorage.setItem("books", JSON.stringify(books));
}

function addBook() {
    let name = bookName.value.trim();
    let author = authorName.value.trim();

    if (!name) return alert("Enter book name");

    books.push({
        name,
        author,
        status: "Available",
        student: "",
        date: ""
    });

    bookName.value = "";
    authorName.value = "";
    saveData();
    displayBooks();
}

function issueBook() {
    let name = issueName.value.trim();
    let student = studentName.value.trim();

    let book = books.find(b => b.name === name && b.status === "Available");

    if (!book) return alert("Book not available");

    book.status = "Issued";
    book.student = student;
    book.date = new Date().toLocaleDateString();

    saveData();
    displayBooks();
}

function returnBook(index) {
    books[index].status = "Available";
    books[index].student = "";
    books[index].date = "";
    saveData();
    displayBooks();
}

function deleteBook(index) {
    books.splice(index, 1);
    saveData();
    displayBooks();
}

function displayBooks() {
    let search = searchBox.value.toLowerCase();
    let body = "";

    let issuedCount = 0;

    books.forEach((b, i) => {
                if (!b.name.toLowerCase().includes(search)) return;

                if (b.status === "Issued") issuedCount++;

                body += `
        <tr>
            <td>${b.name}</td>
            <td>${b.author}</td>
            <td class="${b.status==='Issued'?'issued':'available'}">
                ${b.status}
            </td>
            <td>${b.student}</td>
            <td>${b.date}</td>
            <td>
                ${b.status==='Issued' ?
                `<button onclick="returnBook(${i})">Return</button>` : ''}
                <button onclick="deleteBook(${i})">Delete</button>
            </td>
        </tr>`;
    });

    tableBody.innerHTML=body;

    total.innerText = books.length;
    issued.innerText = issuedCount;
    available.innerText = books.length - issuedCount;
}

displayBooks();function logout(){
    sessionStorage.clear();
    window.location="login.html";
}