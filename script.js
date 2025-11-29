// Track touched fields
let touched = {
  name: false,
  email: false,
  password: false,
  confirm: false,
  phone: false
};

const form = document.getElementById("registerForm");

// Input event listeners (activate touched status & validate)
document.getElementById("name").addEventListener("input", () => { touched.name = true; validateForm(); });
document.getElementById("email").addEventListener("input", () => { touched.email = true; validateForm(); });
document.getElementById("password").addEventListener("input", () => { touched.password = true; validateForm(); checkStrength(); });
document.getElementById("confirmPassword").addEventListener("input", () => { touched.confirm = true; validateForm(); });
document.getElementById("phone").addEventListener("input", () => { touched.phone = true; validateForm(); });

// Submit Handler
form.addEventListener("submit", function(e) {
  e.preventDefault();
  if (validateForm(true)) {    // true means final submit check
    openModal();
    form.reset();
    document.getElementById("strengthBar").className = "";
    touched = { name: false, email: false, password: false, confirm: false, phone: false };
  }
});

// Main validation function
function validateForm(finalCheck = false) {
  let valid = true;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();
  const phone = document.getElementById("phone").value.trim();

  const show = (field) => touched[field] || finalCheck;

  document.getElementById("nameError").textContent =
    (!name.match(/^[A-Za-z ]+$/) && show("name")) ? "Enter valid name" : "";
  if (!name.match(/^[A-Za-z ]+$/)) valid = false;

  document.getElementById("emailError").textContent =
    (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/) && show("email")) ? "Invalid email" : "";
  if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) valid = false;

  document.getElementById("passwordError").textContent =
    (password.length < 6 && show("password")) ? "Min 6 characters required" : "";
  if (password.length < 6) valid = false;

  document.getElementById("confirmError").textContent =
    (password !== confirmPassword && show("confirm")) ? "Passwords do not match" : "";
  if (password !== confirmPassword) valid = false;

  document.getElementById("phoneError").textContent =
    (!phone.match(/^[0-9]{10}$/) && show("phone")) ? "Enter 10 digits only" : "";
  if (!phone.match(/^[0-9]{10}$/)) valid = false;

  return valid;
}

// Popup functions
function openModal() {
  document.getElementById("successModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("successModal").style.display = "none";
}

// Password strength indicator
const passwordField = document.getElementById("password");
passwordField.addEventListener("input", checkStrength);

function checkStrength() {
  const password = passwordField.value;
  const strengthBar = document.getElementById("strengthBar");

  let strength = 0;
  if (password.length >= 6) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[@$!%*?&]/.test(password)) strength++;

  if (strength === 0) strengthBar.className = "";
  else if (strength === 1) strengthBar.className = "weak";
  else if (strength === 2) strengthBar.className = "medium";
  else if (strength >= 3) strengthBar.className = "strong";
}

// Show / hide password toggle
function togglePassword(fieldId, eyeId) {
  const field = document.getElementById(fieldId);
  const icon = document.getElementById(eyeId);

  if (field.type === "password") {
    field.type = "text";
    icon.textContent = "🙈";
  } else {
    field.type = "password";
    icon.textContent = "👁️";
  }
}

