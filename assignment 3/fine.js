// =======================================
// Library Fine Management System
// fine.js
// =======================================

// Fine rates (₹ per day)
const FINE_RATE = {
    student: 5,
    faculty: 2
};

// ---------------------------------------
// Calculate late days
// ---------------------------------------
function calculateLateDays(dueDate, returnDate) {

    const due = new Date(dueDate);
    const returned = new Date(returnDate);

    const difference = returned - due;

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    return days > 0 ? days : 0;
}

// ---------------------------------------
// Calculate Fine
// ---------------------------------------
function calculateFine(userType, dueDate, returnDate) {

    const lateDays = calculateLateDays(dueDate, returnDate);

    const rate = FINE_RATE[userType] || 0;

    return {
        lateDays: lateDays,
        fine: lateDays * rate
    };

}

// ---------------------------------------
// Display Fine on Page
// ---------------------------------------
function displayFine(userType, dueDate, returnDate) {

    const result = calculateFine(
        userType,
        dueDate,
        returnDate
    );

    const lateDaysElement =
        document.getElementById("lateDays");

    const fineAmountElement =
        document.getElementById("fineAmount");

    if (lateDaysElement) {
        lateDaysElement.textContent =
            result.lateDays + " Day(s)";
    }

    if (fineAmountElement) {
        fineAmountElement.textContent =
            "₹" + result.fine;
    }

}

// ---------------------------------------
// Example Fine Records
// ---------------------------------------

const fineRecords = [

    {
        user: "Rahul Sharma",
        role: "student",
        dueDate: "2026-08-01",
        returnDate: "2026-08-06"
    },

    {
        user: "Priya Verma",
        role: "faculty",
        dueDate: "2026-08-05",
        returnDate: "2026-08-08"
    }

];

// ---------------------------------------
// Show Fine Report
// ---------------------------------------

function showFineReport() {

    console.log("===== Fine Report =====");

    fineRecords.forEach(function(record) {

        const result = calculateFine(
            record.role,
            record.dueDate,
            record.returnDate
        );

        console.log(
            "User : " + record.user
        );

        console.log(
            "Role : " + record.role
        );

        console.log(
            "Late Days : " + result.lateDays
        );

        console.log(
            "Fine : ₹" + result.fine
        );

        console.log("----------------------");

    });

}

// ---------------------------------------
// Total Fine
// ---------------------------------------

function totalFineCollected() {

    let total = 0;

    fineRecords.forEach(function(record) {

        total += calculateFine(
            record.role,
            record.dueDate,
            record.returnDate
        ).fine;

    });

    return total;

}

// ---------------------------------------
// Display Total Fine
// ---------------------------------------

function displayTotalFine() {

    const totalElement =
        document.getElementById("totalFine");

    if (totalElement) {

        totalElement.textContent =
            "₹" + totalFineCollected();

    }

}

// ---------------------------------------
// Run Demo
// ---------------------------------------

document.addEventListener("DOMContentLoaded", function() {

    showFineReport();

    displayTotalFine();

});