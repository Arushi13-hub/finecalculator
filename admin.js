// ==============================
// Library Fine Management System
// Admin Dashboard
// ==============================

// Welcome Message
document.addEventListener("DOMContentLoaded", function () {

    console.log("Admin Dashboard Loaded");

    const heading = document.querySelector("header p");

    if (heading) {
        heading.innerHTML = "Welcome, Administrator";
    }

});

// ==============================
// Logout
// ==============================

function logout() {

    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {

        window.location.href = "index.html";

    }

}

// ==============================
// Search Books
// ==============================

function searchBook() {

    const input = document.getElementById("searchInput");

    if (!input) return;

    const filter = input.value.toLowerCase();

    const table = document.querySelector("table");

    const rows = table.getElementsByTagName("tr");

    for (let i = 1; i < rows.length; i++) {

        const text = rows[i].innerText.toLowerCase();

        rows[i].style.display =
            text.includes(filter) ? "" : "none";

    }

}

// ==============================
// Delete Book
// ==============================

function deleteBook(button) {

    const row = button.parentElement.parentElement;

    const answer = confirm("Delete this book?");

    if (answer) {

        row.remove();

        alert("Book deleted successfully.");

    }

}

// ==============================
// Edit Book
// ==============================

function editBook(button) {

    const row = button.parentElement.parentElement;

    const bookName = row.cells[1];

    const author = row.cells[2];

    const newBook = prompt("Book Name", bookName.innerText);

    const newAuthor = prompt("Author Name", author.innerText);

    if (newBook !== null && newBook !== "") {

        bookName.innerText = newBook;

    }

    if (newAuthor !== null && newAuthor !== "") {

        author.innerText = newAuthor;

    }

}

// ==============================
// Add New Book
// ==============================

function addBook() {

    const id = prompt("Enter Book ID");

    const name = prompt("Enter Book Name");

    const author = prompt("Enter Author Name");

    if (!id || !name || !author) {

        alert("All fields are required.");

        return;

    }

    const table = document.querySelector("tbody");

    const row = table.insertRow();

    row.innerHTML = `

        <td>${id}</td>
        <td>${name}</td>
        <td>${author}</td>
        <td>Available</td>

        <td>

        <button onclick="editBook(this)">Edit</button>

        <button onclick="deleteBook(this)">Delete</button>

        </td>

    `;

}

// ==============================
// Fine Calculator
// ==============================

function calculateFine(daysLate, userType) {

    let finePerDay = 0;

    if (userType === "student") {

        finePerDay = 5;

    }

    else if (userType === "faculty") {

        finePerDay = 2;

    }

    return daysLate * finePerDay;

}

// Example

console.log(
    "Student Fine = ₹" +
    calculateFine(4, "student")
);

console.log(
    "Faculty Fine = ₹" +
    calculateFine(4, "faculty")
);

// ==============================
// Dashboard Counters
// ==============================

function showStatistics() {

    console.log("Dashboard Ready");

}

showStatistics();