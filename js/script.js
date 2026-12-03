function submitContact(event) {
  event.preventDefault(); // Prevents page reload

  // Get the feedback feedback box element
  const feedbackBox = document.getElementById("contactFeedback");
  
  if (feedbackBox) {
    // Inject the success message with a checkmark icon using FontAwesome
    feedbackBox.innerHTML = `
      <div style="display: flex; align-items: center; gap: 10px; color: #2e7d32; font-weight: 600;">
        <i class="fas fa-check-circle" style="font-size: 1.2rem;"></i>
        <span>Thank you! Your message has been sent successfully.</span>
      </div>
    `;
    
    // Make the box visible (overriding display: none from your CSS)
    feedbackBox.style.display = "block";
    feedbackBox.style.backgroundColor = "#e8f5e9"; // Soft green background
    feedbackBox.style.borderLeft = "4px solid #2e7d32"; // Green accent bar
  }

  // Optional: Reset/clear the contact form fields after submission
  document.getElementById("contactForm").reset();
}
