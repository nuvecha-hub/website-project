function submitContact(event) {
  event.preventDefault(); // Prevents page reload

  // Gather form data to send through EmailJS
  const templateParams = {
    from_name: document.getElementById("contactName").value,
    from_email: document.getElementById("contactEmail").value,
    subject: document.getElementById("contactSubject").value,
    message: document.getElementById("contactMessage").value
  };

  // Send email via EmailJS (replace with your Service ID and Template ID)
  emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
    .then(function(response) {
       console.log('SUCCESS!', response.status, response.text);
       
       // Show the success feedback box
       const feedbackBox = document.getElementById("contactFeedback");
       if (feedbackBox) {
         feedbackBox.innerHTML = `
           <div style="display: flex; align-items: center; gap: 10px; color: #2e7d32; font-weight: 600;">
             <i class="fas fa-check-circle" style="font-size: 1.2rem;"></i>
             <span>Thank you! Your message has been sent successfully.</span>
           </div>
         `;
         feedbackBox.style.display = "block";
         feedbackBox.style.backgroundColor = "#e8f5e9";
         feedbackBox.style.borderLeft = "4px solid #2e7d32";
       }

       // Reset the form fields
       document.getElementById("contactForm").reset();

    }, function(error) {
       console.log('FAILED...', error);
       alert("Oops! Something went wrong, please try again.");
    });
}
