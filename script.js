// Toggle menu for mobile
function toggleMenu() {
  document.getElementById("nav-links").classList.toggle("show");
}

// Form validation
function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  if (!name || !email) {
    alert("Please complete all fields.");
    return false;
  }
  alert("Registration submitted successfully!");
  return true;
}
