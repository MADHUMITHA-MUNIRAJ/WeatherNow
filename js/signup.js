// 1. GET HTML ELEMENTS

const signupForm = document.getElementById("signupForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("signupEmail");
const passwordInput = document.getElementById("signupPassword");
const confirmPasswordInput =
    document.getElementById("confirmPassword");

const signupMessage = document.getElementById("signupMessage");

// 2. SIGN UP FORM

signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    signupMessage.style.color = "red";
    signupMessage.textContent = "";

    if (!name || !email || !password || !confirmPassword) {
        signupMessage.textContent = "Please fill in all fields.";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        signupMessage.textContent = "Enter a valid email address.";
        return;
    }

    if (password.length < 6) {
        signupMessage.textContent =
            "Password must contain at least 6 characters.";
        return;
    }

    if (password !== confirmPassword) {
        signupMessage.textContent = "Passwords do not match.";
        return;
    }

    const users = JSON.parse(
        localStorage.getItem("weatherUsers") || "[]"
    );

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        signupMessage.textContent =
            "This email is already registered.";
        return;
    }

    const newUser = {
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    localStorage.setItem(
        "weatherUsers",
        JSON.stringify(users)
    );

    signupMessage.style.color = "green";
    signupMessage.textContent = "Account created successfully!";

    signupForm.reset();

    setTimeout(function () {
        window.location.href = "login.html";
    }, 1200);
});
