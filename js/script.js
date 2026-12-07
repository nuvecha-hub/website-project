
// Select the contact form and message element
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

// Contact form submission
if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const userName = document.getElementById("fullName").value.trim();

    formMessage.textContent =
      `Thank you, ${userName}! Your message has been submitted successfully.`;

    formMessage.style.display = "block";
    contactForm.reset();
  });
}

// Search from any page
const searchForm = document.querySelector(".search-bar");

if (searchForm) {
  searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const searchInput = document.getElementById("navSearchInput");
    const searchTerm = searchInput.value.trim();

    if (!searchTerm) return;

    window.location.href =
      "./products.html?search=" + encodeURIComponent(searchTerm);
  });
}
