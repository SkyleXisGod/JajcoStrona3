const correctPassword = "PJATKKACPER";

const inputElement = document.getElementById("password-input");
const checkButton = document.getElementById("check-button");
const messageDisplay = document.getElementById("message-display");

function checkPassword() {
    const enteredPassword = inputElement.value;
    if (enteredPassword === correctPassword) {
        messageDisplay.textContent = "Dostep przyznany!";
        messageDisplay.style.color = "green";
    } else if (enteredPassword.length < 6) {
        messageDisplay.textContent = "Haslo musi miec co najmniej 6 znakow.";
        messageDisplay.style.color = "orange";
    } else {
        messageDisplay.textContent = "Dostep wzbroniony!";
        messageDisplay.style.color = "red";
    }
}

checkButton.addEventListener("click", checkPassword);