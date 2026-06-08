// Getting form elements
const form = document.getElementById("userForm");

const firstName = document.getElementById("firstName");
const email = document.getElementById("email");
const mobile = document.getElementById("mobile");
const password = document.getElementById("password");
const range = document.getElementById("range");

const firstNameError = document.getElementById("firstNameError");
const emailError = document.getElementById("emailError");
const mobileError = document.getElementById("mobileError");
const passwordError = document.getElementById("passwordError");

const rangeValue = document.getElementById("rangeValue");
const result = document.getElementById("result");


// UC 1: First Name Validation
// Rule: Starts with capital letter and minimum 3 characters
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
// Example: abc.xyz@bl.co.in
// Mandatory: abc, bl, co
// Optional: xyz, in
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
// Rule: Country code followed by space and 10 digit number
// Example: 91 9919819801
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


// UC 4 and UC 5: Password Validation
// Rule 1: Minimum 8 characters
// Rule 2: At least 1 uppercase letter
// Rule 3: At least 1 numeric number
// Rule 4: Exactly 1 special character
function validatePassword() {
    const passwordValue = password.value;

    const minLength = passwordValue.length >= 8;
    const hasUpperCase = /[A-Z]/.test(passwordValue);
    const hasNumber = /[0-9]/.test(passwordValue);

    // Matches special characters
    const specialCharacters = passwordValue.match(/[^a-zA-Z0-9]/g);

    const hasExactlyOneSpecialChar = specialCharacters !== null && specialCharacters.length === 1;

    if (!minLength) {
        passwordError.textContent = "Password must have minimum 8 characters";
        passwordError.className = "error";
        return false;
    }

    if (!hasUpperCase) {
        passwordError.textContent = "Password must have at least 1 uppercase letter";
        passwordError.className = "error";
        return false;
    }

    if (!hasNumber) {
        passwordError.textContent = "Password must have at least 1 number";
        passwordError.className = "error";
        return false;
    }

    if (!hasExactlyOneSpecialChar) {
        passwordError.textContent = "Password must have exactly 1 special character";
        passwordError.className = "error";
        return false;
    }

    passwordError.textContent = "Valid Password";
    passwordError.className = "success";
    return true;
}


// Event Listeners for real-time input validation
firstName.addEventListener("input", validateFirstName);
email.addEventListener("input", validateEmail);
mobile.addEventListener("input", validateMobile);
password.addEventListener("input", validatePassword);


// Range Field Event Handling
range.addEventListener("input", function () {
    rangeValue.textContent = range.value;
});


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
    rangeValue.textContent = "50";
});
