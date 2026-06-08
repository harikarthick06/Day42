// Getting form elements
const form = document.getElementById("userForm");
const firstName = document.getElementById("firstName");
const firstNameError = document.getElementById("firstNameError");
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

// Event Listeners for real-time input validation
firstName.addEventListener("input", validateFirstName);

// Submit Event
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const isFirstNameValid = validateFirstName();

    if (isFirstNameValid) {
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
    result.style.display = "none";
});
