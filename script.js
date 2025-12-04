// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", function() {
    
    // Select the form
    const bookingForm = document.getElementById("bookingForm");

    // Only run if the form exists on the current page
    if (bookingForm) {
        bookingForm.addEventListener("submit", function(event) {
            // Prevent the actual page refresh/submission
            event.preventDefault();

            // Get input values (Optional: you could print these to console)
            const name = document.getElementById("name").value;
            const date = document.getElementById("date").value;
            const service = document.getElementById("service").value;

            // Show a success alert
            alert(`Thank you, ${name}! Your appointment for ${service} on ${date} has been requested. We will call you shortly to confirm.`);
            
            // Clear the form
            bookingForm.reset();
        });
    }
});