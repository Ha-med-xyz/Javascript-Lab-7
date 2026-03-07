// Button
const btn = document.getElementById("button");
const message = document.getElementById("message");

btn.addEventListener("mouseenter", function () {
    message.textContent = "Your mouse is on the button."
});
btn.addEventListener("mouseleave", function () {
    message.textContent = "Your mouse is not on on the button."
});

// Keyboard
const inputKey = document.getElementById("inputKey");
const messageKey = document.getElementById("messageKey");

inputKey.addEventListener("keydown", function (event) {
    messageKey.textContent = event.key;
});

// Form
const registerForm = document.getElementById("registerForm");
const username = document.getElementById("username");
const messageForm = document.getElementById("messageForm");

registerForm.addEventListener('submit', function (event) {
    event.preventDefault();
    messageForm.textContent = "You have registered: " + username.value;
});

// Focus
const messageFocus = document.getElementById("messageFocus");
const inputName = document.getElementById("inputName");

inputName.addEventListener("focus", function () {
    messageFocus.textContent = "You are typing your name."
});
inputName.addEventListener("blur", function () {
    messageFocus.textContent = "You are not typing your name."
});

// Event Delegation
const list = document.getElementById("productList");
const buttonMessage = document.getElementById("buttonMessage");

list.addEventListener("click", function (event) {
    if (event.target.tagName === 'BUTTON') {
        buttonMessage.textContent = event.target.getAttribute("message");
    }
});
