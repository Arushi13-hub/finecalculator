// Library Fine Management System Login

document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const userType = document.getElementById("userType").value;
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();

        if (userType === "") {
            alert("Please select a user type.");
            return;
        }

        if (username === "") {
            alert("Please enter your username.");
            return;
        }

        if (password === "") {
            alert("Please enter your password.");
            return;
        }

        // Demo credentials

        if (
            userType === "admin" &&
            username === "admin" &&
            password === "admin123"
        ) {
            alert("Welcome Admin!");
            window.location.href = "admin.html";
        }

        else if (
            userType === "student" &&
            username === "student" &&
            password === "student123"
        ) {
            alert("Welcome Student!");
            window.location.href = "student.html";
        }

        else if (
            userType === "faculty" &&
            username === "faculty" &&
            password === "faculty123"
        ) {
            alert("Welcome Faculty!");
            window.location.href = "faculty.html";
        }

        else {
            alert("Invalid username or password.");
        }

    });

});