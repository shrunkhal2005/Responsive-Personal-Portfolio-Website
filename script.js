// Theme toggle
document.getElementById("theme-btn").addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");
});

// Form validation and feedback
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && email && message) {
    status.textContent = "Message sent successfully!";
    status.style.color = "green";
    form.reset();
  } else {
    status.textContent = "Please fill in all fields!";
    status.style.color = "red";
  }
});
