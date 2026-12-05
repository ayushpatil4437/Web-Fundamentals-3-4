// Show a message in the banner at the top
function showMessage(messageText) {
    document.getElementById("message").textContent = messageText;
}

// Mobile menu open and close button
var menuButton = document.getElementById("menu-toggle");
var navLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", function() {
    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
        menuButton.textContent = "✕";
    } else {
        menuButton.textContent = "☰";
    }
});

// Create the chessboard squares and place a few pieces
var board = document.getElementById("chessboard");
var boardStatus = document.getElementById("board-status");

var pieces = [
    ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
    ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
    ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"]
];

var selectedSquare = null;

for (var row = 0; row < 8; row++) {
    for (var col = 0; col < 8; col++) {
        var square = document.createElement("div");
        square.classList.add("square");

        // Alternate light and dark square colours
        if ((row + col) % 2 == 0) {
            square.classList.add("light");
        } else {
            square.classList.add("dark");
        }

        // Add the chess piece inside the square.
        var piece = pieces[row][col];
        if (piece != "") {
            var pieceSpan = document.createElement("span");
            pieceSpan.textContent = piece;

            // White pieces in white and black pieces in black.
            if (row >= 6) {
                pieceSpan.classList.add("white-piece");
            } else {
                pieceSpan.classList.add("black-piece");
            }

            square.appendChild(pieceSpan);
        }

        // Convert row and column numbers into chessboard coordinates
        var file = String.fromCharCode(97 + col);
        var rank = 8 - row;
        square.dataset.position = file + rank;

        square.addEventListener("click", function() {
            if (selectedSquare != null) {
                selectedSquare.classList.remove("selected");
            }

            this.classList.add("selected");
            selectedSquare = this;

            boardStatus.textContent = "You selected square " + this.dataset.position + ".";
            showMessage("Chessboard: square " + this.dataset.position + " is selected.");
        });

        board.appendChild(square);
    }
}

// Main buttons show simple messages for this project
document.getElementById("play-now-btn").addEventListener("click", function() {
    showMessage("Play Now selected! A real game would start here.");
    alert("Welcome! Your chess game is ready to begin.");
});

document.getElementById("login-btn").addEventListener("click", function() {
    showMessage("Login selected. Login functionality can be added in a future version.");
    alert("Login button clicked!");
});

document.getElementById("signup-btn").addEventListener("click", function() {
    showMessage("Sign Up selected. Create an account to join the chess community.");
    alert("Sign Up button clicked!");
});

document.getElementById("get-started-btn").addEventListener("click", function() {
    showMessage("Get Started selected! Thanks for joining Chess Knight.");
    alert("Let's get started with chess!");
});

// All four feature buttons use click event
var featureButtons = document.querySelectorAll(".feature-btn");

for (var i = 0; i < featureButtons.length; i++) {
    featureButtons[i].addEventListener("click", function() {
        var featureName = this.getAttribute("data-feature");
        showMessage(featureName + " selected! This section is a demo.");
        alert(featureName + " feature selected!");
    });
}

// Close the mobile menu after a navigation link is clicked
var menuLinks = document.querySelectorAll(".nav-links a");

for (var j = 0; j < menuLinks.length; j++) {
    menuLinks[j].addEventListener("click", function() {
        navLinks.classList.remove("show");
        menuButton.textContent = "☰";
    });
}
