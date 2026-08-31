// =====================================
// Library Fine Management System
// Faculty Dashboard
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Faculty Dashboard Loaded");

    const welcome = document.querySelector("header p");

    if (welcome) {
        welcome.innerHTML = "Welcome, Faculty Member";
    }

    updateFineCard();

});

// =====================================
// Logout
// =====================================

function logout() {

    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
        window.location.href = "index.html";
    }

}

// =====================================
// Faculty Fine Calculator
// Fine = ₹2 per late day
// =====================================

function calculateFine(daysLate) {

    if (daysLate <= 0) {
        return 0;
    }

    return daysLate * 2;

}

// =====================================
// Update Fine Card
// =====================================

function updateFineCard() {

    const lateDays = 4;

    const fine = calculateFine(lateDays);

    console.log("Pending Fine : ₹" + fine);

}

// =====================================
// Search Books
// =====================================

function searchBooks() {

    const input = document.getElementById("searchInput");

    if (!input) return;

    const filter = input.value.toLowerCase();

    const table = document.querySelector("table");

    if (!table) return;

    const rows = table.getElementsByTagName("tr");

    for (let i = 1; i < rows.length; i++) {

        const text = rows[i].textContent.toLowerCase();

        if (text.includes(filter)) {

            rows[i].style.display = "";

        } else {

            rows[i].style.display = "none";

        }

    }

}

// =====================================
// View Book Details
// =====================================

function viewBook(bookName) {

    alert("Book Selected: " + bookName);

}

// =====================================
// Return Book
// =====================================

function returnBook(bookName) {

    const confirmReturn = confirm(
        "Return \"" + bookName + "\"?"
    );

    if (confirmReturn) {

        alert("Return request submitted successfully.");

    }

}

// =====================================
// Refresh Dashboard
// =====================================

function refreshDashboard() {

    location.reload();

}

// =====================================
// Notification
// =====================================

function showNotification(message) {

    alert(message);

}

// Welcome Notification
showNotification("Welcome to the Faculty Dashboard!");