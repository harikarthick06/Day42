const form = document.getElementById("userForm");
const result = document.getElementById("result");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    result.style.display = "block";
    result.style.backgroundColor = "#d4edda";
    result.style.color = "#155724";
    result.innerHTML = "Form submitted successfully!";
});

form.addEventListener("reset", function () {
    result.style.display = "none";
});
