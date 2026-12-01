const form = document.getElementById("myForm");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const phone = document.getElementById("phone");

const inputs = [
  firstName,
  lastName,
  email,
  password,
  confirmPassword,
  phone,
];

// Validation function
function validateInput(input) {
  const value = input.value.trim();
  const error = input.nextElementSibling;

  // First Name & Last Name
  if (input === firstName || input === lastName) {
    if (value === "") {
      error.textContent = "This field is required";
      return false;
    }

    if (!/^[a-zA-Z\s'-]+$/.test(value)) {
      error.textContent = "Only letters are allowed";
      return false;
    }

    if (value.length < 2) {
      error.textContent = "Must be at least 2 characters";
      return false;
    }
  }

  // Email
  if (input === email) {
    if (value === "") {
      error.textContent = "Email is required";
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      error.textContent = "Enter a valid email address";
      return false;
    }
  }

  // Password
  if (input === password) {
    if (value === "") {
      error.textContent = "Password is required";
      return false;
    }

    if (value.length < 8) {
      error.textContent = "Password must be at least 8 characters";
      return false;
    }

    if (!/[A-Z]/.test(value)) {
      error.textContent = "Must contain at least one uppercase letter";
      return false;
    }

    if (!/[a-z]/.test(value)) {
      error.textContent = "Must contain at least one lowercase letter";
      return false;
    }

    if (!/[0-9]/.test(value)) {
      error.textContent = "Must contain at least one number";
      return false;
    }

    if (!/[^A-Za-z0-9]/.test(value)) {
      error.textContent = "Must contain at least one special character";
      return false;
    }
  }

  // Confirm Password
  if (input === confirmPassword) {
    if (value === "") {
      error.textContent = "Please confirm your password";
      return false;
    }

    if (value !== password.value) {
      error.textContent = "Passwords do not match";
      return false;
    }
  }

  // Phone Number
  if (input === phone) {
    if (value === "") {
      error.textContent = "Phone number is required";
      return false;
    }

    if (!/^\+?\d{7,15}$/.test(value)) {
      error.textContent = "Enter a valid phone number";
      return false;
    }
  }

  // If everything is correct
  error.textContent = "";
  return true;
}

// When user leaves an input
inputs.forEach((input) => {
  input.addEventListener("blur", () => {
    validateInput(input);
  });
});

// When user starts correcting an input
inputs.forEach((input) => {
  input.addEventListener("input", () => {
    if (input.value.trim() !== "") {
      validateInput(input);
    } else {
      input.nextElementSibling.textContent = "";
    }

    // Check confirm password again if password changes
    if (input === password && confirmPassword.value !== "") {
      validateInput(confirmPassword);
    }
  });
});

// When user clicks Submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let isFormValid = true;

  inputs.forEach((input) => {
    const isValid = validateInput(input);

    if (!isValid) {
      isFormValid = false;
    }
  });

  if (isFormValid) {
    window.location.href = "./thankpage.html";
  }
});