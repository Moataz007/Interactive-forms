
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

  let message = "";

  // First Name
  if (input === firstName) {
    if (value === "") {
      message = "First name is required";
    } else if (value.length < 2) {
      message = "At least 2 characters";
    } else if (!/^[a-zA-Z\s'-]+$/.test(value)) {
      message = "Letters only";
    }
  }

  // Last Name
  else if (input === lastName) {
    if (value === "") {
      message = "Last name is required";
    } else if (value.length < 2) {
      message = "At least 2 characters";
    } else if (!/^[a-zA-Z\s'-]+$/.test(value)) {
      message = "Letters only";
    }
  }

  // Email
  else if (input === email) {
    if (value === "") {
      message = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      message = "Enter a valid email";
    }
  }

  // Password
  else if (input === password) {
    if (value === "") {
      message = "Password is required";
    } else if (value.length < 8) {
      message = "At least 8 characters";
    } else if (!/[A-Z]/.test(value)) {
      message = "Add an uppercase letter";
    } else if (!/[a-z]/.test(value)) {
      message = "Add a lowercase letter";
    } else if (!/[0-9]/.test(value)) {
      message = "Add a number";
    } else if (!/[^A-Za-z0-9]/.test(value)) {
      message = "Add a special character";
    }
  }

  // Confirm Password
  else if (input === confirmPassword) {
    if (value === "") {
      message = "Confirm your password";
    } else if (value !== password.value) {
      message = "Passwords do not match";
    }
  }

  // Phone Number
  else if (input === phone) {
    if (value === "") {
      message = "Phone number is required";
    } else if (!/^\+?\d{7,15}$/.test(value)) {
      message = "Enter a valid phone number";
    }
  }

  // Show error message
  error.textContent = message;

  // Input styling
  if (message !== "") {
    input.classList.remove("valid");
    input.classList.add("invalid");

    return false;
  } else {
    input.classList.remove("invalid");
    input.classList.add("valid");

    return true;
  }
}

// Live validation while typing
inputs.forEach((input) => {
  input.addEventListener("input", () => {
    validateInput(input);

    if (input === password && confirmPassword.value !== "") {
      validateInput(confirmPassword);
    }
  });
});

// Validate when leaving the input
inputs.forEach((input) => {
  input.addEventListener("blur", () => {
    validateInput(input);
  });
});

// Submit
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
