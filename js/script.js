// Select the contact form and message element
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

// Listen for form submission
if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    // Prevent the page from refreshing
    event.preventDefault();

    // Check whether all required fields are valid
    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    // Get the user's name
    const userName = document.getElementById("fullName").value.trim();

    // Display a customized success message
    formMessage.textContent =
        `Thank you, ${userName}! Your message has been submitted successfully.`;

    // Make the success message box visible
    formMessage.style.display = "block";

    // Clear the form fields
    contactForm.reset();
  });
  function handleSearch(event) {
  event.preventDefault();

  const searchInput = document.getElementById("navSearchInput");
  const searchTerm = searchInput.value.trim();

  if (!searchTerm) return;

  window.location.href = "products.html?search=" + encodeURIComponent(searchTerm);
}
}
