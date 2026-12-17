
const username = document.getElementById("username");
const password = document.getElementById("password");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");

btn.addEventListener("click", function() {

    const user = username.value.trim();
    const pass = password.value.trim();

    if (user === "" || pass === "") {
        message.innerText = "Please enter username and password";
        message.style.color = "red";
    }
    else if (user === "shiva" && pass === "12345") {
        message.innerText = "Login successful!";
        message.style.color = "green";
    }
    else {
        message.innerText = "Invalid username or password";
        message.style.color = "red";
    }

});
