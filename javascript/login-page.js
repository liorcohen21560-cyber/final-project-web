document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("loginForm");

    form.addEventListener("submit", function (event) {
        const usernameInput = document.getElementById("username").value.trim();
        const passwordInput = document.getElementById("password").value.trim();
        const errorBox = document.getElementById("error-box");
        const errorText = errorBox.querySelector("span");

        errorBox.style.display = 'none';

        let isValid = true;

        // --- 1. Client-side Validation ---
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        // Validate Username/Email
        if (!usernameInput) {
            errorText.innerHTML = 'Please enter your email address.';
            errorBox.style.display = 'flex';
            isValid = false;
        } else if (!emailPattern.test(usernameInput)) {
            errorText.innerHTML = 'Please enter a valid email address.';
            errorBox.style.display = 'flex';
            isValid = false;
        }

        // Validate Password strength
        if (!passwordInput) {
            errorText.innerHTML = 'Please enter your password.';
            errorBox.style.display = 'flex';
            isValid = false;
        } else if (passwordInput.length < 9 || !/[A-Z]/.test(passwordInput) || !/[a-z]/.test(passwordInput) || !/[0-9]/.test(passwordInput)) {
            errorText.innerHTML = 'Password must be at least 9 characters long and include uppercase, lowercase, and a number.';
            errorBox.style.display = 'flex';
            isValid = false;
        }

        // ROTEM16: ה-JavaScript מבצע רק ולידציה בצד לקוח. אם הקלט תקין, הטופס נשלח רגיל לשרת; אם לא, השליחה נעצרת ומוצגות שגיאות.
        if (!isValid) {
            event.preventDefault();
        }
    });
});