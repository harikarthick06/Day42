// Getting form elements
const form = document.getElementById("userForm");
const firstName = document.getElementById("firstName");
const email = document.getElementById("email");
const mobile = document.getElementById("mobile");
const password = document.getElementById("password");

const firstNameError = document.getElementById("firstNameError");
const emailError = document.getElementById("emailError");
const mobileError = document.getElementById("mobileError");
const passwordError = document.getElementById("passwordError");
const result = document.getElementById("result");

// UC 1: First Name Validation
function validateFirstName() {
    const firstNamePattern = /^[A-Z][a-zA-Z]{2,}$/;

    if (firstNamePattern.test(firstName.value)) {
        firstNameError.textContent = "Valid First Name";
        firstNameError.className = "success";
        return true;
    } else {
        firstNameError.textContent = "First name must start with capital letter and have minimum 3 characters";
        firstNameError.className = "error";
        return false;
    }
}

// UC 2: Email Validation
function validateEmail() {
    const emailPattern = /^[a-zA-Z0-9]+([._+-][a-zA-Z0-9]+)?@[a-zA-Z0-9]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?$/;

    if (emailPattern.test(email.value)) {
        emailError.textContent = "Valid Email";
        emailError.className = "success";
        return true;
    } else {
        emailError.textContent = "Enter valid email like abc.xyz@bl.co.in";
        emailError.className = "error";
        return false;
    }
}

// UC 3: Mobile Number Validation
function validateMobile() {
    const mobilePattern = /^[0-9]{2}\s[0-9]{10}$/;

    if (mobilePattern.test(mobile.value)) {
        mobileError.textContent = "Valid Mobile Number";
        mobileError.className = "success";
        return true;
    } else {
        mobileError.textContent = "Enter mobile number like 91 9919819801";
        mobileError.className = "error";
        return false;
    }
}

// UC 4: Password Validation - Rule 1
// Rule 1: Minimum 8 characters
function validatePassword() {
    const passwordValue = password.value;
    const minLength = passwordValue.length >= 8;

    if (!minLength) {
        passwordError.textContent = "Password must have minimum 8 characters";
        passwordError.className = "error";
        return false;
    }

    passwordError.textContent = "Valid Password (Min 8 Characters)";
    passwordError.className = "success";
    return true;
}

// Event Listeners for real-time input validation
firstName.addEventListener("input", validateFirstName);
email.addEventListener("input", validateEmail);
mobile.addEventListener("input", validateMobile);
password.addEventListener("input", validatePassword);

// Submit Event
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const isFirstNameValid = validateFirstName();
    const isEmailValid = validateEmail();
    const isMobileValid = validateMobile();
    const isPasswordValid = validatePassword();

    if (
        isFirstNameValid &&
        isEmailValid &&
        isMobileValid &&
        isPasswordValid
    ) {
        result.style.display = "block";
        result.style.backgroundColor = "#d4edda";
        result.style.color = "#155724";
        result.innerHTML = "Form submitted successfully!";
    } else {
        result.style.display = "block";
        result.style.backgroundColor = "#f8d7da";
        result.style.color = "#721c24";
        result.innerHTML = "Please correct the errors before submitting.";
    }
});

// Reset Event
form.addEventListener("reset", function () {
    firstNameError.textContent = "";
    emailError.textContent = "";
    mobileError.textContent = "";
    passwordError.textContent = "";
    result.style.display = "none";
});
