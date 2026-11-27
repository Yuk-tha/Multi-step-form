
const form = document.getElementById("registrationForm");

const formSteps = document.querySelectorAll(".form-step");
const progressSteps = document.querySelectorAll(".step");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");

const progressFill = document.getElementById("progressFill");
const reviewDetails = document.getElementById("reviewDetails");
const successScreen = document.querySelector(".success-screen");
const formNavigation = document.querySelector(".form-navigation");

let currentStep = 0;

// Show Current Step
function showStep(index) {
    formSteps.forEach((step, i) => {
        step.classList.toggle("active", i === index);
    });

    progressSteps.forEach((step, i) => {
        step.classList.toggle("active", i === index);
        step.classList.toggle("completed", i < index);
    });

    progressFill.style.width = `${(index / (formSteps.length - 1)) * 100}%`;

    prevBtn.style.display = index === 0 ? "none" : "block";
    nextBtn.style.display = index === formSteps.length - 1 ? "none" : "block";
    submitBtn.style.display = index === formSteps.length - 1 ? "block" : "none";

    currentStep = index;
}

// Display Error Message
function showError(input, message) {
    const group = input.closest(".form-group");
    const error = group.querySelector(".error");

    error.textContent = message;
    input.classList.add("invalid");
}

// Clear Error Message
function clearError(input) {
    const group = input.closest(".form-group");
    const error = group.querySelector(".error");

    error.textContent = "";
    input.classList.remove("invalid");
}

// Validate Current Step
function validateStep() {
    let isValid = true;

    const currentInputs = formSteps[currentStep].querySelectorAll(
        'input:not([type="checkbox"])'
    );

    currentInputs.forEach(input => {
        clearError(input);

        const value = input.value.trim();

        if (!value) {
            showError(input, "This field is required.");
            isValid = false;
            return;
        }

        if (input.id === "fullName") {
            if (!/^[a-zA-Z\s]{3,}$/.test(value)) {
                showError(input, "Enter a valid name (minimum 3 letters).");
                isValid = false;
            }
        }

        if (input.id === "email") {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(value)) {
                showError(input, "Enter a valid email address.");
                isValid = false;
            }
        }

        if (input.id === "phone") {
            if (!/^[6-9]\d{9}$/.test(value)) {
                showError(input, "Enter a valid 10-digit mobile number.");
                isValid = false;
            }
        }

        if (input.id === "username") {
            if (!/^[a-zA-Z0-9_]{4,}$/.test(value)) {
                showError(input, "Username must contain at least 4 characters.");
                isValid = false;
            }
        }

        if (input.id === "password") {
            if (value.length < 8) {
                showError(input, "Password must contain at least 8 characters.");
                isValid = false;
            } else if (!/[A-Z]/.test(value) || !/[0-9]/.test(value)) {
                showError(input, "Include at least one uppercase letter and number.");
                isValid = false;
            }
        }

        if (input.id === "confirmPassword") {
            const password = document.getElementById("password").value;

            if (value !== password) {
                showError(input, "Passwords do not match.");
                isValid = false;
            }
        }
    });

    return isValid;
}

// Generate Review Details
function generateReview() {
    const details = [
        ["Full Name", document.getElementById("fullName").value],
        ["Email", document.getElementById("email").value],
        ["Phone", document.getElementById("phone").value],
        ["Username", document.getElementById("username").value]
    ];

    reviewDetails.innerHTML = "";

    details.forEach(([label, value]) => {
        const item = document.createElement("div");
        item.classList.add("review-item");

        const title = document.createElement("span");
        title.textContent = label;

        const content = document.createElement("strong");
        content.textContent = value;

        item.append(title, content);
        reviewDetails.appendChild(item);
    });
}

// Next Button
nextBtn.addEventListener("click", () => {
    if (validateStep()) {
        if (currentStep < formSteps.length - 1) {
            if (currentStep === 1) {
                generateReview();
            }

            showStep(currentStep + 1);
        }
    }
});

// Previous Button
prevBtn.addEventListener("click", () => {
    if (currentStep > 0) {
        showStep(currentStep - 1);
    }
});

// Clear Errors While Typing
form.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", () => {
        clearError(input);
    });
});

// Form Submission
form.addEventListener("submit", event => {
    event.preventDefault();

    const terms = document.getElementById("terms");
    const termsError = terms.closest(".form-group").querySelector(".error");

    termsError.textContent = "";

    if (!terms.checked) {
        termsError.textContent = "Please accept the Terms and Conditions.";
        return;
    }

    formSteps.forEach(step => step.classList.remove("active"));
    progressSteps.forEach(step => step.classList.add("completed"));

    progressFill.style.width = "100%";

    formNavigation.style.display = "none";
    successScreen.classList.add("active");
});

// Register Again
resetBtn.addEventListener("click", () => {
    form.reset();

    formSteps.forEach(step => step.classList.remove("active"));
    progressSteps.forEach(step => {
        step.classList.remove("active", "completed");
    });

    form.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });

    form.querySelectorAll(".invalid").forEach(input => {
        input.classList.remove("invalid");
    });

    successScreen.classList.remove("active");
    formNavigation.style.display = "flex";

    reviewDetails.innerHTML = "";

    showStep(0);
});

// Initialize
showStep(0);
