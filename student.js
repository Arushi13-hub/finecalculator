// ===============================
// Student Dashboard
// Library Fine Management System
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Student Dashboard Loaded");

    const welcome = document.querySelector("header p");

    if (welcome) {
        welcome.innerHTML = "Welcome, Student";
    }

    displayFine();

});

// ===============================
// Logout
// ===============================

function logout() {

    if (confirm("Do you want to logout?")) {

        window.location.href = "index.html";

    }

}

// ===============================
// Fine Calculator
// Student Fine = ₹5 per day
// ===============================

function calculateFine(daysLate) {

    if (daysLate <= 0) {

        return 0;

    }

    return daysLate * 5;

}

// ===============================
// Display Fine
// ===============================

function displayFine() {

    const lateDays = 5;

    const fine = calculateFine(lateDays);

    console.log("Fine Amount : ₹" + fine);

}

// ===============================
// Search Books
// ===============================

function searchBooks() {

    const input = document.getElementById("searchInput");

    if (!input) return;

    const filter = input.value.toLowerCase();

    const table = document.querySelector("table");

    const rows = table.getElementsByTagName("tr");

    for (let i = 1; i < rows.length; i++) {

        const text = rows[i].textContent.toLowerCase();

        if (text.indexOf(filter) > -1) {

            rows[i].style.display = "";

        } else {

            rows[i].style.display = "none";

        }

    }

}

// ===============================
// Book Details
// ===============================

function viewBook(bookName) {

    alert("Book Selected : " + bookName);

}

// ===============================
// Return Request
// ===============================

function requestReturn(bookName) {

    alert(bookName + " return request submitted successfully.");

}

// ===============================
// Refresh Dashboard
// ===============================

function refreshDashboard() {

    location.reload();

}

// ===============================
// Notification
// ===============================

function showNotification(message) {

    alert(message);

}

// Example
showNotification("Welcome to Library Fine Management System");