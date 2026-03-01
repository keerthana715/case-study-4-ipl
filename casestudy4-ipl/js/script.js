// =====================
// PLAYER SEARCH & FILTER
// =====================

function searchPlayers() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.getElementsByClassName("player-card");

    for (let i = 0; i < cards.length; i++) {
        let name = cards[i].innerText.toLowerCase();
        if (name.includes(input)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}

function filterRole(role) {
    let cards = document.getElementsByClassName("player-card");

    for (let i = 0; i < cards.length; i++) {
        if (role === "All") {
            cards[i].style.display = "block";
        } else if (cards[i].innerText.includes(role)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}

// =====================
// CONTACT FORM VALIDATION
// =====================

function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("All fields are required!");
        return false;
    }

    if (!email.includes("@")) {
        alert("Enter valid email!");
        return false;
    }

    alert("Message sent successfully!");
    return true;
}

// =====================
// POINTS TABLE SORT
// =====================

function sortTable() {
    let table = document.getElementById("pointsTable");
    let rows = Array.from(table.rows).slice(1);

    rows.sort((a, b) => {
        return b.cells[3].innerText - a.cells[3].innerText;
    });

    rows.forEach(row => table.appendChild(row));
}