
// =====================================
// 1. GET HTML ELEMENTS
// =====================================

const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const rememberMe = document.getElementById("rememberMe");
const togglePassword = document.getElementById("togglePassword");
const errorMessage = document.getElementById("errorMessage");

// =====================================
// 2. SHOW / HIDE PASSWORD
// =====================================

togglePassword.addEventListener("click", function () {
    const hidden = passwordInput.type === "password";

    passwordInput.type = hidden ? "text" : "password";
    togglePassword.textContent = hidden ? "Hide" : "Show";
});

// =====================================
// 3. LOGIN FORM
// =====================================

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    errorMessage.textContent = "";

    if (!email || !password) {
        errorMessage.textContent = "Please fill in all fields.";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        errorMessage.textContent = "Please enter a valid email.";
        return;
    }

    if (password.length < 6) {
        errorMessage.textContent =
            "Password must have at least 6 characters.";
        return;
    }

    const users = JSON.parse(
        localStorage.getItem("weatherUsers") || "[]"
    );

    const user = users.find(item =>
        item.email === email && item.password === password
    );

    if (!user) {
        errorMessage.textContent =
            "Invalid email or password. Please sign up first.";
        return;
    }

    // Clear previous login
    localStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("isLoggedIn");

    // Save login based on Remember Me
    if (rememberMe.checked) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("loggedInEmail", email);
    } else {
        sessionStorage.setItem("isLoggedIn", "true");
        sessionStorage.setItem("loggedInEmail", email);
    }

    window.location.replace("index.html");
});
