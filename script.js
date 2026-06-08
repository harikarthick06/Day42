// Getting form elements
const form = document.getElementById("userForm");
const firstName = document.getElementById("firstName");
const email = document.getElementById("email");

const firstNameError = document.getElementById("firstNameError");
const emailError = document.getElementById("emailError");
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

// Event Listeners for real-time input validation
firstName.addEventListener("input", validateFirstName);
email.addEventListener("input", validateEmail);

// Submit Event
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const isFirstNameValid = validateFirstName();
    const isEmailValid = validateEmail();

    if (isFirstNameValid && isEmailValid) {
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
    result.style.display = "none";
});
