
// =====================================
// 1. GET HTML ELEMENTS
// =====================================

const forgotForm = document.getElementById("forgotPasswordForm");

const resetEmail = document.getElementById("resetEmail");
const newPassword = document.getElementById("newPassword");
const confirmNewPassword =
    document.getElementById("confirmNewPassword");

const resetMessage = document.getElementById("resetMessage");

// =====================================
// 2. RESET PASSWORD
// =====================================

forgotForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = resetEmail.value.trim().toLowerCase();
    const password = newPassword.value;
    const confirmPassword = confirmNewPassword.value;

    resetMessage.style.color = "red";
    resetMessage.textContent = "";

    if (!email || !password || !confirmPassword) {
        resetMessage.textContent = "Please fill in all fields.";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        resetMessage.textContent = "Enter a valid email address.";
        return;
    }

    if (password.length < 6) {
        resetMessage.textContent =
            "Password must contain at least 6 characters.";
        return;
    }

    if (password !== confirmPassword) {
        resetMessage.textContent = "Passwords do not match.";
        return;
    }

    const users = JSON.parse(
        localStorage.getItem("weatherUsers") || "[]"
    );

    const userIndex = users.findIndex(
        user => user.email === email
    );

    if (userIndex === -1) {
        resetMessage.textContent = "Email is not registered.";
        return;
    }

    // Update password for this demo account
    users[userIndex].password = password;

    localStorage.setItem(
        "weatherUsers",
        JSON.stringify(users)
    );

    // Sign out existing sessions
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("loggedInEmail");

    sessionStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("loggedInEmail");

    resetMessage.style.color = "green";
    resetMessage.textContent =
        "Password reset successfully! Redirecting to login...";

    forgotForm.reset();

    setTimeout(function () {
        window.location.href = "login.html";
    }, 1500);
});
